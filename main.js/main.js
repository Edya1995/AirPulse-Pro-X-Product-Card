const addBtn = document.querySelector('.main_btn');

addBtn.addEventListener('click', () => {
  addBtn.textContent = 'Added ✓';
  addBtn.classList.add('is-added');
});