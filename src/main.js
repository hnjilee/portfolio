'use strict';

const header = document.querySelector('.header');
const headerHeight = header.offsetHeight;
document.addEventListener('scroll', () => {
  if (window.scrollY > headerHeight) {
    header.classList.add('header--color-primary');
  } else {
    header.classList.remove('header--color-primary');
  }
});

const home = document.querySelector('.home-container');
const homeHeight = home.offsetHeight;
document.addEventListener('scroll', () => {
  home.style.opacity = `${1 - window.scrollY / homeHeight}`;
});

const floatingButton = document.querySelector('.floating-button');
document.addEventListener('scroll', () => {
  if (window.scrollY > homeHeight / 3) {
    floatingButton.classList.remove('floating-button--hidden');
  } else {
    floatingButton.classList.add('floating-button--hidden');
  }
});

const toggleButton = document.querySelector('.toggle-button');
const menu = document.querySelector('.menu');
toggleButton.addEventListener('click', () => {
  menu.classList.toggle('menu--shown');
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A' || e.target.tagName === 'LI') {
    menu.classList.remove('menu--shown');
  }
});
