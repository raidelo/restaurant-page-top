// @ts-check

import { createDiv, createSpan } from "./utils.js";

const menu = [
  {
    category: "Starters",
    items: [
      {
        id: 1,
        name: "Sourdough bread",
        price: "$6.50",
        description: "Baked daily, served with herb butter and sea salt.",
        featured: true,
      },
      {
        id: 2,
        name: "Soup of the day",
        price: "$8.00",
        description:
          "Made with seasonal ingredients. Ask about today's option.",
        featured: false,
      },
      {
        id: 3,
        name: "Cheese board",
        price: "$14.00",
        description:
          "Selection of artisan cheeses with fig jam and toasted walnuts.",
        featured: false,
      },
    ],
  },
  {
    category: "Main courses",
    items: [
      {
        id: 4,
        name: "Rosemary roast chicken",
        price: "$22.00",
        description:
          "Free-range chicken with rustic potatoes, glazed carrots and natural jus.",
        featured: false,
      },
      {
        id: 5,
        name: "Mushroom risotto",
        price: "$19.00",
        description:
          "Carnaroli rice, wild mushrooms, parmesan and truffle oil.",
        featured: true,
      },
      {
        id: 6,
        name: "Baked salmon",
        price: "$24.00",
        description:
          "Fresh salmon with roasted vegetables, lemon and dill sauce.",
        featured: false,
      },
    ],
  },
  {
    category: "Desserts",
    items: [
      {
        id: 7,
        name: "Apple tart",
        price: "$9.00",
        description: "Caramelized apples, cinnamon and vanilla ice cream.",
        featured: false,
      },
      {
        id: 8,
        name: "Chocolate fondant",
        price: "$10.00",
        description: "Molten chocolate cake with fresh raspberries.",
        featured: true,
      },
    ],
  },
  {
    category: "Drinks",
    items: [
      {
        id: 9,
        name: "Specialty coffee",
        price: "$4.50",
        description:
          "Single-origin beans, locally roasted. Available as espresso or filter.",
        featured: false,
      },
      {
        id: 10,
        name: "Ginger lemonade",
        price: "$5.00",
        description: "Freshly squeezed, with a touch of ginger and fresh mint.",
        featured: false,
      },
    ],
  },
];

/**
 * @returns {HTMLDivElement}
 */
export default function Menu() {
  const div = createDiv(
    menu.map((section) =>
      createDiv(
        [
          (() => {
            const title = document.createElement("h3");
            title.textContent = section.category;
            title.classList.add("menu-category-title");
            return title;
          })(),
          createDiv(
            section.items.map((item) => {
              const itemDiv = createDiv(
                [
                  createSpan(item.name, ["menu-item-name"]),
                  createSpan(item.price, ["menu-item-price"]),
                  createSpan(item.description, ["menu-item-description"]),
                ],
                ["menu-item"],
              );
              if (item.featured) {
                itemDiv.dataset.featured = "";
              }
              return itemDiv;
            }),
            ["menu-items"],
          ),
        ],
        ["menu-category"],
      ),
    ),
    ["menu-page"],
  );
  return div;
}
