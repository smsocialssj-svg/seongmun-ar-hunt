/**
 * ============================================================================
 * 🎮 성문중 AR 트레저 헌트 시즌 2 — 10종 미션 & 5종 배틀 엔진 (missions-engine.js)
 *   - 10종 자동 판정 체크포인트 미션 × 난이도 5단계 (Lv.1 ~ Lv.5)
 *   - 5종 조 vs 조 배틀 맵 (인물·신조어·넌센스 1:1 + 협동 달리기 + 60fps 보스 레이드)
 * ============================================================================
 */
window.SeongmunEngine = (function () {
  const $ = (id) => document.getElementById(id);

  function doVibrate(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (_) {}
  }

  // 공용 AudioContext 1개만 재사용 (연타·룰렛·보스 레이드 시 모바일 오디오 과부하/튕김 방지!)
  let sharedAudioCtx = null;
  function getAudioCtx() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
        sharedAudioCtx = new AC();
      }
      if (sharedAudioCtx.state === 'suspended') {
        sharedAudioCtx.resume().catch(() => {});
      }
      return sharedAudioCtx;
    } catch (_) { return null; }
  }

  function playTone(freqs, dur = 0.11, type = 'sine') {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      freqs.forEach((f, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(f, now + idx * 0.075);
        g.gain.setValueAtTime(0.085, now + idx * 0.075);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.075 + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(now + idx * 0.075);
        o.stop(now + idx * 0.075 + dur + 0.02);
      });
    } catch (_) {}
  }

  function playLaserSfx() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(1180, now);
      o.frequency.exponentialRampToValueAtTime(220, now + 0.1);
      g.gain.setValueAtTime(0.08, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      o.connect(g); g.connect(ctx.destination);
      o.start(now); o.stop(now + 0.12);
    } catch (_) {}
  }

  function playExplosionSfx() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(240, now);
      o.frequency.exponentialRampToValueAtTime(45, now + 0.2);
      g.gain.setValueAtTime(0.13, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);
      o.connect(g); g.connect(ctx.destination);
      o.start(now); o.stop(now + 0.22);
    } catch (_) {}
  }

  function seededPick(arr, count, seed) {
    const copy = arr.slice();
    let s = Number(seed || Date.now()) % 2147483647;
    if (s <= 0) s += 2147483646;
    const nextRand = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(count, copy.length));
  }

  function drawHudCorners(ctx, w, h, col) {
    ctx.save();
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2.5;
    const pad = 16, len = 24;
    [[pad, 78, 1, 1], [w - pad, 78, -1, 1], [pad, h - 108, 1, -1], [w - pad, h - 108, -1, -1]].forEach(([x, y, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(x + dx * len, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * len);
      ctx.stroke();
    });
    ctx.restore();
  }

  // 풀스크린 60fps Canvas 스테이지 공통 초기화
  function openCanvasStage(opts, onBeforeClose) {
    const stage = $('ar-experience-stage');
    const canvas = $('ar-fx-canvas');
    stage.classList.remove('hidden');

    $('arx-badge').textContent = opts.badge || 'AR MISSION';
    $('arx-reward').textContent = opts.subLabel || '';
    $('arx-title').textContent = opts.title || 'AR 미션';
    $('arx-stat-box').textContent = opts.statText || '';
    $('arx-hint').textContent = opts.hint || '';

    if (opts.showTimer) {
      $('arx-timer-box').classList.remove('hidden');
      $('arx-timer-box').textContent = `${opts.timerInit}s`;
    } else {
      $('arx-timer-box').classList.add('hidden');
    }

    if (opts.actionLabel) {
      $('arx-action-wrap').classList.remove('hidden');
      $('arx-action-btn').textContent = opts.actionLabel;
    } else {
      $('arx-action-wrap').classList.add('hidden');
    }

    // 4레인 리듬 / 2발 달리기 커스텀 컨트롤 영역 초기화
    $('arx-custom-controls').innerHTML = '';
    $('arx-custom-controls').classList.add('hidden');

    const ctx = canvas.getContext('2d');
    const size = { w: window.innerWidth, h: window.innerHeight };
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size.w = window.innerWidth;
      size.h = window.innerHeight;
      canvas.width = Math.floor(size.w * dpr);
      canvas.height = Math.floor(size.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function close() {
      window.removeEventListener('resize', resize);
      stage.classList.add('hidden');
      $('arx-custom-controls').innerHTML = '';
      $('arx-custom-controls').classList.add('hidden');
      ctx.clearRect(0, 0, size.w, size.h);
      if (onBeforeClose) onBeforeClose();
    }

    return { stage, canvas, ctx, size, close };
  }

  // =========================================================================
  // 🎲 체크포인트 10종 랜덤 자동판정 미션 실행기 (Lv.1 ~ Lv.5)
  //   callbacks: { showModal, closeModal, onWin(detailText), onFail(reason), onCancel }
  // =========================================================================
  function runCheckpointMission(missionId, level, loc, callbacks) {
    const CFG = window.SEONGMUN_CONFIG;
    const lv = Math.max(1, Math.min(5, Number(level || 1)));
    const lvTag = `${loc.icon} ${loc.name} · Lv.${lv}`;

    // 1) 📚 중1 7교과 상식 퀴즈 (Lv.1~2: 1문제, Lv.3~4: 2문제, Lv.5: 3문제)
    if (missionId === 'cp_quiz') {
      const need = lv <= 2 ? 1 : lv <= 4 ? 2 : 3;
      const pool = seededPick(CFG.subjectQuizzes, need + 2, Date.now() + Math.random() * 9999);
      let idx = 0;

      function renderQ() {
        const q = pool[idx];
        callbacks.showModal(`
          <div class="space-y-3.5">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-black">📚 중1 [${q.subject}] 상식 (${idx + 1}/${need})</span>
              <span class="text-xs font-black text-amber-300">${lvTag}</span>
            </div>
            <h3 class="text-base font-black text-white leading-snug">${q.q}</h3>
            <div class="space-y-2">
              ${q.choices.map((ch, cIdx) => `
                <button data-i="${cIdx}" class="cpq-opt w-full text-left px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-sm font-bold text-white active:scale-98">
                  <span class="inline-block w-6 text-sky-300 font-black">${cIdx + 1}.</span> ${ch}
                </button>
              `).join('')}
            </div>
            <div id="cpq-fb" class="hidden text-center text-xs font-black"></div>
            <button id="m-close" class="w-full py-2 text-xs text-slate-400">포기하고 나가기</button>
          </div>
        `);
        $('m-close').onclick = callbacks.onCancel;
        document.querySelectorAll('.cpq-opt').forEach((b) => {
          b.onclick = () => {
            if (Number(b.dataset.i) === q.answer) {
              playTone([587, 880], 0.1);
              idx += 1;
              if (idx >= need) {
                callbacks.closeModal();
                callbacks.onWin(`중1 7교과 상식 퀴즈 ${need}문제 완벽 통과!`);
              } else {
                renderQ();
              }
            } else {
              playTone([200, 140], 0.14, 'sawtooth');
              doVibrate(45);
              b.classList.add('border-rose-500', 'bg-rose-950/60');
              const fb = $('cpq-fb');
              fb.textContent = '❌ 틀렸습니다! 다시 생각해 보고 골라보세요.';
              fb.className = 'text-center text-xs font-black text-rose-300';
            }
          };
        });
      }
      renderQ();
      return;
    }

    // 2) 🔢 IQ 수학 사칙연산 암호 (Lv.1 3자리 ~ Lv.5 6자리)
    if (missionId === 'cp_math') {
      const list = CFG.mathCipherPool[lv] || CFG.mathCipherPool[2];
      const item = list[Math.floor(Math.random() * list.length)];
      const expected = String(item.answer);
      const digits = expected.length;
      let typed = '', showHint = false, errMsg = '';

      function renderMath() {
        const slots = Array.from({ length: digits }, (_, i) => {
          const ch = typed[i] || '';
          return `<div class="w-10 h-11 rounded-xl border-2 flex items-center justify-center text-xl font-mono font-black ${ch ? 'bg-amber-400/20 border-amber-400 text-amber-200' : 'bg-slate-950 border-slate-700 text-slate-600'}">${ch || '·'}</div>`;
        }).join('');
        callbacks.showModal(`
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-black">🔢 ${item.title}</span>
              <span class="text-xs font-black text-sky-300">${lvTag}</span>
            </div>
            <div class="p-3 rounded-2xl bg-slate-950 border border-amber-400/40 space-y-1 text-center font-mono">
              ${item.examples.map((ex) => `<div class="text-sm font-black text-sky-200">${ex}</div>`).join('')}
              <div class="pt-1.5 mt-1 border-t border-slate-800 text-base font-black text-amber-300">${item.prompt}</div>
            </div>
            <div class="flex items-center justify-center gap-1.5">${slots}</div>
            ${errMsg ? `<div class="text-center text-xs font-black text-rose-300">${errMsg}</div>` : ''}
            ${showHint ? `<div class="p-2.5 rounded-xl bg-sky-500/15 border border-sky-400/40 text-xs text-sky-200">${item.hint}</div>` : ''}
            <div class="grid grid-cols-3 gap-1.5">
              ${['1','2','3','4','5','6','7','8','9','⌫','0','확인'].map((k) => {
                const cls = k === '확인' ? 'bg-emerald-500 text-slate-950' : k === '⌫' ? 'bg-rose-500/25 border border-rose-400/50 text-rose-200' : 'bg-slate-800 border border-slate-600 text-white';
                return `<button data-k="${k}" class="mc-k py-2.5 rounded-xl font-black text-base active:scale-95 ${cls}">${k}</button>`;
              }).join('')}
            </div>
            <div class="flex items-center justify-between">
              <button id="mc-hint" class="text-xs font-bold text-amber-300 underline">💡 규칙 힌트 보기</button>
              <button id="m-close" class="text-xs text-slate-400">포기</button>
            </div>
          </div>
        `, 'border-amber-400/80');
        $('m-close').onclick = callbacks.onCancel;
        $('mc-hint').onclick = () => { showHint = true; renderMath(); };
        document.querySelectorAll('.mc-k').forEach((b) => {
          b.onclick = () => {
            const k = b.dataset.k; errMsg = '';
            if (k === '⌫') { typed = typed.slice(0, -1); renderMath(); }
            else if (k === '확인') {
              if (typed === expected) {
                callbacks.closeModal();
                callbacks.onWin(`IQ ${digits}자리 수학 암호(${expected}) 완벽 해독!`);
              } else {
                playTone([180, 130], 0.14, 'sawtooth');
                errMsg = '❌ 암호가 틀렸습니다! 규칙을 다시 확인해 보세요.';
                typed = ''; renderMath();
              }
            } else if (typed.length < digits) {
              typed += k; playTone([560 + typed.length * 40], 0.04); renderMath();
            }
          };
        });
      }
      renderMath();
      return;
    }

    // 3) 🏃‍♂️ 달리기형 터치 스프린트 (왼발·오른발 교대 연타!)
    if (missionId === 'cp_sprint') {
      const targetSteps = [26, 36, 46, 56, 66][lv - 1];
      let steps = 0, lastFoot = '', timeLeft = 12, ended = false;

      function renderSprint() {
        const pct = Math.min(100, Math.round((steps / targetSteps) * 100));
        callbacks.showModal(`
          <div class="text-center space-y-3.5">
            <div class="flex items-center justify-between text-xs font-black">
              <span class="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300">🏃‍♂️ 달리기 터치 스프린트</span>
              <span class="px-2.5 py-1 rounded-full bg-rose-500/25 text-rose-200 font-mono">⏱️ <span id="sp-t">${timeLeft}</span>s</span>
            </div>
            <h3 class="title-font text-2xl text-white">왼발·오른발 번갈아 전력 질주!</h3>
            <div class="relative w-full h-10 rounded-2xl bg-slate-950 border border-emerald-400/50 overflow-hidden px-3 flex items-center">
              <div id="sp-bar" class="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-sky-500/40 to-emerald-400/60 transition-all duration-75" style="width:${pct}%"></div>
              <div id="sp-runner" class="relative z-10 text-2xl transition-all duration-75" style="margin-left:${Math.min(84, pct)}%">🏃‍♂️</div>
              <div class="ml-auto relative z-10 text-lg">🏁</div>
            </div>
            <div class="text-sm font-black text-amber-300"><span id="sp-cnt">${steps}</span> / ${targetSteps} 걸음</div>
            <div class="grid grid-cols-2 gap-3 pt-1">
              <button id="btn-foot-l" type="button" class="py-6 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xl shadow-lg active:scale-90">🦶 왼발 (L)</button>
              <button id="btn-foot-r" type="button" class="py-6 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xl shadow-lg active:scale-90">오른발 (R) 🦶</button>
            </div>
            <div id="sp-warn" class="text-[11px] font-bold text-slate-400">같은 발을 연속 두 번 누르면 삐끗! 번갈아 누르세요!</div>
            <button id="m-close" class="w-full py-1.5 text-xs text-slate-500">포기</button>
          </div>
        `, 'border-emerald-400');

        const cd = setInterval(() => {
          if (ended) { clearInterval(cd); return; }
          timeLeft -= 1;
          if ($('sp-t')) $('sp-t').textContent = String(Math.max(0, timeLeft));
          if (timeLeft <= 0) {
            ended = true; clearInterval(cd);
            callbacks.closeModal();
            callbacks.onFail(`시간 초과! (${steps}/${targetSteps} 걸음)`);
          }
        }, 1000);

        function tapFoot(side) {
          if (ended) return;
          if (lastFoot === side) {
            playTone([180], 0.06, 'sawtooth');
            if ($('sp-warn')) { $('sp-warn').textContent = '⚠️ 삐끗! 반대 발을 누르세요!'; $('sp-warn').className = 'text-[11px] font-black text-rose-300'; }
            return;
          }
          lastFoot = side;
          steps += 1;
          playTone([side === 'L' ? 520 : 660], 0.04);
          const p = Math.min(100, Math.round((steps / targetSteps) * 100));
          if ($('sp-cnt')) $('sp-cnt').textContent = String(steps);
          if ($('sp-bar')) $('sp-bar').style.width = p + '%';
          if ($('sp-runner')) $('sp-runner').style.marginLeft = Math.min(84, p) + '%';
          if ($('sp-warn')) { $('sp-warn').textContent = '🔥 좋아요! 계속 번갈아 연타!'; $('sp-warn').className = 'text-[11px] font-bold text-emerald-300'; }
          if (steps >= targetSteps) {
            ended = true; clearInterval(cd);
            callbacks.closeModal();
            callbacks.onWin(`달리기 스프린트 ${targetSteps}걸음 완주 성공!`);
          }
        }
        $('btn-foot-l').onpointerdown = (e) => { e.preventDefault(); tapFoot('L'); };
        $('btn-foot-r').onpointerdown = (e) => { e.preventDefault(); tapFoot('R'); };
        $('m-close').onclick = () => { ended = true; clearInterval(cd); callbacks.onCancel(); };
      }
      renderSprint();
      return;
    }

    // 4) 🎵 4레인 리듬 노트 터치 게임 (60fps Canvas!)
    if (missionId === 'cp_rhythm') {
      const targetHits = [7, 10, 13, 16, 20][lv - 1];
      const noteSpeed = [3.6, 4.3, 5.1, 5.9, 6.8][lv - 1];
      const spawnMs = [620, 540, 470, 410, 360][lv - 1];
      let hits = 0, timeLeft = 18, ended = false, rafId = null;
      const laneColors = ['#38bdf8', '#34d399', '#facc15', '#f472b6'];
      const notes = [];
      const flashes = [];

      const env = openCanvasStage({
        badge: `🎵 RHYTHM Lv.${lv}`,
        subLabel: lvTag,
        title: '4레인 네온 리듬 터치',
        statText: `HIT 0 / ${targetHits}`,
        hint: '노트가 아래 빛나는 판정선에 닿을 때 해당 레인 버튼을 터치!',
        showTimer: true, timerInit: timeLeft
      });

      const ctrl = $('arx-custom-controls');
      ctrl.classList.remove('hidden');
      ctrl.innerHTML = `<div class="grid grid-cols-4 gap-2 max-w-md mx-auto">
        ${['D', 'F', 'J', 'K'].map((_, i) => `
          <button data-lane="${i}" class="rhy-btn py-5 rounded-2xl border-2 font-black text-lg text-white active:scale-90 shadow-lg" style="background:${laneColors[i]}33; border-color:${laneColors[i]}">●</button>
        `).join('')}
      </div>`;

      function getHitY() { return env.size.h - 155; }

      function hitLane(lane) {
        if (ended) return;
        const hy = getHitY();
        let bestIdx = -1, bestDist = 72;
        notes.forEach((n, idx) => {
          if (n.lane === lane) {
            const d = Math.abs(n.y - hy);
            if (d < bestDist) { bestDist = d; bestIdx = idx; }
          }
        });
        if (bestIdx !== -1) {
          notes.splice(bestIdx, 1);
          hits += 1;
          playTone([440 + lane * 110, 880 + lane * 110], 0.07);
          doVibrate(16);
          flashes.push({ lane, color: laneColors[lane], alpha: 1, text: bestDist < 28 ? 'PERFECT!' : 'GOOD!' });
          $('arx-stat-box').textContent = `HIT ${hits} / ${targetHits}`;
          if (hits >= targetHits) finish(true);
        } else {
          playTone([170], 0.06, 'sawtooth');
          flashes.push({ lane, color: '#f43f5e', alpha: 0.7, text: 'MISS' });
        }
      }

      ctrl.querySelectorAll('.rhy-btn').forEach((b) => {
        b.addEventListener('pointerdown', (e) => { e.preventDefault(); hitLane(Number(b.dataset.lane)); });
      });

      const spawner = setInterval(() => {
        if (ended) return;
        notes.push({ lane: Math.floor(Math.random() * 4), y: 80 });
      }, spawnMs);

      const cd = setInterval(() => {
        if (ended) return;
        timeLeft -= 1;
        $('arx-timer-box').textContent = `${Math.max(0, timeLeft)}s`;
        if (timeLeft <= 0) finish(false);
      }, 1000);

      function cleanup() {
        ended = true; clearInterval(spawner); clearInterval(cd);
        if (rafId) cancelAnimationFrame(rafId);
        env.close();
      }
      function finish(won) {
        if (ended) return;
        cleanup();
        if (won) callbacks.onWin(`4레인 AR 리듬 게임 ${targetHits}히트 클리어!`);
        else callbacks.onFail(`리듬 시간 초과! (${hits}/${targetHits})`);
      }
      $('arx-exit-btn').onclick = () => { cleanup(); callbacks.onCancel(); };

      function frame() {
        if (ended) return;
        rafId = requestAnimationFrame(frame);
        const ctx = env.ctx, w = env.size.w, h = env.size.h;
        ctx.clearRect(0, 0, w, h);
        const boardW = Math.min(420, w - 24);
        const left = (w - boardW) / 2;
        const laneW = boardW / 4;
        const hy = getHitY();

        // 반투명 레인 트랙
        ctx.fillStyle = 'rgba(2,6,23,0.68)';
        ctx.fillRect(left, 74, boardW, hy - 54);
        for (let i = 0; i <= 4; i++) {
          ctx.strokeStyle = 'rgba(148,163,184,0.25)';
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(left + i * laneW, 74); ctx.lineTo(left + i * laneW, hy + 20); ctx.stroke();
        }
        // 판정선
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#fde047'; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.moveTo(left, hy); ctx.lineTo(left + boardW, hy); ctx.stroke();
        ctx.shadowBlur = 0;

        // 노트 이동 & 렌더
        for (let i = notes.length - 1; i >= 0; i--) {
          const n = notes[i];
          n.y += noteSpeed;
          if (n.y > hy + 70) { notes.splice(i, 1); continue; }
          const nx = left + n.lane * laneW + 8;
          ctx.fillStyle = laneColors[n.lane];
          ctx.shadowColor = laneColors[n.lane]; ctx.shadowBlur = 12;
          ctx.fillRect(nx, n.y - 10, laneW - 16, 20);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(nx + 4, n.y - 4, laneW - 24, 8);
          ctx.shadowBlur = 0;
        }
        // 판정 플래시
        for (let i = flashes.length - 1; i >= 0; i--) {
          const f = flashes[i];
          f.alpha -= 0.05;
          if (f.alpha <= 0) { flashes.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = f.alpha;
          ctx.fillStyle = f.color;
          ctx.font = '900 15px "Noto Sans KR", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(f.text, left + (f.lane + 0.5) * laneW, hy - 22 - (1 - f.alpha) * 24);
          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(frame);
      return;
    }

    // 5) 🔭 AR 다중 궤도 타이밍 락온 (Lv.1 2겹 ~ Lv.5 4겹 고속)
    if (missionId === 'cp_timing') {
      const ringCount = lv <= 2 ? 2 : lv <= 4 ? 3 : 4;
      const baseSpeed = 0.032 + lv * 0.008;
      const gateHalf = Math.max(0.24, 0.44 - lv * 0.04);
      const rings = Array.from({ length: ringCount }, (_, i) => ({
        r: 126 - i * 26, speed: baseSpeed + i * 0.012,
        gateCenter: -Math.PI / 2 + i * 1.6, gateHalf, locked: false, dir: i % 2 === 0 ? 1 : -1
      }));
      let activeIdx = 0, pulseAngle = Math.PI, trail = [], flashCol = null, flashA = 0, ended = false, rafId = null;

      const env = openCanvasStage({
        badge: `🔭 ORBIT SYNC Lv.${lv}`, subLabel: lvTag, title: 'AR 다중 궤도 정밀 락온',
        statText: `잠금 0 / ${ringCount}`, hint: '빛 구슬이 초록 게이트를 지날 때 정확히 탭하세요!',
        showTimer: false, actionLabel: '🔭 지금 궤도 동기화 락온!'
      });

      function diffAng(a, b) {
        let d = (a - b) % (Math.PI * 2);
        if (d > Math.PI) d -= Math.PI * 2;
        if (d < -Math.PI) d += Math.PI * 2;
        return Math.abs(d);
      }

      function tryLock() {
        if (ended) return;
        const r = rings[activeIdx];
        if (diffAng(pulseAngle, r.gateCenter) <= r.gateHalf + 0.06) {
          r.locked = true; activeIdx += 1; trail = [];
          flashCol = '#34d399'; flashA = 0.6;
          playTone([659 + activeIdx * 160, 1046 + activeIdx * 160], 0.1);
          doVibrate(25);
          $('arx-stat-box').textContent = `잠금 ${activeIdx} / ${ringCount}`;
          if (activeIdx >= ringCount) {
            cleanup();
            callbacks.onWin(`AR ${ringCount}겹 궤도 동기화 완벽 성공!`);
          }
        } else {
          playTone([180], 0.1, 'sawtooth');
          flashCol = '#f43f5e'; flashA = 0.5;
        }
      }

      function cleanup() {
        ended = true; env.canvas.removeEventListener('pointerdown', tryLock);
        if (rafId) cancelAnimationFrame(rafId); env.close();
      }
      env.canvas.addEventListener('pointerdown', tryLock);
      $('arx-action-btn').onclick = tryLock;
      $('arx-exit-btn').onclick = () => { cleanup(); callbacks.onCancel(); };

      function frame() {
        if (ended) return;
        rafId = requestAnimationFrame(frame);
        const ctx = env.ctx, w = env.size.w, h = env.size.h, cx = w / 2, cy = h / 2 - 15;
        ctx.clearRect(0, 0, w, h);
        drawHudCorners(ctx, w, h, '#34d399');

        rings.forEach((ring, idx) => {
          const isAct = idx === activeIdx;
          ctx.save();
          ctx.beginPath(); ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
          ctx.strokeStyle = ring.locked ? '#34d399' : isAct ? 'rgba(148,163,184,0.6)' : 'rgba(148,163,184,0.22)';
          ctx.lineWidth = ring.locked ? 5 : (isAct ? 4 : 2); ctx.stroke();
          if (isAct) {
            ctx.beginPath(); ctx.arc(cx, cy, ring.r, ring.gateCenter - ring.gateHalf, ring.gateCenter + ring.gateHalf);
            ctx.strokeStyle = '#34d399'; ctx.lineWidth = 11; ctx.lineCap = 'round';
            ctx.shadowColor = '#34d399'; ctx.shadowBlur = 16; ctx.stroke();
          }
          ctx.restore();
        });

        if (activeIdx < ringCount) {
          const cur = rings[activeIdx];
          pulseAngle += cur.speed * cur.dir;
          const px = cx + Math.cos(pulseAngle) * cur.r, py = cy + Math.sin(pulseAngle) * cur.r;
          trail.push({ x: px, y: py }); if (trail.length > 12) trail.shift();
          trail.forEach((pt, idx) => {
            ctx.fillStyle = `rgba(253,224,71,${((idx + 1) / trail.length) * 0.65})`;
            ctx.beginPath(); ctx.arc(pt.x, pt.y, 4 + ((idx + 1) / trail.length) * 5, 0, Math.PI * 2); ctx.fill();
          });
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(px, py, 8.5, 0, Math.PI * 2); ctx.fill();
        }
        if (flashA > 0.02) {
          ctx.save(); ctx.globalAlpha = flashA; ctx.strokeStyle = flashCol; ctx.lineWidth = 10;
          ctx.beginPath(); ctx.arc(cx, cy, 144, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
          flashA *= 0.85;
        }
      }
      rafId = requestAnimationFrame(frame);
      return;
    }

    // 6) 🎯 AR 홀로그램 드론 슈팅 (60fps Canvas!)
    if (missionId === 'cp_shoot') {
      const targetKills = [5, 7, 8, 10, 12][lv - 1];
      const spdMul = 0.85 + lv * 0.22;
      let kills = 0, timeLeft = 18, ended = false, rafId = null;
      const drones = [], lasers = [], particles = [];

      const env = openCanvasStage({
        badge: `🎯 AR SHOOTING Lv.${lv}`, subLabel: lvTag, title: 'AR 홀로그램 드론 요격',
        statText: `격파 0 / ${targetKills}`, hint: '하늘색 에너지 드론을 터치해 레이저 요격! 붉은 드론(✕) 주의!',
        showTimer: true, timerInit: timeLeft
      });

      function spawn(forceGood) {
        const w = env.size.w, h = env.size.h;
        const isBad = !forceGood && Math.random() < (0.18 + lv * 0.03);
        const r = isBad ? 27 : 34;
        const a = Math.random() * Math.PI * 2;
        const spd = (1.3 + Math.random() * 1.1) * spdMul;
        drones.push({
          x: 45 + Math.random() * Math.max(80, w - 90),
          y: 120 + Math.random() * Math.max(120, h - 270),
          r, isBad, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, rot: 0, born: performance.now(), life: 6000
        });
      }
      for (let i = 0; i < 3; i++) spawn(true);
      spawn(false);

      function onTap(e) {
        if (ended) return;
        const rect = env.canvas.getBoundingClientRect();
        const px = e.clientX - rect.left, py = e.clientY - rect.top;
        lasers.push({ x1: 20, y1: env.size.h - 20, x2: px, y2: py, a: 1 });
        lasers.push({ x1: env.size.w - 20, y1: env.size.h - 20, x2: px, y2: py, a: 1 });
        playLaserSfx();

        for (let i = drones.length - 1; i >= 0; i--) {
          const d = drones[i];
          if (Math.hypot(px - d.x, py - d.y) <= d.r + 18) {
            drones.splice(i, 1);
            const col = d.isBad ? '#f43f5e' : '#22d3ee';
            for (let k = 0; k < 16; k++) {
              const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 4.5;
              particles.push({ x: d.x, y: d.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, col, a: 1 });
            }
            if (d.isBad) { kills = Math.max(0, kills - 1); playTone([160, 110], 0.14, 'sawtooth'); }
            else { kills += 1; playExplosionSfx(); doVibrate(22); }
            $('arx-stat-box').textContent = `격파 ${kills} / ${targetKills}`;
            if (kills >= targetKills) finish(true);
            else if (drones.filter((x) => !x.isBad).length < 3) spawn(true);
            break;
          }
        }
      }

      const spawner = setInterval(() => { if (!ended && drones.length < 6) spawn(drones.filter((x) => !x.isBad).length < 2); }, 900);
      const cd = setInterval(() => {
        if (ended) return;
        timeLeft -= 1; $('arx-timer-box').textContent = `${Math.max(0, timeLeft)}s`;
        if (timeLeft <= 0) finish(false);
      }, 1000);

      function cleanup() {
        ended = true; clearInterval(spawner); clearInterval(cd);
        env.canvas.removeEventListener('pointerdown', onTap);
        if (rafId) cancelAnimationFrame(rafId); env.close();
      }
      function finish(won) {
        if (ended) return; cleanup();
        if (won) callbacks.onWin(`AR 홀로그램 드론 ${targetKills}기 완벽 요격!`);
        else callbacks.onFail(`드론 슈팅 시간 초과! (${kills}/${targetKills})`);
      }
      env.canvas.addEventListener('pointerdown', onTap);
      $('arx-exit-btn').onclick = () => { cleanup(); callbacks.onCancel(); };

      function frame(now) {
        if (ended) return;
        rafId = requestAnimationFrame(frame);
        const ctx = env.ctx, w = env.size.w, h = env.size.h;
        ctx.clearRect(0, 0, w, h);
        drawHudCorners(ctx, w, h, '#22d3ee');

        for (let i = drones.length - 1; i >= 0; i--) {
          const d = drones[i];
          if (now - d.born > d.life) { drones.splice(i, 1); continue; }
          d.x += d.vx; d.y += d.vy; d.rot += 0.03;
          if (d.x < d.r + 12 || d.x > w - d.r - 12) d.vx *= -1;
          if (d.y < 105 + d.r || d.y > h - 130 - d.r) d.vy *= -1;
          const col = d.isBad ? '#f43f5e' : '#22d3ee';
          ctx.save();
          ctx.strokeStyle = col; ctx.fillStyle = d.isBad ? 'rgba(244,63,94,0.3)' : 'rgba(34,211,238,0.28)';
          ctx.lineWidth = 3; ctx.shadowColor = col; ctx.shadowBlur = 14;
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const ang = d.rot + (Math.PI / 3) * s;
            const hx = d.x + Math.cos(ang) * d.r, hy = d.y + Math.sin(ang) * d.r;
            if (s === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.shadowBlur = 0; ctx.fillStyle = d.isBad ? '#fecdd3' : '#fde047';
          ctx.font = '900 22px "Noto Sans KR", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(d.isBad ? '✕' : '⚡', d.x, d.y + 1);
          ctx.restore();
        }
        for (let i = lasers.length - 1; i >= 0; i--) {
          const l = lasers[i]; l.a -= 0.12; if (l.a <= 0) { lasers.splice(i, 1); continue; }
          ctx.save(); ctx.globalAlpha = l.a; ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 6 * l.a;
          ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke(); ctx.restore();
        }
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]; p.x += p.vx; p.y += p.vy; p.a -= 0.045;
          if (p.a <= 0) { particles.splice(i, 1); continue; }
          ctx.save(); ctx.globalAlpha = p.a; ctx.fillStyle = p.col;
          ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      }
      rafId = requestAnimationFrame(frame);
      return;
    }

    // 7) 🫧 AR 자음 버블 파밍 (폭탄 피하기)
    if (missionId === 'cp_bubble') {
      const targetScore = [6, 8, 10, 13, 16][lv - 1];
      let score = 0, timeLeft = 14, ended = false;
      const overlay = $('ar-touch-game'), arena = $('tg-arena');
      overlay.classList.remove('hidden'); arena.innerHTML = '';
      $('tg-title').textContent = `${lvTag} · 🫧 AR 버블 파밍`;
      $('tg-letter').textContent = `목표 ${targetScore}점`;
      $('tg-score').textContent = '0'; $('tg-time').textContent = String(timeLeft);

      function spawnB() {
        if (ended) return;
        const b = document.createElement('button'); b.type = 'button';
        const isGood = Math.random() < (0.72 - lv * 0.04);
        const size = isGood ? 66 : 60;
        b.className = 'ar-bubble shadow-2xl border-2';
        b.style.width = size + 'px'; b.style.height = size + 'px';
        b.style.left = (10 + Math.random() * Math.max(40, arena.clientWidth - size - 20)) + 'px';
        b.style.top = (10 + Math.random() * Math.max(40, arena.clientHeight - size - 20)) + 'px';
        if (isGood) {
          b.style.background = `radial-gradient(circle at 30% 30%, #fef08a, ${loc.color})`;
          b.style.borderColor = '#fff'; b.style.color = '#0f172a'; b.style.fontSize = '24px';
          b.textContent = CFG.frequentConsonants[Math.floor(Math.random() * CFG.frequentConsonants.length)];
        } else {
          b.style.background = 'radial-gradient(circle at 30% 30%, #f43f5e, #7f1d1d)';
          b.style.borderColor = '#fca5a5'; b.style.fontSize = '26px'; b.textContent = '💣';
        }
        let gone = false;
        const rem = () => { if (!gone) { gone = true; b.remove(); } };
        b.onpointerdown = (e) => {
          e.preventDefault();
          if (isGood) { score += 1; playTone([880, 1174], 0.06); }
          else { score = Math.max(0, score - 2); playTone([160, 110], 0.14, 'sawtooth'); }
          $('tg-score').textContent = String(score);
          rem();
          if (score >= targetScore) finish(true);
        };
        arena.appendChild(b);
        setTimeout(rem, 1550 - lv * 100);
      }

      const sp = setInterval(() => { spawnB(); if (Math.random() < 0.5) spawnB(); }, 430);
      const cd = setInterval(() => {
        if (ended) return;
        timeLeft -= 1; $('tg-time').textContent = String(Math.max(0, timeLeft));
        if (timeLeft <= 0) finish(score >= targetScore);
      }, 1000);

      const exitBtn = $('tg-exit-btn');
      if (exitBtn) {
        exitBtn.onclick = () => {
          if (ended) return;
          ended = true; clearInterval(sp); clearInterval(cd);
          arena.innerHTML = ''; overlay.classList.add('hidden');
          callbacks.onCancel();
        };
      }

      function finish(won) {
        if (ended) return; ended = true;
        clearInterval(sp); clearInterval(cd);
        arena.innerHTML = ''; overlay.classList.add('hidden');
        if (won) callbacks.onWin(`AR 버블 파밍 ${score}점 달성!`);
        else callbacks.onFail(`버블 파밍 점수 부족 (${score}/${targetScore}점)`);
      }
      return;
    }

    // 8) ⚡ AR 플라즈마 코어 흔들기/연타 오버차지
    if (missionId === 'cp_shake') {
      const target = [12, 16, 20, 24, 28][lv - 1];
      let hits = 0, lastShake = 0, timeLeft = 12, ended = false, rafId = null, pulse = 0, t = 0;
      const env = openCanvasStage({
        badge: `⚡ PLASMA CORE Lv.${lv}`, subLabel: lvTag, title: 'AR 플라즈마 코어 오버차지',
        statText: '충전 0%', hint: '스마트폰을 힘차게 흔들거나 코어를 빠르게 연타해 100% 충전!',
        showTimer: true, timerInit: timeLeft, actionLabel: '⚡ 흔들기 / 연타 충전!'
      });

      function addHit() {
        if (ended) return;
        hits += 1; pulse = 1;
        const pct = Math.min(100, Math.round((hits / target) * 100));
        $('arx-stat-box').textContent = `충전 ${pct}%`;
        playTone([340 + pct * 6], 0.05); doVibrate(14);
        if (hits >= target) finish(true);
      }
      function onMotion(e) {
        const a = e.accelerationIncludingGravity;
        if (!a) return;
        if (Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0) > 25 && Date.now() - lastShake > 140) {
          lastShake = Date.now(); addHit();
        }
      }
      const cd = setInterval(() => {
        if (ended) return;
        timeLeft -= 1; $('arx-timer-box').textContent = `${Math.max(0, timeLeft)}s`;
        if (timeLeft <= 0) finish(false);
      }, 1000);

      function cleanup() {
        ended = true; clearInterval(cd);
        window.removeEventListener('devicemotion', onMotion);
        env.canvas.removeEventListener('pointerdown', addHit);
        if (rafId) cancelAnimationFrame(rafId); env.close();
      }
      function finish(won) {
        if (ended) return; cleanup();
        if (won) callbacks.onWin('AR 플라즈마 코어 100% 오버차지 완료!');
        else callbacks.onFail('충전 시간 초과! 조금만 더 빠르게 흔들어 보세요.');
      }

      window.addEventListener('devicemotion', onMotion);
      env.canvas.addEventListener('pointerdown', addHit);
      $('arx-action-btn').onclick = addHit;
      $('arx-exit-btn').onclick = () => { cleanup(); callbacks.onCancel(); };

      function frame() {
        if (ended) return;
        rafId = requestAnimationFrame(frame);
        t += 0.04; pulse *= 0.85;
        const ctx = env.ctx, w = env.size.w, h = env.size.h, cx = w / 2, cy = h / 2 - 15;
        const ratio = Math.min(1, hits / target);
        const col = ratio >= 0.75 ? '#fde047' : ratio >= 0.4 ? '#34d399' : '#38bdf8';
        ctx.clearRect(0, 0, w, h);
        drawHudCorners(ctx, w, h, col);
        [110, 86].forEach((r, i) => {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * (i === 0 ? 1 : -1.5) * (1 + ratio * 2));
          ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.setLineDash([36, 18]);
          ctx.beginPath(); ctx.arc(0, 0, r + pulse * 10, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        });
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(cx, cy, 126, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio); ctx.stroke();
        const cr = 46 + ratio * 18 + pulse * 12;
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, cr);
        g.addColorStop(0, '#fff'); g.addColorStop(0.5, col); g.addColorStop(1, 'rgba(15,23,42,0.1)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.font = '900 22px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`${Math.round(ratio * 100)}%`, cx, cy);
      }
      rafId = requestAnimationFrame(frame);
      return;
    }

    // 9) 🧠 AR 사이버 패턴 기억 터치 (3×3 사이먼 게임)
    if (missionId === 'cp_memory') {
      const seqLen = [3, 4, 4, 5, 6][lv - 1];
      const seq = Array.from({ length: seqLen }, () => Math.floor(Math.random() * 9));
      let userIdx = 0, showing = true, activeCell = -1, cancelled = false;
      let playTimer = null, flashTimer = null;

      function cancelMemory() {
        cancelled = true;
        if (playTimer) { clearInterval(playTimer); playTimer = null; }
        if (flashTimer) { clearTimeout(flashTimer); flashTimer = null; }
      }

      function renderGrid(statusMsg) {
        if (cancelled) return;
        callbacks.showModal(`
          <div class="text-center space-y-3">
            <div class="flex items-center justify-between text-xs font-black">
              <span class="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300">🧠 AR 패턴 기억 (${seqLen}칸)</span>
              <span class="text-amber-300">${lvTag}</span>
            </div>
            <div id="mem-msg" class="text-sm font-black ${showing ? 'text-amber-300' : 'text-emerald-300'}">${statusMsg}</div>
            <div class="grid grid-cols-3 gap-2.5 max-w-[260px] mx-auto py-1">
              ${Array.from({ length: 9 }, (_, i) => `
                <button data-c="${i}" ${showing ? 'disabled' : ''} class="mem-cell h-20 rounded-2xl border-2 text-xl font-black transition ${activeCell === i ? 'bg-amber-400 border-white text-slate-950 scale-95 shadow-[0_0_24px_#facc15]' : 'bg-slate-800 border-slate-600 text-slate-400 active:scale-95'}">
                  ${activeCell === i ? '⚡' : (i + 1)}
                </button>
              `).join('')}
            </div>
            <button id="m-close" class="w-full py-2 text-xs text-slate-400">포기</button>
          </div>
        `, 'border-purple-400');
        $('m-close').onclick = () => { cancelMemory(); callbacks.onCancel(); };
        if (!showing) {
          document.querySelectorAll('.mem-cell').forEach((b) => {
            b.onclick = () => {
              if (cancelled) return;
              const pick = Number(b.dataset.c);
              if (pick === seq[userIdx]) {
                playTone([520 + userIdx * 90], 0.08);
                activeCell = pick;
                userIdx += 1;
                if (userIdx >= seqLen) {
                  cancelMemory();
                  callbacks.closeModal();
                  callbacks.onWin(`사이버 패턴 ${seqLen}단계 완벽 암기 성공!`);
                } else {
                  renderGrid(`✅ 좋아요! (${userIdx}/${seqLen}) 다음 칸을 누르세요!`);
                  flashTimer = setTimeout(() => { if (!cancelled) { activeCell = -1; renderGrid(`순서대로 터치! (${userIdx}/${seqLen})`); } }, 180);
                }
              } else {
                cancelMemory();
                playTone([180, 130], 0.16, 'sawtooth');
                callbacks.closeModal();
                callbacks.onFail('패턴 순서가 틀렸습니다! 다시 도전해 보세요.');
              }
            };
          });
        }
      }

      // 시퀀스 순차 점등 재생
      let step = 0;
      renderGrid('👀 반짝이는 순서를 잘 기억하세요!');
      playTimer = setInterval(() => {
        if (cancelled) { cancelMemory(); return; }
        if (step >= seqLen) {
          clearInterval(playTimer); playTimer = null;
          activeCell = -1; showing = false;
          renderGrid('👆 지금 기억한 순서대로 터치하세요!');
          return;
        }
        activeCell = seq[step];
        playTone([440 + seq[step] * 55], 0.12);
        renderGrid(`👀 패턴 재생 중... (${step + 1}/${seqLen})`);
        flashTimer = setTimeout(() => { if (!cancelled && showing) { activeCell = -1; renderGrid(`👀 패턴 재생 중... (${step}/${seqLen})`); } }, 420);
        step += 1;
      }, 680);
      return;
    }

    // 10) 🎨 스트룹 색깔 함정 터치 (글자 뜻이 아닌 "글자 색깔" 버튼 연속 터치!)
    const targetStreak = [4, 5, 6, 8, 10][lv - 1];
    const palette = [
      { name: '빨강', hex: '#ef4444' },
      { name: '파랑', hex: '#3b82f6' },
      { name: '초록', hex: '#10b981' },
      { name: '노랑', hex: '#eab308' }
    ];
    let streak = 0, timeLeft = 18, ended = false;
    let curWordIdx = 0, curColorIdx = 1;

    function nextStroop() {
      curWordIdx = Math.floor(Math.random() * 4);
      curColorIdx = (curWordIdx + 1 + Math.floor(Math.random() * 3)) % 4;
    }
    nextStroop();

    const stTimer = setInterval(() => {
      if (ended) { clearInterval(stTimer); return; }
      timeLeft -= 1;
      if ($('st-t')) $('st-t').textContent = String(Math.max(0, timeLeft));
      if (timeLeft <= 0) { ended = true; clearInterval(stTimer); callbacks.closeModal(); callbacks.onFail(`시간 초과! (${streak}/${targetStreak})`); }
    }, 1000);

    function renderStroop() {
      callbacks.showModal(`
        <div class="text-center space-y-3.5">
          <div class="flex items-center justify-between text-xs font-black">
            <span class="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300">🎨 스트룹 색깔 함정 (${streak}/${targetStreak})</span>
            <span class="px-2.5 py-1 rounded-full bg-rose-500/25 text-rose-200 font-mono">⏱️ <span id="st-t">${timeLeft}</span>s</span>
          </div>
          <p class="text-xs font-bold text-amber-200">글자 뜻에 속지 말고 <strong>"글자 색깔"</strong>을 누르세요!</p>
          <div class="py-6 rounded-2xl bg-slate-950 border border-slate-700 title-font text-5xl" style="color:${palette[curColorIdx].hex}">
            ${palette[curWordIdx].name}
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            ${palette.map((p, i) => `
              <button data-c="${i}" class="st-btn py-3.5 rounded-2xl font-black text-base text-white border-2 active:scale-95" style="background:${p.hex}cc; border-color:#ffffff44">
                ${p.name}
              </button>
            `).join('')}
          </div>
          <button id="m-close" class="w-full py-1.5 text-xs text-slate-400">포기</button>
        </div>
      `, 'border-pink-400');
      $('m-close').onclick = () => { ended = true; clearInterval(stTimer); callbacks.onCancel(); };
      document.querySelectorAll('.st-btn').forEach((b) => {
        b.onclick = () => {
          if (ended) return;
          if (Number(b.dataset.c) === curColorIdx) {
            streak += 1; playTone([620 + streak * 50], 0.06);
            if (streak >= targetStreak) {
              ended = true; clearInterval(stTimer);
              callbacks.closeModal();
              callbacks.onWin(`스트룹 색깔 함정 ${targetStreak}연속 돌파!`);
            } else { nextStroop(); renderStroop(); }
          } else {
            streak = Math.max(0, streak - 1);
            playTone([180, 120], 0.14, 'sawtooth');
            nextStroop(); renderStroop();
          }
        };
      });
    }
    renderStroop();
  }

  // =========================================================================
  // ⚔️ 조 vs 조 만남 대결 — 5종 랜덤 배틀 맵 실행기!
  //   - pvp_person / pvp_slang / pvp_nonsense (1:1 대표 3문제 스피드 퀴즈)
  //   - coop_sprint (조원 전원 15초 양발 달리기 합산 대결)
  //   - coop_boss   (조원 전원 15초 60fps AR 보스 몬스터 레이드!)
  //   onFinishScore(finalScore) 콜백으로 서버(또는 테스트 시뮬레이터)에 점수 제출!
  // =========================================================================
  function runBattleMap(battle, myTeamId, callbacks) {
    const CFG = window.SEONGMUN_CONFIG;
    const isTeamA = battle.teamA === myTeamId;
    const oppName = isTeamA ? battle.teamBName : battle.teamAName;

    // -----------------------------------------------------------------------
    // A) 1:1 스피드 퀴즈 3종 (인물 사진 / 신조어 / 넌센스 — 가족게임 PPT 문제 풀!)
    // -----------------------------------------------------------------------
    if (battle.mode === '1v1') {
      const cat = battle.mapId === 'pvp_person' ? 'person' : battle.mapId === 'pvp_slang' ? 'slang' : 'nonsense';
      const questions = seededPick(CFG.battleQuizzes[cat] || CFG.battleQuizzes.nonsense, 3, battle.seed);
      let qIdx = 0, correctCount = 0, timeLeft = battle.durationSec || 25, ended = false;

      const timer = setInterval(() => {
        if (ended) { clearInterval(timer); return; }
        timeLeft -= 1;
        if ($('bt-q-t')) $('bt-q-t').textContent = String(Math.max(0, timeLeft));
        if (timeLeft <= 0) finishQuiz();
      }, 1000);

      function finishQuiz() {
        if (ended) return;
        ended = true; clearInterval(timer);
        const totalScore = correctCount * 100 + Math.max(0, timeLeft) * 5;
        callbacks.closeModal();
        callbacks.onFinishScore(totalScore, `정답 ${correctCount}/3 · 잔여 ${timeLeft}초 (총 ${totalScore}점)`);
      }

      function renderBattleQ() {
        const q = questions[qIdx];
        callbacks.showModal(`
          <div class="space-y-3">
            <div class="flex items-center justify-between text-xs font-black">
              <span class="px-2.5 py-1 rounded-full bg-rose-500/25 border border-rose-400 text-rose-200">⚔️ vs ${oppName}</span>
              <span class="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 font-mono">⏱️ <span id="bt-q-t">${timeLeft}</span>s</span>
            </div>
            <div class="text-center">
              <div class="text-xs font-black text-sky-300">${battle.mapName} · 문제 ${qIdx + 1} / 3</div>
              ${q.img ? `<div class="my-2 flex justify-center"><img src="${q.img}" alt="인물퀴즈" class="h-44 max-w-full rounded-2xl object-contain border-2 border-amber-400 bg-white shadow-lg" /></div>` : ''}
              <h3 class="text-base font-black text-white mt-1 leading-snug">${q.q}</h3>
            </div>
            <div class="space-y-2">
              ${q.choices.map((ch, i) => `
                <button data-i="${i}" class="btq-opt w-full text-left px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-sm font-bold text-white active:scale-95">
                  <span class="inline-block w-6 text-amber-300 font-black">${i + 1}.</span> ${ch}
                </button>
              `).join('')}
            </div>
          </div>
        `, 'border-rose-500');

        document.querySelectorAll('.btq-opt').forEach((b) => {
          b.onclick = () => {
            if (ended) return;
            if (Number(b.dataset.i) === q.answer) {
              correctCount += 1;
              playTone([659, 987], 0.08);
              doVibrate(20);
            } else {
              playTone([180, 120], 0.12, 'sawtooth');
              doVibrate(40);
            }
            qIdx += 1;
            if (qIdx >= questions.length) finishQuiz();
            else renderBattleQ();
          };
        });
      }
      renderBattleQ();
      return;
    }

    // -----------------------------------------------------------------------
    // B) 🤝 협동 터치 달리기 대결 (조원 전원 긴급 소집 · 15초 양발 교대 연타!)
    // -----------------------------------------------------------------------
    if (battle.mapId === 'coop_sprint') {
      let steps = 0, lastFoot = '', timeLeft = battle.durationSec || 15, ended = false;
      callbacks.showModal(`
        <div class="text-center space-y-3">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500 text-white text-xs font-black animate-pulse">
            🚨 조원 전원 협동 배틀! vs ${oppName}
          </div>
          <h3 class="title-font text-2xl text-amber-300">🏃‍♂️ 협동 터치 달리기 대결!</h3>
          <p class="text-xs text-slate-200">승리 시 상대 조 알파벳 <strong>3개 뺏기 (조커 있으면 무조건 1개 포함!)</strong><br>15초 동안 양발을 번갈아 미친 듯이 연타해 조원을 도우세요!</p>
          <div class="flex items-center justify-center gap-4 py-1">
            <div class="px-4 py-2 rounded-2xl bg-slate-950 border border-emerald-400">
              <div class="text-[10px] text-emerald-300 font-bold">내 기여 거리</div>
              <div id="cs-score" class="text-3xl font-mono font-black text-white">0m</div>
            </div>
            <div class="px-4 py-2 rounded-2xl bg-rose-950/80 border border-rose-400">
              <div class="text-[10px] text-rose-200 font-bold">남은 시간</div>
              <div id="cs-time" class="text-3xl font-mono font-black text-amber-300">${timeLeft}s</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <button id="cs-l" type="button" class="py-7 rounded-2xl bg-sky-500 text-slate-950 font-black text-xl shadow-xl active:scale-90">🦶 왼발 (L)</button>
            <button id="cs-r" type="button" class="py-7 rounded-2xl bg-emerald-400 text-slate-950 font-black text-xl shadow-xl active:scale-90">오른발 (R) 🦶</button>
          </div>
          <div id="cs-tip" class="text-[11px] text-sky-300 font-bold">번갈아 누를수록 초고속 질주!</div>
        </div>
      `, 'border-rose-500');

      const cd = setInterval(() => {
        if (ended) { clearInterval(cd); return; }
        timeLeft -= 1;
        if ($('cs-time')) $('cs-time').textContent = `${Math.max(0, timeLeft)}s`;
        if (timeLeft <= 0) {
          ended = true; clearInterval(cd);
          callbacks.closeModal();
          callbacks.onFinishScore(steps, `협동 달리기 내 기여 ${steps}m 완료!`);
        }
      }, 1000);

      function tap(side) {
        if (ended) return;
        if (lastFoot === side) {
          playTone([170], 0.05, 'sawtooth');
          if ($('cs-tip')) $('cs-tip').textContent = '⚠️ 반대 발을 누르세요!';
          return;
        }
        lastFoot = side; steps += 2;
        playTone([side === 'L' ? 540 : 680], 0.04);
        if ($('cs-score')) $('cs-score').textContent = `${steps}m`;
        if ($('cs-tip')) $('cs-tip').textContent = '🔥 엄청난 속도! 조원들과 합산 중!';
      }
      $('cs-l').onpointerdown = (e) => { e.preventDefault(); tap('L'); };
      $('cs-r').onpointerdown = (e) => { e.preventDefault(); tap('R'); };
      return;
    }

    // -----------------------------------------------------------------------
    // C) 🐉 협동 보스 몬스터 레이드 (60fps 풀스크린 라이브 카메라 AR 보스!)
    // -----------------------------------------------------------------------
    let totalDmg = 0, timeLeft = battle.durationSec || 15, ended = false, rafId = null;
    let bossShake = 0, bossHitFlash = 0, animT = 0;
    const lasers = [], particles = [], dmgTexts = [];

    const env = openCanvasStage({
      badge: `🐉 CO-OP BOSS RAID vs ${oppName}`,
      subLabel: '승리 시 3개 뺏기 (조커 우선!)',
      title: '사이버 드래곤 보스 레이드!',
      statText: '대미지 0',
      hint: '조원 전원이 보스 코어를 미친 듯이 터치 공격하세요! (크리티컬 약점 노리기!)',
      showTimer: true, timerInit: timeLeft
    });

    function onAttack(e) {
      if (ended) return;
      const rect = env.canvas.getBoundingClientRect();
      const px = e.clientX - rect.left, py = e.clientY - rect.top;
      const cx = env.size.w / 2 + Math.sin(animT * 1.4) * 38;
      const cy = env.size.h / 2 - 20 + Math.cos(animT * 1.9) * 20;
      const dist = Math.hypot(px - cx, py - cy);

      lasers.push({ x1: 24, y1: env.size.h - 24, x2: px, y2: py, a: 1, col: '#f43f5e' });
      lasers.push({ x1: env.size.w - 24, y1: env.size.h - 24, x2: px, y2: py, a: 1, col: '#fbbf24' });

      const isCrit = dist < 44;
      const isHit = dist < 118;
      if (isHit) {
        const dmg = isCrit ? 35 : 15;
        totalDmg += dmg;
        bossShake = isCrit ? 16 : 8;
        bossHitFlash = 1;
        playLaserSfx();
        if (isCrit) { playExplosionSfx(); doVibrate(24); }
        $('arx-stat-box').textContent = `대미지 ${totalDmg}`;
        dmgTexts.push({ x: px, y: py - 12, text: isCrit ? `💥 CRIT -${dmg}` : `-${dmg}`, col: isCrit ? '#fde047' : '#38bdf8', a: 1 });
        for (let i = 0; i < (isCrit ? 18 : 8); i++) {
          const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 5.5;
          particles.push({ x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, col: isCrit ? '#fde047' : '#fb7185', a: 1 });
        }
      } else {
        playTone([220], 0.05, 'triangle');
      }
    }

    const cd = setInterval(() => {
      if (ended) return;
      timeLeft -= 1;
      $('arx-timer-box').textContent = `${Math.max(0, timeLeft)}s`;
      if (timeLeft <= 0) {
        ended = true; clearInterval(cd);
        env.canvas.removeEventListener('pointerdown', onAttack);
        if (rafId) cancelAnimationFrame(rafId);
        env.close();
        callbacks.onFinishScore(totalDmg, `보스 레이드 내 누적 대미지 ${totalDmg}!`);
      }
    }, 1000);

    env.canvas.addEventListener('pointerdown', onAttack);
    $('arx-exit-btn').onclick = () => {
      // 배틀 중 임의 이탈 방지 (이미 넣은 대미지로 즉시 제출)
      if (!ended) {
        ended = true; clearInterval(cd);
        env.canvas.removeEventListener('pointerdown', onAttack);
        if (rafId) cancelAnimationFrame(rafId);
        env.close();
        callbacks.onFinishScore(totalDmg, `보스 레이드 대미지 ${totalDmg} 제출!`);
      }
    };

    function frame() {
      if (ended) return;
      rafId = requestAnimationFrame(frame);
      animT += 0.045;
      bossShake *= 0.8;
      bossHitFlash *= 0.84;

      const ctx = env.ctx, w = env.size.w, h = env.size.h;
      ctx.clearRect(0, 0, w, h);
      drawHudCorners(ctx, w, h, '#f43f5e');

      const sx = (Math.random() - 0.5) * bossShake;
      const sy = (Math.random() - 0.5) * bossShake;
      const bx = w / 2 + Math.sin(animT * 1.4) * 38 + sx;
      const by = h / 2 - 20 + Math.cos(animT * 1.9) * 20 + sy;

      // 상단 보스 HP 연출 바
      const hpPct = Math.max(5, 100 - Math.min(95, Math.round(totalDmg / 25)));
      const barW = Math.min(340, w - 40);
      ctx.fillStyle = 'rgba(15,23,42,0.82)';
      ctx.fillRect((w - barW) / 2, 82, barW, 14);
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect((w - barW) / 2 + 2, 84, (barW - 4) * (hpPct / 100), 10);

      // 거대 사이버 드래곤 보스 몬스터 렌더링
      ctx.save();
      ctx.translate(bx, by);
      const wingFlap = Math.sin(animT * 4) * 18;
      // 양쪽 사이버 날개
      ctx.fillStyle = bossHitFlash > 0.3 ? 'rgba(254,240,138,0.65)' : 'rgba(190,18,60,0.55)';
      ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-25, -10); ctx.lineTo(-125, -62 + wingFlap); ctx.lineTo(-96, 26 + wingFlap * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(25, -10); ctx.lineTo(125, -62 + wingFlap); ctx.lineTo(96, 26 + wingFlap * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();

      // 보스 외갑 (팔각형 기갑 + 뿔)
      ctx.shadowColor = '#f43f5e'; ctx.shadowBlur = 24;
      ctx.fillStyle = bossHitFlash > 0.3 ? '#fef08a' : '#1e1b4b';
      ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, -82); ctx.lineTo(54, -46); ctx.lineTo(66, 18); ctx.lineTo(28, 72);
      ctx.lineTo(-28, 72); ctx.lineTo(-66, 18); ctx.lineTo(-54, -46); ctx.closePath();
      ctx.fill(); ctx.stroke();

      // 드래곤 뿔
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.moveTo(-36, -54); ctx.lineTo(-56, -102); ctx.lineTo(-16, -70); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(36, -54); ctx.lineTo(56, -102); ctx.lineTo(16, -70); ctx.closePath(); ctx.fill();

      // 날카로운 눈
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.moveTo(-34, -22); ctx.lineTo(-10, -14); ctx.lineTo(-28, -6); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(34, -22); ctx.lineTo(10, -14); ctx.lineTo(28, -6); ctx.closePath(); ctx.fill();

      // 중앙 빛나는 크리티컬 약점 코어
      ctx.shadowColor = '#fde047'; ctx.shadowBlur = 20;
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(0, 22, 22 + Math.sin(animT * 6) * 3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#7f1d1d'; ctx.font = '900 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('WEAK', 0, 22);
      ctx.restore();

      // 레이저 & 파티클 & 대미지 텍스트
      for (let i = lasers.length - 1; i >= 0; i--) {
        const l = lasers[i]; l.a -= 0.14; if (l.a <= 0) { lasers.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = l.a; ctx.strokeStyle = l.col; ctx.lineWidth = 7 * l.a;
        ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke(); ctx.restore();
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]; p.x += p.vx; p.y += p.vy; p.a -= 0.05;
        if (p.a <= 0) { particles.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = p.a; ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.arc(p.x, p.y, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      for (let i = dmgTexts.length - 1; i >= 0; i--) {
        const d = dmgTexts[i]; d.y -= 2; d.a -= 0.035;
        if (d.a <= 0) { dmgTexts.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = d.a; ctx.fillStyle = d.col;
        ctx.font = '900 20px "Noto Sans KR", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(d.text, d.x, d.y); ctx.restore();
      }
    }
    rafId = requestAnimationFrame(frame);
  }

  return { playTone, doVibrate, runCheckpointMission, runBattleMap };
})();
