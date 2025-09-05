const countdownElement = document.getElementById("countdown");

if (countdownElement) {
  const birthday = new Date("2025-09-05T00:00:00+07:00");

  const countdown = setInterval(function () {
    const now = new Date().getTime();
    const distance = birthday - now;

    if (distance < 0) {
      clearInterval(countdown);
    
      countdownElement.innerHTML = `
        <div style="
          padding: 40px;
          background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02));
          border-radius: 25px;
          backdrop-filter: blur(12px);
          box-shadow: 0 0 35px rgba(255, 215, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
          animation: fadeIn 1s ease-in-out;
          margin-top: 30px;
        ">
          <h2 style="
            color: #FFD700;
            font-size: 36px;
            margin-bottom: 10px;
            text-shadow: 2px 2px 5px rgba(0,0,0,0.5);
            letter-spacing: 1px;
            font-family: 'Pacifico', cursive;
          ">
            🎉 Chúc  Mừng  Sinh  Nhật  Bạn Iu 🎂
          </h2>
          <p style="
            font-size: 18px;
            color: #ffecb3;
            margin-top: 20px;
            font-weight: 300;
            font-family: 'Quicksand', sans-serif;
          ">
            Ngày đặc biệt của bà đã đến rồi nè! 💖
          </p>
          <h3 style="
            font-size: 22px;
            color: #ffffff;
            margin-top: 15px;
            font-weight: 400;
            font-style: italic;
            letter-spacing: 0.5px;
          ">
            Đếm ngược mở quà: <span id="giftCountdown" style="color: #FFD700; font-weight: bold;">5</span> giây 🥰
          </h3>
        </div>
      `;
    
      let remaining = 5;
      const giftCountdown = setInterval(() => {
        remaining--;
        const span = document.getElementById("giftCountdown");
        if (span) span.textContent = remaining;
    
        if (remaining === 0) {
          clearInterval(giftCountdown);
          window.location.href = "birthday.html";
        }
      }, 1000);
    
    } else {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      countdownElement.innerHTML = `
        <div style="
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
          background: rgba(255, 255, 255, 0.05);
          padding: 25px 35px;
          border-radius: 20px;
          box-shadow: 0 0 25px rgba(255, 215, 0, 0.2);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.15);
        ">
          <div style="text-align: center; min-width: 80px;">
            <div style="font-size: 48px; font-weight: 700; color: #FFD700; text-shadow: 1px 1px 4px rgba(0,0,0,0.4);">${days}</div>
            <div style="font-size: 16px; color: #eee; letter-spacing: 1px;">Ngày</div>
          </div>
          <div style="text-align: center; min-width: 80px;">
            <div style="font-size: 48px; font-weight: 700; color: #E0C097; text-shadow: 1px 1px 4px rgba(0,0,0,0.4);">${hours}</div>
            <div style="font-size: 16px; color: #eee; letter-spacing: 1px;">Giờ</div>
          </div>
          <div style="text-align: center; min-width: 80px;">
            <div style="font-size: 48px; font-weight: 700; color: #B2B1B9; text-shadow: 1px 1px 4px rgba(0,0,0,0.4);">${minutes}</div>
            <div style="font-size: 16px; color: #eee; letter-spacing: 1px;">Phút</div>
          </div>
          <div style="text-align: center; min-width: 80px;">
            <div style="font-size: 48px; font-weight: 700; color: #A0C1D1; text-shadow: 1px 1px 4px rgba(0,0,0,0.4);">${seconds}</div>
            <div style="font-size: 16px; color: #eee; letter-spacing: 1px;">Giây</div>
          </div>
        </div>
      `;
    }
  }, 1000);


} else {
    console.error("Phần tử #countdown không tồn tại trong trang.");
}

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

let fireworks = [];
let particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function Firework(x, y) {
  this.x = canvas.width / 2;
  this.y = canvas.height;
  this.tx = x;
  this.ty = y;
  this.distance = Math.hypot(this.tx - this.x, this.ty - this.y);
  this.angle = Math.atan2(this.ty - this.y, this.tx - this.x);
  this.speed = 3;
  this.traveled = 0;

  this.update = function () {
    let vx = Math.cos(this.angle) * this.speed;
    let vy = Math.sin(this.angle) * this.speed;
    this.x += vx;
    this.y += vy;
    this.traveled += Math.hypot(vx, vy);
    if (this.traveled >= this.distance) {
      createParticles(this.tx, this.ty);
      return true;
    }
    return false;
  };

  this.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
  };
}

function createParticles(x, y) {
  for (let i = 0; i < 30; i++) {
    particles.push(new Particle(x, y));
  }
}

function Particle(x, y) {
  this.x = x;
  this.y = y;
  this.speed = random(1, 5);
  this.angle = random(0, Math.PI * 2);
  this.radius = 2;
  this.life = 100;
  this.color = `hsl(${Math.floor(Math.random() * 360)}, 100%, 60%)`;

  this.update = function () {
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed;
    this.speed *= 0.98;
    this.life--;
    return this.life <= 0;
  };

  this.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  };
}

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.05) {
    fireworks.push(new Firework(random(100, canvas.width - 100), random(100, canvas.height / 2)));
  }

  fireworks = fireworks.filter(fw => {
    fw.draw();
    return !fw.update();
  });

  particles = particles.filter(p => {
    p.draw();
    return !p.update();
  });

  requestAnimationFrame(animate);
}
animate();
