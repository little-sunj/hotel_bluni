/* 예약 페이지 — 4단계 예약 흐름과 요금 요약 */
(function () {
  const ROOMS = window.BLUNI_ROOMS;
  const W = window.BLUNI_WON;
  const BREAKFAST = 52000;
  const LATE = 50000;
  const $ = (s) => document.querySelector(s);
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const params = new URLSearchParams(location.search);

  const el = {
    in: $("#r-in"), out: $("#r-out"), adults: $("#r-adults"), kids: $("#r-kids"),
    pick: $("#room-pick"), breakfast: $("#a-breakfast"), late: $("#a-late"),
    name: $("#g-name"), phone: $("#g-phone"), email: $("#g-email"),
    arrive: $("#g-arrive"), req: $("#g-req"), agree: $("#g-agree"),
    sum: $("#sum"), total: $("#sum-total")
  };

  /* ---------- 초기값 ---------- */
  const today = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  el.in.min = iso(today);
  el.in.value = params.get("in") || iso(today);
  el.out.value = params.get("out") || iso(tomorrow);
  if (params.get("adults")) el.adults.value = params.get("adults");
  if (params.get("kids")) el.kids.value = params.get("kids");
  let chosen = params.get("room") || "";

  const nights = () => {
    const a = new Date(el.in.value), b = new Date(el.out.value);
    const n = Math.round((b - a) / 86400000);
    return isNaN(n) ? 0 : n;
  };
  const guests = () => Number(el.adults.value) + Number(el.kids.value);
  const fmtDate = (v) => {
    if (!v) return "-";
    const d = new Date(v);
    return `${d.getMonth() + 1}월 ${d.getDate()}일 (${"일월화수목금토"[d.getDay()]})`;
  };

  el.in.addEventListener("change", () => {
    const d = new Date(el.in.value); d.setDate(d.getDate() + 1);
    el.out.min = iso(d);
    if (el.out.value <= el.in.value) el.out.value = iso(d);
    update();
  });

  /* ---------- 객실 목록 ---------- */
  function renderRooms() {
    const n = Math.max(nights(), 1);
    const g = guests();
    if (chosen && ROOMS.find((r) => r.id === chosen && g > r.max)) chosen = "";
    el.pick.innerHTML = ROOMS.map((r) => {
      const off = g > r.max;
      return `
      <label class="room-option${off ? " is-unavailable" : ""}">
        <input type="radio" name="room" value="${r.id}" ${chosen === r.id ? "checked" : ""} ${off ? "disabled" : ""}>
        <div class="plan${r.image ? " plan--photo" : ""}">${r.image ? `<img src="${r.image}" alt="">` : window.BLUNI_PLAN(r.plan)}</div>
        <div>
          <h3>${r.name}</h3>
          <p>${r.floors}, ${r.size}㎡, ${r.bed}, 최대 ${r.max}명</p>
          ${off ? `<p style="color:#B3261E">인원이 많아 이 객실은 고르실 수 없습니다.</p>` : ""}
        </div>
        <div class="price"><span class="num">${W(r.price * n)}</span>${n}박 기준</div>
      </label>`;
    }).join("");
  }
  el.pick.addEventListener("change", (e) => {
    if (e.target.name === "room") { chosen = e.target.value; $("#room-err").hidden = true; update(); }
  });
  [el.adults, el.kids, el.out].forEach((x) => x.addEventListener("change", update));
  [el.breakfast, el.late].forEach((x) => x.addEventListener("change", update));
  el.arrive.addEventListener("change", () => { $("#late-hint").hidden = el.arrive.value !== "late"; });

  /* ---------- 요약 ---------- */
  function totals() {
    const n = nights();
    const room = ROOMS.find((r) => r.id === chosen);
    const roomCost = room ? room.price * n : 0;
    const bf = el.breakfast.checked ? BREAKFAST * Number(el.adults.value) * n : 0;
    const late = el.late.checked ? LATE : 0;
    return { n, room, roomCost, bf, late, sum: roomCost + bf + late };
  }
  function update() {
    const t = totals();
    const rows = [
      ["체크인", fmtDate(el.in.value)],
      ["체크아웃", fmtDate(el.out.value)],
      ["숙박", t.n > 0 ? `${t.n}박` : "-"],
      ["인원", `성인 ${el.adults.value}명${Number(el.kids.value) ? `, 어린이 ${el.kids.value}명` : ""}`],
      ["객실", t.room ? `${t.room.name}` : "선택 전"]
    ];
    if (t.room) rows.push(["객실 요금", `${W(t.roomCost)}원`]);
    if (t.bf) rows.push(["조식", `${W(t.bf)}원`]);
    if (t.late) rows.push(["레이트 체크아웃", `${W(t.late)}원`]);
    el.sum.innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
    el.total.textContent = W(t.sum);
    if (current === 2) renderRooms();
  }

  /* ---------- 단계 이동 ---------- */
  let current = 1;
  function show(step, init) {
    current = step;
    document.querySelectorAll(".step-panel").forEach((p) => { p.hidden = Number(p.dataset.panel) !== step; });
    document.querySelectorAll("#steps li").forEach((li) => {
      const s = Number(li.dataset.step);
      li.classList.toggle("is-current", s === step);
      li.classList.toggle("is-done", s < step);
      if (s === step) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    if (step === 2) renderRooms();
    if (init) return;
    const h = document.querySelector(`[data-panel="${step}"] h2`);
    window.scrollTo({ top: document.querySelector(".reserve").offsetTop - 100, behavior: "smooth" });
    if (h) h.focus({ preventScroll: true });
  }

  const setErr = (key, bad) => {
    const f = document.querySelector(`[data-f="${key}"]`);
    if (f) f.classList.toggle("has-error", bad);
    return bad;
  };

  function valid(step) {
    if (step === 1) {
      const a = setErr("in", !el.in.value);
      const b = setErr("out", !el.out.value || nights() < 1);
      return !(a || b);
    }
    if (step === 2) {
      const bad = !chosen;
      $("#room-err").hidden = !bad;
      return !bad;
    }
    if (step === 3) {
      const digits = el.phone.value.replace(/\D/g, "");
      const errs = [
        setErr("name", !el.name.value.trim()),
        setErr("phone", digits.length < 10 || digits.length > 11),
        setErr("email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.email.value.trim())),
        setErr("agree", !el.agree.checked)
      ];
      const first = document.querySelector(".field.has-error input, .field.has-error select");
      if (first) first.focus();
      return !errs.some(Boolean);
    }
    return true;
  }

  document.addEventListener("click", (e) => {
    const next = e.target.closest("[data-next]");
    const prev = e.target.closest("[data-prev]");
    if (next && valid(current)) show(Number(next.dataset.next));
    if (prev) show(Number(prev.dataset.prev));
  });

  $("#reserve-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!valid(3)) return;
    const t = totals();
    let num;
    do { num = String(Math.floor(1000 + Math.random() * 9000)); } while (num === "1313");
    const d = el.in.value.replace(/-/g, "").slice(2);
    $("#c-no").textContent = `BL${d}-${num}`;
    $("#c-msg").textContent =
      `${el.name.value.trim()} 고객님, ${fmtDate(el.in.value)}부터 ${t.n}박, ${t.room.name} 객실로 예약해 두었습니다. ` +
      `확인 메일을 ${el.email.value.trim()}(으)로 보내 드렸습니다. 도착하시는 날 정문에서 뵙겠습니다.`;
    show(4);
  });

  // 객실 페이지에서 바로 넘어왔으면 일정 단계부터, 객실은 미리 선택
  update();
  show(1, true);
})();
