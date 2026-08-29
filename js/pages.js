(function () {
  const districts = [
    ["जयपुर", 210, 140, 42000],
    ["जोधपुर", 180, 110, 31000],
    ["उदयपुर", 165, 98, 24000],
    ["कोटा", 120, 80, 19000],
    ["अजमेर", 140, 90, 22000],
    ["बीकानेर", 95, 60, 15000],
    ["अलवर", 155, 100, 26000],
    ["भरतपुर", 88, 55, 14000],
    ["सीकर", 130, 85, 21000],
    ["भीलवाड़ा", 110, 70, 17000],
    ["पाली", 102, 64, 16000],
    ["नागौर", 148, 92, 23000],
    ["बाड़मेर", 76, 48, 11000],
    ["चूरू", 84, 50, 12000],
    ["झुंझुनू", 90, 58, 13000],
    ["टोंक", 70, 42, 9000],
    ["दौसा", 66, 40, 8500],
    ["सवाई माधोपुर", 58, 36, 7200],
    ["करौली", 52, 30, 6100],
    ["धौलपुर", 48, 28, 5400],
    ["हनुमानगढ़", 80, 49, 10000],
    ["श्रीगंगानगर", 92, 57, 12500],
    ["जैसलमेर", 40, 22, 3800],
    ["जालौर", 55, 33, 6400],
    ["सिरोही", 44, 24, 4100],
    ["राजसमंद", 60, 38, 7000],
    ["चित्तौड़गढ़", 72, 45, 8800],
    ["प्रतापगढ़", 38, 20, 3200],
    ["बांसवाड़ा", 64, 41, 7600],
    ["डूंगरपुर", 50, 31, 5800],
    ["बूंदी", 46, 27, 5000],
    ["बारां", 42, 25, 4300],
    ["झालावाड़", 57, 34, 6700],
  ];

  const box = document.getElementById("districts");
  const panel = document.getElementById("district-panel");
  if (box && panel) {
    box.innerHTML = districts
      .map(
        ([n], i) =>
          `<button type="button" class="district" data-i="${i}">${n}</button>`
      )
      .join("");
    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".district");
      if (!btn) return;
      box.querySelectorAll(".district").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const [n, sabha, samiti, pledge] = districts[Number(btn.dataset.i)];
      panel.innerHTML = `<h3>${n}</h3><p>सभाएँ: <strong>${sabha}</strong></p><p>समितियाँ: <strong>${samiti}</strong></p><p>संकल्प: <strong>${pledge.toLocaleString("hi-IN")}</strong></p><p style="color:var(--muted);margin-top:8px">ये नमूना संख्याएँ हैं।</p>`;
    });
  }

  const form = document.getElementById("pledge-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const place = form.place.value.trim();
      const role = (form.querySelector('[name="role"]:checked') || {}).value || "";
      const cert = document.getElementById("cert");
      document.getElementById("cert-name").textContent = name;
      document.getElementById("cert-meta").textContent =
        `${role} · ${place} · ${new Date().toLocaleDateString("hi-IN")}`;
      cert.classList.add("show");
      try {
        const list = JSON.parse(localStorage.getItem("loksankalp-pledges") || "[]");
        list.push({ name, place, role, t: Date.now() });
        localStorage.setItem("loksankalp-pledges", JSON.stringify(list));
      } catch (_) {}
    });
  }

  const levels = document.getElementById("levels");
  if (levels) {
    const data = {
      राज्य: ["3,250", "4,120", "2,100", "5,20,000", "18,450", "950", "राजस्थान (नमूना)"],
      जिला: ["118", "142", "90", "21,000", "640", "38", "उदाहरण: जयपुर"],
      ब्लॉक: ["24", "31", "18", "4,200", "120", "9", "उदाहरण: एक ब्लॉक"],
      गाँव: ["1", "2", "1", "186", "8", "1", "उदाहरण: एक गाँव"],
    };
    levels.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      levels.querySelectorAll(".chip").forEach((c) => c.classList.remove("on"));
      btn.classList.add("on");
      const row = data[btn.dataset.level];
      ["d1", "d2", "d3", "d4", "d5", "d6"].forEach((id, i) => {
        document.getElementById(id).textContent = row[i];
      });
      document.getElementById("dash-note").textContent = "स्तर: " + row[6];
    });
  }
})();
