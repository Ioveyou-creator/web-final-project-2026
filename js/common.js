// ========== common.js : 두 페이지 공통 기능 ==========

// ========== 다크모드 ==========
const toggleBtn = document.querySelector('.toggle-btn');

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    toggleBtn.textContent = '라이트모드';
  } else {
    toggleBtn.textContent = '다크모드';
  }
}

toggleBtn.addEventListener('click', toggleDarkMode);

// ========== 모바일 햄버거 메뉴 ==========
const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('.menu a');

function toggleMenu() {
  menu.classList.toggle('open');

  if (menu.classList.contains('open')) {
    hamburger.textContent = '✕';
  } else {
    hamburger.textContent = '☰';
  }
}

hamburger.addEventListener('click', toggleMenu);

// 메뉴 링크를 누르면 메뉴 닫기
menuLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('open');
    hamburger.textContent = '☰';
  });
});
