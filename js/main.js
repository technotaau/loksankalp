const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

const modal = document.getElementById("pledge-modal");
document.querySelectorAll("[data-open-pledge]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
document.querySelectorAll("[data-close-pledge]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
});

const form = document.getElementById("pledge-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (form.querySelector('[name="name"]') || {}).value || "मित्र";
    form.innerHTML = `<p style="font-size:1.15rem;font-weight:700;">धन्यवाद, ${name}। आपका संकल्प दर्ज हो गया है। परिवार और गाँव के साथ यह बात साझा करें।</p>`;
  });
}
