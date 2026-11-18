/* ════════════════════════════════════════════════════════════════
   TONG 링크허브 중앙 설정  (links/hub-config.js)
   ────────────────────────────────────────────────────────────────
   메뉴를 추가·수정할 때는 이 파일만 고친다. index.html은 손대지 않는다.

   ▸ objects : PC 책가도 위의 사물 하나 = 항목 하나
       id      영문 식별자 (통계에 'hub_object'로 기록)
       label   툴팁·하위 메뉴 제목
       desc    툴팁 한 줄 설명
       hit     [left, top, width, height]  장면 이미지 대비 % 좌표
               (장면: assets/chaekgado/hub_scene.webp, 1672×941)
       tip     'up' | 'down'  툴팁을 사물 위/아래 중 어디에 띄울지 (공간이 없으면 자동 반전)
       href    단일 목적지면 href 하나
       menu    복수 목적지면 [{label, desc, href}] 배열 → 작은 하위 메뉴
       external true면 새 창 (외부 사이트)
       dot     [x, y]  작은 강조점 위치(장면 대비 %). 없으면 사물 중앙
       ask     AI 질문 메뉴용 고정 질문 (menu href의 {ask} 자리에 URL 인코딩되어 들어감)

   ▸ scroll : 모바일 족자 이미지 위의 투명 링크.
       족자 이미지에 글자가 그려져 있으므로 이미지와 같은 순서·같은 대상만 둔다.
       [top, height] 은 족자 이미지 대비 % (가로 범위는 공통 SCROLL_X).
       (족자: assets/chaekgado/mobile_scroll.webp, 941×1672)

   ▸ 족자에 없는 메뉴는 모바일에서 족자 아래 '더 둘러보기'에 자동으로 나타난다.
     (objects의 모든 목적지 중 scroll에 없는 것을 자동 수집)

   href 규칙: 내부 페이지는 '../폴더/' 슬래시형, 홈은 '../'.
   ════════════════════════════════════════════════════════════════ */
window.TONG_HUB = {

  SCROLL_X: [35, 47],   /* 족자 링크 가로 범위: left 35%, width 47% */

  objects: [
    { id:'books', label:'경영전환론', desc:'ABCDE·人營財産·오약으로 읽는 이론체계',
      hit:[7.7, 11, 14.7, 22.5], tip:'down', dot:[11.8, 29], href:'../transformation/' },

    { id:'dxai-book', label:'DX·AI', desc:'AI 기반 경영전환과 업무전환',
      hit:[22.6, 14.5, 3.9, 19], tip:'down', dot:[24.3, 29], href:'../dx-ai/' },

    { id:'vase', label:'TONG 소개', desc:'경영전환연구소 통 TONG',
      hit:[41.8, 10, 8.8, 23.5], tip:'down', dot:[46.2, 29.5], href:'../tong/' },

    { id:'frame', label:'내 AI에게 유영준 물어보기', desc:'ChatGPT · Claude · Gemini',
      hit:[51.8, 11.3, 10.6, 22.4], tip:'down', dot:[57.1, 30.5],
      ask:'경영전환연구소의 유영준 소장에 대해 알려주고 나에게 어떤 도움을 줄 수 있는지 알려줘',
      menu:[
        { label:'ChatGPT에게 물어보기', desc:'질문이 입력된 채 열립니다 · 전송만 누르면 답변',
          href:'https://chatgpt.com/?q={ask}', external:true },
        { label:'Claude에게 물어보기',  desc:'질문이 입력된 채 열립니다 · 전송만 누르면 답변',
          href:'https://claude.ai/new?q={ask}', external:true },
        { label:'Gemini에게 물어보기',  desc:'구글 AI 모드에서 바로 답변',
          href:'https://www.google.com/search?udm=50&q={ask}', external:true }
      ] },

    { id:'monitor-left', label:'링크드인',
      hit:[33.7, 35.8, 18.6, 20], tip:'up', dot:[43, 52], href:'https://www.linkedin.com/in/bxlab', external:true },

    { id:'monitor-right', label:'브런치',
      hit:[52.4, 35.8, 20.2, 20], tip:'up', dot:[62.5, 52], href:'https://brunch.co.kr/@mansudang', external:true },

    { id:'open-book', label:'콘텐츠 서재', desc:'경영전환 이야기와 칼럼 아카이브',
      hit:[10.6, 49, 22.4, 16.5], tip:'up', dot:[21.7, 62.9], href:'../archive/' },

    { id:'brush-pot', label:'자가진단', desc:'경영전환 자가진단센터',
      hit:[4.4, 43, 5.3, 30], tip:'up', dot:[7.1, 66], href:'../diagnosis/' },

    { id:'laptop', label:'홈페이지', desc:'경영전환연구소 통 TONG 홈',
      hit:[35.3, 56.5, 22, 24.5], tip:'up', dot:[47.8, 71.7], href:'../' },

    { id:'teacup', label:'컨설팅', desc:'진단·경영전략 자문·전환 동행·AX',
      hit:[59.6, 59.5, 9.9, 10.8], tip:'up', dot:[65.3, 67.6], href:'../consulting/' },

    { id:'documents', label:'이메일', desc:'jacobliu@workstong.com',
      hit:[57.5, 76.5, 25.5, 13.5], tip:'up', dot:[72.8, 84.5], href:'mailto:jacobliu@workstong.com' },

    { id:'phone', label:'전화', desc:'010-8999-6359',
      hit:[78.2, 61, 7, 17.5], tip:'up', dot:[81.2, 74.4], href:'tel:+821089996359' },

    { id:'calendar', label:'미팅 예약', desc:'커피챗·미팅 일정 잡기 (새 창)',
      hit:[85.4, 57, 13.2, 18.5], tip:'up', dot:[92, 71], href:'https://calendar.app.google/JuNuAFzf13dR8cS29', external:true }
  ],

  /* 모바일 족자 — 이미지에 그려진 7개 메뉴와 1:1 (순서 변경 금지)
     menu가 있는 줄은 누르면 아래에서 선택창이 올라온다. */
  scroll: [
    { label:'TONG 소개',  href:'../tong/',            top:25.06, height:6.22 },
    { label:'경영전환론',  href:'../transformation/',  top:31.34, height:6.22 },
    { label:'자가진단',    href:'../diagnosis/',       top:37.56, height:6.22 },
    { label:'컨설팅',      href:'../consulting/',      top:43.84, height:6.16 },
    { label:'LinkedIn',  href:'https://www.linkedin.com/in/bxlab', top:50.06, height:6.16, external:true },
    { label:'Brunch',    href:'https://brunch.co.kr/@mansudang',   top:56.28, height:6.04, external:true },
    { label:'상담·예약',   top:62.38, height:6.04,
      menu:[
        { label:'미팅 예약',    desc:'커피챗·미팅 일정 잡기',      href:'https://calendar.app.google/JuNuAFzf13dR8cS29', external:true },
        { label:'상담 문의하기', desc:'상담 문의·회사소개서 요청', href:'../contact/' },
        { label:'전화하기',     desc:'010-8999-6359',          href:'tel:+821089996359' },
        { label:'이메일 보내기', desc:'jacobliu@workstong.com', href:'mailto:jacobliu@workstong.com' }
      ] }
  ]
};
