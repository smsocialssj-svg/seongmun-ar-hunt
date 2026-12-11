/**
 * ============================================================================
 * 🏫 성문중학교 AR 알파벳 보물찾기 — 통합 설정 파일 (seongmun-ar/config.js)
 * ============================================================================
 *
 * 📌 선생님 수정 안내:
 *   - 퀴즈 문항, 성문중 8대 특별실 체크포인트, 조별 필수 단어, 50장 카드 구성을
 *     이 파일에서 자유롭게 수정하실 수 있습니다.
 *   - 수정 후 저장하면 학생 웹앱(index.html), 관리자 콘솔(admin.html),
 *     50장 카드 인쇄기(cards.html)에 모두 자동 반영됩니다.
 * ============================================================================
 */

window.SEONGMUN_CONFIG = {
  meta: {
    schoolName: '성문중학교',
    title: '성문 AR 알파벳 트레저 헌트',
    subtitle: 'SEONGMUN MIDDLE SCHOOL · STEAM AR TREASURE HUNT',
    defaultMinutes: 30,
    adminPin: '1211',
    // ★ 무료 백엔드 연결 설정:
    //   - 기본값 '/api/seongmun-sync' (로컬 서버 + Cloudflare 무료 터널 또는 Netlify)
    //   - GitHub Pages 등 무료 정적 호스팅 + 구글 앱스 스크립트(GAS) 조합 사용 시
    //     아래를 GAS 웹앱 배포 주소('https://script.google.com/macros/s/.../exec')로 바꾸세요!
    apiUrl: 'https://script.google.com/macros/s/AKfycbyk-4ha0F2ehmHGbady-XLgDPJnoGY73gOGfBkxajmO7OSEx7Adb-DbqxMIC94Z210H1Q/exec'
  },

  // 조 편성 기본 색상 & 이름
  teamPalette: [
    { name: '1조 레드폭스', color: '#ef4444', bg: 'rgba(239,68,68,0.18)' },
    { name: '2조 블루오션', color: '#3b82f6', bg: 'rgba(59,130,246,0.18)' },
    { name: '3조 에메랄드', color: '#10b981', bg: 'rgba(16,185,129,0.18)' },
    { name: '4조 골든스타', color: '#f59e0b', bg: 'rgba(245,158,11,0.18)' },
    { name: '5조 바이올렛', color: '#a855f7', bg: 'rgba(168,85,247,0.18)' },
    { name: '6조 시안웨이브', color: '#06b6d4', bg: 'rgba(6,182,212,0.18)' },
    { name: '7조 로즈스파크', color: '#ec4899', bg: 'rgba(236,72,153,0.18)' },
    { name: '8조 라임러너', color: '#84cc16', bg: 'rgba(132,204,22,0.18)' },
    { name: '9조 오렌지썬', color: '#f97316', bg: 'rgba(249,115,22,0.18)' },
    { name: '10조 인디고문', color: '#6366f1', bg: 'rgba(99,102,241,0.18)' }
  ],

  // --------------------------------------------------------------------------
  // 📚 2022 개정 영어과 교육과정 기반 조별 문법·문장구조 미션 10종 (중1~2)
  //   - 기존 GAS 백엔드와 100% 무중단 호환되도록 legacyWord와 code 모두 매핑!
  // --------------------------------------------------------------------------
  grammarMissions: [
    {
      code: 'SUGGEST', legacyWord: 'SCIENCE',
      title: '권유형 (제안하기)',
      pattern: "Let's + 동사원형 ~",
      example: "Let's play soccer.",
      guide: "친구에게 함께 하자고 제안하는 문장을 만들어 보세요! (Let's 또는 Why don't we 활용)",
      checkRegex: /\b(LET'S|LETS|WHY\s+DON'T\s+WE|SHALL\s+WE)\b/i
    },
    {
      code: 'IMPERATIVE', legacyWord: 'SCHOOL',
      title: '명령문 (지시·응원)',
      pattern: "동사원형 ~ / Be ~ / Don't ~",
      example: 'Be happy today.',
      guide: "주어(You) 없이 동사원형(또는 Be / Don't)으로 시작하는 응원·안내 문장을 만들어 보세요!",
      checkRegex: /^(BE|DO|DON'T|DONT|GO|OPEN|CLOSE|PLAY|STUDY|KEEP|HELP|COME|LOOK|STOP|RUN|READ|WRITE|LISTEN|EAT|DRINK|LOVE|SMILE|HAVE|TAKE|MAKE|TRY|ENJOY|SAVE|CLEAN|USE|TURN)\b/i
    },
    {
      code: 'QUESTION', legacyWord: 'FRIEND',
      title: '의문문 (질문하기)',
      pattern: 'Do / Can / Are / Is ~ ?',
      example: 'Can you swim?',
      guide: '상대방에게 묻는 영어 질문 문장을 만들어 보세요! (Do, Can, Are, Is, What, Where 등 활용)',
      checkRegex: /^(DO|DOES|DID|CAN|ARE|IS|AM|WILL|WHAT|WHERE|WHO|WHEN|WHY|HOW)\b|\?$/i
    },
    {
      code: 'NEGATIVE', legacyWord: 'DREAM',
      title: '부정문 만들기',
      pattern: "don't / doesn't / isn't / can't / not",
      example: "I don't like rain.",
      guide: "'~하지 않는다 / ~이 아니다' 뜻의 부정 표현(not, don't, isn't, can't 등)을 넣어 만들어 보세요!",
      checkRegex: /\b(NOT|DON'T|DONT|DOESN'T|DOESNT|ISN'T|ISNT|AREN'T|ARENT|CAN'T|CANT|CANNOT|WON'T|WONT|NEVER)\b/i
    },
    {
      code: 'PROGRESSIVE', legacyWord: 'PLANET',
      title: '현재진행형 (~하는 중이다)',
      pattern: 'am / is / are + 동사-ing',
      example: 'We are eating lunch.',
      guide: '지금 하고 있는 동작을 be동사(am/is/are) + 동사-ing 형태로 표현해 보세요!',
      checkRegex: /\b(AM|IS|ARE)\b.*\b[A-Z]+ING\b/i
    },
    {
      code: 'WILL', legacyWord: 'MUSIC',
      title: '미래 표현 (~할 것이다)',
      pattern: 'will + 동사원형 ~',
      example: 'We will win today.',
      guide: '앞으로의 계획이나 다짐을 will + 동사원형(또는 be going to)으로 표현해 보세요!',
      checkRegex: /\b(WILL|GOING\s+TO)\b/i
    },
    {
      code: 'MODAL', legacyWord: 'FUTURE',
      title: '조동사 문장 (능력·충고)',
      pattern: 'can / should / must + 동사원형',
      example: 'You can do it.',
      guide: 'can(~할 수 있다), should/must(~해야 한다) 뒤에 동사원형을 붙여 문장을 만들어 보세요!',
      checkRegex: /\b(CAN|SHOULD|MUST|MAY)\b/i
    },
    {
      code: 'EXIST', legacyWord: 'ENERGY',
      title: '존재문 (~가 있다)',
      pattern: 'There is / There are ~',
      example: 'There is a big tree.',
      guide: "어떤 사물이나 장소가 있다는 뜻을 'There is ~' 또는 'There are ~'로 표현해 보세요!",
      checkRegex: /\bTHERE\s+(IS|ARE)\b/i
    },
    {
      code: 'COMPARE', legacyWord: 'NATURE',
      title: '비교급 문장 (~보다 더)',
      pattern: '비교급(-er / more) + than ~',
      example: 'Cats are faster than dogs.',
      guide: "두 대상을 비교해 '형용사-er + than' 또는 'more + 형용사 + than' 문장을 만들어 보세요!",
      checkRegex: /\bTHAN\b/i
    },
    {
      code: 'TOINF', legacyWord: 'SMART',
      title: 'to부정사 (~하기를 원하다/좋아하다)',
      pattern: 'want to / like to + 동사원형',
      example: 'I want to eat pizza.',
      guide: "'want to ~', 'like to ~', 'need to ~', 'hope to ~'처럼 to + 동사원형을 활용해 만들어 보세요!",
      checkRegex: /\bTO\s+[A-Z]{2,}\b/i
    }
  ],

  // 조별 필수 단어 풀 (레거시 호환용 유지)
  requiredWordPool: [
    { word: 'SUGGEST', meaning: '권유형' },
    { word: 'IMPERATIVE', meaning: '명령문' },
    { word: 'QUESTION', meaning: '의문문' },
    { word: 'NEGATIVE', meaning: '부정문' },
    { word: 'PROGRESSIVE', meaning: '현재진행형' },
    { word: 'WILL', meaning: '미래 표현' },
    { word: 'MODAL', meaning: '조동사 문장' },
    { word: 'EXIST', meaning: '존재문' },
    { word: 'COMPARE', meaning: '비교급 문장' },
    { word: 'TOINF', meaning: 'to부정사' }
  ],

  // 서버에서 받은 code/word로 문법 미션 객체를 찾아주는 공통 헬퍼
  getGrammarMission: function (codeOrWord) {
    const key = String(codeOrWord || '').trim().toUpperCase();
    const list = this.grammarMissions || [];
    const found = list.find((m) => m.code === key || m.legacyWord === key);
    if (found) return found;
    // 선생님이 임의 텍스트를 직접 입력한 경우 그대로 표시
    return {
      code: key || 'CUSTOM',
      title: key ? `자유 문법 미션 (${key})` : '권유형 (제안하기)',
      pattern: "Let's + 동사원형 ~",
      example: "Let's play soccer.",
      guide: '조원들과 모은 알파벳으로 2단어 이상 영어 문장을 완성해 제출하세요!',
      checkRegex: null
    };
  },

  // 개수 소비형 다빈도 자음 8종 (성문중 8대 특별실 릴레이 + AR 터치 파밍!)
  countedLetters: ['S', 'T', 'R', 'N', 'L', 'D', 'C', 'M'],

  // 성문중학교 8대 특별실 체크포인트 (각 다빈도 자음과 1:1 매칭)
  locations: {
    'LOC-SCI': {
      id: 'LOC-SCI',
      name: '과학실',
      spot: '과학실 실험대 / 입구 앞',
      letter: 'S',
      cardId: 'SM-19',
      icon: '🧪',
      color: '#10b981',
      missionTitle: '과학실 AR 분자 터치 파밍',
      instruction: '성문중 과학실로 이동해 [과학실 체크포인트 QR]을 스캔하세요! 인증 후 AR 터치 게임으로 S를 대량 수집합니다.'
    },
    'LOC-ART': {
      id: 'LOC-ART',
      name: '미술실',
      spot: '미술실 책상 위',
      letter: 'T',
      cardId: 'SM-20',
      icon: '🎨',
      color: '#f43f5e',
      missionTitle: '미술실 AR 팔레트 터치 파밍',
      instruction: '성문중 미술실로 이동해 책상 위 [미술실 체크포인트 QR]을 스캔하세요! 인증 후 AR 터치 게임으로 T를 대량 수집합니다.'
    },
    'LOC-MUS': {
      id: 'LOC-MUS',
      name: '음악실',
      spot: '음악실 피아노 / 입구 앞',
      letter: 'R',
      cardId: 'SM-18',
      icon: '🎵',
      color: '#a855f7',
      missionTitle: '음악실 AR 리듬 터치 파밍',
      instruction: '성문중 음악실로 이동해 [음악실 체크포인트 QR]을 스캔하세요! 인증 후 AR 터치 게임으로 R을 대량 수집합니다.'
    },
    'LOC-WOD': {
      id: 'LOC-WOD',
      name: '목공실',
      spot: '목공실 작업대 앞',
      letter: 'N',
      cardId: 'SM-14',
      icon: '🪚',
      color: '#d97706',
      missionTitle: '목공실 AR 나무블록 터치 파밍',
      instruction: '성문중 목공실로 이동해 [목공실 체크포인트 QR]을 스캔하세요! 인증 후 AR 터치 게임으로 N을 대량 수집합니다.'
    },
    'LOC-COM': {
      id: 'LOC-COM',
      name: '컴퓨터실',
      spot: '컴퓨터실 앞 / 교탁',
      letter: 'L',
      cardId: 'SM-12',
      icon: '💻',
      color: '#06b6d4',
      missionTitle: '컴퓨터실 AR 코딩버블 터치 파밍',
      instruction: '성문중 컴퓨터실로 이동해 [컴퓨터실 체크포인트 QR]을 스캔하세요! 인증 후 AR 터치 게임으로 L을 대량 수집합니다.'
    },
    'LOC-GYM': {
      id: 'LOC-GYM',
      name: '체육관',
      spot: '체육관 입구 앞',
      letter: 'D',
      cardId: 'SM-04',
      icon: '🏀',
      color: '#f97316',
      missionTitle: '체육관 AR 스피드 터치 파밍',
      instruction: '성문중 체육관으로 이동해 [체육관 체크포인트 QR]을 스캔하세요! 인증 후 AR 터치 게임으로 D를 대량 수집합니다.'
    },
    'LOC-CHP': {
      id: 'LOC-CHP',
      name: '예배실',
      spot: '예배실 입구 앞',
      letter: 'C',
      cardId: 'SM-03',
      icon: '🕊️',
      color: '#6366f1',
      missionTitle: '예배실 AR 빛방울 터치 파밍',
      instruction: '성문중 예배실로 이동해 [예배실 체크포인트 QR]을 스캔하세요! 인증 후 AR 터치 게임으로 C를 대량 수집합니다.'
    },
    'LOC-STR': {
      id: 'LOC-STR',
      name: '운동장 창고',
      spot: '운동장 창고(컨테이너) 앞',
      letter: 'M',
      cardId: 'SM-13',
      icon: '🏟️',
      color: '#eab308',
      missionTitle: '운동장 창고 AR 보물 터치 파밍',
      instruction: '성문중 운동장 창고(컨테이너)로 이동해 [운동장 창고 체크포인트 QR]을 스캔하세요! 인증 후 AR 터치 게임으로 M을 대량 수집합니다.'
    }
  },

  // 조커 연계 수집 퀘스트 4종
  jokerQuests: {
    'SM-27': { id: 'SM-27', name: '조커 퀘스트 #1', require: ['J', 'K'], desc: '희귀 알파벳 J와 K를 모두 모으면 만능 조커 ★ 1개를 얻습니다!' },
    'SM-28': { id: 'SM-28', name: '조커 퀘스트 #2', require: ['Q', 'Z'], desc: '희귀 알파벳 Q와 Z를 모두 모으면 만능 조커 ★ 1개를 얻습니다!' },
    'SM-29': { id: 'SM-29', name: '조커 퀘스트 #3', require: ['V', 'X'], desc: '희귀 알파벳 V와 X를 모두 모으면 만능 조커 ★ 1개를 얻습니다!' },
    'SM-30': { id: 'SM-30', name: '조커 퀘스트 #4', require: ['W', 'Y'], desc: '희귀 알파벳 W와 Y를 모두 모으면 만능 조커 ★ 1개를 얻습니다!' }
  },

  // 함정 방어전 미니 OX 퀴즈 풀 (함정 카드에서 10초 안에 맞히면 탈출!)
  trapDefenseQuizzes: [
    { q: '지구는 태양계에서 세 번째로 태양에 가까운 행성이다.', a: true },
    { q: '물은 0℃에서 끓고 100℃에서 언다.', a: false },
    { q: '영어 단어 "Apple"의 첫 글자는 모음(Vowel)이다.', a: true },
    { q: '식물의 광합성은 주로 뿌리에서 일어난다.', a: false },
    { q: '삼각형의 세 내각의 합은 180도이다.', a: true },
    { q: '소리는 진공 상태인 우주 공간에서도 아주 잘 전달된다.', a: false },
    { q: '영어에서 "She go to school"은 문법적으로 올바른 문장이다.', a: false },
    { q: '컴퓨터에서 1바이트(Byte)는 8비트(Bit)이다.', a: true },
    { q: '태양은 스스로 빛을 내는 항성(별)이다.', a: true },
    { q: '사람의 정상 체온은 약 36.5℃이다.', a: true }
  ],

  // --------------------------------------------------------------------------
  // 🃏 50장 그림 카드 마스터 데이터 (SM-01 ~ SM-50)
  //   - demoQuick: true 인 카드는 오늘 12시 시연용 "퀵 샘플 세트"에 포함됩니다!
  //   - type:
  //       'quiz'     : 중1~2 교과/상식 퀴즈 → 무한 사용 알파벳 해금
  //       'relay'    : 성문중 8대 특별실 이동 + 체크포인트 QR → AR 터치 파밍 (다빈도 자음 1~4개)
  //       'ar_shake' : AR 흔들기(에너지 충전) → 무한 사용 알파벳 해금
  //       'ar_timing': AR 과녁 타이밍 맞추기 → 무한 사용 알파벳 해금
  //       'ar_scramble': AR 영단어 철자 조합 → 무한 사용 알파벳 해금
  //       'joker'    : 연계 수집 퀘스트 등록 (J+K 등) → 완료 시 조커 ★ 지급
  //       'chance'   : 보너스 찬스 (랜덤 다빈도 자음 +1 또는 힌트)
  //       'trap'     : 함정 카드 (AR 글리치 + 20초 잠금 또는 10초 방어퀴즈 탈출)
  // --------------------------------------------------------------------------
  cards: [
    // === A ~ Z (SM-01 ~ SM-26) ===
    {
      id: 'SM-01', letter: 'A', type: 'ar_shake', themeIcon: '🚀', themeName: '우주 에너지', demoQuick: true,
      title: 'AR 에너지 충전 미션',
      desc: '스마트폰을 힘차게 흔들어(또는 버튼을 빠르게 탭해) AR 로켓 에너지를 100%까지 채우세요!',
      targetHits: 14
    },
    {
      id: 'SM-02', letter: 'B', type: 'ar_shooting', themeIcon: '🎯', themeName: '드론 슈팅', demoQuick: true,
      title: 'AR 홀로그램 드론 요격',
      desc: '카메라 공간에 나타난 에너지 드론 7기를 레이저로 요격하세요! 붉은 방해 드론은 피하세요!',
      targetKills: 7,
      timeLimit: 20
    },
    {
      id: 'SM-03', letter: 'C', type: 'relay', locationId: 'LOC-CHP', themeIcon: '🕊️', themeName: '성문 릴레이', demoQuick: false,
      title: '성문중 릴레이 미션 · 예배실',
      desc: '예배실 입구 앞 체크포인트 QR을 스캔하고 AR 터치 게임으로 C를 수집하세요!'
    },
    {
      id: 'SM-04', letter: 'D', type: 'relay', locationId: 'LOC-GYM', themeIcon: '🏀', themeName: '성문 릴레이', demoQuick: false,
      title: '성문중 릴레이 미션 · 체육관',
      desc: '체육관 입구 앞 체크포인트 QR을 스캔하고 AR 터치 게임으로 D를 수집하세요!'
    },
    {
      id: 'SM-05', letter: 'E', type: 'ar_timing', themeIcon: '⚡', themeName: '빛의 과녁', demoQuick: true,
      title: 'AR 정밀 타이밍 스캔',
      desc: '움직이는 에너지 바가 초록색 AR 과녁 중앙에 들어왔을 때 2번 정확히 포착하세요!',
      targetSuccess: 2
    },
    {
      id: 'SM-06', letter: 'F', type: 'quiz', themeIcon: '🌍', themeName: '지구 과학', demoQuick: false,
      subject: '중1 과학',
      question: '지구 표면의 약 70%를 덮고 있는 것은 무엇일까요?',
      choices: ['사막', '바다(물)', '빙하', '화산'],
      answer: 1
    },
    {
      id: 'SM-07', letter: 'G', type: 'ar_shooting', themeIcon: '🛸', themeName: '우주 슈팅', demoQuick: false,
      title: 'AR 중력 코어 슈팅',
      desc: '떠다니는 AR 중력 코어 7기를 정밀 사격해 알파벳 G를 해금하세요!',
      targetKills: 7,
      timeLimit: 20
    },
    {
      id: 'SM-08', letter: 'H', type: 'quiz', themeIcon: '💧', themeName: '화학 기초', demoQuick: true,
      subject: '중1~2 과학',
      question: '물(H₂O)을 구성하는 두 가지 원소는 수소(H)와 무엇일까요?',
      choices: ['산소(O)', '탄소(C)', '질소(N)', '철(Fe)'],
      answer: 0
    },
    {
      id: 'SM-09', letter: 'I', type: 'ar_scramble', themeIcon: '🔤', themeName: '영어 암호', demoQuick: true,
      title: 'AR 영단어 암호 해독',
      desc: '흩어진 철자를 순서대로 눌러 "아이디어 / 생각"을 뜻하는 영단어를 완성하세요!',
      word: 'IDEA',
      meaning: '아이디어, 생각'
    },
    {
      id: 'SM-10', letter: 'J', type: 'quiz', themeIcon: '🪐', themeName: '태양계 탐험', demoQuick: true,
      subject: '중1~2 과학',
      question: '태양계 행성 중 크기가 가장 큰 행성(Jupiter)은 무엇일까요?',
      choices: ['화성', '토성', '목성', '해왕성'],
      answer: 2
    },
    {
      id: 'SM-11', letter: 'K', type: 'quiz', themeIcon: '🇰🇷', themeName: '역사 상식', demoQuick: true,
      subject: '중1 사회/역사',
      question: '조선 세종대왕이 백성을 위해 창제해 1446년에 반포한 문자는?',
      choices: ['이두', '훈민정음', '향찰', '갑골문자'],
      answer: 1
    },
    {
      id: 'SM-12', letter: 'L', type: 'relay', locationId: 'LOC-COM', themeIcon: '💻', themeName: '성문 릴레이', demoQuick: false,
      title: '성문중 릴레이 미션 · 컴퓨터실',
      desc: '컴퓨터실 앞 체크포인트 QR을 스캔하고 AR 터치 게임으로 L을 수집하세요!'
    },
    {
      id: 'SM-13', letter: 'M', type: 'relay', locationId: 'LOC-STR', themeIcon: '🏟️', themeName: '성문 릴레이', demoQuick: true,
      title: '성문중 릴레이 미션 · 운동장 창고',
      desc: '운동장 창고(컨테이너) 앞 체크포인트 QR을 스캔하고 AR 터치 게임으로 M을 수집하세요!'
    },
    {
      id: 'SM-14', letter: 'N', type: 'relay', locationId: 'LOC-WOD', themeIcon: '🪚', themeName: '성문 릴레이', demoQuick: false,
      title: '성문중 릴레이 미션 · 목공실',
      desc: '목공실 작업대 앞 체크포인트 QR을 스캔하고 AR 터치 게임으로 N을 수집하세요!'
    },
    {
      id: 'SM-15', letter: 'O', type: 'ar_shake', themeIcon: '🌊', themeName: '파도 에너지', demoQuick: true,
      title: 'AR 음파 공명 미션',
      desc: '스마트폰을 흔들어(또는 탭해) AR 파동 게이지를 100%까지 공명시키세요!',
      targetHits: 12
    },
    {
      id: 'SM-16', letter: 'P', type: 'ar_shooting', themeIcon: '🔫', themeName: '레이저 슈팅', demoQuick: false,
      title: 'AR 플라즈마 타겟 슈팅',
      desc: '이동하는 플라즈마 타겟 8기를 제한 시간 안에 레이저로 격파하세요!',
      targetKills: 8,
      timeLimit: 22
    },
    {
      id: 'SM-17', letter: 'Q', type: 'ar_math_code', themeIcon: '🔢', themeName: 'IQ 4자리 암호', demoQuick: true,
      subject: 'IQ 수학 배열 (4자리)',
      title: '4자리 IQ 사칙연산 암호 해독',
      examples: ['3 ★ 2  =  65', '4 ★ 3  =  127', '5 ★ 4  =  209'],
      prompt: '6 ★ 5  =  ?  (4자리 숫자)',
      answer: '3011',
      hint: '💡 힌트: 앞 숫자×뒤 숫자의 결과와, 앞 숫자+뒤 숫자의 결과를 나란히 이어 붙여 보세요! (6×5와 6+5)'
    },
    {
      id: 'SM-18', letter: 'R', type: 'relay', locationId: 'LOC-MUS', themeIcon: '🎵', themeName: '성문 릴레이', demoQuick: false,
      title: '성문중 릴레이 미션 · 음악실',
      desc: '음악실 앞 체크포인트 QR을 스캔하고 AR 터치 게임으로 R을 수집하세요!'
    },
    {
      id: 'SM-19', letter: 'S', type: 'relay', locationId: 'LOC-SCI', themeIcon: '🧪', themeName: '성문 릴레이', demoQuick: true,
      title: '성문중 릴레이 미션 · 과학실',
      desc: '과학실 앞 체크포인트 QR을 스캔하고 AR 터치 게임으로 S를 수집하세요!'
    },
    {
      id: 'SM-20', letter: 'T', type: 'relay', locationId: 'LOC-ART', themeIcon: '🎨', themeName: '성문 릴레이', demoQuick: true,
      title: '성문중 릴레이 미션 · 미술실',
      desc: '미술실 책상 위 체크포인트 QR을 스캔하고 AR 터치 게임으로 T를 수집하세요!'
    },
    {
      id: 'SM-21', letter: 'U', type: 'ar_timing', themeIcon: '🌌', themeName: '은하 스캔', demoQuick: false,
      title: 'AR 궤도 도킹 미션',
      desc: '움직이는 탐사선이 초록색 도킹 구간에 들어왔을 때 2번 정확히 탭하세요!',
      targetSuccess: 2
    },
    {
      id: 'SM-22', letter: 'V', type: 'ar_math_code', themeIcon: '🧮', themeName: 'IQ 5자리 암호', demoQuick: false,
      subject: 'IQ 수학 배열 (5자리)',
      title: '5자리 IQ 사칙연산 암호 해독',
      examples: ['5 ◇ 2  =  7103', '6 ◇ 3  =  9183'],
      prompt: '8 ◇ 4  =  ?  (5자리 숫자)',
      answer: '12324',
      hint: '💡 힌트: [합(A+B)] → [곱(A×B)] → [차(A−B)] 순서대로 세 결과를 이어 붙여 보세요!'
    },
    {
      id: 'SM-23', letter: 'W', type: 'quiz', themeIcon: '🗣️', themeName: '영어 문법', demoQuick: false,
      subject: '중1 영어',
      question: '빈칸에 알맞은 말은? "_____ are you doing now?"',
      choices: ['Who', 'What', 'When', 'Where'],
      answer: 1
    },
    {
      id: 'SM-24', letter: 'X', type: 'quiz', themeIcon: '⭕', themeName: '원주율 개념', demoQuick: true,
      subject: '중1 수학',
      question: '원주율 π(파이)를 단순히 공식으로만 쓰기 쉽지만, 사실 π는 원의 크기와 관계없이 항상 일정한 비율입니다. π의 정확한 뜻은?',
      choices: ['원의 반지름 ÷ 지름', '원의 둘레 ÷ 지름', '원의 넓이 ÷ 반지름', '지름 ÷ 원의 둘레'],
      answer: 1
    },
    {
      id: 'SM-25', letter: 'Y', type: 'quiz', themeIcon: '🧭', themeName: '영어 어휘', demoQuick: false,
      subject: '중1 영어',
      question: '영어 단어 "Yesterday"의 반대 개념으로 "내일"을 뜻하는 단어는?',
      choices: ['Today', 'Tomorrow', 'Tonight', 'Together'],
      answer: 1
    },
    {
      id: 'SM-26', letter: 'Z', type: 'quiz', themeIcon: '🦁', themeName: '생태계', demoQuick: false,
      subject: '중1 과학',
      question: '식물이 빛 에너지를 이용해 물과 이산화탄소로 양분(포도당)을 만드는 과정은?',
      choices: ['증산 작용', '광합성', '호흡 작용', '소화 작용'],
      answer: 1
    },

    // === 조커 연계 수집 퀘스트 4장 (SM-27 ~ SM-30) ===
    {
      id: 'SM-27', type: 'joker', jokerId: 'SM-27', themeIcon: '🃏', themeName: '조커 퀘스트', demoQuick: true,
      title: '황금 조커 퀘스트 #1 (J + K)',
      desc: '희귀 알파벳 J와 K를 모두 수집하면 어떤 알파벳으로든 변신하는 조커 ★를 드립니다!'
    },
    {
      id: 'SM-28', type: 'joker', jokerId: 'SM-28', themeIcon: '🃏', themeName: '조커 퀘스트', demoQuick: false,
      title: '황금 조커 퀘스트 #2 (Q + Z)',
      desc: '희귀 알파벳 Q와 Z를 모두 수집하면 만능 조커 ★를 드립니다!'
    },
    {
      id: 'SM-29', type: 'joker', jokerId: 'SM-29', themeIcon: '🃏', themeName: '조커 퀘스트', demoQuick: false,
      title: '황금 조커 퀘스트 #3 (V + X)',
      desc: '희귀 알파벳 V와 X를 모두 수집하면 만능 조커 ★를 드립니다!'
    },
    {
      id: 'SM-30', type: 'joker', jokerId: 'SM-30', themeIcon: '🃏', themeName: '조커 퀘스트', demoQuick: false,
      title: '황금 조커 퀘스트 #4 (W + Y)',
      desc: '희귀 알파벳 W와 Y를 모두 수집하면 만능 조커 ★를 드립니다!'
    },

    // === 추가 교과·상식 퀴즈 & 모음 보충 보너스 4장 (SM-31 ~ SM-34) ===
    {
      id: 'SM-31', letter: 'A', type: 'ar_math_code', themeIcon: '🔐', themeName: 'IQ 6자리 암호', demoQuick: false,
      subject: 'IQ 수학 배열 (6자리)',
      title: '6자리 IQ 사칙연산 암호 해독',
      examples: ['3 ◆ 2  =  654', '5 ◆ 4  =  20916'],
      prompt: '7 ◆ 5  =  ?  (6자리 숫자)',
      answer: '351225',
      hint: '💡 힌트: [앞×뒤] → [앞+뒤] → [뒤×뒤(제곱)] 순서대로 세 결과를 이어 붙여 보세요!'
    },
    {
      id: 'SM-32', letter: 'E', type: 'quiz', themeIcon: '🔋', themeName: '에너지 상식', demoQuick: false,
      subject: '중1~2 과학',
      question: '빛의 삼원색(RGB)에 해당하는 세 가지 색은?',
      choices: ['빨강, 노랑, 파랑', '빨강, 초록, 파랑', '초록, 보라, 검정', '빨강, 주황, 노랑'],
      answer: 1
    },
    {
      id: 'SM-33', letter: 'I', type: 'quiz', themeIcon: '📏', themeName: '원과 지름', demoQuick: false,
      subject: '중1 수학',
      question: '지름이 10cm인 원이 있습니다. 공식(10π)을 넘어 실제 길이를 떠올려 보면, 이 원의 둘레는 지름의 약 몇 배이며 대략 얼마일까요?',
      choices: ['약 2배 (약 20cm)', '약 3.14배 (약 31.4cm)', '약 6.28배 (약 62.8cm)', '지름과 같다 (약 10cm)'],
      answer: 1
    },
    {
      id: 'SM-34', letter: 'O', type: 'quiz', themeIcon: '📐', themeName: '도형 합동', demoQuick: false,
      subject: '중1 수학',
      question: '두 삼각형이 모양과 크기가 완전히 똑같은 "합동"이 되는 조건(SSS, SAS, ASA)에 해당하지 않는 것은?',
      choices: ['세 변의 길이가 각각 같다 (SSS)', '두 변과 그 끼인각이 같다 (SAS)', '한 변과 양 끝각이 같다 (ASA)', '세 각의 크기만 각각 같다 (AAA)'],
      answer: 3
    },

    // === 힌트 & 보너스 찬스 카드 6장 (SM-35 ~ SM-40) ===
    {
      id: 'SM-35', type: 'chance', rewardType: 'random_counted', themeIcon: '🎁', themeName: '행운 상자', demoQuick: true,
      title: '성문 행운 보급상자 #1',
      desc: '특별 보너스! 다빈도 자음(S, T, R, N, L, D, C, M) 중 1개를 즉시 +1 보급받습니다!'
    },
    {
      id: 'SM-36', type: 'chance', rewardType: 'random_counted', themeIcon: '💎', themeName: '행운 상자', demoQuick: false,
      title: '성문 행운 보급상자 #2',
      desc: '보물 상자 발견! 다빈도 자음 중 1개를 즉시 +1 보급받습니다!'
    },
    {
      id: 'SM-37', type: 'chance', rewardType: 'hint', themeIcon: '🧭', themeName: '비밀 지도', demoQuick: false,
      title: '비밀 탐험 힌트 #1',
      hintText: '💡 릴레이 꿀팁: 과학실(S), 미술실(T), 음악실(R), 목공실(N)에 체크포인트 QR이 숨어 있어요! 조원끼리 흩어져서 출발해 보세요!',
      desc: '학교 릴레이 체크포인트 정보를 획득하고 보너스 점수 +20점을 얻습니다!'
    },
    {
      id: 'SM-38', type: 'chance', rewardType: 'hint', themeIcon: '🔭', themeName: '비밀 지도', demoQuick: false,
      title: '비밀 탐험 힌트 #2',
      hintText: '💡 릴레이 꿀팁: 컴퓨터실(L), 체육관(D), 예배실(C), 운동장 창고(M)에서 AR 터치 게임을 하면 다빈도 자음을 최대 4개까지 파밍할 수 있어요!',
      desc: '학교 릴레이 체크포인트 정보를 획득하고 보너스 점수 +20점을 얻습니다!'
    },
    {
      id: 'SM-39', type: 'chance', rewardType: 'random_counted', themeIcon: '⚡', themeName: '스피드 보급', demoQuick: false,
      title: '스피드 자음 보급 #3',
      desc: '빠른 탐색 보너스! 다빈도 자음 중 1개를 즉시 +1 보급받습니다!'
    },
    {
      id: 'SM-40', type: 'chance', rewardType: 'random_counted', themeIcon: '🏆', themeName: '황금 보급', demoQuick: false,
      title: '황금 자음 보급 #4',
      desc: '행운의 카드! 다빈도 자음 중 1개를 즉시 +1 보급받습니다!'
    },

    // === 함정(트랩) / 꽝 카드 10장 (SM-41 ~ SM-50) ===
    {
      id: 'SM-41', type: 'trap', trapKind: 'glitch', themeIcon: '👾', themeName: '미스터리 카드', demoQuick: true,
      title: '⚠️ AR 시스템 글리치 함정!',
      desc: '함정 카드에 걸렸습니다! 20초간 스캐너가 마비되지만, 10초 방어 퀴즈를 맞히면 즉시 탈출할 수 있습니다!'
    },
    {
      id: 'SM-42', type: 'trap', trapKind: 'fog', themeIcon: '🌫️', themeName: '미스터리 카드', demoQuick: false,
      title: '🌫️ 안개 경보! 시야 차단 함정',
      desc: '짙은 AR 안개가 카메라를 덮었습니다! 방어 퀴즈로 안개를 걷어내세요!'
    },
    {
      id: 'SM-43', type: 'trap', trapKind: 'siren', themeIcon: '🚨', themeName: '미스터리 카드', demoQuick: false,
      title: '🚨 보안 경보 발동!',
      desc: '꽝! 보안 레이저를 건드렸습니다. 방어 퀴즈에 성공하면 즉시 해제됩니다!'
    },
    {
      id: 'SM-44', type: 'trap', trapKind: 'freeze', themeIcon: '🧊', themeName: '미스터리 카드', demoQuick: false,
      title: '🧊 빙결 함정! 스캐너 동결',
      desc: '스캐너가 얼어붙었습니다! 퀴즈로 얼음을 녹이거나 20초 기다리세요.'
    },
    {
      id: 'SM-45', type: 'trap', trapKind: 'glitch', themeIcon: '🌀', themeName: '미스터리 카드', demoQuick: false,
      title: '🌀 차원 왜곡 꽝 카드!',
      desc: '앗, 빈 보물상자입니다! 방어 퀴즈를 맞히면 +15점 위로 보너스까지!'
    },
    {
      id: 'SM-46', type: 'trap', trapKind: 'fog', themeIcon: '👻', themeName: '미스터리 카드', demoQuick: false,
      title: '👻 장난꾸러기 유령 출현!',
      desc: '유령이 알파벳을 숨기고 도망갔습니다! 퀴즈를 맞혀 유령을 쫓아내세요.'
    },
    {
      id: 'SM-47', type: 'trap', trapKind: 'siren', themeIcon: '💥', themeName: '미스터리 카드', demoQuick: false,
      title: '💥 미니 폭탄 함정!',
      desc: '카드가 펑 터지며 꽝이 나왔습니다! 10초 안에 해체 퀴즈를 풀어보세요.'
    },
    {
      id: 'SM-48', type: 'trap', trapKind: 'freeze', themeIcon: '🕸️', themeName: '미스터리 카드', demoQuick: false,
      title: '🕸️ 거미줄 포획 함정!',
      desc: '끈적한 AR 거미줄에 걸렸습니다! 방어 퀴즈로 탈출하세요.'
    },
    {
      id: 'SM-49', type: 'trap', trapKind: 'glitch', themeIcon: '🤖', themeName: '미스터리 카드', demoQuick: false,
      title: '🤖 해킹 로봇 방해 공작!',
      desc: '로봇이 스캐너를 잠시 잠갔습니다! 퀴즈로 보안 코드를 복구하세요.'
    },
    {
      id: 'SM-50', type: 'trap', trapKind: 'fog', themeIcon: '🃏', themeName: '미스터리 카드', demoQuick: false,
      title: '🎭 페이크 보물 함정!',
      desc: '진짜 보물인 줄 알았지만 가짜 카드였습니다! 퀴즈로 멋지게 방어하세요.'
    },

    // === A4 4분할 여백 제로 보너스 2장 (총 52장 = A4 13장 딱 맞춤!) ===
    {
      id: 'SM-51', letter: 'U', type: 'quiz', themeIcon: '📐', themeName: '거듭제곱 원리', demoQuick: false,
      subject: '중1 수학',
      question: '음수를 여러 번 곱할 때 부호 규칙을 떠올려 보세요! (-1)을 짝수 번 곱한 (-1)²⁰²⁶ 의 값은 무엇일까요?',
      choices: ['-2026', '-1', '+1', '+2026'],
      answer: 2
    },
    {
      id: 'SM-52', type: 'chance', rewardType: 'random_counted', themeIcon: '👑', themeName: '황금 보급', demoQuick: false,
      title: '성문 스페셜 황금 보급 #5',
      desc: '행운의 보너스 카드! 다빈도 자음(S, T, R, N, L, D, C, M) 중 1개를 즉시 +1 보급받습니다!'
    }
  ]
};
