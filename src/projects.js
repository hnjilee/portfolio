'use strict';

const categories = document.querySelector('.categories');
const projects = document.querySelectorAll('.project');
const projectsContainer = document.querySelector('.projects');

categories.addEventListener('click', e => {
  handleActiveSelection(e.target);

  const category = e.target.dataset.category;
  if (!category) return;
  filterProjects(category);
});

function handleActiveSelection(target) {
  const activeCategory = document.querySelector('.category--active');
  activeCategory.classList.remove('category--active');

  const clickedCategory = target;
  clickedCategory.classList.add('category--active');
}

function filterProjects(category) {
  projectsContainer.classList.add('projects--animation-out');
  setTimeout(() => {
    projects.forEach(project => {
      if (category === '*' || project.dataset.type === category) {
        project.classList.remove('project--hidden');
      } else {
        project.classList.add('project--hidden');
      }
    });
    projectsContainer.classList.remove('projects--animation-out');
  }, 250);
}
