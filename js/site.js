(function () {
  const here = location.pathname.replace(/\\/g, "/");
  const inPages = here.includes("/pages/");
  const root = inPages ? "../" : "";
  const page = here.split("/").pop() || "index.html";

  const links = [
    ["index.html", "होम"],
    ["pages/sankalp.html", "मेरा संकल्प"],
    ["pages/gram-sabha.html", "ग्राम सभा"],
    ["pages/parenting.html", "Good Parenting"],
    ["pages/yuva.html", "युवा मंच"],
    ["pages/sahayata.html", "सहायता"],
    ["pages/kahaniyan.html", "कहानियाँ"],
    ["pages/sansadhan.html", "संसाधन"],
    ["pages/dashboard.html", "डैशबोर्ड"],
    ["pages/login.html", "लॉगिन"],
  ];

  function href(target) {
    if (target === "index.html") return root + "index.html";
    return root + target;
  }
  function isCurrent(target) {
    if (target === "index.html") return page === "index.html" || page === "";
    return page === target.split("/").pop();
  }

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <a class="skip" href="#main">मुख्य विषय पर जाएँ</a>
      <div class="wrap header-inner">
        <a class="brand" href="${root}index.html">
          <img src="${root}images/logo-sm.png" width="46" height="46" alt="लोकसंकल्प" />
          <span><strong>लोकसंकल्प</strong><small>जनआंदोलन</small></span>
        </a>
        <button class="nav-toggle" type="button" aria-label="मेनू" aria-expanded="false">☰</button>
        <nav class="nav" aria-label="मुख्य मेनू">
          ${links.map(([t, l]) => `<a href="${href(t)}" ${isCurrent(t) ? 'aria-current="page"' : ""} ${t.includes("sankalp") ? 'class="cta"' : ""}>${l}</a>`).join("")}
        </nav>
      </div>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="wrap footer-grid">
        <div>
          <h3>लोकसंकल्प</h3>
          <p>नशे की सामाजिक स्वीकृति के विरुद्ध जनआंदोलन।</p>
          <p>संकल्प • सहभागिता • संवाद • परिवर्तन</p>
        </div>
        <div>
          <h3>मार्ग</h3>
          <ul>
            <li><a href="${root}pages/sankalp.html">मेरा संकल्प</a></li>
            <li><a href="${root}pages/gram-sabha.html">ग्राम सभा</a></li>
            <li><a href="${root}pages/sahayata.html">सहायता केंद्र</a></li>
            <li><a href="${root}pages/shikshak.html">शिक्षक नेटवर्क</a></li>
          </ul>
        </div>
        <div>
          <h3>संपर्क (placeholder)</h3>
          <p>ईमेल: contact@loksankalp.example</p>
          <p>हेल्पलाइन: +91-XXXXX-XXXXX</p>
          <p>पता: राजस्थान, भारत</p>
        </div>
        <div>
          <h3>सोशल (placeholder)</h3>
          <p><a href="#">Facebook</a> · <a href="#">Instagram</a><br /><a href="#">YouTube</a> · <a href="#">X / Twitter</a> · <a href="#">WhatsApp</a></p>
        </div>
      </div>
      <div class="wrap"><small>© लोकसंकल्प · नशे को नहीं, संस्कारों को सामाजिक स्वीकृति</small></div>`;
  }

  const dock = document.getElementById("dock");
  if (dock) {
    dock.innerHTML = `
      <a href="${root}pages/sankalp.html">संकल्प</a>
      <a href="${root}pages/gram-sabha.html">ग्राम सभा</a>
      <a href="${root}pages/sahayata.html">सहायता</a>`;
  }

  const toggle = header && header.querySelector(".nav-toggle");
  const nav = header && header.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.getAttribute("data-count"));
    const start = performance.now();
    const dur = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      el.textContent = Math.floor(target * p).toLocaleString("hi-IN");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
})();
