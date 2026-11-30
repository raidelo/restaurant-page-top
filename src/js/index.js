// @ts-check

import "../css/style.css";

import Home from "./home.js";
import Menu from "./menu.js";
import About from "./about.js";
import { highlightCurrentPage, setContent } from "./utils.js";

function main() {
  setContent(Home());
  highlightCurrentPage("home");

  document.addEventListener("click", mainClickListener);
}

/**
 *
 * @param {PointerEvent} event
 */
function mainClickListener(event) {
  event.preventDefault();

  const target = event.target;
  if (!(target && target instanceof HTMLElement)) return;

  if (target.matches("a[data-route]")) {
    const route = target.dataset.route;
    if (!route) return;

    const mappings = {
      home: Home,
      menu: Menu,
      about: About,
    };

    switch (route) {
      case "home":
      case "menu":
      case "about":
        break;
      default:
        return;
    }

    setContent(mappings[route]());
    highlightCurrentPage(route);
  }
}

main();
