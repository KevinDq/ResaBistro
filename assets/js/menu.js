import { dishes } from "./data/dishes.js";

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("menu-container");
  if (!container) return;

  const grouped = groupByCategory(dishes);

  for (const category in grouped) {
    const section = document.createElement("section");
    section.innerHTML = `
      <h2>${capitalize(category)}</h2>
      <div class="menu-grid">
        ${grouped[category].map(renderDish).join("")}
      </div>
    `;
    container.appendChild(section);
  }
});

function groupByCategory(items) {
  return items.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});
}

function renderDish(dish) {
  return `
    <article class="dish-card">
      <h3>${dish.name}</h3>
      <p>${dish.price.toFixed(2)} €</p>
      ${
        dish.allergens.length
          ? `<span>Allergènes : ${dish.allergens.join(", ")}</span>`
          : ""
      }
    </article>
  `;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
