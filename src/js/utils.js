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

export { setContent, highlightCurrentPage };
