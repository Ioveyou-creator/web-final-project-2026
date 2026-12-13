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
    combo.classList.remove('error'); // 고르면 에러 표시 지우기
  });
});

// ========== 필수 입력 검사 ==========
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const submitBtn = document.querySelector('#submitBtn');

function checkForm() {
  // 이름
  if (nameInput.value === '') {
    nameInput.classList.add('error');
  } else {
    nameInput.classList.remove('error');
  }

  // 이메일
  if (emailInput.value === '') {
    emailInput.classList.add('error');
  } else {
    emailInput.classList.remove('error');
  }

  // 문의 유형 : 아직 고르지 않았으면 버튼 글자가 '선택하세요' 그대로
  if (comboBtn.textContent === '선택하세요') {
    combo.classList.add('error');
  } else {
    combo.classList.remove('error');
  }

  // 문의 내용
  if (messageInput.value === '') {
    messageInput.classList.add('error');
  } else {
    messageInput.classList.remove('error');
  }
}

submitBtn.addEventListener('click', checkForm);
