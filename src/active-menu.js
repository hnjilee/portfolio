// 구현 계획
// 1. 모든 섹션과 메뉴 아이템 요소들을 가져온다
// 2. IntersectionObserver를 통해 섹션들을 관찰한다
// 3. 보여지는 섹션에 해당하는 메뉴 아이템을 활성화한다
// 보여지는 섹션
// - 다수의 섹션이 동시에 보여질 경우, 가장 첫 번째 섹션을 선택
// - 맨 마지막 contact 섹션이 보여질 경우, 가장 마지막 섹션을 선택

const sectionIds = [
  '#home',
  '#about',
  '#skills',
  '#work',
  '#testimonials',
  '#contact',
];
const sections = sectionIds.map(id => document.querySelector(id));
const menuItems = sectionIds.map(id =>
  document.querySelector(`[href="${id}"]`),
);
const visibleSections = sectionIds.map(() => false);
let activeMenu = menuItems[0];

const options = {
  rootMargin: '-20% 0px 0px 0px',
  threshold: [0, 0.99],
};
const observer = new IntersectionObserver(observerCallback, options);
sections.forEach(section => observer.observe(section));

function observerCallback(entries) {
  let selectLastOne;

  entries.forEach(entry => {
    const index = sectionIds.indexOf(`#${entry.target.id}`);
    visibleSections[index] = entry.isIntersecting;

    selectLastOne =
      index === sectionIds.length - 1 &&
      entry.isIntersecting &&
      entry.intersectionRatio >= 0.95;

    const activeIndex = selectLastOne
      ? sectionIds.length - 1
      : findFirstIntersection(visibleSections);
    selectActiveMenu(activeIndex);

    function findFirstIntersection(intersections) {
      const index = intersections.indexOf(true);
      return index >= 0 ? index : 0;
    }

    function selectActiveMenu(index) {
      const menuItem = menuItems[index];
      activeMenu.classList.remove('menu__item--active');
      if (!menuItem) return;
      activeMenu = menuItems[index];
      activeMenu.classList.add('menu__item--active');
    }
  });
}
