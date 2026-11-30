// @ts-check

/**
 *
 * @param {string} selector
 * @returns {Element}
 */
function $(selector) {
  const node = document.querySelector(selector);
  if (!node) throw new Error(`Node ${node} doesn't exist`);
  return node;
}

/**
 *
 * @param {HTMLDivElement} element
 */
function setContent(element) {
  const content = $("#content");

  content.replaceChildren(element);
}

/**
 * @param {"home" | "menu" | "about"} page
 */
function highlightCurrentPage(page) {
  const nodes = document.querySelectorAll("nav > a");

  nodes.forEach((node) => {
    if (node.matches(`a[data-route="${page}"]`)) {
      node.classList.add("current-page");
    } else {
      node.classList.remove("current-page");
    }
  });
}

/**
 *
 * @param {string} textContent
 * @param {string[]} [classList]
 * @returns {HTMLSpanElement}
 */
function createSpan(textContent, classList) {
  const s = document.createElement("span");
  s.textContent = textContent;
  if (classList) classList.forEach((c) => s.classList.add(c));
  return s;
}

/**
 *
 * @param {HTMLElement[]} elements
 * @param {string[]} [classList]
 * @returns {HTMLDivElement}
 */
function createDiv(elements, classList) {
  const s = document.createElement("div");
  s.append(...elements);
  if (classList) classList.forEach((c) => s.classList.add(c));
  return s;
}

export { setContent, highlightCurrentPage, createSpan, createDiv };
