// ========== contact.js : 문의 페이지 전용 기능 ==========

// ========== 문의 유형 콤보박스 ==========
const combo = document.querySelector('.combo');
const comboBtn = document.querySelector('.combo-btn');
const comboItems = document.querySelectorAll('.combo-list li');

// 버튼을 누르면 목록 열기/닫기
comboBtn.addEventListener('click', function () {
  combo.classList.toggle('open');
});

// 항목을 고르면 버튼 글자를 바꾸고 목록 닫기
comboItems.forEach(function (item) {
  item.addEventListener('click', function () {
    comboBtn.textContent = item.textContent;
    combo.classList.remove('open');
  });
});
