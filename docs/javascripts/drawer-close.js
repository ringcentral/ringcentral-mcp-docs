/*
 * Close button for the mobile nav drawer.
 * Material's drawer only closes by tapping the dimmed overlay strip or
 * re-tapping the hamburger (both easy to miss), and its in-drawer title
 * rows only offer a "back" arrow for nested sections. This adds an explicit
 * "X" — a <label for="__drawer">, so it toggles Material's own drawer
 * checkbox with no extra state. It is hidden by CSS at desktop widths.
 */
(function () {
  var inner = document.querySelector(".md-sidebar--primary .md-sidebar__inner");
  var toggle = document.getElementById("__drawer");
  if (!inner || !toggle || inner.querySelector(".rc-drawer-close")) return;

  var close = document.createElement("label");
  close.className = "rc-drawer-close";
  close.htmlFor = "__drawer";
  close.setAttribute("role", "button");
  close.setAttribute("aria-label", "Close navigation");
  close.title = "Close";
  inner.insertBefore(close, inner.firstChild);
})();
