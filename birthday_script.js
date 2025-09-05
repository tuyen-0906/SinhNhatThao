const openGiftButton = document.getElementById("openGiftButton");
const birthdayMessage = document.getElementById("birthdayMessage");
const bubblesContainer = document.getElementById("bubblesContainer");
const questionDialog = document.getElementById("questionDialog");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const gameContainer = document.getElementById("gameContainer");
const birthdayMusic = document.getElementById("birthdayMusic");

document.getElementById("openGiftButton").addEventListener("click", function() {
    birthdayMessage.style.display = "block";
    birthdayMusic.play(); // Phát nhạc sinh nhật
    createBubbles(); // Tạo hiệu ứng trái tim
    setTimeout(showQuestionDialog, 5000); // Hiển thị hộp thoại sau 10 giây
});
document.getElementById('openGiftButton').addEventListener('click', function() {
    // Khi nút được nhấn, ẩn nó đi
    this.style.display = 'none';
});
function createBubbles() {
    const bubblesContainer = document.getElementById("bubblesContainer");
    for (let i = 0; i < 25; i++) {
        const bubble = document.createElement("div");
        bubble.className = "bubble";

        const size = Math.random() * 40 + 40; // 40 - 80px
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}vw`;
        bubble.style.animationDelay = `${Math.random() * 5}s`; // Xuất hiện ngẫu nhiên
        bubble.style.animationDuration = `${Math.random() * 8 + 12}s`; // ⚡️ Bay từ 12 - 20s

        // Nền màu pastel nhiều sắc
        const hue = Math.floor(Math.random() * 360);
        bubble.style.background = `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), hsla(${hue}, 90%, 80%, 0.8))`;

        bubblesContainer.appendChild(bubble);
    }
}

function showQuestionDialog() {
    questionDialog.style.display = "block"; // Hiển thị hộp thoại câu hỏi
}

noButton.addEventListener("click", function() {
    noButton.style.position = "absolute";
    noButton.style.left = Math.random() * 80 + "vw"; // Di chuyển nút "No" ngẫu nhiên
    noButton.style.top = Math.random() * 80 + "vh";
});

yesButton.addEventListener("click", function() {
    questionDialog.style.display = "none";
    startGame(); // Bắt đầu trò chơi
});

const clues = [
    { question: "Câu hỏi: Bé Thảo có thương tui hông nào? (Có/Không)", answer: "Có" },
    
];

let currentClueIndex = 0;

function startGame() {
    gameContainer.style.display = "block";
    // Hiển thị câu đố hiện tại
    document.getElementById("clue").innerHTML = clues[currentClueIndex].question;
    document.getElementById("answer").value = ""; // Làm sạch input
    document.getElementById("result").style.display = "none"; // Ẩn kết quả trước khi gửi câu trả lời mới
}

document.getElementById("submitAnswer").addEventListener("click", function() {
    const userAnswer = document.getElementById("answer").value.toLowerCase();
    const resultElement = document.getElementById("result");
    if (userAnswer.trim().toLowerCase() === clues[currentClueIndex].answer.toLowerCase()) {
        resultElement.innerHTML = "Tuyệt vời! Đúng là người bạn tui thương.";
        resultElement.style.display = "block";
        document.getElementById("answer").value = ""; // Xóa input

        currentClueIndex++;

        if (currentClueIndex < clues.length) {
            document.getElementById("clue").innerHTML = clues[currentClueIndex].question;
            // Hiệu ứng pháo hoa
            showFireworks();
        } else {
            // Khi hoàn thành tất cả câu đố
            document.getElementById("clueContainer").style.display = "none";
            document.getElementById("submitAnswer").style.display = "none";
            document.getElementById("finalMessage").style.display = "block"; // Hiển thị thông điệp cuối cùng
            showReward(); // Hiển thị phần thưởng
        }
    } else {
        resultElement.innerHTML = "Tại sao lại trả lời sai câu này chứ😌! Hãy thử lại.";
        resultElement.style.display = "block";
    }
});

// Hiệu ứng pháo hoa động
function showFireworks() {
    const fireworksContainer = document.createElement("div");
    fireworksContainer.style.position = "absolute";
    fireworksContainer.style.top = `${Math.random() * 80 + 10}%`;
    fireworksContainer.style.left = `${Math.random() * 80 + 10}%`;
    fireworksContainer.style.transform = "translate(-50%, -50%)";
    fireworksContainer.innerHTML = "<img src='fireworks.gif' alt='Fireworks'>";
    document.body.appendChild(fireworksContainer);

    // Xóa pháo hoa sau 3 giây
    setTimeout(function() {
        fireworksContainer.remove();
    }, 3000);
}

// Hiển thị phần thưởng
function showReward() {
    // Hiển thị thông điệp chúc mừng khi trò chơi kết thúc
    const rewardMessage = document.createElement("div");
    // Sử dụng nút "Nhận Quà 🎁" đã có sẵn trong HTML
    let openRewardButton = document.getElementById("claimGift");
    if (!openRewardButton) {
        openRewardButton = document.createElement("button");
        
        openRewardButton.id = "claimGift"; // Gán ID để xử lý
        openRewardButton.style.padding = "10px 20px";
        openRewardButton.style.fontSize = "16px";
        openRewardButton.style.backgroundColor = "#ffcc00";
        openRewardButton.style.border = "none";
        openRewardButton.style.cursor = "pointer";
        openRewardButton.style.marginTop = "20px";
        document.body.appendChild(openRewardButton); 
    }

    openRewardButton.addEventListener("click", function () {
        const giftSection = document.getElementById("giftSection");
        if (giftSection) {
            giftSection.style.display = "block"; // Hiển thị phần quà
            giftSection.scrollIntoView({ behavior: 'smooth' }); // Cuộn xuống phần quà
        } else {
            console.warn("giftSection không tìm thấy!");
        }
    });
}
