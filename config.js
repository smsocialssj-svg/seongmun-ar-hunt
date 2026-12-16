/**
 * ============================================================================
 * 🏫 성문중학교 AR 알파벳 트레저 헌트 시즌 2 — 통합 설정 파일 (seongmun-ar/config.js)
 * ============================================================================
 *
 * 📌 시즌 2 핵심 구성:
 *   - 100% 실내 8대 특별실 (1학년 라운지 · 3학년 라운지 · 북카페 · 쿡카페 ·
 *     소리스퀘어 · 컴퓨터실 · 미술실 · 스터디카페)
 *   - 특별실 체크포인트 스캔 → 난이도 Lv.1~5 선택 → 10종 랜덤 자동판정 미션
 *     → 랜덤 자음 1~3개 획득 + 5% 확률 만능 조커 ★!
 *   - 숨겨진 실내 카드 16장 (A4 4장): 모음(A,E,I,O,U) 10장 + 행운 2장 + 함정(OX) 4장
 *   - 조 vs 조 만남 대결 5종 랜덤 맵 (1:1 스피드 퀴즈 3종 + 조원 전원 협동 배틀 2종)
 *     · 1:1 승리: 자음 1개 뺏기 (+40점)
 *     · 협동(달리기/보스 레이드) 승리: 3개 뺏기 (상대에게 조커가 있으면 조커 1개 무조건 포함!) (+80점)
 * ============================================================================
 */

window.SEONGMUN_CONFIG = {
  meta: {
    schoolName: '성문중학교',
    title: '성문 AR 알파벳 트레저 헌트 S2',
    subtitle: 'SEONGMUN MIDDLE SCHOOL · INDOOR AR & BATTLE EDITION',
    defaultMinutes: 30,
    adminPin: '1211',
    apiUrl: 'https://script.google.com/macros/s/AKfycbyk-4ha0F2ehmHGbady-XLgDPJnoGY73gOGfBkxajmO7OSEx7Adb-DbqxMIC94Z210H1Q/exec'
  },

  // 모음 5종 (숨겨진 실내 카드를 찾아 해금 → 무한 사용 ∞)
  vowels: ['A', 'E', 'I', 'O', 'U'],

  // 자음 21종 (8대 특별실 체크포인트 미션에서 랜덤 획득 → 개수 소비 ×N)
  consonants: ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z'],
  // 자주 쓰이는 핵심 자음 (랜덤 지급 시 가중치 우대)
  frequentConsonants: ['S', 'T', 'R', 'N', 'L', 'D', 'C', 'M', 'P', 'H', 'G', 'W', 'Y', 'B'],

  // 레거시 호환용 별칭
  countedLetters: ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z'],

  teamPalette: [
    { name: '1조 레드폭스', color: '#ef4444' },
    { name: '2조 블루오션', color: '#3b82f6' },
    { name: '3조 에메랄드', color: '#10b981' },
    { name: '4조 골든스타', color: '#f59e0b' },
    { name: '5조 바이올렛', color: '#a855f7' },
    { name: '6조 시안웨이브', color: '#06b6d4' },
    { name: '7조 로즈스파크', color: '#ec4899' },
    { name: '8조 라임러너', color: '#84cc16' },
    { name: '9조 오렌지썬', color: '#f97316' },
    { name: '10조 인디고문', color: '#6366f1' }
  ],

  // --------------------------------------------------------------------------
  // 👥 참가자 3개 그룹 (학부모 · 1·2학년 · 졸업반 — 랜덤 배정 없이 그룹별 편성!)
  // --------------------------------------------------------------------------
  entryGroups: [
    { id: 'parent', name: '학부모', icon: '👨‍👩‍👧‍👦', badge: '👨‍👩‍👧‍👦 학부모', color: '#f59e0b', defaultMission: 'FIVE_VERB' },
    { id: 'g12', name: '1·2학년', icon: '📘', badge: '📘 1·2학년', color: '#3b82f6', defaultMission: 'IF_COND' },
    { id: 'grad', name: '졸업반', icon: '🎓', badge: '🎓 졸업반', color: '#a855f7', defaultMission: 'PRESENT_PERF' }
  ],

  getEntryGroup: function (groupId) {
    const list = this.entryGroups || [];
    return list.find((g) => g.id === groupId) || list[1];
  },

  // --------------------------------------------------------------------------
  // 📚 2022 개정 영어과 교육과정 기반 중학교 2학년 수준 문장 형식 미션 12종
  //    (관리자 콘솔에서 게임 시작 전/중 자유롭게 선택·직접 수정 가능!)
  // --------------------------------------------------------------------------
  grammarMissions: [
    {
      code: 'PRESENT_PERF', legacyWord: 'SCIENCE',
      title: '현재완료 (경험·완료)',
      pattern: 'have / has + 과거분사(p.p.)',
      example: 'We have won the game.',
      checkRegex: /\b(HAVE|HAS)\s+[A-Z]{2,}\b/i
    },
    {
      code: 'PASSIVE', legacyWord: 'SCHOOL',
      title: '수동태 (~되다/만들어지다)',
      pattern: 'be동사(is/are/was) + 과거분사(p.p.)',
      example: 'This cake is made by mom.',
      checkRegex: /\b(AM|IS|ARE|WAS|WERE)\s+[A-Z]{2,}(ED|EN|N|T|MADE|DONE|BUILT|WRITTEN|SEEN|KNOWN|USED|LOVED)\b/i
    },
    {
      code: 'REL_WHO', legacyWord: 'FRIEND',
      title: '주격 관계대명사 (who/which/that)',
      pattern: '명사 + who / which / that + 동사',
      example: 'I have a friend who likes music.',
      checkRegex: /\b(WHO|WHICH|THAT)\s+[A-Z]{2,}\b/i
    },
    {
      code: 'IF_COND', legacyWord: 'DREAM',
      title: '조건 부사절 (If ~한다면)',
      pattern: 'If + 주어 + 동사, 주어 + will ~',
      example: 'If it rains, we will stay home.',
      checkRegex: /\bIF\s+[A-Z]+\b/i
    },
    {
      code: 'BECAUSE_WHEN', legacyWord: 'PLANET',
      title: '이유·시간 접속사 (because/when)',
      pattern: '주어 + 동사 + because / when + 주어 + 동사',
      example: 'I am happy because we are together.',
      checkRegex: /\b(BECAUSE|WHEN|BEFORE|AFTER)\s+[A-Z]+\b/i
    },
    {
      code: 'TO_PURPOSE', legacyWord: 'SMART',
      title: 'to부정사 부사적 용법 (~하기 위해)',
      pattern: '주어 + 동사 ~ + to + 동사원형',
      example: 'We came here to play a fun game.',
      checkRegex: /\bTO\s+[A-Z]{2,}\b/i
    },
    {
      code: 'IT_TO', legacyWord: 'FUTURE',
      title: '가주어 It ~ to부정사',
      pattern: 'It is + 형용사 + to + 동사원형',
      example: 'It is fun to learn English.',
      checkRegex: /\bIT\s+(IS|WAS)\b.*\bTO\s+[A-Z]{2,}\b/i
    },
    {
      code: 'GERUND', legacyWord: 'MUSIC',
      title: '동명사 주어·목적어 (-ing)',
      pattern: '동사-ing + is ~ / enjoy + 동사-ing',
      example: 'Playing games is very exciting.',
      checkRegex: /\b[A-Z]{2,}ING\b/i
    },
    {
      code: 'SUPERLATIVE', legacyWord: 'ENERGY',
      title: '최상급 문장 (가장 ~한)',
      pattern: 'the + -est / the most + 형용사',
      example: 'Our team is the best in school.',
      checkRegex: /\bTHE\s+(BEST|MOST|[A-Z]+EST)\b/i
    },
    {
      code: 'COMPARE', legacyWord: 'NATURE',
      title: '비교급 문장 (~보다 더 ~한)',
      pattern: '-er / more + 형용사 + than ~',
      example: 'Family is more important than gold.',
      checkRegex: /\bTHAN\b/i
    },
    {
      code: 'FIVE_VERB', legacyWord: 'SUGGEST',
      title: '5형식 문장 (make/want + 목적어 + 보어)',
      pattern: 'make + 목적어 + 형용사 / want + 사람 + to 동원',
      example: 'You make me so happy today.',
      checkRegex: /\b(MAKE|MAKES|MADE|KEEP|KEEPS|WANT|WANTS|ASK|TELL|CALL)\s+[A-Z]+\b/i
    },
    {
      code: 'AS_AS', legacyWord: 'WILL',
      title: '원급 비교 (as ~ as)',
      pattern: 'as + 형용사/부사 + as ~',
      example: 'My dad is as cool as a hero.',
      checkRegex: /\bAS\s+[A-Z]+\s+AS\b/i
    }
  ],

  getGrammarMission: function (codeOrWord, teamObj) {
    const key = String(codeOrWord || '').trim().toUpperCase();
    const list = this.grammarMissions || [];
    const found = list.find((m) => m.code === key || m.legacyWord === key);
    const base = found || {
      code: key || 'PRESENT_PERF',
      title: (teamObj && teamObj.requiredMeaning) ? teamObj.requiredMeaning : (key ? `맞춤 문장 형식 (${key})` : '현재완료 (경험·완료)'),
      pattern: '자유 문장 형식',
      example: 'We have won the game.',
      checkRegex: null
    };
    if (teamObj && (teamObj.customPattern || teamObj.customExample || teamObj.requiredWord === 'CUSTOM' || (teamObj.requiredMeaning && teamObj.requiredMeaning !== base.title))) {
      return {
        code: teamObj.requiredWord || base.code,
        title: teamObj.requiredMeaning || base.title,
        pattern: teamObj.customPattern || base.pattern,
        example: teamObj.customExample || base.example,
        checkRegex: teamObj.requiredWord === 'CUSTOM' ? null : base.checkRegex
      };
    }
    return base;
  },

  // --------------------------------------------------------------------------
  // 🏫 성문중학교 100% 실내 8대 특별실 체크포인트 (자음 랜덤 파밍 + 5% 조커!)
  // --------------------------------------------------------------------------
  locations: {
    'LOC-1F': { id: 'LOC-1F', name: '1학년 라운지', spot: '1학년 라운지 내부', icon: '🛋️', color: '#3b82f6' },
    'LOC-3F': { id: 'LOC-3F', name: '3학년 라운지', spot: '3학년 라운지 내부', icon: '🌟', color: '#6366f1' },
    'LOC-BOOK': { id: 'LOC-BOOK', name: '북카페', spot: '북카페 책장 / 테이블', icon: '📚', color: '#10b981' },
    'LOC-COOK': { id: 'LOC-COOK', name: '쿡카페', spot: '쿡카페 조리대 / 입구', icon: '🍳', color: '#f97316' },
    'LOC-SORI': { id: 'LOC-SORI', name: '소리스퀘어', spot: '소리스퀘어 내부', icon: '🎵', color: '#a855f7' },
    'LOC-COM': { id: 'LOC-COM', name: '컴퓨터실', spot: '컴퓨터실 내부 / 교탁', icon: '💻', color: '#06b6d4' },
    'LOC-ART': { id: 'LOC-ART', name: '미술실', spot: '미술실 책상 위', icon: '🎨', color: '#f43f5e' },
    'LOC-STUDY': { id: 'LOC-STUDY', name: '스터디카페', spot: '스터디카페 내부', icon: '📖', color: '#eab308' }
  },

  // --------------------------------------------------------------------------
  // ⭐ 난이도 5단계 설정 (이동 미션 스캔 시 🎲 주사위/룰렛으로 랜덤 결정!)
  //   - 자음 1~2개 밸런싱 (빠른 수집 방지) + 조커 ★는 팀당 최대 1개만 지급!
  // --------------------------------------------------------------------------
  difficultyLevels: [
    { level: 1, name: 'Lv.1 입문', color: '#38bdf8', consonantCount: 1, jokerChance: 0.05, points: 20, desc: '자음 1개 · 조커 5%(최대 1개)' },
    { level: 2, name: 'Lv.2 초급', color: '#34d399', consonantCount: 1, jokerChance: 0.05, points: 30, desc: '자음 1개 · 조커 5%(최대 1개)' },
    { level: 3, name: 'Lv.3 중급', color: '#facc15', consonantCount: 1, jokerChance: 0.06, points: 45, desc: '자음 1개 · 조커 6%(최대 1개)' },
    { level: 4, name: 'Lv.4 고급', color: '#fb923c', consonantCount: 2, jokerChance: 0.08, points: 60, desc: '자음 2개 · 조커 8%(최대 1개)' },
    { level: 5, name: 'Lv.5 마스터', color: '#f43f5e', consonantCount: 2, jokerChance: 0.10, points: 85, desc: '자음 2개 · 조커 10%(최대 1개)' }
  ],

  // --------------------------------------------------------------------------
  // 🎮 체크포인트 10종 랜덤 자동판정 미션 양식
  // --------------------------------------------------------------------------
  checkpointMissions: [
    { id: 'cp_quiz', name: '중1 7교과 상식 퀴즈', icon: '📚', desc: '역사·과학·정보·체육·사회·도덕·영어 상식 퀴즈!' },
    { id: 'cp_math', name: 'IQ 수학 사칙연산 암호', icon: '🔢', desc: '규칙을 찾아 3~6자리 숫자 암호를 해독하세요!' },
    { id: 'cp_sprint', name: '달리기형 터치 스프린트', icon: '🏃‍♂️', desc: '왼발·오른발을 번갈아 빠르게 연타해 완주하세요!' },
    { id: 'cp_rhythm', name: '4레인 리듬 노트 터치', icon: '🎵', desc: '떨어지는 네온 노트가 판정선에 닿을 때 터치!' },
    { id: 'cp_timing', name: 'AR 다중 궤도 타이밍 락온', icon: '🔭', desc: '회전하는 광자 구슬을 초록 게이트에 정확히 탭!' },
    { id: 'cp_shoot', name: 'AR 홀로그램 드론 슈팅', icon: '🎯', desc: '카메라 위 에너지 드론을 레이저로 요격하세요!' },
    { id: 'cp_bubble', name: 'AR 자음 버블 파밍', icon: '🫧', desc: '황금 버블만 빠르게 터치하고 폭탄(💣)을 피하세요!' },
    { id: 'cp_shake', name: 'AR 플라즈마 코어 충전', icon: '⚡', desc: '폰을 흔들거나 코어를 연타해 100% 오버차지!' },
    { id: 'cp_memory', name: 'AR 사이버 패턴 기억 터치', icon: '🧠', desc: '반짝이는 3×3 패널 순서를 기억해 그대로 터치!' },
    { id: 'cp_stroop', name: '스트룹 색깔 함정 터치', icon: '🎨', desc: '글자 뜻이 아니라 "글자 색깔" 버튼을 빠르게 터치!' }
  ],

  // --------------------------------------------------------------------------
  // 📚 중1 7교과 상식 퀴즈 풀 (역사·과학·정보·체육·사회·도덕·영어 — 28문제)
  // --------------------------------------------------------------------------
  subjectQuizzes: [
    // 역사
    { subject: '역사', q: '조선 세종대왕이 백성을 위해 창제해 1446년에 반포한 문자는?', choices: ['이두', '훈민정음', '향찰', '갑골문자'], answer: 1 },
    { subject: '역사', q: '삼국 중 한강 유역을 가장 먼저 차지하고 전성기를 누렸으며, 근초고왕이 이끌었던 나라는?', choices: ['고구려', '백제', '신라', '가야'], answer: 1 },
    { subject: '역사', q: '고려 시대 몽골의 침입을 부처의 힘으로 물리치기 위해 만든 세계기록유산은?', choices: ['팔만대장경', '직지심체요절', '조선왕조실록', '삼국사기'], answer: 0 },
    { subject: '역사', q: '임진왜란 당시 거북선을 활용해 한산도 대첩을 이끈 장군은?', choices: ['강감찬', '을지문덕', '이순신', '최영'], answer: 2 },
    // 과학
    { subject: '과학', q: '생물을 이루는 구조적·기능적 기본 단위는 무엇일까요?', choices: ['세포 (Cell)', '분자', '화석', '지각'], answer: 0 },
    { subject: '과학', q: '물(H₂O)을 구성하는 두 가지 원소는 수소(H)와 무엇일까요?', choices: ['산소(O)', '탄소(C)', '질소(N)', '철(Fe)'], answer: 0 },
    { subject: '과학', q: '빛의 삼원색(RGB)에 해당하는 세 가지 색은?', choices: ['빨강·노랑·파랑', '빨강·초록·파랑', '초록·보라·검정', '빨강·주황·노랑'], answer: 1 },
    { subject: '과학', q: '식물이 빛 에너지를 이용해 물과 이산화탄소로 양분(포도당)을 만드는 과정은?', choices: ['증산 작용', '광합성', '호흡 작용', '소화 작용'], answer: 1 },
    // 정보
    { subject: '정보', q: '컴퓨터에서 데이터를 표현하는 최소 단위(0 또는 1)를 무엇이라 할까요?', choices: ['바이트(Byte)', '비트(Bit)', '픽셀(Pixel)', '헤르츠(Hz)'], answer: 1 },
    { subject: '정보', q: '컴퓨터가 0과 1 두 가지 숫자만으로 정보를 표현하는 수 체계는?', choices: ['십진법', '이진법', '팔진법', '십육진법'], answer: 1 },
    { subject: '정보', q: '문제를 해결하기 위한 절차나 방법을 순서대로 정리한 것을 무엇이라 할까요?', choices: ['알고리즘', '하드웨어', '모니터', '배터리'], answer: 0 },
    { subject: '정보', q: '다른 사람의 창작물(글·사진·음악)을 허락 없이 무단 복제할 때 침해하게 되는 권리는?', choices: ['저작권', '소유권', '선거권', '재산세'], answer: 0 },
    // 체육
    { subject: '체육', q: '배구 경기에서 한 팀이 코트 위에 동시에 출전할 수 있는 선수 수는 몇 명일까요?', choices: ['5명', '6명', '9명', '11명'], answer: 1 },
    { subject: '체육', q: '농구에서 공을 드리블하지 않고 세 걸음 이상 걸으면 선언되는 반칙은?', choices: ['트래블링', '오프사이드', '파울볼', '더블폴트'], answer: 0 },
    { subject: '체육', q: '올림픽 오륜기의 다섯 가지 색깔에 포함되지 않는 색은?', choices: ['파랑', '노랑', '보라', '초록'], answer: 2 },
    { subject: '체육', q: '운동 전 관절과 근육을 풀어 부상을 예방하기 위해 하는 준비 운동의 영어 표현은?', choices: ['쿨다운', '워밍업', '타임아웃', '오버타임'], answer: 1 },
    // 사회
    { subject: '사회', q: '지구를 북반구와 남반구로 나누는 위도 0도 선을 무엇이라 할까요?', choices: ['본초 자오선', '적도', '날짜 변경선', '북회귀선'], answer: 1 },
    { subject: '사회', q: '우리나라 헌법이 보장하는 국가 권력 분립(삼권분립)에 해당하지 않는 기관은?', choices: ['국회(입법)', '정부(행정)', '법원(사법)', '방송국(언론)'], answer: 3 },
    { subject: '사회', q: '지구 온난화의 주된 원인이 되는 대표적인 온실기체는?', choices: ['이산화탄소', '산소', '질소', '헬륨'], answer: 0 },
    { subject: '사회', q: '지도에서 실제 거리를 줄인 비율을 나타내는 것은?', choices: ['방위표', '축척', '등고선', '경도'], answer: 1 },
    // 도덕
    { subject: '도덕', q: '다른 사람의 처지가 되어 그 마음을 이해하고 배려하는 태도를 뜻하는 사자성어는?', choices: ['역지사지', '동문서답', '작심삼일', '금시초문'], answer: 0 },
    { subject: '도덕', q: '인터넷·SNS에서 지켜야 할 예절을 뜻하는 말(네트워크 + 에티켓)은?', choices: ['네티켓', '알고리즘', '해시태그', '스트리밍'], answer: 0 },
    { subject: '도덕', q: '자신의 행동에 대해 스스로 옳고 그름을 판단하는 마음속의 도덕적 기준은?', choices: ['양심', '욕심', '편견', '충동'], answer: 0 },
    { subject: '도덕', q: '다수의 의견뿐만 아니라 소수의 의견도 존중하며 대화로 합의점을 찾는 민주적 태도는?', choices: ['관용과 타협', '독단', '차별', '무관심'], answer: 0 },
    // 영어
    { subject: '영어', q: '원주율 π(파이)처럼 공식으로만 외우기 쉬운 영어 문법! "Let\'s" 뒤에 와야 하는 동사 형태는?', choices: ['동사원형', '과거형', '-ing형', 'to + 동사'], answer: 0 },
    { subject: '영어', q: '빈칸에 알맞은 말은? "_____ are you doing now?"', choices: ['Who', 'What', 'When', 'Where'], answer: 1 },
    { subject: '영어', q: '"Practice makes perfect." 영어 속담의 뜻으로 알맞은 것은?', choices: ['시간은 금이다', '연습이 완벽을 만든다', '시작이 반이다', '친구가 최고다'], answer: 1 },
    { subject: '영어', q: '다음 중 "형용사(상태·성질을 꾸미는 말)"가 아닌 것은?', choices: ['happy', 'smart', 'beautiful', 'run'], answer: 3 }
  ],

  // --------------------------------------------------------------------------
  // 🔢 난이도별 IQ 사칙연산 숫자 암호 풀 (Lv.1 3자리 ~ Lv.5 6자리)
  // --------------------------------------------------------------------------
  mathCipherPool: {
    1: [
      { title: '3자리 IQ 사칙연산 암호 (Lv.1)', examples: ['3 ★ 2 = 65', '4 ★ 1 = 45', '5 ★ 2 = 107'], prompt: '6 ★ 2 = ? (3자리 숫자)', answer: '128', hint: '💡 [앞×뒤]와 [앞+뒤]를 나란히 이어 붙여 보세요! (6×2=12, 6+2=8)' },
      { title: '3자리 IQ 사칙연산 암호 (Lv.1)', examples: ['2 + 3 = 56', '3 + 4 = 712'], prompt: '4 + 5 = ? (3자리 숫자)', answer: '920', hint: '💡 [앞+뒤]와 [앞×뒤]를 나란히 이어 붙여 보세요! (4+5=9, 4×5=20)' }
    ],
    2: [
      { title: '4자리 IQ 사칙연산 암호 (Lv.2)', examples: ['3 ★ 2 = 65', '4 ★ 3 = 127', '5 ★ 4 = 209'], prompt: '6 ★ 5 = ? (4자리 숫자)', answer: '3011', hint: '💡 [앞×뒤]와 [앞+뒤]를 나란히 이어 붙여 보세요! (6×5=30, 6+5=11)' },
      { title: '4자리 IQ 사칙연산 암호 (Lv.2)', examples: ['4 ☆ 2 = 68', '5 ☆ 3 = 815', '6 ☆ 4 = 1024'], prompt: '7 ☆ 5 = ? (4자리 숫자)', answer: '1235', hint: '💡 [앞+뒤]와 [앞×뒤]를 나란히 이어 붙여 보세요! (7+5=12, 7×5=35)' }
    ],
    3: [
      { title: '4자리 IQ 제곱 암호 (Lv.3)', examples: ['2 ▲ 3 = 49', '3 ▲ 4 = 916', '4 ▲ 5 = 1625'], prompt: '5 ▲ 6 = ? (4자리 숫자)', answer: '2536', hint: '💡 [앞×앞]과 [뒤×뒤]를 나란히 이어 붙여 보세요! (5²=25, 6²=36)' },
      { title: '4자리 IQ 차·곱 암호 (Lv.3)', examples: ['5 ★ 3 = 152', '8 ★ 4 = 324', '9 ★ 6 = 543'], prompt: '12 ★ 2 = ? (4자리 숫자)', answer: '2410', hint: '💡 [앞×뒤]와 [앞−뒤]를 나란히 이어 붙여 보세요! (12×2=24, 12−2=10)' }
    ],
    4: [
      { title: '5자리 IQ 3단계 암호 (Lv.4)', examples: ['5 ◇ 2 = 7103', '6 ◇ 3 = 9183'], prompt: '8 ◇ 4 = ? (5자리 숫자)', answer: '12324', hint: '💡 [앞+뒤] → [앞×뒤] → [앞−뒤] 순서로 세 결과를 이어 붙여 보세요!' },
      { title: '5자리 IQ 3단계 암호 (Lv.4)', examples: ['4 ◇ 2 = 862', '6 ◇ 3 = 1893'], prompt: '7 ◇ 5 = ? (5자리 숫자)', answer: '35122', hint: '💡 [앞×뒤] → [앞+뒤] → [앞−뒤] 순서로 이어 붙여 보세요! (35, 12, 2)' }
    ],
    5: [
      { title: '6자리 IQ 마스터 암호 (Lv.5)', examples: ['3 ◆ 2 = 654', '5 ◆ 4 = 20916'], prompt: '7 ◆ 5 = ? (6자리 숫자)', answer: '351225', hint: '💡 [앞×뒤] → [앞+뒤] → [뒤×뒤] 순서로 세 결과를 이어 붙여 보세요! (35, 12, 25)' },
      { title: '6자리 IQ 마스터 암호 (Lv.5)', examples: ['4 ◆ 3 = 16129', '5 ◆ 4 = 252016'], prompt: '6 ◆ 5 = ? (6자리 숫자)', answer: '363025', hint: '💡 [앞²] → [앞×뒤] → [뒤²] 순서로 이어 붙여 보세요! (36, 30, 25)' }
    ]
  },

  // --------------------------------------------------------------------------
  // 🃏 숨겨진 실내 카드 16장 (A4 4분할 정확히 4장! 모음 10장 + 행운 2장 + 함정 4장)
  // --------------------------------------------------------------------------
  cards: [
    // 모음 A (2장)
    {
      id: 'SM-01', letter: 'A', type: 'vowel_quiz', themeIcon: '🪐', themeName: '모음 A 보물', demoQuick: true,
      subject: '중1 수학 개념',
      question: '원주율 π(파이)는 원의 크기와 관계없이 항상 일정한 비율입니다. π의 정확한 뜻은?',
      choices: ['원의 반지름 ÷ 지름', '원의 둘레 ÷ 지름', '원의 넓이 ÷ 반지름', '지름 ÷ 원의 둘레'],
      answer: 1
    },
    {
      id: 'SM-02', letter: 'A', type: 'vowel_scramble', themeIcon: '📖', themeName: '모음 A 암호', demoQuick: false,
      title: '모음 [A] 영단어 암호 해독',
      desc: '흩어진 철자를 눌러 "사과"를 뜻하는 영단어를 완성하세요!',
      word: 'APPLE', meaning: '사과'
    },
    // 모음 E (2장)
    {
      id: 'SM-03', letter: 'E', type: 'vowel_quiz', themeIcon: '🌍', themeName: '모음 E 보물', demoQuick: true,
      subject: '중1 과학',
      question: '지구 표면의 약 70%를 덮고 있는 것은 무엇일까요?',
      choices: ['사막', '바다(물)', '빙하', '화산'],
      answer: 1
    },
    {
      id: 'SM-04', letter: 'E', type: 'vowel_scramble', themeIcon: '📖', themeName: '모음 E 암호', demoQuick: false,
      title: '모음 [E] 영단어 암호 해독',
      desc: '흩어진 철자를 눌러 "지구"를 뜻하는 영단어를 완성하세요!',
      word: 'EARTH', meaning: '지구'
    },
    // 모음 I (2장)
    {
      id: 'SM-05', letter: 'I', type: 'vowel_scramble', themeIcon: '💡', themeName: '모음 I 암호', demoQuick: true,
      title: '모음 [I] 영단어 암호 해독',
      desc: '흩어진 철자를 눌러 "아이디어/생각"을 뜻하는 영단어를 완성하세요!',
      word: 'IDEA', meaning: '아이디어'
    },
    {
      id: 'SM-06', letter: 'I', type: 'vowel_quiz', themeIcon: '📐', themeName: '모음 I 보물', demoQuick: false,
      subject: '중1 수학 개념',
      question: '지름이 10cm인 원의 둘레는 지름의 약 몇 배이며 대략 얼마일까요?',
      choices: ['약 2배 (20cm)', '약 3.14배 (31.4cm)', '약 6.28배 (62.8cm)', '지름과 같다 (10cm)'],
      answer: 1
    },
    // 모음 O (2장)
    {
      id: 'SM-07', letter: 'O', type: 'vowel_quiz', themeIcon: '📐', themeName: '모음 O 보물', demoQuick: true,
      subject: '중1 수학 개념',
      question: '두 삼각형이 완전히 포개어지는 "합동" 조건(SSS, SAS, ASA)에 해당하지 않는 것은?',
      choices: ['세 변의 길이가 같다 (SSS)', '두 변과 끼인각이 같다 (SAS)', '한 변과 양 끝각이 같다 (ASA)', '세 각의 크기만 같다 (AAA)'],
      answer: 3
    },
    {
      id: 'SM-08', letter: 'O', type: 'vowel_scramble', themeIcon: '🌊', themeName: '모음 O 암호', demoQuick: false,
      title: '모음 [O] 영단어 암호 해독',
      desc: '흩어진 철자를 눌러 "열다"를 뜻하는 영단어를 완성하세요!',
      word: 'OPEN', meaning: '열다'
    },
    // 모음 U (2장)
    {
      id: 'SM-09', letter: 'U', type: 'vowel_quiz', themeIcon: '🔢', themeName: '모음 U 보물', demoQuick: true,
      subject: '중1 수학 개념',
      question: '(-1)을 짝수 번 곱한 (-1)²⁰²⁶ 의 값은 무엇일까요?',
      choices: ['-2026', '-1', '+1', '+2026'],
      answer: 2
    },
    {
      id: 'SM-10', letter: 'U', type: 'vowel_scramble', themeIcon: '🎵', themeName: '모음 U 암호', demoQuick: false,
      title: '모음 [U] 영단어 암호 해독',
      desc: '흩어진 철자를 눌러 "음악"을 뜻하는 영단어를 완성하세요!',
      word: 'MUSIC', meaning: '음악'
    },
    // 행운 보너스 상자 (2장)
    {
      id: 'SM-11', type: 'chance', rewardType: 'mega_box', themeIcon: '🎁', themeName: '행운 보너스 카드', demoQuick: true,
      title: '성문 황금 보급상자 #1',
      desc: '대박 보너스! 랜덤 자음 1~2개 즉시 획득 + 10% 확률로 만능 조커 ★ 1개 출현!'
    },
    {
      id: 'SM-12', type: 'chance', rewardType: 'mega_box', themeIcon: '💎', themeName: '행운 보너스 카드', demoQuick: false,
      title: '성문 황금 보급상자 #2',
      desc: '행운 상자 발견! 랜덤 자음 1~2개 즉시 획득 + 10% 확률로 만능 조커 ★ 1개 출현!'
    },
    // 함정 카드 (4장 — 가족게임 OX 퀴즈 포함!)
    {
      id: 'SM-13', type: 'trap', trapKind: 'glitch', themeIcon: '👾', themeName: 'OX 방어 챌린지', demoQuick: true,
      title: '⚠️ AR 시스템 글리치 함정!',
      desc: '함정에 걸렸습니다! 10초 안에 상식 OX 방어 퀴즈를 맞히면 즉시 탈출 + 보너스 점수!'
    },
    {
      id: 'SM-14', type: 'trap', trapKind: 'fog', themeIcon: '🌫️', themeName: 'OX 방어 챌린지', demoQuick: false,
      title: '🌫️ 안개 경보! 시야 차단 함정',
      desc: '짙은 AR 안개가 덮쳤습니다! 10초 OX 방어 퀴즈로 탈출하세요!'
    },
    {
      id: 'SM-15', type: 'trap', trapKind: 'siren', themeIcon: '🚨', themeName: 'OX 방어 챌린지', demoQuick: false,
      title: '🚨 보안 레이저 함정 발동!',
      desc: '보안 경보 발동! 10초 OX 퀴즈를 맞히면 즉시 해제됩니다!'
    },
    {
      id: 'SM-16', type: 'trap', trapKind: 'freeze', themeIcon: '🧊', themeName: 'OX 방어 챌린지', demoQuick: false,
      title: '🧊 스캐너 빙결 함정!',
      desc: '스캐너가 얼어붙었습니다! 10초 OX 방어 퀴즈로 얼음을 녹이세요!'
    }
  ],

  // 함정 방어전 OX 퀴즈 (Google Drive '4. OX퀴즈게임-개인전.pptx' 반영!)
  trapDefenseQuizzes: [
    { q: '성문중학교의 개교기념일은 9월 25일이다.', a: true },
    { q: '바둑알의 흰돌과 검은돌의 실제 크기는 다르다. (흑돌이 약간 더 크다)', a: true },
    { q: '60분짜리 녹음테이프의 길이는 정확히 60m이다.', a: false },
    { q: '꿀벌은 1초에 날갯짓을 약 170번 한다. (실제 200~230번)', a: false },
    { q: '추석에 먹는 송편의 원래 이름은 소나무 송(松)을 쓴 "송병"이다.', a: true },
    { q: '소는 색을 거의 구분하지 못하는 색맹이다.', a: true },
    { q: '다이아몬드는 아무리 뜨거워도 절대 불에 타지 않는다.', a: false },
    { q: '지구가 태양을 한 바퀴 도는 시간은 정확히 365일 0시간이다.', a: false },
    { q: '참치는 완전히 잠들면 헤엄치는 것을 멈춘다.', a: false },
    { q: '삼각형의 세 내각의 합은 180도이다.', a: true },
    { q: '컴퓨터에서 1바이트(Byte)는 8비트(Bit)이다.', a: true },
    { q: '소리는 진공 상태인 우주 공간에서도 잘 전달된다.', a: false }
  ],

  // --------------------------------------------------------------------------
  // ⚔️ 조 vs 조 만남 대결 — 5종 랜덤 배틀 맵 (1:1 3종 + 협동 2종)
  //   - 1:1 승리: 상대 자음 1개 뺏기 (+40점)
  //   - 협동 승리: 상대 3개 뺏기 (조커 보유 시 조커 1개 무조건 포함!) (+80점)
  // --------------------------------------------------------------------------
  battleMaps: [
    { id: 'pvp_person', mode: '1v1', name: '👤 인물 스피드 퀴즈 (1:1)', desc: '사진 속 인물·캐릭터 이름을 3문제 빠르게 맞히세요!', stealCount: 1, jokerPriority: false, durationSec: 25 },
    { id: 'pvp_slang', mode: '1v1', name: '💬 신조어 스피드 퀴즈 (1:1)', desc: '유행 신조어의 진짜 뜻을 3문제 빠르게 맞히세요!', stealCount: 1, jokerPriority: false, durationSec: 25 },
    { id: 'pvp_nonsense', mode: '1v1', name: '🤪 넌센스 스피드 퀴즈 (1:1)', desc: '센스 만점 넌센스 퀴즈 3문제 속도 대결!', stealCount: 1, jokerPriority: false, durationSec: 25 },
    { id: 'coop_sprint', mode: 'coop', name: '🏃‍♂️ 협동 터치 달리기 대결 (전원 참전!)', desc: '양 팀 조원 전원이 15초간 양발 교대 연타! 승리 시 3개 뺏기(조커 우선)!', stealCount: 3, jokerPriority: true, durationSec: 15 },
    { id: 'coop_boss', mode: 'coop', name: '🐉 협동 보스 몬스터 레이드 (전원 참전!)', desc: '양 팀 조원 전원이 15초간 거대 보스 집중 타격! 누적 대미지 승자가 3개 뺏기(조커 우선)!', stealCount: 3, jokerPriority: true, durationSec: 15 }
  ],

  // Google Drive '가족 게임' PPT에서 추출한 1:1 배틀 문제 풀!
  battleQuizzes: {
    // '인물퀴즈-1.pptx' 실제 사진 11장 100% 반영
    person: [
      { img: './pvp-p01.jpg', q: '사진 속 캐릭터의 이름은?', choices: ['모아나', '엘사', '라푼젤', '뮬란'], answer: 0 },
      { img: './pvp-p02.jpg', q: '사진 속 인물의 이름은?', choices: ['침착맨', '기안84', '전현무', '박명수'], answer: 1 },
      { img: './pvp-p03.jpg', q: '사진 속 동물의 이름은?', choices: ['늑대', '코요테', '여우', '너구리'], answer: 2 },
      { img: './pvp-p04.jpg', q: '사진 속 캐릭터의 이름은?', choices: ['파이리', '꼬부기', '이브이', '피카츄'], answer: 3 },
      { img: './pvp-p05.jpg', q: '사진 속 배우의 이름은?', choices: ['김희원', '마동석', '황정민', '이병헌'], answer: 0 },
      { img: './pvp-p06.jpg', q: '사진 속 역사 인물의 이름은?', choices: ['아인슈타인', '간디', '링컨', '처칠'], answer: 1 },
      { img: './pvp-p07.jpg', q: '사진 속 방송인의 이름은?', choices: ['강호동', '신동엽', '유재석', '서장훈'], answer: 2 },
      { img: './pvp-p08.jpg', q: '사진 속 동물의 이름은?', choices: ['얼룩말', '낙타', '사슴', '기린'], answer: 3 },
      { img: './pvp-p09.jpg', q: '사진 속 캐릭터의 이름은?', choices: ['시나모롤', '쿠로미', '마이멜로디', '폼폼푸린'], answer: 0 },
      { img: './pvp-p10.jpg', q: '사진 속 가수의 이름은?', choices: ['정국', '뷔', '지민', '차은우'], answer: 1 },
      { img: './pvp-p11.jpg', q: '사진 속 역사 인물의 이름은?', choices: ['워싱턴', '나폴레옹', '링컨', '에디슨'], answer: 2 }
    ],

    // '3.신조어게임.pptx' 20문제 100% 반영
    slang: [
      { q: '신조어 "중꺾마"의 뜻은?', choices: ['중요한 건 꺾이지 않는 마음', '중간고사 꺾고 마시자', '중학생 꺾기 마스터', '중심 꺾는 마법'], answer: 0 },
      { q: '신조어 "스불재"의 뜻은?', choices: ['스마트 불꽃 재능', '스스로 불러온 재앙', '스피드 불판 재개', '스타일 불만족 재료'], answer: 1 },
      { q: '신조어 "저메추"의 뜻은?', choices: ['저기 메달 추가', '저녁 메인 추격', '저녁 메뉴 추천', '저절로 메모리 충전'], answer: 2 },
      { q: '신조어 "별다줄"의 뜻은?', choices: ['별을 다 줄게', '별명 다시 줄이기', '별빛 다이어트 줄넘기', '별걸 다 줄이네'], answer: 3 },
      { q: '신조어 "보배"의 뜻은?', choices: ['보조배터리', '보물 배송', '보람찬 배움', '보통 배고픔'], answer: 0 },
      { q: '신조어 "킹받네"의 뜻은?', choices: ['왕에게 선물 받네', '열받네 (엄청 화나네)', '킹왕짱 반갑네', '왕처럼 멋지네'], answer: 1 },
      { q: '신조어 "머선129"의 뜻은?', choices: ['무슨 일이고?', '머리가 선명한 129점', '멋진 선물 129개', '먼저 선점해 129번'], answer: 0 },
      { q: '신조어 "비담"의 뜻은?', choices: ['비밀 담화', '비 오는 담벼락', '비주얼 담당', '비싼 담요'], answer: 2 },
      { q: '신조어 "애빼시"의 뜻은?', choices: ['애교 빼면 시체', '애니메이션 빼고 시청', '애플 빼고 시계', '애들아 빼빼로 시간'], answer: 0 },
      { q: '신조어 "무물보"의 뜻은?', choices: ['무조건 물 보급', '무엇이든 물어보세요', '무료 물건 보관', '무서운 물고기 보물'], answer: 1 },
      { q: '신조어 "당모치"의 뜻은?', choices: ['당근 모두 치워라', '당연히 모든 치킨은 옳다', '당장 모여서 치자', '당일 모집 치과'], answer: 1 },
      { q: '신조어 "갑통알"의 뜻은?', choices: ['갑자기 통장을 보니 알바해야겠다', '갑자기 통과 알람', '갑부 통장 알림', '갑작스런 통합 알림'], answer: 0 },
      { q: '신조어 "말또서"의 뜻은?', choices: ['말을 또박또박 서술', '말 또 서운하게 하네', '말이 또 서두르네', '말타고 또 서울'], answer: 1 },
      { q: '신조어 "이왜진"의 뜻은?', choices: ['이게 왜 진짜야?', '이제 왜 진지해?', '이유가 왜 진짜야?', '이름이 왜 진수야?'], answer: 0 },
      { q: '신조어 "남아공"의 뜻은?', choices: ['남아프리카 공원', '남아서 공부나 해', '남자 아이돌 공연', '남은 아이스크림 공유'], answer: 1 },
      { q: '신조어 "좋댓구알"의 뜻은?', choices: ['좋아요·댓글·구독·알림설정', '좋은 대답 구하는 알림', '좋아하는 댓글 구경 알림', '좋은 날 댓글 구하기'], answer: 0 },
      { q: '신조어 "오다망"의 뜻은?', choices: ['오다가 망고 먹음', '오늘 다 망했다', '오늘 다이어트 망했다', '오랜만에 다시 망함'], answer: 2 },
      { q: '신조어 "소확행"의 뜻은?', choices: ['소소하지만 확실한 행복', '소문난 확실한 행운', '소리 높여 확실히 행동', '소중한 학급 행사'], answer: 0 },
      { q: '신조어 "많관부"의 뜻은?', choices: ['많은 관심 부탁드립니다', '많은 관광지 부러워', '많이 관전 부탁해', '많은 관리 부분'], answer: 0 },
      { q: '신조어 "분조카"의 뜻은?', choices: ['분리수거 조심 카드', '분위기 좋은 카페', '분명히 조용한 카톡', '분식 조리 카메라'], answer: 1 },
      { q: '신조어 "캘박"의 뜻은?', choices: ['캘리포니아 박물관', '캘린더 박제 (일정 저장)', '캘린더 박수', '캘리그래피 박사'], answer: 1 },
      { q: '신조어 "농협은행"의 뜻은?', choices: ['농산물 협동 은행', '너무 예쁘다 (넘흐옙흐넹)', '농구 협회 응원', '농촌 체험 행운'], answer: 1 }
    ],

    // '넌센스게임.pptx' 20문제 100% 반영
    nonsense: [
      { q: '어벤저스가 쓰는 펜은?', choices: ['블랙펜서 (블랙펜써)', '아이언펜', '캡틴펜', '스파이더펜'], answer: 0 },
      { q: '3월에는 대학생을 절대 못 이기는 이유는?', choices: ['신입생이라서', '개강하니까', '봄방학이라서', '시험이 없어서'], answer: 1 },
      { q: '괌에서 낳은 아기를 세 글자로 뭐라고 부를까요?', choices: ['괌아기', '괌베이', '과매기', '괌둥이'], answer: 2 },
      { q: '무가 눈물을 흘릴 때 하는 말은?', choices: ['무서워', '무뚝뚝', '무시무시', '무한도전'], answer: 1 },
      { q: '바둑 기사 이세돌 아들 돌잔치를 여섯 글자로 하면?', choices: ['이세돌이세돌', '이세돌아들돌', '바둑돌돌잔치', '이세돌축하해'], answer: 0 },
      { q: '신사가 자기소개할 때 하는 말은?', choices: ['신사동', '신사임당', '신사답게', '신사숙녀'], answer: 1 },
      { q: '스님이 공중부양을 하다를 여섯 글자로 줄이면?', choices: ['스님하늘날다', '어중이 떠중이', '공중스님비행', '부양하는스님'], answer: 1 },
      { q: '덜 자란 옥수수를 세 글자로 하면?', choices: ['작수수', '아이콘', '어린콘', '미니콘'], answer: 1 },
      { q: '바나나우유가 웃으면 "빙그레", 그럼 바나나가 웃으면?', choices: ['바나나킥', '바나나빵', '바나나하하', '바나나스마일'], answer: 0 },
      { q: '도둑놈들이 가장 싫어하는 과자는?', choices: ['홈런볼', '누네띠네', '포카칩', '새우깡'], answer: 1 },
      { q: '가수 "비"가 로스앤젤레스에 갈 것이다를 네 글자로 줄이면?', choices: ['비LA감', 'LA갈비', 'LA비행', '비LA가'], answer: 1 },
      { q: '누룽지를 영어로 하면?', choices: ['바비 브라운 (밥이 브라운)', '라이스 블랙', '코리안 토스트', '크리스피 옐로우'], answer: 0 },
      { q: '숫소가 암소의 발을 밟았을 때 하는 말은?', choices: ['소미안해', '암소쏘리', '음메미안', '카우쏘리'], answer: 1 },
      { q: '팥이 목마르다고 콩한테 하는 말은?', choices: ['콩 물줘', '콩 나물', '팥물주세요', '콩아마시자'], answer: 1 },
      { q: '입 모양이 S자인 사람은?', choices: ['EBS (입이에스)', 'KBS', 'MBC', 'SBS'], answer: 0 },
      { q: '차가 다니는 도로에 사람이 갑자기 뛰어들면?', choices: ['올리브유', '카놀라유 (카-놀라유)', '포도씨유', '참기름유'], answer: 1 },
      { q: '닭에게 사이즈가 작은 옷을 입히면?', choices: ['꼬꼬댁', '꼭-끼오', '닭답답', '치킨타이트'], answer: 1 },
      { q: '전화로 세운 건물은?', choices: ['콜로세움', '폰타워', '벨빌딩', '링캐슬'], answer: 0 },
      { q: '햄버거는 무슨 색깔일까요?', choices: ['브라운', '버건디 (버거인디)', '옐로우', '레드버거'], answer: 1 },
      { q: '혀가 거짓말할 때 쓰는 말은?', choices: ['전"혀" 아닙니다!', '혀가 꼬였어요', '거짓혀입니다', '혀끝말입니다'], answer: 0 }
    ]
  }
};
