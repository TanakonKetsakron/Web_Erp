const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

const poster = posters.find(p => p.id === id);

if (poster) {
    document.getElementById("posterImg").src = poster.image;
    document.getElementById("posterTitle").innerText = poster.title;
    document.getElementById("posterDesc").innerText = poster.description;
}
const eventDate = new Date("March 20, 2026 08:59:59").getTime();
const countdownEl = document.getElementById("countdown");

setInterval(() => {
    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    countdownEl.innerHTML = "⏳ เหลือเวลาอีก " + days + " วัน ก่อนวันอบรม";
}, 1000);
