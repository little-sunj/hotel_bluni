/* =========================================================
   호텔 블루니 드롭다운
   페이지의 모든 <select>를 블루니 스타일 목록으로 바꿔 줍니다.
   원래 <select>는 숨겨 둔 채 값만 맞춰 두기 때문에, 다른 스크립트는 그대로 select.value를 읽으면 됩니다.
   키보드: ↑↓ 이동, Home/End, Enter·Space 선택, Esc 닫기
   ========================================================= */
(function () {
  const CHEV = `<svg class="sel__chev" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 8 10 12.5 14.5 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const CHECK = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5 8.5 14 15 6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  let current = null;
  let uid = 0;

  function enhance(sel) {
    if (sel.dataset.enhanced) return;
    sel.dataset.enhanced = "1";
    const id = sel.id || `sel-${++uid}`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sel";
    btn.id = `${id}-btn`;
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");

    const list = document.createElement("ul");
    list.className = "sel-list";
    list.id = `${id}-list`;
    list.setAttribute("role", "listbox");
    list.tabIndex = -1;
    list.hidden = true;
    btn.setAttribute("aria-controls", list.id);

    // 라벨을 새 버튼에 연결 (라벨을 눌러도 열리고, 읽을 때 "성인, 2명"으로 읽힘)
    const label = sel.id && document.querySelector(`label[for="${sel.id}"]`);
    if (label) {
      label.htmlFor = btn.id;
      if (!label.id) label.id = `${id}-label`;
      btn.setAttribute("aria-labelledby", `${label.id} ${btn.id}`);
      list.setAttribute("aria-labelledby", label.id);
    }

    sel.after(btn);
    document.body.appendChild(list);
    sel.hidden = true;
    sel.tabIndex = -1;

    let active = 0;
    const options = () => [...sel.options];

    function paint() {
      const o = sel.options[sel.selectedIndex];
      btn.innerHTML = `<span class="sel__val">${o ? o.text : ""}</span>${CHEV}`;
    }

    function renderList() {
      list.innerHTML = options().map((o, i) => `
        <li role="option" id="${id}-opt-${i}" data-i="${i}"
            class="sel-opt${i === active ? " is-active" : ""}"
            aria-selected="${i === sel.selectedIndex}"><span>${o.text}</span>${CHECK}</li>`).join("");
      list.setAttribute("aria-activedescendant", `${id}-opt-${active}`);
    }

    function setActive(i) {
      active = Math.max(0, Math.min(options().length - 1, i));
      [...list.children].forEach((li, k) => li.classList.toggle("is-active", k === active));
      list.setAttribute("aria-activedescendant", `${id}-opt-${active}`);
      const li = list.children[active];
      if (li) li.scrollIntoView({ block: "nearest" });
    }

    function position() {
      const anchor = btn.closest(".booking__field, .field") || btn;
      const r = anchor.getBoundingClientRect();
      list.style.minWidth = `${r.width}px`;
      const lh = list.offsetHeight, lw = list.offsetWidth;
      const vh = window.innerHeight, vw = document.documentElement.clientWidth;
      const below = r.bottom + 6 + lh <= vh || r.top - 6 - lh < 0;
      const top = below ? r.bottom + 6 : r.top - 6 - lh;
      const left = Math.max(8, Math.min(r.left, vw - lw - 8));
      list.style.top = `${top + window.scrollY}px`;
      list.style.left = `${left + window.scrollX}px`;
      list.classList.toggle("sel-list--above", !below);
    }

    function open() {
      if (current && current !== api) current.close(false);
      active = Math.max(0, sel.selectedIndex);
      renderList();
      list.hidden = false;
      position();
      btn.setAttribute("aria-expanded", "true");
      btn.classList.add("is-open");
      list.focus();
      current = api;
    }

    function close(focusBack) {
      if (list.hidden) return;
      list.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      btn.classList.remove("is-open");
      if (current === api) current = null;
      if (focusBack) btn.focus();
    }

    function choose(i) {
      if (sel.selectedIndex !== i) {
        sel.selectedIndex = i;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      paint();
      close(true);
    }

    btn.addEventListener("click", () => (list.hidden ? open() : close(true)));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
    });
    list.addEventListener("keydown", (e) => {
      const last = options().length - 1;
      const keys = {
        ArrowDown: () => setActive(active + 1),
        ArrowUp: () => setActive(active - 1),
        Home: () => setActive(0),
        End: () => setActive(last),
        Enter: () => choose(active),
        " ": () => choose(active),
        Escape: () => close(true)
      };
      if (keys[e.key]) { e.preventDefault(); keys[e.key](); }
      else if (e.key === "Tab") close(true); // 포커스를 버튼으로 돌린 뒤 다음 칸으로 이동
    });
    list.addEventListener("click", (e) => {
      const li = e.target.closest(".sel-opt");
      if (li) choose(Number(li.dataset.i));
    });
    list.addEventListener("mousemove", (e) => {
      const li = e.target.closest(".sel-opt");
      if (li && Number(li.dataset.i) !== active) setActive(Number(li.dataset.i));
    });
    sel.addEventListener("change", paint);

    const api = { close, position, list, btn, paint };
    paint();
    return api;
  }

  document.addEventListener("pointerdown", (e) => {
    if (!current) return;
    if (current.list.contains(e.target) || current.btn.contains(e.target)) return;
    current.close(false);
  });
  window.addEventListener("resize", () => { if (current) current.position(); });

  const init = () => document.querySelectorAll("select").forEach(enhance);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
