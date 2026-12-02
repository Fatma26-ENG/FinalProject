let modeBtn = document.querySelector(".modebtn");
if (modeBtn) {
    modeBtn.onclick = function () {
        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            modeBtn.textContent = "Dark Mode";
        } else {
            modeBtn.textContent = "Light Mode";
        }
    };
}
let navBtns = document.querySelectorAll(".navBtn");
for (let i = 0; i < navBtns.length; i++) {
    navBtns[i].onclick = function () {
        let targetPage = navBtns[i].getAttribute("data-page");
        window.location.href = targetPage;
    };
}

