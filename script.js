// ⏳ Attendre le chargement complet avant de cacher le loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.style.display = "none";
  }, 5000); // 5 secondes avant de cacher complètement
});

const btn = document.getElementById("enter-btn");
const music = document.getElementById("music");

btn.addEventListener("click", () => {
  intro.classList.add("hidden");
  main.classList.remove("hidden");
  music.play(); // 🔊 Lance la musique
});

const intro = document.querySelector(".intro");
const main = document.querySelector(".main");
const ytMusic = document.getElementById("yt-music");

btn.addEventListener("click", () => {
  intro.classList.add("hidden");
  main.classList.remove("hidden");

  // 🎵 Lancer la musique YouTube automatiquement
  ytMusic.src = "https://www.youtube.com/embed/dNEnzdcnWzE?autoplay=1&loop=1&playlist=dNEnzdcnWzE";
});

// 🌸 Création automatique de coeurs qui tombent
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.textContent = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 2) + 's';
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}
setInterval(createHeart, 300);

// 💌 Message secret qui apparaît et disparaît toutes les 10 secondes
function showSecretMessage() {
  const secret = document.createElement('div');
  secret.classList.add('secret-message');
  secret.innerHTML = `
    <h3>💌 Mon message pour toi 💌</h3>
    <p>Dayana, tu es la plus belle chose qui me soit arrivée 💖<br>
    Que ce jour te remplisse de joie, de lumière et d’amour 🌸<br>
    Je t’aime plus que les mots ne peuvent le dire. 💕<br><br>
    — Ton Exauce ❤️</p>
  `;
  document.body.appendChild(secret);

  // ⏱️ Le message disparaît après 10 secondes
  setTimeout(() => {
    secret.remove();
  }, 10000);
}

// ⏳ Premier affichage après 20 secondes
setTimeout(showSecretMessage, 8000);

// 🔁 Répéter toutes les 20 secondes (apparition -> disparition -> pause)
setInterval(showSecretMessage, 20000);
