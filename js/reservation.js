/* 예약 페이지 — 4단계 예약 흐름과 요금 요약 */
(function () {
  const ROOMS = window.BLUNI_ROOMS;
  const W = window.BLUNI_WON;
  const BREAKFAST = 52000;
  const LATE = 50000;
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);

  const el = {
    in: $("#r-in"), out: $("#r-out"), adults: $("#r-adults"), kids: $("#r-kids"),
    pick: $("#room-pick"), breakfast: $("#a-breakfast"), late: $("#a-late"),
    name: $("#g-name"), phone: $("#g-phone"), email: $("#g-email"),
    arrive: $("#g-arrive"), req: $("#g-req"), agree: $("#g-agree"),
    sum: $("#sum"), total: $("#sum-total")
  };

  /* ---------- 초기값 ---------- */
  const D = window.BLUNI_DATE;
  const today = D.iso(new Date());
  let inV = params.get("in"), outV = params.get("out");
  if (!D.parse(inV) || inV < today) inV = today;
  if (!D.parse(outV) || outV <= inV) outV = D.addDays(inV, 1);
  el.in.value = inV;
  el.out.value = outV;
  if (params.get("adults")) el.adults.value = params.get("adults");
  if (params.get("kids")) el.kids.value = params.get("kids");
  let chosen = params.get("room") || "";

  const nights = () => (D.parse(el.in.value) && D.parse(el.out.value) ? D.diff(el.in.value, el.out.value) : 0);
  const guests = () => Number(el.adults.value) + Number(el.kids.value);
  const fmtDate = (v) => (D.parse(v) ? D.fmt(v) : "-");

  window.BLUNI_DATEPICKER({
    inInput: el.in, outInput: el.out,
    inBtn: $("#r-in-btn"), outBtn: $("#r-out-btn"),
    anchor: $("#r-in-btn").closest(".fields")
  });
  el.in.addEventListener("change", update);

  /* ---------- 1313 괴담 (메인 엘리베이터에서 1313을 본 사람에게만) ---------- */
  const haunted = window.BLUNI_HAUNT && window.BLUNI_HAUNT.seen();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ghostActive = false, ghostGone = false;
  let plusOne = false, plusOneDone = false;

  function hauntFlash(done) {
    if (reduceMotion) { setTimeout(done, 900); return; }
    const veil = document.createElement("div");
    veil.className = "haunt-veil";
    document.documentElement.appendChild(veil);
    document.documentElement.classList.add("is-haunted");
    setTimeout(() => {
      document.documentElement.classList.remove("is-haunted");
      veil.remove();
      done();
    }, 1200);
  }

  function chooseGhost() {
    ghostActive = true;
    chosen = "";
    update();
    hauntFlash(() => {
      ghostActive = false;
      ghostGone = true;
      update();
      renderRooms();
      window.BLUNI_TOAST("해당 객실은 존재하지 않습니다.");
    });
  }

  // 도착 시간 목록에 처음 한 번만 끼어 있는 13:13
  if (haunted) {
    const opt = new Option("13:13", "13:13");
    el.arrive.add(opt, 1);
    let opens = 0;
    const onOpen = (e) => {
      const btn = e.target.closest && e.target.closest("#g-arrive-btn");
      if (!btn || btn.getAttribute("aria-expanded") === "true") return;
      if (e.type === "keydown" && !["ArrowDown", "ArrowUp"].includes(e.key)) return;
      opens += 1;
      if (opens >= 2 && opt.parentNode) opt.remove();
    };
    document.addEventListener("click", onOpen, true);
    document.addEventListener("keydown", onOpen, true);
    el.arrive.addEventListener("change", () => {
      if (el.arrive.value !== "13:13") return;
      setTimeout(() => {
        opt.remove();
        el.arrive.selectedIndex = 0;
        el.arrive.dispatchEvent(new Event("change", { bubbles: true }));
      }, 900);
    });
  }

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
    }).join("") + (haunted && !ghostGone ? `
      <label class="room-option is-ghost">
        <input type="radio" name="room" value="1313" ${ghostActive ? "checked" : ""}>
        <div class="plan ghost-plan" aria-hidden="true"></div>
        <div>
          <h3>1313호</h3>
          <p>13층</p>
        </div>
        <div class="price"><span class="num">—</span>&nbsp;</div>
      </label>` : "");
  }
  el.pick.addEventListener("change", (e) => {
    if (e.target.name !== "room") return;
    if (e.target.value === "1313") { chooseGhost(); return; }
    chosen = e.target.value; $("#room-err").hidden = true; update();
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
      ["인원", `성인 ${el.adults.value}명${Number(el.kids.value) ? `, 어린이 ${el.kids.value}명` : ""}${plusOne ? ` <span class="ghost-text">+1</span>` : ""}`],
      ["객실", ghostActive ? `<span class="ghost-text">1313호</span>` : t.room ? `${t.room.name}` : "선택 전"]
    ];
    if (ghostActive) rows.push(["객실 요금", `<span class="ghost-text">—</span>`]);
    else if (t.room) rows.push(["객실 요금", `${W(t.roomCost)}원`]);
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
    if (step === 2) {
      renderRooms();
      if (haunted && !plusOneDone) {
        plusOneDone = true;
        setTimeout(() => { plusOne = true; update(); }, 900);
        setTimeout(() => { plusOne = false; update(); }, 2300);
      }
    }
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
      const first = document.querySelector(".field.has-error input:not([type=hidden]), .field.has-error select, .field.has-error .date-trigger");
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
    if (haunted) num = "1313"; // 1313을 본 사람에게만 풀리는 끝자리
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
