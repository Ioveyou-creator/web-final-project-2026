// ========== main.js : 메인 페이지 전용 기능 ==========

// ========== 갤러리 슬라이더 (Swiper) ==========
const swiper = new Swiper('.swiper', {
  loop: true,                // 마지막 다음에 처음으로 이어짐
  pagination: {
    el: '.swiper-pagination', // 아래 점 표시
    clickable: true,          // 점을 눌러서 이동
  },
  navigation: {
    prevEl: '.swiper-button-prev', // 이전 화살표
    nextEl: '.swiper-button-next', // 다음 화살표
  },
  slidesPerView: 1,   // 기본(모바일) : 한 화면에 1장
  spaceBetween: 24,   // 슬라이드 사이 간격(px)
  breakpoints: {
    768: {
      slidesPerView: 2, // 768px 이상 : 2장
    },
    1440: {
      slidesPerView: 3, // 1440px 이상 : 3장
    },
  },
});

// ========== 스크롤 애니메이션 (AOS) ==========
AOS.init({
  duration: 800, // 애니메이션 시간(ms)
  once: true,    // 한 번만 실행
});
