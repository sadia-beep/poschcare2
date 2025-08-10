const container = document.getElementById('container');
const registerBtn = document.getElementById('registerBtn');
const signInBtn = document.getElementById('signInBtn');

registerBtn.addEventListener('click', () => {
  container.classList.add('right-panel-active');
});

signInBtn.addEventListener('click', () => {
  container.classList.remove('right-panel-active');
});
