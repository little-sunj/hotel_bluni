/* 공통 헤더 · 푸터 — 메뉴를 고치려면 NAV 배열만 수정하세요. */
(function () {
  const H = window.BLUNI;
  const NAV = [
    ["rooms.html", "객실"],
    ["dining.html", "다이닝"],
    ["facilities.html", "부대시설"],
    ["staff.html", "직원 소개"],
    ["location.html", "오시는 길"]
  ];
  const here = (location.pathname.split("/").pop() || "index.html");

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="wrap">
        <a class="brand" href="index.html" aria-label="${H.name} 홈">
          <span class="brand__mark">BLUNI</span>
          <span class="brand__sub">HOTEL · SEOUL</span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
          <span></span><span></span><span></span><span class="sr-only">메뉴 열기</span>
        </button>
        <nav class="nav" id="site-nav" aria-label="주 메뉴">
          <ul class="nav__list">
            ${NAV.map(([href, label]) =>
              `<li><a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}
          </ul>
          <a class="btn" href="reservation.html">예약하기</a>
        </nav>
      </div>`;

    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".nav");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.style.overflow = open ? "" : "hidden";
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) toggle.click();
    });

    if (document.body.classList.contains("has-hero")) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (footer && !footer.innerHTML.trim()) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html" aria-label="${H.name} 홈">
              <span class="brand__mark">BLUNI</span>
              <span class="brand__sub">HOTEL · SEOUL</span>
            </a>
            <address style="margin-top:24px">${H.address}<br>역삼역 도보 3분</address>
          </div>
          <div>
            <h3>문의</h3>
            <ul>
              <li>대표 전화 ${H.phone}</li>
              <li>${H.email}</li>
              <li>프론트 · 벨데스크 24시간</li>
            </ul>
          </div>
          <div>
            <h3>머무르기</h3>
            <ul>
              <li><a href="rooms.html">객실</a></li>
              <li><a href="reservation.html">예약하기</a></li>
              <li>체크인 ${H.checkIn} / 체크아웃 ${H.checkOut}</li>
            </ul>
          </div>
          <div>
            <h3>둘러보기</h3>
            <ul>
              <li><a href="dining.html">다이닝</a></li>
              <li><a href="facilities.html">부대시설</a></li>
              <li><a href="staff.html">직원 소개</a></li>
              <li><a href="location.html">오시는 길</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${H.nameEn}</span>
          <span>창작 합작 세계관 '호텔 블루니'를 위한 가상의 호텔 사이트입니다.</span>
        </div>
      </div>`;
  }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderFooter);
  else renderFooter();

  /* 1313 괴담 기록: 탭을 닫으면 사라짐 */
  window.BLUNI_HAUNT = {
    mark() { try { sessionStorage.setItem("bluni-1313", "1"); } catch (e) { window.__bluni1313 = true; } },
    seen() {
      try { return sessionStorage.getItem("bluni-1313") === "1" || location.hash === "#1313"; }
      catch (e) { return !!window.__bluni1313 || location.hash === "#1313"; }
    }
  };

  /* 화면 하단 짧은 알림 */
  window.BLUNI_TOAST = function (msg) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("is-on"), 4200);
  };
})();
