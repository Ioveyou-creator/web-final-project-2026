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

// ========== 폼 검사 + 성공 모달 ==========
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const dateInput = document.querySelector('#date');
const messageInput = document.querySelector('#message');
const submitBtn = document.querySelector('#submitBtn');
const emailMsg = document.querySelector('#emailMsg');
const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.close');
const okBtn = document.querySelector('.modal-ok');

// 이메일 형식 : (@ 앞 글자) @ (도메인) . (끝 글자)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkForm() {
  let isValid = true; // 하나라도 틀리면 false로 바뀜

  // 이름
  if (nameInput.value === '') {
    nameInput.classList.add('error');
    isValid = false;
  } else {
    nameInput.classList.remove('error');
  }

  // 이메일 : 빈칸 → 형식 틀림 → 통과
  if (emailInput.value === '') {
    emailInput.classList.add('error');
    emailMsg.textContent = '이메일을 입력해 주세요.';
    isValid = false;
  } else if (emailPattern.test(emailInput.value) === false) {
    emailInput.classList.add('error');
    emailMsg.textContent = '이메일 형식이 올바르지 않아요. (예: hello@example.com)';
    isValid = false;
  } else {
    emailInput.classList.remove('error');
  }

  // 문의 유형 : 아직 고르지 않았으면 버튼 글자가 '선택하세요' 그대로
  if (comboBtn.textContent === '선택하세요') {
    combo.classList.add('error');
    isValid = false;
  } else {
    combo.classList.remove('error');
  }

  // 문의 내용
  if (messageInput.value === '') {
    messageInput.classList.add('error');
    isValid = false;
  } else {
    messageInput.classList.remove('error');
  }

  // 모두 통과하면 성공 모달 열기
  if (isValid === true) {
    modal.classList.add('open');
  }
}

submitBtn.addEventListener('click', checkForm);

// ========== 문의 성공 모달 닫기 ==========
function closeModal() {
  modal.classList.remove('open');

  // 입력했던 내용 비우기
  nameInput.value = '';
  emailInput.value = '';
  phoneInput.value = '';
  dateInput.value = '';
  messageInput.value = '';
  comboBtn.textContent = '선택하세요';
}

closeBtn.addEventListener('click', closeModal);
okBtn.addEventListener('click', closeModal);
