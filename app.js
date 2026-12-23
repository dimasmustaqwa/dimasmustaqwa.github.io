const itemElement = (item, className = "item-chip") => {
  const chip = document.createElement("span");
  chip.className = className;

  const icon = document.createElement("span");
  icon.className = "item-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = item.icon || "📦";

  const text = document.createElement("span");
  text.className = "item-copy";
  const name = document.createElement("span");
  name.className = "item-name";
  name.textContent = item.name;
  text.append(name);

  if (item.rarity) {
    const rarity = document.createElement("span");
    rarity.className = "item-rarity";
    rarity.textContent = item.rarity;
    text.append(rarity);
  }

  if (item.count && item.count > 1) {
    const count = document.createElement("span");
    count.className = "item-count";
    count.textContent = `×${item.count}`;
    text.append(count);
  }

  chip.append(icon, text);
  return chip;
};

const textElement = (tag, className, text) => {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
};

function renderExchangeGroup(group) {
  const details = document.createElement("details");
  details.className = "npc-group";
  details.open = Boolean(group.open && group.exchanges.length);

  const summary = document.createElement("summary");
  const name = textElement("span", "npc-name", group.name);
  const info = textElement(
    "span",
    "npc-info",
    `${group.location} · ${group.exchangeCount} exchanges`
  );
  summary.append(name, info);
  details.append(summary);

  if (!group.exchanges.length) {
    details.append(
      textElement("p", "missing-data", group.detailsMessage)
    );
    return details;
  }

  const list = document.createElement("div");
  list.className = "exchange-list";
  group.exchanges.forEach(exchange => {
    const row = document.createElement("article");
    row.className = "exchange-row";

    const flow = document.createElement("div");
    flow.className = "exchange-flow";
    flow.append(itemElement(exchange.ingredients[0]));
    flow.append(textElement("span", "flow-arrow", "→"));
    flow.append(itemElement(exchange.result, "item-chip item-chip-result"));

    const note = textElement(
      "p",
      "recipe-note",
      `Fee ${exchange.fee} · ${exchange.success}`
    );
    row.append(flow, note);
    list.append(row);
  });
  details.append(list);
  return details;
}

function renderCraftRecipe(recipe) {
  const card = document.createElement("article");
  card.className = "craft-card";
  card.id = recipe.id;

  const flow = document.createElement("div");
  flow.className = "craft-flow";
  recipe.ingredients.forEach((ingredient, index) => {
    if (index > 0) flow.append(textElement("span", "flow-plus", "+"));
    flow.append(itemElement(ingredient));
  });
  flow.append(textElement("span", "flow-arrow", "→"));
  flow.append(itemElement(recipe.result, "item-chip item-chip-result"));

  const note = textElement("p", "recipe-note", recipe.note);
  card.append(flow, note);
  return card;
}

function renderSection(section) {
  const sectionElement = document.createElement("section");
  sectionElement.className = "guide-section";
  sectionElement.id = section.id;
  sectionElement.setAttribute("aria-labelledby", `${section.id}-title`);

  const title = textElement("h2", "section-title", section.title);
  title.id = `${section.id}-title`;
  sectionElement.append(title);

  if (section.description) {
    sectionElement.append(
      textElement("p", "section-description", section.description)
    );
  }

  (section.paragraphs || []).forEach(paragraph => {
    sectionElement.append(textElement("p", "guide-paragraph", paragraph));
  });

  if (section.groups) {
    const groups = document.createElement("div");
    groups.className = "npc-groups";
    section.groups.forEach(group => groups.append(renderExchangeGroup(group)));
    sectionElement.append(groups);
  }

  if (section.recipes) {
    const recipes = document.createElement("div");
    recipes.className = "craft-recipes";
    section.recipes.forEach(recipe => recipes.append(renderCraftRecipe(recipe)));
    sectionElement.append(recipes);
  }

  return sectionElement;
}

function renderGuide(data) {
  if (!data || !Array.isArray(data.sections)) {
    throw new Error("The recipe data must contain a sections array.");
  }

  const nav = document.getElementById("sectionNav");
  const content = document.getElementById("guideContent");
  nav.replaceChildren();
  content.replaceChildren();

  data.sections.forEach(section => {
    const link = document.createElement("a");
    link.className = "section-link";
    link.href = `#${section.id}`;
    link.textContent = section.navLabel || section.title;
    nav.append(link);
    content.append(renderSection(section));
  });

  const updatedAt = document.getElementById("updatedAt");
  updatedAt.textContent = data.updatedAt
    ? `Data updated ${data.updatedAt}`
    : "";
}

async function loadGuide() {
  const content = document.getElementById("guideContent");
  try {
    const response = await fetch("data/recipes.json");
    if (!response.ok) {
      throw new Error(`Could not load recipe data (${response.status}).`);
    }
    renderGuide(await response.json());
  } catch (error) {
    console.error("Unable to load the crafting guide:", error);
    content.replaceChildren(
      textElement(
        "p",
        "loading-state error-state",
        "Guide data could not be loaded. Check that data/recipes.json is available, then refresh the page."
      )
    );
  }
}

loadGuide();
