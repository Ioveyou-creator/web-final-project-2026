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
