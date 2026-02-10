const images = [
  "https://picsum.photos/420/260?plumbing1",
  "https://picsum.photos/420/260?plumbing2",
  "https://picsum.photos/420/260?plumbing3"
];
let index = 0;

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

loginBtn.onclick = () => {
  loginModal.style.display = "flex";
};

closeLogin.onclick = () => {
  loginModal.style.display = "none";
};

loginModal.onclick = e => {
  if (e.target === loginModal) loginModal.style.display = "none";
};


 

contactForm.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;

  if (!email.value.includes("@")) {
    emailError.textContent = "Email дұрыс емес";
    valid = false;
  } else emailError.textContent = "";

  if (password.value.length < 6) {
    passError.textContent = "Құпиясөз тым қысқа";
    valid = false;
  } else passError.textContent = "";

  if (valid) {
    alert("Сәтті кірдіңіз!");
    loginModal.style.display = "none";
    contactForm.reset();
  }
});

next.onclick = () => {
  index = (index + 1) % images.length;
  image.src = images[index];
};

prev.onclick = () => {
  index = (index - 1 + images.length) % images.length;
  image.src = images[index];
};

addService.onclick = () => {
  const text = serviceInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;

  const btn = document.createElement("button");
  btn.textContent = "✖";

  btn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(btn);

  serviceList.appendChild(li);
  serviceInput.value = "";
};

function openAbout() {
    window.open('about.html', '_blank');
  }

function closeTab() {
    window.close();
  }

const contactLink = document.getElementById("contactLink");
const footer = document.getElementById("contactFooter");


contactLink.addEventListener("click", function (e) {
  e.preventDefault();

  if (footer.style.display === "none") {
    footer.style.display = "block";
    footer.scrollIntoView({ behavior: "smooth" });
  } else {
    footer.style.display = "none";
  }
});

function openAbout2() {
    window.open('services.html', '_blank');
  }

function closeTab() {
    window.close();
  }

function openAbout3() {
    window.open('works.html', '_blank');
  }

function closeTab() {
    window.close();
  }
document.getElementById("backBtn").addEventListener("click", () => {
    history.back();
  });



  
