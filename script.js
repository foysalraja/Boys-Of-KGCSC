// মেনু টগল (ওপেন/ক্লোজ)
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

// সার্চ ফাংশন (শুধুমাত্র index.html এর জন্য)
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const text = card.querySelector('span').innerText.toLowerCase();
            if (text.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// === টুলস ফাংশন ===

// ১. ইউনিট কনভার্টার (মিটার থেকে ফুট)
function convertUnit() {
    const val = document.getElementById('unitInput').value;
    if (val) {
        const result = (val * 3.28084).toFixed(2);
        document.getElementById('unitResult').innerText = `${val} মিটার = ${result} ফুট`;
    }
}

// ২. মোলার ম্যাস ক্যালকুলেটর (ডেমো)
function calcMolarMass() {
    const val = document.getElementById('massInput').value;
    if (val) {
        const result = (val * 18.015).toFixed(2); // পানির মোলার ম্যাস ডেমো
        document.getElementById('massResult').innerText = `আনুমানিক মোলার ম্যাস: ${result} g/mol`;
    }
}

// ৩. পাসওয়ার্ড জেনারেটর
function generatePassword() {
    const length = 12;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = "";
    for (let i = 0, n = charset.length; i < length; ++i) {
        password += charset.charAt(Math.floor(Math.random() * n));
    }
    document.getElementById('passResult').innerText = password;
}

// ৪. সাইন্স কুইজ গেম (সহজ ডেমো)
const quizData = [
    { question: "পানির রাসায়নিক সংকেত কী?", options: ["H2O", "CO2", "O2", "NaCl"], answer: "H2O" },
    { question: "আলোর বেগ কত?", options: ["3x10^8 m/s", "3x10^6 m/s", "1x10^8 m/s", "9.8 m/s"], answer: "3x10^8 m/s" },
    { question: "পৃথিবীর সবচেয়ে হালকা গ্যাস কোনটি?", options: ["অক্সিজেন", "হাইড্রোজেন", "নাইট্রোজেন", "হিলিয়াম"], answer: "হাইড্রোজেন" }
];

let currentQuestion = 0;
let score = 0;

function loadQuiz() {
    const q = quizData[currentQuestion];
    document.getElementById('questionText').innerText = q.question;
    const optionsDiv = document.getElementById('optionsContainer');
    optionsDiv.innerHTML = "";
    
    q.options.forEach(option => {
        const btn = document.createElement('button');
        btn.innerText = option;
        btn.style.cssText = "display: block; width: 100%; padding: 10px; margin: 5px 0; background: #334155; color: white; border: none; border-radius: 5px; cursor: pointer;";
        btn.onclick = () => checkAnswer(option, q.answer, btn);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selected, correct, btn) {
    if (selected === correct) {
        btn.style.background = "#10b981";
        score++;
    } else {
        btn.style.background = "#ef4444";
    }
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuiz();
        } else {
            document.getElementById('questionText').innerText = "কুইজ শেষ!";
            document.getElementById('optionsContainer').innerHTML = `<h3>আপনার স্কোর: ${score}/${quizData.length}</h3><button onclick="location.reload()" style="margin-top:10px; padding:10px; background:#10b981; border:none; color:white; border-radius:5px; cursor:pointer;">আবার খেলুন</button>`;
        }
    }, 1000);
}

if (document.getElementById('questionText')) {
    loadQuiz();
        }
