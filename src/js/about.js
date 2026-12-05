// @ts-check

import { createDiv, createSpan } from "./utils.js";

const schedule = [
  { days: "Monday - Saturday", hourStart: "09:00", hourEnd: "23:00" },
  { days: "Sunday", hourStart: "09:00", hourEnd: "15:00" },
];

const facts = [
  { label: "Since", value: "2018" },
  { label: "Cuisine", value: "Seasonal" },
  { label: "Seats", value: "48" },
];

/**
 * @returns {HTMLDivElement}
 */
export default function About() {
  const hero = document.createElement("h2");
  hero.textContent = "Our story";
  hero.classList.add("hero");

  const story = createDiv(
    [
      (() => {
        const p = document.createElement("p");
        p.textContent =
          "We opened in 2018 with a simple idea: cook with what the season gives, " +
          "serve honest portions, and treat everyone like they're coming home. " +
          "The menu changes every few weeks because the market does too.";
        p.classList.add("about-text");
        return p;
      })(),
      (() => {
        const p = document.createElement("p");
        p.textContent =
          "The bread is baked every morning, the coffee is roasted a few streets away, " +
          "and the team has worked together for years. Come in on a rainy Tuesday — " +
          "they'll probably remember you next time.";
        p.classList.add("about-text");
        return p;
      })(),
    ],
    ["about-story"],
  );

  const factsRow = createDiv(
    facts.map((f) =>
      createDiv(
        [
          createSpan(f.label, ["fact-label"]),
          createSpan(f.value, ["fact-value"]),
        ],
        ["fact"],
      ),
    ),
    ["about-facts"],
  );

  const scheduleSection = createDiv(
    [
      (() => {
        const h = document.createElement("h3");
        h.textContent = "Hours";
        h.classList.add("section-subtitle");
        return h;
      })(),
      createDiv(
        schedule.map((s) =>
          createDiv(
            [createSpan(s.days), createSpan(`${s.hourStart} – ${s.hourEnd}`)],
            ["schedule-row"],
          ),
        ),
        ["schedule"],
      ),
    ],
    ["about-schedule"],
  );

  return createDiv([hero, story, factsRow, scheduleSection], ["about-page"]);
}
