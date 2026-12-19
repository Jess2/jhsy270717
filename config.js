/*
 * 청첩장 내용은 이 파일만 고치면 됩니다.
 * - '○○' 로 표시된 곳은 아직 정해지지 않은 임시 값이에요.
 * - 사진·그림은 images/ 폴더에 넣고 경로를 적어 주세요. 비워 두면 '자리' 표시가 나와요.
 */
window.WEDDING = {
  groom: { name: '신랑', en: 'Groom', father: '○○○', mother: '○○○', relation: '아들', photo: '' },
  bride: { name: '신부', en: 'Bride', father: '○○○', mother: '○○○', relation: '딸', photo: '' },

  // 예식 일시 (한국 시간)
  date: '2027-07-17T12:00:00+09:00',

  venue: {
    name: '○○웨딩홀',
    en: '○○ WEDDING HALL',
    hall: '○층 ○○홀',
    address: '서울 ○○구 ○○로 000',
    notice: '', // 예: '○○역 3번 출구에서 도보 5분 거리입니다'
  },

  // 첫 화면
  intro: {
    // 일러스트: 열기 전에 보이고, 열면 표지 사진으로 바뀌어요 (표지 사진과 같은 구도면 가장 자연스러워요)
    illustration: '', // 예: 'images/illustration.jpg'
    // 손글씨 이미지: 배경이 투명한 PNG. 한 줄씩 써지는 것처럼 보여요
    handwriting: '', // 예: 'images/handwriting.png'
    handwritingLines: 4, // 손글씨 이미지 안의 줄 수
    // 손글씨 이미지가 없을 때 대신 보여 줄 문구 ({groom}, {bride} 는 이름으로 바뀝니다)
    lines: ['잘 지내셨나요?', '{groom}과 {bride}, 결혼합니다.', '초록이 가장 짙은 7월,', '그 시작에 함께해 주세요.'],
  },

  // 표지 사진 (세로로 긴 사진이 잘 어울려요)
  cover: { photo: '' }, // 예: 'images/cover.jpg'

  // 인사말 (문단마다 배열 하나)
  greeting: [
    ['서로 다른 계절을 지나온 두 사람이', '같은 계절 안에서 만나', '이제 한 걸음을 함께 내딛으려 합니다.'],
    ['초록이 가장 짙은 여름날,', '저희의 시작을 곁에서 지켜봐 주세요.'],
  ],

  // 장면별 이야기: 장마다 사진을 여러 장 넣을 수 있어요 (src: 사진 경로, cap: 사진 아래 한 줄)
  chapters: [
    {
      title: '처음 만난 날',
      photos: [{ src: '', cap: '사진 설명을 적어 주세요' }, { src: '', cap: '' }, { src: '', cap: '' }],
      text: ['어디서, 어떻게 처음 만났는지', '여기에 적어 주세요.'],
    },
    {
      title: '함께 걸어온 계절',
      photos: [{ src: '', cap: '' }, { src: '', cap: '' }, { src: '', cap: '' }, { src: '', cap: '' }],
      text: ['계절이 여러 번 바뀌는 동안', '서로의 가장 가까운 사람이 되었습니다.'],
    },
    {
      title: '그리고, 약속',
      photos: [{ src: '', cap: '' }, { src: '', cap: '' }],
      text: ['그렇게 평생을', '함께하기로 약속했습니다.'],
    },
  ],

  // 갤러리 사진 (예: 'images/gallery/01.jpg')
  gallery: [],

  // 오시는 길
  transport: [
    { title: '지하철', lines: ['○호선 ○○역 ○번 출구 도보 ○분'] },
    { title: '버스', lines: ['○○ 정류장 하차', '간선 000 · 지선 0000'] },
    { title: '주차', lines: ['건물 지하 주차장 (2시간 무료)'] },
  ],

  // 안내 (누르면 펼쳐짐)
  guide: [
    { title: '식사 안내', body: ['예식 후 ○층 연회장에서 뷔페가 준비되어 있습니다.'] },
    { title: '화환 안내', body: ['마음만 감사히 받겠습니다.', '화환은 정중히 사양합니다.'] },
  ],

  // 마음 전하실 곳 (kakaopay: 카카오페이 송금 링크가 있으면 적어 주세요)
  accounts: {
    groom: [
      { role: '신랑', name: '신랑', bank: '○○은행', number: '000-0000-0000', kakaopay: '' },
      { role: '아버지', name: '○○○', bank: '○○은행', number: '000-0000-0000', kakaopay: '' },
      { role: '어머니', name: '○○○', bank: '○○은행', number: '000-0000-0000', kakaopay: '' },
    ],
    bride: [
      { role: '신부', name: '신부', bank: '○○은행', number: '000-0000-0000', kakaopay: '' },
      { role: '아버지', name: '○○○', bank: '○○은행', number: '000-0000-0000', kakaopay: '' },
      { role: '어머니', name: '○○○', bank: '○○은행', number: '000-0000-0000', kakaopay: '' },
    ],
  },

  // 마지막 엔딩 크레딧 (비워 두면 위 내용으로 자동으로 만들어져요)
  credits: [],

  // 배경 음악 (예: 'audio/bgm.mp3', 비워 두면 음악 버튼이 숨겨져요)
  music: '',
  musicTitle: '', // 엔딩 크레딧에 들어갈 곡 이름
};
