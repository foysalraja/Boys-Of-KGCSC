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
// ==========================================
// নতুন সাইন্স টুলস এর লজিক
// ==========================================

// ১. সায়েন্টিফিক ক্যালকুলেটর (Basic Math)
function calculate() {
    const expression = document.getElementById('calcInput').value;
    try {
        // শুধুমাত্র সংখ্যা এবং ম্যাথ অপারেটর এলাউ করা হচ্ছে
        if (/^[0-9+\-*/().\s]+$/.test(expression)) {
            const result = Function('"use strict";return (' + expression + ')')();
            document.getElementById('calcResult').innerText = "ফলাফল: " + result;
        } else {
            document.getElementById('calcResult').innerText = "শুধু সংখ্যা ও (+ - * /) ব্যবহার করুন!";
        }
    } catch (error) {
        document.getElementById('calcResult').innerText = "ভুল এক্সপ্রেশন!";
    }
}

// ২. ইউনিট কনভার্টার
function convertUnit() {
    const val = document.getElementById('unitInput').value;
    if (val) {
        const result = (val * 3.28084).toFixed(2);
        document.getElementById('unitResult').innerText = `${val} মিটার = ${result} ফুট`;
    }
}

// ৩. BMI ক্যালকুলেটর
function calcBMI() {
    const w = parseFloat(document.getElementById('weight').value);
    const h = parseFloat(document.getElementById('height').value);
    if (w && h) {
        const bmi = (w / (h * h)).toFixed(1);
        let status = "";
        if (bmi < 18.5) status = "কম ওজন (Underweight)";
        else if (bmi >= 18.5 && bmi < 24.9) status = "স্বাভাবিক (Normal)";
        else if (bmi >= 25 && bmi < 29.9) status = "বেশি ওজন (Overweight)";
        else status = "অতিরিক্ত ওজন (Obese)";
        
        document.getElementById('bmiResult').innerText = `আপনার BMI: ${bmi} (${status})`;
    } else {
        document.getElementById('bmiResult').innerText = "সব তথ্য দিন!";
    }
}

// ৪. পাসওয়ার্ড জেনারেটর
function generatePassword() {
    const length = 14;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = "";
    for (let i = 0, n = charset.length; i < length; ++i) {
        password += charset.charAt(Math.floor(Math.random() * n));
    }
    document.getElementById('passResult').innerText = password;
}

// ৫. বয়স ক্যালকুলেটর
function calculateAge() {
    const dob = document.getElementById('dobInput').value;
    if (dob) {
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        document.getElementById('ageResult').innerText = `আপনার বয়স: ${age} বছর`;
    } else {
        document.getElementById('ageResult').innerText = "জন্ম তারিখ দিন!";
    }
}

// ৬. এলিমেন্ট ইনফো (ডেমো ডাটাবেস)
const elements = {
    "H": "হাইড্রোজেন - পারমাণবিক সংখ্যা: 1, ভর: 1.008",
    "O": "অক্সিজেন - পারমাণবিক সংখ্যা: 8, ভর: 15.999",
    "Na": "সোডিয়াম - পারমাণবিক সংখ্যা: 11, ভর: 22.990",
    "C": "কার্বন - পারমাণবিক সংখ্যা: 6, ভর: 12.011",
    "N": "নাইট্রোজেন - পারমাণবিক সংখ্যা: 7, ভর: 14.007",
    "Fe": "আয়রন - পারমাণবিক সংখ্যা: 26, ভর: 55.845"
};

function getElementInfo() {
    const input = document.getElementById('elementInput').value.trim();
    const symbol = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
    
    if (elements[symbol]) {
        document.getElementById('elementResult').innerText = elements[symbol];
    } else {
        document.getElementById('elementResult').innerText = "দুঃখিত, এই এলিমেন্টটি ডেমোতে নেই! (যেমন: H, O, Na, C, N, Fe)";
    }
}

// ৭. টেক্সট কেস কনভার্টার
function convertCase() {
    const text = document.getElementById('textInput').value;
    if (text) {
        // প্রথম অক্ষর বড় হাতের, বাকিগুলো ছোট
        let titleCase = text.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        document.getElementById('caseResult').innerText = titleCase;
    }
            }
