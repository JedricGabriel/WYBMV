const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const messageBox = document.getElementById("messageBox");

let noClickCount = 0;

yesBtn.addEventListener("click", () => {
    messageBox.classList.remove("hidden");
});

noBtn.addEventListener("click", () => {
    noClickCount++;

    if (noClickCount < 10) {
        alert(`Are you sure? (${noClickCount}/10)`);
    } else {
        noBtn.textContent = "Yes na yes! 💕";
        noBtn.classList.remove("no-btn");
        noBtn.classList.add("yes-btn");

        noBtn.onclick = () => {
            messageBox.classList.remove("hidden");
        };
    }
});
