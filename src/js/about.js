// @ts-check

import { createDiv, createSpan } from "./utils.js";

const schedule = [
  { days: "Monday - Saturday", hourStart: "09:00:00", hourEnd: "23:00:00" },
  { days: "Sunday", hourStart: "09:00:00", hourEnd: "15:00:00" },
];

/**
 *
 * @returns {HTMLDivElement}
 */
export default function About() {
  const div = createDiv(
    [
      ...schedule.map((s) =>
        createDiv(
          [createSpan(s.days), createSpan(`${s.hourStart} - ${s.hourEnd}`)],
          ["schedule-row"],
        ),
      ),
      createDiv([createSpan("Subject:"), document.createElement("input")]),
      createDiv([
        createSpan("Description:"),
        document.createElement("textarea"),
      ]),
    ],
    ["about-page"],
  );
  return div;
}
