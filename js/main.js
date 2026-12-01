/* 成人百科 V3：目录与使用情境切换。正文、FAQ 不依赖 JavaScript。 */
(() => {
  "use strict";
  document.documentElement.classList.add("js-ready");
  const nav = document.getElementById("main-nav");
  const toggle = document.querySelector(".menu-toggle");
  const mobile = window.matchMedia("(max-width:850px)");
  const compact = window.matchMedia("(max-width:850px)");

  function setMenu(open, focus = false) {
    const expanded = mobile.matches && open;
    nav.classList.toggle("is-open", expanded);
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", expanded ? "关闭导航菜单" : "打开导航菜单");
    if (focus) toggle.focus();
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  mobile.addEventListener("change", () => setMenu(false));
  document.addEventListener("click", event => {
    if (!event.target.closest(".site-header")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false, true);
  });

  const choices = Array.from(document.querySelectorAll("[data-choice]"));
  const panels = Array.from(document.querySelectorAll("[data-situation]"));
  const choiceList = document.querySelector(".situation-choices");
  choiceList.setAttribute("role", "tablist");
  const orientation = () => choiceList.setAttribute("aria-orientation", compact.matches ? "horizontal" : "vertical");
  orientation();
  compact.addEventListener("change", orientation);
  choices.forEach(choice => {
    choice.setAttribute("role", "tab");
    choice.setAttribute("aria-controls", "situation-" + choice.dataset.choice);
  });
  panels.forEach(panel => {
    panel.setAttribute("role", "tabpanel");
    panel.tabIndex = 0;
  });
  function selectSituation(key, focus = false) {
    choices.forEach(choice => {
      const selected = choice.dataset.choice === key;
      choice.setAttribute("aria-selected", String(selected));
      choice.tabIndex = selected ? 0 : -1;
      if (selected && focus) {
        choice.focus();
        choice.scrollIntoView({block: "nearest", inline: "nearest", behavior: "instant"});
      }
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.situation !== key; });
  }
  selectSituation(choices[0].dataset.choice);
  choices.forEach((choice, index) => {
    choice.addEventListener("click", () => selectSituation(choice.dataset.choice));
    choice.addEventListener("keydown", event => {
      let next = index;
      if (event.key === "Home") next = 0;
      else if (event.key === "End") next = choices.length - 1;
      else if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % choices.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + choices.length) % choices.length;
      else return;
      event.preventDefault();
      selectSituation(choices[next].dataset.choice, true);
    });
  });
})();
