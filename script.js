const correctPass = "0908";
let enteredPass = "";
const dots = document.querySelectorAll(".dot");
const keys = document.querySelectorAll(".key[data-value]");
const deleteKey = document.getElementById("key-del");
const passwordScreen = document.getElementById("password-screen");
const passwordContent = document.querySelector(".password-content");

// Các thành phần giao diện & âm thanh
const popSound = document.getElementById("pop-sound");
const fireworkSound = document.getElementById("firework-sound");
const bgMusic = document.getElementById("bg-music");
const letterContainer = document.getElementById("letter-container");
const container = document.getElementById("floating-elements");
const modal = document.getElementById("message-modal");
const fireworksContainer = document.getElementById("fireworks-container");
const closeBtn = document.getElementById("close-modal");

// Menu nhạc & Điều khiển
const musicBtn = document.getElementById("music-menu-btn");
const musicModal = document.getElementById("music-player-modal");
const closePlayer = document.getElementById("close-player");
const songs = document.querySelectorAll(".song-item");
const currentTitle = document.getElementById("current-song-title");
const playPauseImg = document.getElementById("play-pause-img"); // Ảnh thumbnail đĩa xoay
const menuArt = document.getElementById("menu-current-art"); // Ảnh đĩa trong menu

let fireworkInterval;

// 1. Logic Mật khẩu
function updateDots() {
    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index < enteredPass.length);
    });
}

function checkPass() {
    if (enteredPass === correctPass) {
        passwordScreen.style.display = "none";
        document.body.classList.add("show-background");
        // Tự động chọn nhạc ngẫu nhiên ngay khi vào
        playRandomMusic();
        startCelebration();
    } else {
        passwordContent.classList.add("shake-content");
        setTimeout(() => {
            passwordContent.classList.remove("shake-content");
            enteredPass = "";
            updateDots();
        }, 400);
    }
}

// 2. Logic Nhạc (Ngẫu nhiên & Cập nhật ảnh)
function playRandomMusic() {
    if (!bgMusic || songs.length === 0) return;
    const randomIndex = Math.floor(Math.random() * songs.length);
    updateMusicUI(songs[randomIndex]);
}

function updateMusicUI(songElement) {
    const src = songElement.getAttribute("data-src");
    const title = songElement.getAttribute("data-title");
    const img = songElement.getAttribute("data-img");

    // Xử lý Active trong danh sách
    songs.forEach(s => s.classList.remove("active"));
    songElement.classList.add("active");

    // Cập nhật nguồn nhạc và tên bài hát
    bgMusic.src = src;
    if (currentTitle) currentTitle.innerText = title;

    // CẬP NHẬT ẢNH: Đổi ảnh thumbnail cho đĩa xoay ngoài và trong menu
    if (img) {
        if (playPauseImg) playPauseImg.src = img;
        if (menuArt) menuArt.src = img;
    }

    bgMusic.play().then(() => {
        // Nếu nhạc chạy, đảm bảo đĩa xoay
        if (playPauseImg) playPauseImg.classList.remove("paused-animation");
    }).catch(e => console.log("Chờ người dùng tương tác..."));
}

// 3. Sự kiện Click Menu & Điều khiển
musicBtn.addEventListener("click", (e) => {
    // Nếu nhấn trúng vào cái đĩa nhạc thì Play/Pause
    if (e.target.id === "play-pause-img" || e.target.closest(".main-control-wrapper")) {
        if (bgMusic.paused) {
            bgMusic.play();
            playPauseImg.classList.remove("paused-animation");
        } else {
            bgMusic.pause();
            playPauseImg.classList.add("paused-animation");
        }
    } else {
        // Nhấn các phần khác của thanh thì mở Menu chọn nhạc
        musicModal.style.display = "flex";
    }
});

closePlayer.addEventListener("click", () => {
    musicModal.style.display = "none";
});

songs.forEach(item => {
    item.addEventListener("click", () => {
        updateMusicUI(item);
        setTimeout(() => { musicModal.style.display = "none"; }, 500);
    });
});

// 4. Hiệu ứng bay & Pháo hoa (Giữ nguyên logic của Quân)
function startCelebration() {
    if (letterContainer) {
        letterContainer.style.display = "block";
        setTimeout(() => letterContainer.classList.add("show"), 100);
    }
    for (let i = 0; i < 15; i++) spawnCelebration();
    setInterval(spawnCelebration, 300);
}

function spawnCelebration() {
    const emojis = ["❤️", "🎂", "🥰", "💗", "✨", "🎉"];
    const item = document.createElement("div");
    item.className = "floating-emoji";
    item.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    item.style.left = Math.random() * 95 + "vw";
    container.appendChild(item);
    setTimeout(() => item.remove(), 7000);
}

// 5. Sự kiện Click Bàn phím số
keys.forEach((key) => {
    key.addEventListener("click", (e) => {
        e.stopPropagation();
        popSound.currentTime = 0;
        popSound.play().catch(() => {});
        if (enteredPass.length < 4) {
            enteredPass += key.getAttribute("data-value");
            updateDots();
            if (enteredPass.length === 4) checkPass();
        }
    });
});

deleteKey.addEventListener("click", () => {
    if (enteredPass.length > 0) {
        enteredPass = enteredPass.slice(0, -1);
        updateDots();
    }
});

// 6. Đóng/Mở Thư & Chỉnh nền
letterContainer.addEventListener("click", () => {
    document.body.style.background = "#ffc0cb";
    document.body.style.animation = "none";
    modal.classList.add("show");
    fireworkInterval = setInterval(createFirework, 1200);
});

function closeLetter() {
    modal.classList.remove("show");
    clearInterval(fireworkInterval);
}

closeBtn.addEventListener("click", closeLetter);
modal.addEventListener("click", (e) => { if (e.target === modal) closeLetter(); });

function createFirework() {
    const x = Math.random() * 100;
    const rocket = document.createElement("div");
    rocket.className = "rocket";
    rocket.style.left = x + "%";
    fireworksContainer.appendChild(rocket);
    setTimeout(() => rocket.remove(), 1000);
}
document.addEventListener('DOMContentLoaded', () => {
    // Ngày bắt đầu yêu của Quân
    const startDate = '2026-01-01 00:00:00';

    function updateLoveTimer() {
        const startDateObj = new Date(startDate);
        const currentDate = new Date();

        // Tính khoảng cách thời gian (miliseconds)
        const diff = currentDate - startDateObj;

        // Tính toán các đơn vị thời gian
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        // Định dạng chuỗi 00:00:00
        const timeFormatted = [hours, minutes, seconds]
            .map(val => String(val).padStart(2, '0'))
            .join(':');

        // Cập nhật lên giao diện (Sử dụng các ID Quân đã đặt trong HTML)
        const daysElement = document.getElementById('love-days');
        const timeElement = document.getElementById('love-hours');

        if (daysElement) daysElement.textContent = days;
        if (timeElement) timeElement.textContent = timeFormatted;

        // Cập nhật Title trình duyệt để đếm ngày
        document.title = `${days} Ngày Yêu ❤️`;
    }

    // Chạy ngay lập tức và lặp lại mỗi giây
    updateLoveTimer();
    setInterval(updateLoveTimer, 1000);
});