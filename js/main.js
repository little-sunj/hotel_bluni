/* 메인 페이지: 예약 바, 층별 안내 엘리베이터, 객실 미리보기 */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- 예약 바 ---------- */
  const form = document.getElementById("booking");
  if (form) {
    const D = window.BLUNI_DATE;
    const inEl = form.querySelector("#b-in");
    const outEl = form.querySelector("#b-out");
    const today = D.iso(new Date());
    inEl.value = today;
    outEl.value = D.addDays(today, 1);
    window.BLUNI_DATEPICKER({
      inInput: inEl, outInput: outEl,
      inBtn: form.querySelector("#b-in-btn"), outBtn: form.querySelector("#b-out-btn"),
      anchor: form
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = new URLSearchParams({
        in: inEl.value, out: outEl.value,
        adults: form.querySelector("#b-adults").value,
        kids: form.querySelector("#b-kids").value
      });
      location.href = "reservation.html?" + q.toString();
    });
  }

  /* ---------- 객실 미리보기 ---------- */
  const teasers = document.getElementById("room-teasers");
  if (teasers) {
    teasers.innerHTML = window.BLUNI_ROOMS.slice(0, 3).map((r) => `
      <a class="room-teaser" href="rooms.html#${r.id}" style="text-decoration:none">
        <div class="plan${r.image ? " plan--photo" : ""}">${r.image ? `<img src="${r.image}" alt="${r.name} 객실" loading="lazy">` : window.BLUNI_PLAN(r.plan)}</div>
        <h3>${r.name}</h3>
        <p>${r.short}</p>
        <p class="price">${r.floors}, ${r.size}㎡ · 1박 <span class="num">${window.BLUNI_WON(r.price)}</span>원부터</p>
      </a>`).join("");
  }

  /* ---------- 층별 안내 ---------- */
  const lift = document.getElementById("lift");
  const panel = document.getElementById("floor-panel");
  if (!lift || !panel) return;

  const FLOORS = window.BLUNI_FLOORS;
  const ORDER = ["B2", "B1"].concat(Array.from({ length: 20 }, (_, i) => String(i + 1)));
  const infoFor = (f) => {
    const n = Number(f);
    return FLOORS.find((x) => x.id === f) ||
      FLOORS.find((x) => x.range && n >= x.range[0] && n <= x.range[1]);
  };

  // 버튼: 20층부터 내려오는 3열 배치 + 문 열림/닫힘 장식
  const top = ORDER.slice().reverse(); // 20 … 1, B1, B2
  const buttons = top.map((f) => {
    const info = infoFor(f);
    const name = info.staff ? `${f}층, 직원 전용` : `${f.replace("B", "지하 ")}층, ${info.title}`;
    return `<li><button type="button" class="lift__btn${info.staff ? " lift__btn--staff" : ""}" data-floor="${f}" aria-pressed="false" aria-label="${name}"><span class="dot">${f}</span></button></li>`;
  });
  buttons.push(`<li aria-hidden="true"><span class="lift__door">◀▶</span></li>`, `<li aria-hidden="true"><span class="lift__door">▶◀</span></li>`);

  lift.innerHTML = `
    <div class="lift__display" aria-hidden="true">
      <div class="lift__arrows"><span class="lift__arrow lift__arrow--up"></span><span class="lift__arrow lift__arrow--down"></span></div>
      <span class="lift__floor">1</span>
    </div>
    <ul class="lift__buttons">${buttons.join("")}</ul>
    <p class="lift__legend">층 버튼을 눌러 보세요</p>`;

  const display = lift.querySelector(".lift__floor");
  const up = lift.querySelector(".lift__arrow--up");
  const down = lift.querySelector(".lift__arrow--down");
  let current = "1";
  let timer = null;
  let thirteen = 0;

  function render(f) {
    const info = infoFor(f);
    const n = Number(f);
    const isB = f.startsWith("B");
    let rooms = "";
    if (info.range) {
      rooms = `<div class="room-grid" aria-label="${f}층 객실 호수">${
        Array.from({ length: 12 }, (_, i) => `<span>${n}${pad(i + 1)}</span>`).join("")}</div>`;
    }
    const list = (info.list || []).map(([a, b]) =>
      `<li><strong>${a}</strong>${b ? `<span>${b}</span>` : ""}</li>`).join("");
    panel.innerHTML = `
      <div class="floor-panel__num">${isB ? `<small>B</small>${f.slice(1)}` : f}<small>${isB ? "" : "F"}</small></div>
      <h3>${info.title}</h3>
      <p>${info.desc}</p>
      ${rooms}
      ${list ? `<ul class="floor-panel__list">${list}</ul>` : ""}
      ${info.note ? `<p class="floor-panel__note">${info.note}</p>` : ""}
      ${info.link ? `<a class="text-link" href="${info.link[0]}">${info.link[1]}</a>` : ""}`;
    panel.classList.remove("is-changing");
    void panel.offsetWidth;
    panel.classList.add("is-changing");
  }

  function press(btn) {
    lift.querySelectorAll(".lift__btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  }

  /* 13층 괴담: 13층에 도착하면 화면 전체가 붉은색·검은색으로 뒤집히고
     존재하지 않는 1313이 지직거리다 사라진 뒤 정상으로 돌아옴
     (모바일에서도 한 화면에 보이도록 화면 전체에 띄움)
     가끔만 나오게 하려면 HAUNT_CHANCE를 1 / 3 처럼 바꾸세요 */
  const HAUNT_CHANCE = 1;
  const HAUNT_MS = 1600;
  let haunting = false;

  function haunt1313() {
    if (haunting) return;
    setTimeout(() => {
      if (panel.dataset.shown !== "13" || haunting) return;
      haunting = true;
      window.BLUNI_HAUNT.mark();
      const root = document.documentElement;
      const parts = [];
      if (!reduce) {
        const veil = document.createElement("div");
        veil.className = "haunt-veil";
        root.appendChild(veil);
        parts.push(veil);
        root.classList.add("is-haunted");
      }
      const glitch = document.createElement("div");
      glitch.className = "haunt-glitch";
      glitch.setAttribute("aria-hidden", "true");
      glitch.innerHTML = '<span class="haunt-glitch__num" data-text="1313">1313</span>';
      root.appendChild(glitch);
      parts.push(glitch);
      display.classList.add("is-red");
      setTimeout(() => {
        root.classList.remove("is-haunted");
        parts.forEach((el) => el.remove());
        display.classList.remove("is-red");
        haunting = false;
      }, HAUNT_MS);
    }, 500);
  }

  function arrive(target) {
    up.classList.remove("is-on"); down.classList.remove("is-on");
    display.classList.remove("is-red");
    render(target);
    if (target === "13" && Math.random() < HAUNT_CHANCE) haunt1313();
  }

  function go(target) {
    clearTimeout(timer);
    display.classList.remove("is-red");
    const from = ORDER.indexOf(current);
    const to = ORDER.indexOf(target);
    up.classList.toggle("is-on", to > from);
    down.classList.toggle("is-on", to < from);

    if (reduce || from === to) {
      display.textContent = target; current = target;
      arrive(target);
      return;
    }
    let i = from;
    const step = to > from ? 1 : -1;
    const tick = () => {
      i += step;
      current = ORDER[i];
      display.textContent = current;
      if (i === to) { arrive(target); return; }
      // 13층을 지나칠 때만 유독 오래 멈칫하고 숫자가 붉어짐
      const stall = current === "13";
      display.classList.toggle("is-red", stall);
      timer = setTimeout(tick, stall ? 750 : 70);
    };
    timer = setTimeout(tick, 70);
  }

  lift.addEventListener("click", (e) => {
    const btn = e.target.closest(".lift__btn");
    if (!btn) return;
    const f = btn.dataset.floor;
    press(btn);

    // 13층을 연달아 세 번 누르면…
    if (f === "13") {
      thirteen += 1;
      if (thirteen >= 3) {
        thirteen = 0;
        window.BLUNI_HAUNT.mark();
        window.BLUNI_TOAST("1313호는 예약하실 수 없는 객실입니다. 혹시 그 방 번호를 어디서 들으셨나요?");
        if (!reduce) {
          display.textContent = "--";
          setTimeout(() => { display.textContent = current; }, 900);
        }
        return;
      }
    } else {
      thirteen = 0;
    }
    if (f === current && panel.dataset.shown === f) return;
    panel.dataset.shown = f;
    go(f);
  });

  // 처음엔 로비
  press(lift.querySelector('[data-floor="1"]'));
  panel.dataset.shown = "1";
  render("1");
  panel.classList.remove("is-changing");
})();
