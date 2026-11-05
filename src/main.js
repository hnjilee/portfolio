const header = document.querySelector('.header');
const headerHeight = header.offsetHeight;
document.addEventListener('scroll', () => {
  if (window.scrollY > headerHeight) {
    header.classList.add('header--color-primary');
  } else {
    header.classList.remove('header--color-primary');
  }
});
