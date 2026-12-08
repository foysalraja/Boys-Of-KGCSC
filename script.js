// মেনু ওপেন/ক্লোজ
function toggleMenu() {
    const s = document.getElementById("sidebar"), o = document.getElementById("overlay");
    if (s.style.width === "250px") { s.style.width = "0"; o.style.display = "none"; } 
    else { s.style.width = "250px"; o.style.display = "block"; }
}

// ==========================================
// ⏰ লাইভ ঘড়ি (Live Clock)
// ==========================================
function updateClock() {
    const clockElement = document.getElementById('liveClock');
    if (!clockElement) return; // যদি ঘড়ির জায়গা না থাকে তবে কিছু করবে না

    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12; // 0 কে 12 বানাবে
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;
    const dateString = now.toLocaleDateString('bn-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    clockElement.innerHTML = `<i class="fas fa-clock"></i> ${timeString} <br> <span style="font-size: 12px; color: #94a3b8;">${dateString}</span>`;
}
// প্রতি ১ সেকেন্ডে ঘড়ি আপডেট হবে
if(document.getElementById('liveClock')) {
    setInterval(updateClock, 1000);
    updateClock();
}

// ==========================================
// 🧮 টুলস এর লজিক
// ==========================================
function calculate() {
    const exp = document.getElementById('calcInput').value;
    try { document.getElementById('calcResult').innerText = "ফলাফল: " + Function('"use strict";return (' + exp + ')')(); } 
    catch(e) { document.getElementById('calcResult').innerText = "ভুল এক্সপ্রেশন!"; }
}
function convertUnit() {
    const val = document.getElementById('unitInput').value;
    if(val) document.getElementById('unitResult').innerText = `${val} মিটার = ${(val * 3.28084).toFixed(2)} ফুট`;
}
function calcBMI() {
    const w = parseFloat(document.getElementById('weight').value), h = parseFloat(document.getElementById('height').value);
    if(w && h) {
        const bmi = (w / (h * h)).toFixed(1);
        let status = (bmi < 18.5) ? "কম" : (bmi < 24.9) ? "স্বাভাবিক" : "বেশি";
        document.getElementById('bmiResult').innerText = `BMI: ${bmi} (${status})`;
    }
}
function generatePassword() {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let p = ""; for(let i=0; i<12; i++) p += chars.charAt(Math.floor(Math.random() * chars.length));
    document.getElementById('passResult').innerText = p;
}
function calculateAge() {
    const dob = document.getElementById('dobInput').value;
    if(dob) {
        const age = Math.floor((new Date() - new Date(dob)) / 31557600000);
        document.getElementById('ageResult').innerText = `আপনার বয়স: ${age} বছর`;
    }
}

// ==========================================
// 🎮 কুইজ গেম (৩০+ প্রশ্ন ও র‍্যান্ডম প্রশ্ন)
// ==========================================
const allQuestions = [
    { q: "পানির রাসায়নিক সংকেত কী?", o: ["H2O", "CO2", "O2", "NaCl"], a: "H2O" },
    { q: "আলোর বেগ কত?", o: ["3x10^8 m/s", "3x10^6 m/s", "1x10^8 m/s", "9.8 m/s"], a: "3x10^8 m/s" },
    { q: "সবচেয়ে হালকা গ্যাস কোনটি?", o: ["অক্সিজেন", "হাইড্রোজেন", "নাইট্রোজেন", "হিলিয়াম"], a: "হাইড্রোজেন" },
    { q: "কোষের পাওয়ার হাউস কোনটি?", o: ["নিউক্লিয়াস", "রাইবোজোম", "মাইটোকন্ড্রিয়া", "গলগি বডি"], a: "মাইটোকন্ড্রিয়া" },
    { q: "মানবদেহে কতটি অস্থি (হাড়) থাকে?", o: ["২০৬", "৩০০", "১০০", "১৫০"], a: "২০৬" },
    { q: "সৌরজগতের সবচেয়ে বড় গ্রহ কোনটি?", o: ["পৃথিবী", "মঙ্গল", "বৃহস্পতি", "শনি"], a: "বৃহস্পতি" },
    { q: "পৃথিবীর মাধ্যাকর্ষণ বল কত?", o: ["9.8 m/s²", "10.5 m/s²", "8.5 m/s²", "11 m/s²"], a: "9.8 m/s²" },
    { q: "রক্তের রং লাল হয় কোন উপাদানের কারণে?", o: ["হিমোগ্লোবিন", "প্লাজমা", "শ্বেত রক্তকণিকা", "অণুচক্রিকা"], a: "হিমোগ্লোবিন" },
    { q: "পর্যায় সারণিতে প্রথম মৌল কোনটি?", o: ["হিলিয়াম", "হাইড্রোজেন", "অক্সিজেন", "লিথিয়াম"], a: "হাইড্রোজেন" },
    { q: "কোন ভিটামিনের অভাবে রাতকানা হয়?", o: ["ভিটামিন এ", "ভিটামিন বি", "ভিটামিন সি", "ভিটামিন ডি"], a: "ভিটামিন এ" },
    { q: "বায়ুমণ্ডলে সবচেয়ে বেশি কোন গ্যাস আছে?", o: ["অক্সিজেন", "নাইট্রোজেন", "কার্বন ডাই অক্সাইড", "আর্গন"], a: "নাইট্রোজেন" },
    { q: "ডিএনএ-এর পূর্ণরূপ কী?", o: ["Deoxyribonucleic Acid", "Dinucleic Acid", "Deoxyribose Acid", "Double Nucleic Acid"], a: "Deoxyribonucleic Acid" },
    { q: "শব্দের গতি বাতাসের চেয়ে কিসে বেশি?", o: ["পানিতে", "শূন্য স্থানে", "লোহার মধ্যে", "কাচে"], a: "লোহার মধ্যে" },
    { q: "সালোকসংশ্লেষণে কোন গ্যাস নির্গত হয়?", o: ["কার্বন ডাই অক্সাইড", "অক্সিজেন", "নাইট্রোজেন", "হাইড্রোজেন"], a: "অক্সিজেন" },
    { q: "পেনিসিলিন আবিষ্কার করেন কে?", o: ["আইজ্যাক নিউটন", "আলবার্ট আইনস্টাইন", "আলেকজান্ডার ফ্লেমিং", "চার্লস ডারউইন"], a: "আলেকজান্ডার ফ্লেমিং" },
    { q: "কোনটি নবায়নযোগ্য শক্তির উৎস?", o: ["কয়লা", "পেট্রোলিয়াম", "সৌরশক্তি", "প্রাকৃতিক গ্যাস"], a: "সৌরশক্তি" },
    { q: "পৃথিবীর কেন্দ্রে সবচেয়ে বেশি কোন ধাতু আছে?", o: ["তামা", "লোহা", "সোনা", "অ্যালুমিনিয়াম"], a: "লোহা" },
    { q: "১ কিলোমিটার সমান কত মিটার?", o: ["১০০", "৫০০", "১০০০", "১০০০০"], a: "১০০০" },
    { q: "মানবদেহের সবচেয়ে বড় অঙ্গ কোনটি?", o: ["যকৃত", "ত্বক", "ফুসফুস", "হৃদয়"], a: "ত্বক" },
    { q: "পদার্থের চতুর্থ অবস্থা কোনটি?", o: ["কঠিন", "তরল", "বায়বীয়", "প্লাজমা"], a: "প্লাজমা" },
    { q: "কত ডিগ্রি সেলসিয়াসে পানি ফোটে?", o: ["০ ডিগ্রি", "৫০ ডিগ্রি", "১০০ ডিগ্রি", "২০০ ডিগ্রি"], a: "১০০ ডিগ্রি" },
    { q: "নিউটনের গতির কয়টি সূত্র আছে?", o: ["১টি", "২টি", "৩টি", "৪টি"], a: "৩টি" },
    { q: "পিঁপড়ার কয়টি পা থাকে?", o: ["৪টি", "৬টি", "৮টি", "১০টি"], a: "৬টি" },
    { q: "সবচেয়ে কঠিন প্রাকৃতিক পদার্থ কোনটি?", o: ["লোহা", "হীরা", "গ্রানাইট", "ইস্পাত"], a: "হীরা" },
    { q: "আমাদের সৌরজগতের কেন্দ্রে কোনটি আছে?", o: ["পৃথিবী", "চাঁদ", "সূর্য", "মঙ্গল"], a: "সূর্য" },
    { q: "কোন রঙের আলোর তরঙ্গদৈর্ঘ্য সবচেয়ে কম?", o: ["লাল", "নীল", "সবুজ", "বেগুনি"], a: "বেগুনি" },
    { q: "রক্তে শর্করার পরিমাণ নিয়ন্ত্রণ করে কোন অঙ্গ?", o: ["যকৃত", "কিডনি", "অগ্ন্যাশয়", "হৃদয়"], a: "অগ্ন্যাশয়" },
    { q: "বিজ্ঞানী আলবার্ট আইনস্টাইন কোন তত্ত্বের জন্য বিখ্যাত?", o: ["মহাকর্ষ", "আপেক্ষিকতা", "কোয়ান্টাম", "বিবর্তন"], a: "আপেক্ষিকতা" },
    { q: "কোনটি রসায়নের প্রতীক নয়?", o: ["H", "O", "C", "W"], a: "W" },
    { q: "চাঁদে পৌঁছানো প্রথম মানুষ কে?", o: ["ইউরি গ্যাগারিন", "নিল আর্মস্ট্রং", "বাজ অলড্রিন", "মাইকেল কলিন্স"], a: "নিল আর্মস্ট্রং" }
];

let quizQuestions = [];
let cQ = 0, score = 0;

// প্রশ্নগুলো এলোমেলো (Shuffle) করার ফাংশন
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function loadQuiz() {
    // পেজ লোড হওয়ার সময় ৩০টি প্রশ্ন থেকে র‍্যান্ডম ১০টি প্রশ্ন নেবে
    if (quizQuestions.length === 0) {
        quizQuestions = shuffleArray([...allQuestions]).slice(0, 10);
    }

    if(cQ >= quizQuestions.length) {
        document.getElementById('questionText').innerText = "কুইজ শেষ! 🎉";
        document.getElementById('optionsContainer').innerHTML = `<h3 style="text-align:center; color:#10b981; margin-bottom:15px;">আপনার স্কোর: ${score}/${quizQuestions.length}</h3><button onclick="restartQuiz()">আবার নতুন করে খেলুন</button>`;
        return;
    }
    
    document.getElementById('questionText').innerText = quizQuestions[cQ].q;
    const optDiv = document.getElementById('optionsContainer'); optDiv.innerHTML = "";
    
    quizQuestions[cQ].o.forEach(opt => {
        const btn = document.createElement('button'); 
        btn.className = "option-btn"; 
        btn.innerText = opt;
        btn.onclick = () => {
            if(opt === quizQuestions[cQ].a) { btn.classList.add('correct'); score++; } 
            else { btn.classList.add('wrong'); }
            
            // সব বাটন ডিজেবল করে দেওয়া যাতে একবারের বেশি ক্লিক না করা যায়
            Array.from(optDiv.children).forEach(b => b.disabled = true);
            
            setTimeout(() => { cQ++; loadQuiz(); }, 800);
        };
        optDiv.appendChild(btn);
    });
}

function restartQuiz() {
    cQ = 0; score = 0;
    quizQuestions = []; // নতুন করে র‍্যান্ডম প্রশ্ন সিলেক্ট হবে
    loadQuiz();
}

// যদি games.html পেজে questionText থাকে, তবেই কুইজ শুরু হবে
if(document.getElementById('questionText')) {
    loadQuiz();
                                                                                }
