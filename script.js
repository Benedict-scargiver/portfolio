let reactions = 0;

const reactionBtn = document.querySelector(".reaction-btn");
const reactionCount = document.getElementById("reactionCount");

reactionBtn.addEventListener("click", () => {
    reactions++;
    reactionCount.textContent = reactions;

    reactionBtn.innerHTML = "❤️ Liked";

    reactionBtn.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.2)" },
            { transform: "scale(1)" }
        ],
        {
            duration: 300
        }
    );
});

document.getElementById("contactBtn").addEventListener("click", () => {
    alert(
        "Thanks for visiting my portfolio! Let's build something amazing together."
    );
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});