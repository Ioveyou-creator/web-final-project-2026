# 기획서

## 1. 주제 · 브랜드명 · 타깃

| 항목 | 내용 |
|---|---|
| 주제 | 브랜드 소개 (가상의 로컬 공방 카페) |
| 브랜드명 | 겹겹 Coffee & Craft |
| 한 줄 소개 | 종이 한 겹, 향 한 겹, 실 한 겹, 그리고 커피 한 잔. 취향을 겹겹이 쌓는 공방 카페 |
| 타깃 | 주말에 이색 원데이 클래스를 찾는 20~30대, 친구·연인과 함께할 체험을 찾는 사람 |

**브랜드 컨셉**
- 스크랩 다이어리 · 조향(향수) · 향초 · 러그 터프팅 클래스와 카페를 함께 운영한다.
- 브랜드명 '겹겹'은 종이를, 향을(탑·미들·베이스 노트), 실을 겹겹이 쌓는다는 공통점에서 지었다.
- 남향의 큰 창으로 햇살이 드는 공간을 떠올리며, 라이트브라운 벽 위에 아이보리 소파를 둔 느낌으로 색을 정했다.

**컬러**

| 역할 | 라이트 모드 | 다크 모드 |
|---|---|---|
| 배경 | `#E8D5C0` 라이트브라운 | `#2B211B` 딥 브라운 |
| 카드 · 폼 · 모달 | `#FFF8EE` 아이보리 | `#3A2D24` |
| 메인 (버튼 · 강조) | `#87573B` 브라운 | `#C8946E` |
| 글자 | `#4A3428` | `#F5EBDD` |
| 보조 글자 | `#6E5547` | `#C9B8A6` |
| 포인트 | `#566F49` 식물 초록 | `#8FAF80` |

## 2. 페이지 구성 (섹션 4개 이상)

**메인 페이지 `index.html`**

| 순서 | 섹션 | 레이아웃 |
|---|---|---|
| 1 | 히어로 | 배경 이미지 + 슬로건 + 예약 버튼 |
| 2 | 브랜드 스토리 | 이미지와 글을 좌우로 나눈 flex 레이아웃 |
| 3 | 클래스 소개 | 클래스 4개 카드 grid (PC 4열 · 태블릿 2열 · 모바일 1열) |
| 4 | 카페 메뉴 | 메뉴판 표(table) |
| 5 | 작업물 갤러리 | Swiper 슬라이더 |
| 6 | 후기 | 살짝 기울어진 메모지 카드 |

섹션마다 레이아웃을 다르게 해서 같은 디자인이 반복되지 않게 한다.

이미지 출처: [Unsplash](https://unsplash.com) 무료 이미지

**문의하기 페이지 `contact.html`**
- 입력 항목: 이름 · 이메일 · 문의 유형 · 연락처 · 희망 날짜 · 문의 내용
- 필수 입력: 이름 · 이메일 · 문의 유형 · 문의 내용 (4개)
- 문의하기 버튼을 누르면 검사 후, 통과하면 성공 모달을 띄운다. (실제 전송 없음)

**공통**
- 헤더(로고 · 메뉴 · 다크모드 버튼 · 햄버거 버튼)와 푸터(주소 · 운영시간 · SNS)를 두 페이지에 똑같이 넣는다.
- 로고를 누르면 메인으로, 메뉴의 '문의하기'를 누르면 문의 페이지로 이동한다.

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 사용 위치 | 이유 |
|---|---|---|
| Swiper | 메인 · 작업물 갤러리 | 수강생 작품 사진을 많이 보여주면서 화면 공간은 적게 차지하기 위해 |
| AOS | 메인 · 각 섹션 | 스크롤할 때 섹션이 한 겹씩 쌓이듯 나타나게 해서 '겹겹' 컨셉을 살리기 위해 |

## 4. 필수 요건 배치 계획

| 요건 | 위치 |
|---|---|
| 반응형 | 두 페이지 전체. 1439px 이하는 태블릿, 767px 이하는 모바일 레이아웃. 모바일에서 메뉴가 햄버거 버튼으로 바뀌고, 클래스 카드는 4열 → 2열 → 1열로 바뀜 |
| 다크모드 | 헤더의 다크모드 버튼. 누르면 body에 `dark-mode` 클래스가 붙고, CSS 변수 색이 바뀌어 페이지 전체 색이 전환됨. 두 페이지 모두 적용, 새로고침하면 라이트모드로 돌아옴 |
| 모달 | 문의 페이지 · 문의 성공 모달 |
| 폼 에러 확인 | 문의 페이지 · 필수 입력 4개 빈칸 검사 + 이메일 형식 검사 + 에러 메시지 |
| 라이브러리 | Swiper(갤러리), AOS(스크롤 애니메이션) |

---

# 코드 설명

## 문항 1. JavaScript: 다크모드 토글 흐름

### 1. 이벤트 연결
브라우저가 HTML을 읽을 때, JS가 이해할 수 있는 DOM으로 형태를 바꿔 줍니다. 그래서 `js/common.js`에서는 찾는 메서드인 `querySelector`로 버튼 클래스인 `toggle-btn`을 미리 찾아, 담은 변수인 `toggleBtn`에 넣어 둘 수 있습니다. 그리고 리스너인 `addEventListener`로 그 버튼에 `click` 이벤트를 연결해 둡니다. 이후 사용자가 버튼을 눌러 `click` 이벤트가 발생하면, 리스너가 실행되는 함수인 `toggleDarkMode`를 실행합니다.

```js
const toggleBtn = document.querySelector('.toggle-btn');
toggleBtn.addEventListener('click', toggleDarkMode);
```

### 2. 함수 동작
실행된 `toggleDarkMode` 함수는 두 가지 일을 순서대로 합니다. 먼저 `body`의 다크모드 클래스를 붙이거나 뗍니다. 그다음 `classList.contains`로 지금 다크모드 상태인지 확인해서, 다크모드이면 버튼 글자를 `textContent`로 '라이트모드'로, 아니면 '다크모드'로 바꿉니다. 그래서 버튼에는 항상 누르면 바뀔 모드가 표시됩니다.

```js
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    toggleBtn.textContent = '라이트모드';
  } else {
    toggleBtn.textContent = '다크모드';
  }
}
```

### 3. 클래스 변화
클래스는 `classList.toggle('dark-mode')` 한 줄로 바꿉니다. `toggle`은 스위치처럼 동작해서, `body`에 `dark-mode` 클래스가 없으면 붙이고 있으면 뗍니다. 그래서 버튼을 누를 때마다 `<body>`와 `<body class="dark-mode">`가 번갈아 바뀝니다. `add`와 `remove`를 따로 쓰지 않아도 하나로 두 상태를 오갈 수 있습니다.

### 4. CSS 연결
`css/common.css`에서는 색을 요소마다 직접 쓰지 않고 CSS 변수로 관리합니다. `:root`에 `--bg`, `--text` 같은 변수에 밝은 색을 넣어 두고, `body.dark-mode`에는 같은 이름의 변수에 어두운 색을 넣어 두었습니다. 실제로 색을 칠할 때는 `var(--bg)`처럼 변수 이름으로만 꺼내 씁니다.

```css
:root {
  --bg: #e8d5c0;
  --text: #4a3428;
}

body.dark-mode {
  --bg: #2b211b;
  --text: #f5ebdd;
}

body {
  background-color: var(--bg);
  color: var(--text);
}
```

그래서 JS가 `body`에 `dark-mode` 클래스를 붙이면, 색 코드 하나하나를 바꾸지 않아도 변수에 들어 있는 값만 어두운 색으로 바뀝니다. 헤더, 카드, 폼, 모달처럼 이 변수를 쓰는 모든 곳이 같이 바뀌기 때문에 페이지 전체 색이 한 번에 전환됩니다. 색을 바꾸고 싶을 때도 변수 한 줄만 고치면 되어서 관리하기 편합니다.

## 문항 2. HTML + CSS: 반응형 영역 설명

구현한 홈페이지에서 클래스 카드 부분을 설명하도록 하겠습니다. 이 부분을 선택한 이유는 화면의 너비가 줄어들수록 한 줄에 모든 카드를 담기 어려워, 너비에 맞춰 열을 줄여야 했기 때문입니다.

### 1. HTML 구조
`index.html`의 클래스 소개 영역은 `<section class="section class">`로 감싸져 있습니다. 그 안의 `<div class="class-list">`가 카드들을 담는 상자이고, 이 상자 안에 같은 클래스 이름을 가진 `<article class="class-card">` 4개(스크랩 다이어리, 조향, 향초, 러그 터프팅)가 들어 있습니다. 카드 4개가 모두 같은 `class-card` 이름표를 달고 있어서, CSS 한 번으로 4개를 같은 모양으로 꾸밀 수 있습니다.

```html
<section class="section class" id="class">
  <div class="inner">
    <div class="class-list">
      <article class="class-card">...</article>
      <article class="class-card">...</article>
      <article class="class-card">...</article>
      <article class="class-card">...</article>
    </div>
  </div>
</section>
```

### 2. 기본 CSS (PC)
`css/main.css`에서 카드를 감싼 `.class-list`에 `display: grid`를 주어 카드를 바둑판처럼 배치했습니다. `grid-template-columns`는 가로 칸(열)을 몇 개로 나눌지 정하는 속성인데, `repeat(4, 1fr)`로 똑같은 너비의 칸 4개를 만들었습니다. 그래서 1440px 이상의 PC 화면에서는 카드 4개가 한 줄에 나란히 보입니다. 카드 사이 간격은 `gap: 24px`입니다.

```css
.class-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
```

### 3. 미디어쿼리에서 바뀌는 속성
기본 CSS는 PC 기준으로 작성하고, 화면이 작아질 때 `max-width` 미디어쿼리로 바뀌는 속성만 다시 적었습니다. 두 구간 모두 `grid-template-columns` 속성 하나만 바뀌고, `display`와 `gap`은 그대로 유지됩니다.

```css
/* 태블릿 */
@media (max-width: 1439px) {
  .class-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 모바일 */
@media (max-width: 767px) {
  .class-list {
    grid-template-columns: 1fr;
  }
}
```

| 화면 | 미디어쿼리 조건 | `grid-template-columns` 값 |
|---|---|---|
| PC | 조건 없음 (기본) | `repeat(4, 1fr)` |
| 태블릿 | `max-width: 1439px` | `repeat(2, 1fr)` |
| 모바일 | `max-width: 767px` | `1fr` |

### 4. 화면 변화
- **PC (1440px 이상)**: 칸이 4개라서 카드 4개가 한 줄에 나란히 보입니다.
- **태블릿 (768px ~ 1439px)**: 칸이 2개로 줄어 카드가 2개씩 두 줄로 배치됩니다. 열이 줄어든 만큼 카드 하나의 너비가 넓어져 사진과 글이 더 크게 보입니다.
- **모바일 (767px 이하)**: 칸이 1개가 되어 카드가 화면 너비를 꽉 채우고, 위에서 아래로 한 장씩 쌓입니다.

열 개수만 바꾸면 grid가 남는 카드를 자동으로 다음 줄로 넘겨 주기 때문에, 카드의 HTML은 그대로 두고 CSS 한 줄로 화면에 맞는 모양을 만들 수 있었습니다.
