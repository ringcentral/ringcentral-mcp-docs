/*
 * Product filter for the Skill Library.
 * Builds filter chips from each card's "Server: <name>" line, so a new
 * server's skills get their own chip automatically, with no list to
 * maintain here. Without JavaScript every card stays visible.
 * The choice is kept in the URL (?server=ringex-chat) so a filtered view
 * can be linked to.
 */
(function () {
  var grid = document.querySelector(".rc-solutions-grid--accent");
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll(".rc-sol-card"));
  var groups = [];
  var byKey = {};

  function slug(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  cards.forEach(function (card) {
    var meta = card.querySelector(".rc-sol__meta");
    if (!meta) return;
    var name = meta.textContent.replace(/^\s*Server:\s*/i, "").trim();
    var key = slug(name);
    card.setAttribute("data-server", key);
    if (!byKey[key]) {
      byKey[key] = { key: key, name: name, count: 0 };
      groups.push(byKey[key]);
    }
    byKey[key].count += 1;
  });

  if (groups.length < 2) return;

  var bar = document.createElement("div");
  bar.className = "rc-filter";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Filter skills by product");

  var label = document.createElement("span");
  label.className = "rc-filter__label";
  label.textContent = "Filter by product";
  bar.appendChild(label);

  var status = document.createElement("span");
  status.className = "rc-filter__status";
  status.setAttribute("aria-live", "polite");

  var buttons = [];

  function addChip(key, text, count) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "rc-filter__chip";
    b.setAttribute("data-filter", key);
    b.setAttribute("aria-pressed", "false");
    b.textContent = text + " (" + count + ")";
    b.addEventListener("click", function () { apply(key, true); });
    bar.appendChild(b);
    buttons.push(b);
  }

  addChip("all", "All", cards.length);
  groups.forEach(function (g) { addChip(g.key, g.name, g.count); });
  bar.appendChild(status);

  function apply(key, updateUrl) {
    if (key !== "all" && !byKey[key]) key = "all";
    var shown = 0;
    cards.forEach(function (card) {
      var match = key === "all" || card.getAttribute("data-server") === key;
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === key));
    });
    status.textContent = key === "all" ? "" : "Showing " + shown + " of " + cards.length + " skills";
    if (updateUrl && window.history && history.replaceState) {
      var url = new URL(window.location.href);
      if (key === "all") url.searchParams.delete("server");
      else url.searchParams.set("server", key);
      history.replaceState(null, "", url.toString());
    }
  }

  grid.parentNode.insertBefore(bar, grid);

  var initial = "all";
  try { initial = new URL(window.location.href).searchParams.get("server") || "all"; } catch (e) {}
  apply(initial, false);
})();
