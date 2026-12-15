//메인 페이지 전용 기능 

// 갤러리 슬라이더
const swiper = new Swiper('.swiper', {
  loop: true,                
  pagination: {
    el: '.swiper-pagination', 
    clickable: true,          
  },
  navigation: {
    prevEl: '.swiper-button-prev', 
    nextEl: '.swiper-button-next', 
  },
  slidesPerView: 1,   // 기본(모바일): 한 화면에 1장으로 보여주기
  spaceBetween: 24,   
  breakpoints: {
    768: {
      slidesPerView: 2, 
    },
    1440: {
      slidesPerView: 3, // 1440px 이상인 경우 3장으로 보여주기
    },
  },
});

// 스크롤 애니메이션
AOS.init({
  duration: 800, 
  once: true,    
});
