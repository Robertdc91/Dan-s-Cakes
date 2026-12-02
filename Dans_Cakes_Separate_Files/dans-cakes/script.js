const cakes = [
  [
    "Chocolate & berries",
    "A rich celebration centrepiece",
    "celebration",
    "photo-1578985545062-69928b1d9587",
  ],
  [
    "A splash of colour",
    "Bright layers for a joyful celebration",
    "celebration",
    "photo-1464349095431-e9a21285b5f3",
  ],
  [
    "Little moments of joy",
    "Bite-sized celebration inspiration",
    "cupcakes",
    "photo-1486427944299-d1955d23e34d",
  ],
  [
    "The birthday favourite",
    "Colour, candles and a wish",
    "celebration",
    "photo-1464305795204-6f5bbfc7fb81",
  ],
  [
    "Simply beautiful",
    "Understated wedding inspiration",
    "wedding",
    "photo-1519654793190-2e8a4806f1f2",
  ],
  [
    "Something sweet to share",
    "Small treats, plenty of personality",
    "cupcakes",
    "photo-1519869325930-281384150729",
  ],
];
const gallery = document.querySelector("#gallery"),
  box = document.querySelector("#lightbox");
cakes.forEach(([title, desc, category, id]) => {
  let card = document.createElement("figure");
  card.className = "cake";
  card.dataset.category = category;
  card.innerHTML = `<button aria-label="View ${title} sample photo"><img loading="lazy" src="https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80" alt="${title} — illustrative sample"></button><figcaption><h3>${title}</h3><p>${desc}</p></figcaption>`;
  card.querySelector("button").onclick = () => {
    document.querySelector("#large").src = card.querySelector("img").src;
    document.querySelector("#large").alt = card.querySelector("img").alt;
    document.querySelector("#caption").textContent =
      title + " · Inspiration photo, not Dan’s work";
    box.showModal();
  };
  gallery.append(card);
});
document.querySelectorAll("[data-filter]").forEach(
  (btn) =>
    (btn.onclick = () => {
      document
        .querySelectorAll("[data-filter]")
        .forEach((b) => b.setAttribute("aria-pressed", b === btn));
      document
        .querySelectorAll(".cake")
        .forEach((c) =>
          c.classList.toggle(
            "hidden",
            btn.dataset.filter !== "all" &&
              c.dataset.category !== btn.dataset.filter,
          ),
        );
    }),
);
document.querySelector("#close").onclick = () => box.close();
box.onclick = (e) => {
  if (e.target === box) box.close();
};
document.querySelector("[name=date]").min = new Date().toLocaleDateString(
  "en-CA",
);
document.querySelector("#enquiry").onsubmit = (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  document.querySelector("#result").textContent =
    `Cake enquiry for Dan’s Cakes\n\nName: ${d.get("name")}\nEmail: ${d.get("email")}\nDate: ${d.get("date")}\nOccasion: ${d.get("occasion")}\nServings: ${d.get("servings")}\nBudget: ${d.get("budget") || "To discuss"}\n\n${d.get("details")}`;
  document.querySelector("#output").hidden = false;
  document.querySelector("#copy-status").textContent =
    "Enquiry prepared. Nothing has been sent.";
};
document.querySelector("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(
      document.querySelector("#result").textContent,
    );
    document.querySelector("#copy-status").textContent =
      "Copied. Ready to share with Dan.";
  } catch {
    document.querySelector("#copy-status").textContent =
      "Select the enquiry text above to copy it.";
  }
};
