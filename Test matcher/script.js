function login(event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;


    const registeredEmail =
        localStorage.getItem("registeredEmail");

    const registeredPassword =
        localStorage.getItem("registeredPassword");


    if (
        email === registeredEmail &&
        password === registeredPassword
    ) {

        localStorage.setItem(
            "userEmail",
            email
        );

        window.location.href =
            "dashboard.html";

    } else {

        alert(
            "Invalid email or password!"
        );

    }

}
function saveProfile(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const projectIdea = document.getElementById("projectIdea").value;
    const teamSize = document.getElementById("teamSize").value;

    const skillInputs = document.querySelectorAll(
        '.skills-box input[type="checkbox"]:checked'
    );

    const skills = [];

    skillInputs.forEach(function(input) {
        skills.push(input.value);
    });

    const profile = {
        name: name,
        department: department,
        year: year,
        projectIdea: projectIdea,
        skills: skills,
        teamSize: teamSize
    };

    localStorage.setItem("studentProfile", JSON.stringify(profile));

    alert("Profile saved successfully! 🎉");

    window.location.href = "students.html";
}


function logout() {
    localStorage.removeItem("userEmail");
    window.location.href = "index.html";
}
function sendRequest(studentName) {
    alert("Join request sent to " + studentName + " 🤝");
}
function acceptRequest(name) {

    alert(name + " has joined your team! 🎉");

    // Request box remove
    const requestCard = document.getElementById("request-" + name);
    requestCard.remove();

    // Member count update
    document.getElementById("memberCount").innerText = "3";

    document.getElementById("membersNeeded").innerText =
        "Need 1 more member";
}


function rejectRequest(name) {

    alert("Request from " + name + " rejected.");

    // Request box remove
    const requestCard = document.getElementById("request-" + name);
    requestCard.remove();

}
// ===== Floating 3D Colorful Math/Science Background - Auto Injects on Every Page =====
(function () {
  const symbols = ["π", "Σ", "√", "∞", "θ", "Δ", "∫", "x²", "E=mc²", "a+b", "sin θ", "λ", "%", "÷", "±"];
  const alphabets = ["A", "B", "C", "X", "Y", "Z", "n", "f(x)"];
  const numbers = ["0","1","2","3","4","5","6","7","8","9"];
  const animations = ["tumbleA", "tumbleB", "tumbleC", "tumbleD"];

  // Bright attractive color palette
  const brightColors = [
    "#ff4d6d", "#ff9f1c", "#ffd60a", "#06d6a0",
    "#00b4d8", "#7209b7", "#f72585", "#4361ee",
    "#3a86ff", "#38b000", "#ff006e", "#fb5607"
  ];

  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }
  function randomColor() {
    return brightColors[Math.floor(Math.random() * brightColors.length)];
  }

  const container = document.createElement("div");
  container.id = "floating-bg-container";
  document.body.prepend(container);

  const totalItems = 100; // neraiya items - full screen cover

  for (let i = 0; i < totalItems; i++) {
    const isCube = Math.random() < 0.35; // 35% cubes
    let el;
    const color1 = randomColor();
    const color2 = randomColor();

    if (isCube) {
      el = document.createElement("div");
      el.className = "cube float-item";
      const size = randomBetween(60, 130); // perusa cubes
      const half = size / 2;
      el.style.width = size + "px";
      el.style.height = size + "px";

      const faces = ["front","back","left","right","top","bottom"];
      const faceTransforms = {
        front:  `translateZ(${half}px)`,
        back:   `translateZ(-${half}px) rotateY(180deg)`,
        left:   `rotateY(-90deg) translateZ(${half}px)`,
        right:  `rotateY(90deg) translateZ(${half}px)`,
        top:    `rotateX(90deg) translateZ(${half}px)`,
        bottom: `rotateX(-90deg) translateZ(${half}px)`
      };

      faces.forEach(face => {
        const faceDiv = document.createElement("div");
        faceDiv.style.width = size + "px";
        faceDiv.style.height = size + "px";
        faceDiv.style.transform = faceTransforms[face];
        faceDiv.style.background = `linear-gradient(135deg, ${color1}, ${color2})`;
        faceDiv.style.opacity = "0.75";
        faceDiv.style.border = `2px solid ${color1}`;
        el.appendChild(faceDiv);
      });
    } else {
      el = document.createElement("div");
      el.className = "float-item";
      const pool = [...symbols, ...alphabets, ...numbers];
      el.textContent = pool[Math.floor(Math.random() * pool.length)];
      el.style.fontSize = randomBetween(35, 80) + "px"; // perusa text
      el.style.color = color1;
    }

    // Random position - scatter full screen, straight illama
    el.style.left = randomBetween(-5, 95) + "vw";
    el.style.top = randomBetween(-5, 95) + "vh";

    // Random rotation direction + speed + delay
    const anim = animations[Math.floor(Math.random() * animations.length)];
    const duration = randomBetween(9, 25);
    const delay = randomBetween(-20, 0);
    const direction = Math.random() < 0.5 ? "normal" : "reverse";

    el.style.animation = `${anim} ${duration}s ${direction} infinite, glow ${randomBetween(3,6)}s ease-in-out infinite`;
    el.style.animationDelay = `${delay}s, ${randomBetween(0,3)}s`;

    container.appendChild(el);
  }
})();