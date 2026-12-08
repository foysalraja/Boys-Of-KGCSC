// মেনু ওপেন/ক্লোজ
function toggleMenu() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    if (sidebar.style.width === "250px") {
        sidebar.style.width = "0";
        overlay.style.display = "none";
    } else {
        sidebar.style.width = "250px";
        overlay.style.display = "block";
    }
}

// ==========================================
// কুইজ গেম লজিক (টাইমার সহ)
// ==========================================
const quizData = [
    { question: "পানির রাসায়নিক সংকেত কী?", options: ["H2O", "CO2", "O2", "NaCl"], answer: "H2O" },
    { question: "আলোর বেগ কত?", options: ["3x10^8 m/s", "3x10^6 m/s", "1x10^8 m/s", "9.8 m/s"], answer: "3x10^8 m/s" },
    { question: "সবচেয়ে হালকা গ্যাস কোনটি?", options: ["অক্সিজেন", "হাইড্রোজেন", "নাইট্রোজেন", "হিলিয়াম"], answer: "হাইড্রোজেন" },
    { question: "পৃথিবীর মাধ্যাকর্ষণ বল কত?", options: ["9.8 m/s²", "10.5 m/s²", "8.5 m/s²", "11 m/s²"], answer: "9.8 m/s²" },
    { question: "কোষের পাওয়ার হাউস বলা হয় কোনটিকে?", options: ["নিউক্লিয়াস", "রাইবোজোম", "মাইটোকন্ড্রিয়া", "গলগি বডি"], answer: "মাইটোকন্ড্রিয়া" }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 10;
const timeLimit = 10;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    document.getElementById('scoreDisplay').innerText = `স্কোর: ${score}`;
    document.getElementById('restartBtn').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'block';
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    if (currentQuestion >= quizData.length) {
        endQuiz();
        return;
    }

    timeLeft = timeLimit;
    document.getElementById('timeDisplay').innerText = `সময়: ${timeLeft}s`;
    
    const q = quizData[currentQuestion];
    document.getElementById('questionText').innerText = q.question;
    const optionsDiv = document.getElementById('optionsContainer');
    optionsDiv.innerHTML = "";
    
    q.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = option;
        btn.onclick = () => checkAnswer(option, q.answer, btn);
        optionsDiv.appendChild(btn);
    });

    // টাইমার শুরু
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('timeDisplay').innerText = `সময়: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            disableOptions();
            setTimeout(nextQuestion, 1000);
        }
    }, 1000);
}

function checkAnswer(selected, correct, btn) {
    clearInterval(timer);
    if (selected === correct) {
        btn.classList.add('correct');
        score++;
        document.getElementById('scoreDisplay').innerText = `স্কোর: ${score}`;
    } else {
        btn.classList.add('wrong');
        // সঠিক উত্তর হাইলাইট করা
        document.querySelectorAll('.option-btn').forEach(b => {
            if (b.innerText === correct) b.classList.add('correct');
        });
    }
    disableOptions();
    setTimeout(nextQuestion, 1000);
}

function disableOptions() {
    document.querySelectorAll('.option-btn').forEach(btn => btn.disabled = true);
}

function nextQuestion() {
    currentQuestion++;
    loadQuestion();
}

function endQuiz() {
    document.getElementById('questionText').innerText = "কুইজ শেষ! 🎉";
    document.getElementById('optionsContainer').innerHTML = `<h3 style="grid-column: span 2; text-align:center;">আপনার চূড়ান্ত স্কোর: ${score}/${quizData.length}</h3>`;
    document.getElementById('timeDisplay').innerText = "শেষ";
    document.getElementById('restartBtn').style.display = 'block';
}

// গেমস পেজে থাকলে কুইজ অটো শুরু হবে
if (document.getElementById('quizContainer')) {
    startQuiz();
}
