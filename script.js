// ===== Cielo de estrellas =====
const canvas = document.getElementById("cielo");
const ctx = canvas.getContext("2d");
let estrellas = [];
let fugaces = [];

function ajustarCielo() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const cantidad = Math.floor((innerWidth * innerHeight) / 4000);
  estrellas = Array.from({ length: cantidad }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.3 + 0.2,
    fase: Math.random() * Math.PI * 2,
    vel: Math.random() * 0.02 + 0.005,
  }));
}

function lanzarFugaz() {
  fugaces.push({
    x: Math.random() * innerWidth * 0.7 + innerWidth * 0.3,
    y: Math.random() * innerHeight * 0.4,
    largo: Math.random() * 80 + 60,
    vel: Math.random() * 6 + 6,
    vida: 1,
  });
}

function dibujar() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  for (const e of estrellas) {
    e.fase += e.vel;
    const brillo = 0.4 + Math.sin(e.fase) * 0.4;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 245, 225, ${brillo})`;
    ctx.fill();
  }

  fugaces = fugaces.filter((f) => f.vida > 0);
  for (const f of fugaces) {
    const grad = ctx.createLinearGradient(f.x, f.y, f.x + f.largo, f.y - f.largo * 0.4);
    grad.addColorStop(0, `rgba(255, 230, 180, ${f.vida})`);
    grad.addColorStop(1, "rgba(255, 230, 180, 0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    ctx.lineTo(f.x + f.largo, f.y - f.largo * 0.4);
    ctx.stroke();
    f.x -= f.vel;
    f.y += f.vel * 0.4;
    f.vida -= 0.015;
  }

  if (Math.random() < 0.004) lanzarFugaz();
  requestAnimationFrame(dibujar);
}

addEventListener("resize", ajustarCielo);
ajustarCielo();
dibujar();

// ===== Abrir el sobre =====
const sobre = document.getElementById("sobre");
const contenido = document.getElementById("contenido");

function abrirSobre() {
  sobre.classList.add("abierto");
  setTimeout(() => {
    sobre.remove();
    contenido.classList.remove("oculto");
    observarRevelados();
  }, 900);
}

sobre.addEventListener("click", abrirSobre);
sobre.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") abrirSobre();
});

// ===== Aparición al hacer scroll =====
function observarRevelados() {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));
}

// ===== Estrellas de deseos =====
const textoDeseo = document.getElementById("deseo");
document.querySelectorAll(".estrella").forEach((estrella) => {
  estrella.addEventListener("click", () => {
    estrella.classList.add("encendida");
    textoDeseo.classList.add("cambiando");
    setTimeout(() => {
      textoDeseo.textContent = estrella.dataset.deseo;
      textoDeseo.classList.remove("cambiando");
    }, 350);

    const encendidas = document.querySelectorAll(".estrella.encendida").length;
    if (encendidas === 5) {
      setTimeout(() => {
        for (let i = 0; i < 4; i++) setTimeout(lanzarFugaz, i * 250);
      }, 600);
    }
  });
});

// ===== Botón del abrazo =====
const botonCorazon = document.getElementById("corazon");
const simbolos = ["♥", "♥", "✦", "♥", "★"];
const colores = ["#f29fb5", "#d9566f", "#f3c97a", "#ffe3ad"];

const abrazo = document.createElement("div");
abrazo.className = "abrazo";
abrazo.innerHTML = "Abrazo enviado 🤍<br><small>Ojalá lo sientas.</small>";
document.body.appendChild(abrazo);

botonCorazon.addEventListener("click", (e) => {
  const rect = botonCorazon.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top;

  for (let i = 0; i < 24; i++) {
    const c = document.createElement("span");
    c.className = "corazoncito";
    c.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    c.style.left = cx + (Math.random() - 0.5) * rect.width + "px";
    c.style.top = cy + "px";
    c.style.color = colores[Math.floor(Math.random() * colores.length)];
    c.style.setProperty("--dx", (Math.random() - 0.5) * 240 + "px");
    c.style.setProperty("--rot", (Math.random() - 0.5) * 90 + "deg");
    c.style.animationDelay = Math.random() * 0.4 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 2800);
  }

  abrazo.classList.add("mostrar");
  clearTimeout(abrazo._t);
  abrazo._t = setTimeout(() => abrazo.classList.remove("mostrar"), 2600);
});
