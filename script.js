// 1. 간단 방문자 수 카운트 (브라우저 LocalStorage 활용)
document.addEventListener('DOMContentLoaded', () => {
  let visits = localStorage.getItem('damdam_visits') || 0;
  visits = parseInt(visits) + 1;
  localStorage.setItem('damdam_visits', visits);
  
  const countElement = document.getElementById('visit-count');
  if (countElement) {
    countElement.innerText = visits;
  }
});

// 2. 이미지 모달 확대/축소 동작
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.querySelector('.close-btn');
const zoomableImages = document.querySelectorAll('.zoomable');

// 이미지 클릭 시 모달 열기
zoomableImages.forEach(img => {
  img.addEventListener('click', () => {
    modal.classList.add('show');
    modalImg.src = img.src;
  });
});

// 모달 닫기 함수
const closeModal = () => {
  modal.classList.remove('show');
};

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal || e.target === modalImg) {
    closeModal();
  }
});