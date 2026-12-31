const tabs = document.querySelectorAll("[data-org]");
for (const tab of tabs) {
  tab.onclick = () => {
    for (const item of tabs) {
      item.setAttribute("aria-pressed", String(item === tab));
      document.getElementById(item.dataset.org).hidden = item !== tab;
    }
  };
}
for (const panel of document.querySelectorAll(".panel")) {
  const input = panel.querySelector("input"),
    sort = panel.querySelector(".sort"),
    feed = panel.querySelector(".feed");
  input.oninput = () => {
    for (const row of feed.children)
      row.hidden = !row.textContent
        .toLowerCase()
        .includes(input.value.trim().toLowerCase());
    feed.nextElementSibling.hidden = !!feed.querySelector(".pr:not([hidden])");
  };
  sort.onclick = () => {
    feed.append(...Array.from(feed.children).reverse());
    sort.textContent = sort.textContent.startsWith("Newest")
      ? "Oldest ↑"
      : "Newest ↓";
  };
}
const dialog = document.querySelector("dialog");
for (const preview of document.querySelectorAll(".preview"))
  preview.onclick = () => {
    const source = preview.dataset.src,
      image = dialog.querySelector("img");
    image.src = source;
    image.alt = preview.getAttribute("aria-label");
    dialog.showModal();
  };
dialog.onclick = () => dialog.close();
async function visitors() {
  if (!location.protocol.startsWith("http")) return;
  const res = await fetch("/api/visitors", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ visitorId: localStorage.getItem("visitorId") }),
  });
  if (!res.ok) return;
  const data = await res.json();
  if (data.visitorId) localStorage.setItem("visitorId", data.visitorId);
  if (typeof data.count === "number")
    document.getElementById("count").textContent =
      data.count.toLocaleString() + " visitors";
}
visitors().catch(() => {});
