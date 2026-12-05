// @ts-check

import { createDiv, createSpan } from "./utils.js";

const STAR_SVG = `
<?xml version="1.0" encoding="utf-8"?><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
<svg width="800px" height="800px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.15316 5.40838C10.4198 3.13613 11.0531 2 12 2C12.9469 2 13.5802 3.13612 14.8468 5.40837L15.1745 5.99623C15.5345 6.64193 15.7144 6.96479 15.9951 7.17781C16.2757 7.39083 16.6251 7.4699 17.3241 7.62805L17.9605 7.77203C20.4201 8.32856 21.65 8.60682 21.9426 9.54773C22.2352 10.4886 21.3968 11.4691 19.7199 13.4299L19.2861 13.9372C18.8096 14.4944 18.5713 14.773 18.4641 15.1177C18.357 15.4624 18.393 15.8341 18.465 16.5776L18.5306 17.2544C18.7841 19.8706 18.9109 21.1787 18.1449 21.7602C17.3788 22.3417 16.2273 21.8115 13.9243 20.7512L13.3285 20.4768C12.6741 20.1755 12.3469 20.0248 12 20.0248C11.6531 20.0248 11.3259 20.1755 10.6715 20.4768L10.0757 20.7512C7.77268 21.8115 6.62118 22.3417 5.85515 21.7602C5.08912 21.1787 5.21588 19.8706 5.4694 17.2544L5.53498 16.5776C5.60703 15.8341 5.64305 15.4624 5.53586 15.1177C5.42868 14.773 5.19043 14.4944 4.71392 13.9372L4.2801 13.4299C2.60325 11.4691 1.76482 10.4886 2.05742 9.54773C2.35002 8.60682 3.57986 8.32856 6.03954 7.77203L6.67589 7.62805C7.37485 7.4699 7.72433 7.39083 8.00494 7.17781C8.28555 6.96479 8.46553 6.64194 8.82547 5.99623L9.15316 5.40838Z" fill="#1C274C"/>
</svg>
`;

const highlights = [
  {
    id: 1,
    title: "Daily bread",
    text: "Baked every morning with sourdough starter and local flour.",
  },
  {
    id: 2,
    title: "Seasonal cooking",
    text: "The menu changes with the market, not the other way around.",
  },
  {
    id: 3,
    title: "Single-origin coffee",
    text: "Roasted a few blocks away, served as espresso or filter.",
  },
];

const reviews = [
  {
    id: 1,
    name: "Sarah M.",
    role: "Regular since 2022",
    rating: 5,
    text: "We came in on a rainy Tuesday and left feeling like family. The food was honest, the portions generous, and the staff remembered our names by the second visit. This is the kind of place you don't just eat at — you come back to.",
    featured: true,
  },
  {
    id: 2,
    name: "James T.",
    role: "First-time visitor",
    rating: 5,
    text: "Best comfort food I've had in years. The bread alone is worth the trip — warm, crusty, and clearly made with care. Service was fast without feeling rushed. I've already recommended it to half my office.",
    featured: false,
  },
  {
    id: 3,
    name: "Elena R.",
    role: "Local food writer",
    rating: 5,
    text: "A quiet gem. The menu is small, which I appreciate — everything we tried was clearly made with intention. The room feels warm without trying too hard. We'll be back for the seasonal menu.",
    featured: false,
  },
];

/**
 * @returns {HTMLDivElement}
 */
export default function Home() {
  const hero = createDiv(
    [
      (() => {
        const h = document.createElement("h2");
        h.textContent = "Awesome Restaurant";
        h.classList.add("hero");
        return h;
      })(),
      (() => {
        const p = document.createElement("p");
        p.textContent =
          "Honest cooking, fresh bread, and a place worth coming back to.";
        p.classList.add("hero-subtitle");
        return p;
      })(),
      (() => {
        const btn = document.createElement("a");
        btn.textContent = "See the menu";
        btn.href = "#menu";
        btn.dataset.route = "menu";
        btn.classList.add("cta-button");
        return btn;
      })(),
    ],
    ["hero-section"],
  );

  const highlightsSection = createDiv(
    highlights.map((h) =>
      createDiv(
        [
          (() => {
            const t = document.createElement("h3");
            t.textContent = h.title;
            t.classList.add("highlight-title");
            return t;
          })(),
          (() => {
            const p = document.createElement("p");
            p.textContent = h.text;
            p.classList.add("highlight-text");
            return p;
          })(),
        ],
        ["highlight"],
      ),
    ),
    ["highlights-section"],
  );

  const reviewsSection = createDiv(
    [
      (() => {
        const par = document.createElement("p");
        par.textContent = "What our customers think";
        par.classList.add("reviews-title");
        return par;
      })(),

      createDiv(
        reviews.map((r) => {
          const rev = createDiv(
            [
              (() => {
                const par = document.createElement("p");
                par.textContent = r.text;
                par.classList.add("review-text");
                return par;
              })(),
              createDiv(
                [
                  (() => {
                    const stars = createDiv([], ["review-stars"]);
                    let rating = r.rating;
                    if (rating < 0) rating = 0;
                    else if (rating > 5) rating = 5;
                    for (let i = 0; i < rating; i++) {
                      const star = createDiv([], ["review-star"]);
                      star.innerHTML = STAR_SVG;
                      stars.appendChild(star);
                    }
                    return stars;
                  })(),
                  createSpan(r.name, ["review-name"]),
                  createSpan(r.role, ["review-role"]),
                ],
                ["review-footer"],
              ),
            ],
            ["review"],
          );
          if (r.featured) {
            rev.dataset.featured = "";
          }
          return rev;
        }),
        ["reviews-content"],
      ),
    ],
    ["reviews-section"],
  );

  return createDiv([hero, highlightsSection, reviewsSection], ["home-page"]);
}
