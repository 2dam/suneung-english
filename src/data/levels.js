// 코스와 학년. 형식(45문항·70분·발문·번호별 유형)은 모두 수능과 같고, 지문 난이도만 다르다.
//
// 코스
//   a  A코스: 기본. 수능 형식에 익숙해지는 것이 목표. (현재 제작 중)
//   b  B코스: 심화. 같은 형식에서 지문·어휘·추론 난도를 한 단계 높인다. (중1·중2·중3 모두 30회씩 작성 완료. 중1 듣기 음원은 생성 전)
export const COURSES = [
  { id: 'a', name: 'A코스', desc: '기본 · 수능 형식에 익숙해지기', ready: true },
  { id: 'b', name: 'B코스', desc: '심화 · 더 긴 지문과 어려운 추론', ready: true },
]

export const getCourse = (id) => COURSES.find((course) => course.id === id) || COURSES[0]

// 학년 3단계.
//   speechRate  듣기 음성 속도(1.0이 보통 속도)
//   mockCount   코스별 제작 목표 회차 수(코스당 합계 100회)
//   spec        코스별 지문 난이도 기준. scripts/check-content.mjs가 벗어나면 경고한다.
//     readingWords [최소, 최대]  읽기 지문 단어 수(장문 세트는 1.7배까지)
//     scriptWords  최대          듣기 대본 단어 수
//     avgSentence  최대          문장당 평균 단어 수
//     maxSentence  최대          가장 긴 문장의 단어 수
export const LEVELS = [
  {
    id: 'm1',
    name: '중1',
    target: '수능 형식 첫걸음',
    desc: '짧고 쉬운 지문으로 45문항 시험 형식에 익숙해지기. 듣기는 천천히.',
    speechRate: 0.8,
    mockCount: 30,
    spec: {
      a: { readingWords: [35, 95], scriptWords: 75, avgSentence: 12, maxSentence: 18 },
      // a2: A코스 난이도 개정판(문항에 rev: 2). B코스(b2)보다 한 단계 아래이되 지문 길이·오답 정교함을 높여 변별력을 키운다.
      a2: { readingWords: [65, 115], minByType: { purpose: 55, mood: 65, claim: 60 }, longWords: { g41: [130, 180], g43: [170, 240] }, scriptWords: 75, avgSentence: 14, maxSentence: 24 },
      b: { readingWords: [60, 130], scriptWords: 100, avgSentence: 15, maxSentence: 22 },
      // b2: B코스 중1 읽기(문항에 rev: 2). A코스 중1(a2)보다 한 단계 위, B코스 중2(b2)보다 아래. 듣기는 b 기준을 쓴다.
      b2: { readingWords: [110, 170], minByType: { purpose: 90, mood: 100, claim: 95 }, longWords: { g41: [190, 250], g43: [260, 330] }, scriptWords: 100, avgSentence: 17, maxSentence: 28 },
    },
  },
  {
    id: 'm2',
    name: '중2',
    target: '수능 형식 다지기',
    desc: '조금 긴 지문과 다양한 문법으로 유형별 풀이 방법을 익히기.',
    speechRate: 0.9,
    mockCount: 30,
    spec: {
      a: { readingWords: [55, 125], scriptWords: 100, avgSentence: 15, maxSentence: 21 },
      a2: { readingWords: [90, 150], minByType: { purpose: 75, mood: 85, claim: 80 }, longWords: { g41: [170, 225], g43: [230, 300] }, scriptWords: 100, avgSentence: 18, maxSentence: 30 },
      // B코스 중2 = EBS 「중학 수능특강 영어 유형+실전」(중3용) 수준
      b: { readingWords: [90, 165], scriptWords: 130, avgSentence: 18, maxSentence: 26 },
      // b2: 지문 길이를 실제 수능 문제지(영어영역_문제지.pdf)에서 측정한 값에 맞춘 개정판(문항에 rev: 2가 있는 회차).
      //     장문은 41~42번(g41)·43~45번(g43) 별도 범위. 짧은 구조 유형(안내문·도표)만 최소 길이에서 제외한다.
      b2: { readingWords: [150, 230], minByType: { purpose: 110, mood: 125, claim: 115 }, longWords: { g41: [250, 310], g43: [330, 410] }, scriptWords: 130, avgSentence: 26, maxSentence: 40 },
    },
  },
  {
    id: 'm3',
    name: '중3',
    target: '수능 형식 완성',
    desc: '수능과 같은 길이에 가까운 지문으로 시간 배분까지 연습하기.',
    speechRate: 0.95,
    mockCount: 40,
    spec: {
      a: { readingWords: [75, 160], scriptWords: 125, avgSentence: 17, maxSentence: 26 },
      a2: { readingWords: [110, 175], minByType: { purpose: 90, mood: 100, claim: 95 }, longWords: { g41: [200, 260], g43: [270, 340] }, scriptWords: 125, avgSentence: 21, maxSentence: 34 },
      // B코스 중3 = EBS 고1·고2 1학기 교재(수능특강 계열 입문~학력평가) 수준
      b: { readingWords: [120, 200], scriptWords: 160, avgSentence: 21, maxSentence: 32 },
      b2: { readingWords: [150, 230], minByType: { purpose: 110, mood: 125, claim: 115 }, longWords: { g41: [250, 310], g43: [330, 410] }, scriptWords: 160, avgSentence: 28, maxSentence: 44 },
    },
  },
]

export const getLevel = (id) => LEVELS.find((level) => level.id === id) || null
