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
      createDiv(
        [
          ...schedule.map((s) =>
            createDiv(
              [createSpan(s.days), createSpan(`${s.hourStart} - ${s.hourEnd}`)],
              ["schedule-row"],
            ),
          ),
        ],
        ["schedule"],
      ),
      createDiv(
        [
          createDiv(
            [
              createSpan("Subject:"),
              (() => {
                const inp = document.createElement("input");
                inp.id = "subject-input";
                return inp;
              })(),
            ],
            ["contact-subject"],
          ),
          createDiv(
            [
              createSpan("Description:"),
              (() => {
                const inp = document.createElement("textarea");
                inp.id = "description-input";
                return inp;
              })(),
            ],
            ["contact-description"],
          ),
          createDiv(
            [
              (() => {
                const b = document.createElement("button");
                b.id = "content-submit";
                b.type = "submit";
                b.appendChild(createSpan("Submit"));
                return b;
              })(),
              (() => {
                const b = document.createElement("button");
                b.id = "content-discard";
                b.type = "button";
                b.appendChild(createSpan("Discard"));
                return b;
              })(),
            ],
            ["contact-submit-row"],
          ),
        ],
        ["contact"],
      ),
    ],
    ["about-page"],
  );
  return div;
}
