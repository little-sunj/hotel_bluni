/* =========================================================
   호텔 블루니 기간 선택 달력
   - 체크인/체크아웃을 한 달력에서 차례로 고르는 방식
   - 데스크톱: 두 달 나란히 / 모바일: 화면 아래에서 올라오는 한 달 달력
   - 키보드: 방향키(하루·일주일), PageUp/PageDown(한 달), Home/End(주 처음·끝), Esc(닫기)
   ========================================================= */
(function () {
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => {
    if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const addMonths = (s, n) => {
    const d = parse(s);
    const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
    return iso(new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last)));
  };
  const diff = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
  const firstOf = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
  const WD = "일월화수목금토";
  const fmt = (s) => { const d = parse(s); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${WD[d.getDay()]})`; };

  window.BLUNI_DATE = { pad, iso, parse, addDays, diff, fmt };

  const ICON = `<svg class="date-trigger__icon" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="4.5" width="14" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 8.5h14M7 2.5v4M13 2.5v4" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>`;
  const ARROW = (d) => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  window.BLUNI_DATEPICKER = function (o) {
    const today = iso(new Date());
    const minDate = o.min || today;
    const maxDate = o.max || addDays(today, 365);
    const maxNights = o.maxNights || 30;
    const mq = window.matchMedia("(max-width: 640px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let start = null, end = null, picking = "start";
    let view = firstOf(new Date()), focusIso = today;
    let isOpen = false, trigger = null, closeTimer = null;

    /* ---------- 뼈대 ---------- */
    const pop = document.createElement("div");
    pop.className = "dp";
    pop.hidden = true;
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "숙박 날짜 선택");
    pop.innerHTML = `
      <div class="dp__head">
        <p class="dp__status" aria-live="polite"></p>
        <div class="dp__nav">
          <button type="button" class="dp__arrow" data-move="-1" aria-label="이전 달">${ARROW("M12.5 4.5 7 10l5.5 5.5")}</button>
          <button type="button" class="dp__arrow" data-move="1" aria-label="다음 달">${ARROW("M7.5 4.5 13 10l-5.5 5.5")}</button>
        </div>
      </div>
      <div class="dp__months"></div>
      <div class="dp__foot">
        <p class="dp__summary"></p>
        <div class="dp__actions">
          <button type="button" class="dp__reset">다시 고르기</button>
          <button type="button" class="btn dp__done">완료</button>
        </div>
      </div>`;
    const backdrop = document.createElement("div");
    backdrop.className = "dp-backdrop";
    backdrop.hidden = true;
    document.body.append(backdrop, pop);

    const monthsEl = pop.querySelector(".dp__months");
    const statusEl = pop.querySelector(".dp__status");
    const summaryEl = pop.querySelector(".dp__summary");
    const prevBtn = pop.querySelector('[data-move="-1"]');
    const nextBtn = pop.querySelector('[data-move="1"]');
    const doneBtn = pop.querySelector(".dp__done");
    const resetBtn = pop.querySelector(".dp__reset");

    const count = () => (mq.matches ? 1 : 2);

    /* ---------- 그리기 ---------- */
    function monthHTML(first) {
      const y = first.getFullYear(), m = first.getMonth();
      const days = new Date(y, m + 1, 0).getDate();
      let cells = "";
      for (let i = 0; i < first.getDay(); i++) cells += `<span aria-hidden="true"></span>`;
      for (let d = 1; d <= days; d++) {
        const s = `${y}-${pad(m + 1)}-${pad(d)}`;
        const wd = new Date(y, m, d).getDay();
        const off = s < minDate || s > maxDate ||
          (picking === "end" && start && s > start && diff(start, s) > maxNights);
        const cls = ["dp__day"];
        if (wd === 0) cls.push("is-sun");
        if (wd === 6) cls.push("is-sat");
        if (s === today) cls.push("is-today");
        if (s === start) cls.push("is-start");
        if (s === end) cls.push("is-end");
        if (start && end) {
          if (s === start) cls.push("band", "band-start");
          else if (s === end) cls.push("band", "band-end");
          else if (s > start && s < end) cls.push("band");
        }
        const note = (s === start ? ", 체크인" : "") + (s === end ? ", 체크아웃" : "") + (s === today ? ", 오늘" : "");
        cells += `<button type="button" class="${cls.join(" ")}" data-iso="${s}" tabindex="${s === focusIso ? 0 : -1}"
          aria-label="${y}년 ${m + 1}월 ${d}일 ${WD[wd]}요일${note}"${off ? " disabled" : ""}><span>${d}</span></button>`;
      }
      return `
        <div class="dp__month" role="group" aria-label="${y}년 ${m + 1}월">
          <h3 class="dp__title">${y}년 ${m + 1}월</h3>
          <div class="dp__week" aria-hidden="true">${[...WD].map((w, i) =>
            `<span class="${i === 0 ? "is-sun" : i === 6 ? "is-sat" : ""}">${w}</span>`).join("")}</div>
          <div class="dp__grid">${cells}</div>
        </div>`;
    }

    function render() {
      let html = "";
      for (let i = 0; i < count(); i++) html += monthHTML(new Date(view.getFullYear(), view.getMonth() + i, 1));
      monthsEl.innerHTML = html;

      const lastShown = new Date(view.getFullYear(), view.getMonth() + count() - 1, 1);
      prevBtn.disabled = view <= firstOf(parse(minDate));
      nextBtn.disabled = lastShown >= firstOf(parse(maxDate));

      statusEl.textContent = picking === "start" ? "체크인 날짜를 고르세요" : `체크아웃 날짜를 고르세요 (최대 ${maxNights}박)`;
      summaryEl.innerHTML = start && end
        ? `${fmt(start)} – ${fmt(end)} <strong>${diff(start, end)}박</strong>`
        : start ? `${fmt(start)} 체크인` : "날짜를 골라 주세요";
      doneBtn.disabled = !start;
      o.inBtn.classList.toggle("is-picking", isOpen && picking === "start");
      o.outBtn.classList.toggle("is-picking", isOpen && picking === "end");
    }

    /* 체크아웃을 고르는 중 마우스를 올리면 기간을 미리 보여 줌 */
    function preview(hover) {
      monthsEl.querySelectorAll(".pv").forEach((b) => b.classList.remove("pv", "pv-start", "pv-end"));
      if (picking !== "end" || !start || !hover || hover <= start) return;
      monthsEl.querySelectorAll(".dp__day:not([disabled])").forEach((b) => {
        const s = b.dataset.iso;
        if (s === start) b.classList.add("pv", "pv-start");
        else if (s === hover) b.classList.add("pv", "pv-end");
        else if (s > start && s < hover) b.classList.add("pv");
      });
    }

    function ensureVisible(s) {
      const f = firstOf(parse(s));
      const last = new Date(view.getFullYear(), view.getMonth() + count() - 1, 1);
      if (f < view) view = f;
      else if (f > last) view = new Date(f.getFullYear(), f.getMonth() - count() + 1, 1);
    }

    function focusDay(s) {
      const b = monthsEl.querySelector(`[data-iso="${s}"]:not([disabled])`) ||
        monthsEl.querySelector(".dp__day:not([disabled])");
      if (b) { b.tabIndex = 0; b.focus(); }
    }

    function moveFocus(s) {
      if (s < minDate) s = minDate;
      if (s > maxDate) s = maxDate;
      focusIso = s;
      ensureVisible(s);
      render();
      focusDay(s);
    }

    /* ---------- 값 반영 ---------- */
    function paint() {
      const a = o.inInput.value, b = o.outInput.value;
      o.inBtn.innerHTML = `<span class="date-trigger__date">${a ? fmt(a) : "날짜 선택"}</span>${ICON}`;
      o.outBtn.innerHTML = `<span class="date-trigger__date">${b ? fmt(b) : "날짜 선택"}</span>` +
        (a && b ? `<span class="date-trigger__nights">${diff(a, b)}박</span>` : "") + ICON;
      o.inBtn.setAttribute("aria-label", `체크인 ${a ? fmt(a) : "선택 전"}, 달력 열기`);
      o.outBtn.setAttribute("aria-label", `체크아웃 ${b ? fmt(b) : "선택 전"}${a && b ? `, ${diff(a, b)}박` : ""}, 달력 열기`);
    }

    function commit() {
      if (!start) return;
      if (!end || end <= start) end = addDays(start, 1);
      o.inInput.value = start;
      o.outInput.value = end;
      o.inInput.dispatchEvent(new Event("change", { bubbles: true }));
      o.outInput.dispatchEvent(new Event("change", { bubbles: true }));
      paint();
    }

    function choose(s) {
      focusIso = s;
      if (picking === "start" || !start || s <= start) {
        start = s; end = null; picking = "end";
        render(); focusDay(s);
      } else {
        end = s; picking = "start";
        commit(); render(); focusDay(s);
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => close(true), reduce ? 0 : 260);
      }
    }

    /* ---------- 열기 · 닫기 ---------- */
    function position() {
      if (mq.matches) {
        pop.classList.add("dp--sheet");
        pop.style.left = pop.style.top = "";
        return;
      }
      pop.classList.remove("dp--sheet");
      const r = o.anchor.getBoundingClientRect();
      const pw = pop.offsetWidth, ph = pop.offsetHeight;
      const vw = document.documentElement.clientWidth, vh = window.innerHeight;
      const left = Math.max(8, Math.min(r.left, vw - pw - 8));
      const below = r.bottom + 8 + ph <= vh || r.top - 8 - ph < 0;
      const top = below ? r.bottom + 8 : r.top - 8 - ph;
      pop.style.left = left + window.scrollX + "px";
      pop.style.top = top + window.scrollY + "px";
      pop.classList.toggle("dp--above", !below);
    }

    function open(which, btn) {
      clearTimeout(closeTimer);
      trigger = btn;
      start = o.inInput.value && o.inInput.value >= minDate ? o.inInput.value : null;
      end = start && o.outInput.value > start ? o.outInput.value : null;
      picking = which === "out" && start ? "end" : "start";
      focusIso = (which === "out" ? end || start : start) || minDate;
      view = firstOf(parse(start || focusIso));
      ensureVisible(focusIso);
      isOpen = true;
      pop.hidden = false;
      backdrop.hidden = !mq.matches;
      if (mq.matches) document.body.style.overflow = "hidden";
      render();
      position();
      [o.inBtn, o.outBtn].forEach((b) => b.setAttribute("aria-expanded", String(b === btn)));
      focusDay(focusIso);
    }

    function close(focusBack) {
      if (!isOpen) return;
      clearTimeout(closeTimer);
      isOpen = false;
      if (start) commit();
      pop.hidden = true;
      backdrop.hidden = true;
      document.body.style.overflow = "";
      [o.inBtn, o.outBtn].forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        b.classList.remove("is-picking");
      });
      if (focusBack && trigger) trigger.focus();
    }

    /* ---------- 이벤트 ---------- */
    [[o.inBtn, "in"], [o.outBtn, "out"]].forEach(([btn, which]) => {
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", () => {
        if (isOpen && trigger === btn) close(false);
        else open(which, btn);
      });
    });

    monthsEl.addEventListener("click", (e) => {
      const b = e.target.closest(".dp__day");
      if (b && !b.disabled) choose(b.dataset.iso);
    });
    monthsEl.addEventListener("mouseover", (e) => {
      const b = e.target.closest(".dp__day");
      preview(b && !b.disabled ? b.dataset.iso : null);
    });
    monthsEl.addEventListener("mouseleave", () => preview(null));
    monthsEl.addEventListener("focusin", (e) => {
      const b = e.target.closest(".dp__day");
      if (b) preview(b.dataset.iso);
    });
    monthsEl.addEventListener("keydown", (e) => {
      const b = e.target.closest(".dp__day");
      if (!b) return;
      const s = b.dataset.iso, wd = parse(s).getDay();
      const map = {
        ArrowLeft: () => addDays(s, -1), ArrowRight: () => addDays(s, 1),
        ArrowUp: () => addDays(s, -7), ArrowDown: () => addDays(s, 7),
        PageUp: () => addMonths(s, -1), PageDown: () => addMonths(s, 1),
        Home: () => addDays(s, -wd), End: () => addDays(s, 6 - wd)
      };
      if (!map[e.key]) return;
      e.preventDefault();
      moveFocus(map[e.key]());
    });

    pop.addEventListener("click", (e) => {
      const mv = e.target.closest("[data-move]");
      if (mv && !mv.disabled) {
        view = new Date(view.getFullYear(), view.getMonth() + Number(mv.dataset.move), 1);
        const f = monthsEl.querySelector(`[data-iso="${focusIso}"]`);
        if (!f) focusIso = iso(view) < minDate ? minDate : iso(view);
        render();
      }
    });
    resetBtn.addEventListener("click", () => {
      start = end = null; picking = "start";
      render(); focusDay(focusIso);
    });
    doneBtn.addEventListener("click", () => close(true));
    pop.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); close(true); }
    });
    pop.addEventListener("focusout", () => {
      setTimeout(() => {
        const a = document.activeElement;
        if (isOpen && !pop.contains(a) && a !== o.inBtn && a !== o.outBtn && a !== document.body) close(false);
      }, 0);
    });
    document.addEventListener("pointerdown", (e) => {
      if (!isOpen) return;
      if (pop.contains(e.target) || o.inBtn.contains(e.target) || o.outBtn.contains(e.target)) return;
      close(false);
    });
    window.addEventListener("resize", () => { if (isOpen) { render(); position(); } });

    paint();
    return { paint, open, close };
  };
})();
