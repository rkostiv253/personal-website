document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

document.getElementById("copy-btn").addEventListener("click", () => {
  const email = document.getElementById("email").innerText;
  navigator.clipboard.writeText(email);
  alert("Email copied!");
});

const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});