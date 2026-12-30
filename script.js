// ================================
// تعريفات مكونات الذرة
// ================================

const atomParts = {

    proton: {
        title: "البروتون",
        icon: "+",
        color: "#ff426c",
        description:
            "جسيم موجب الشحنة يوجد داخل نواة الذرة، " +
            "وعدد البروتونات هو الذي يحدد نوع العنصر الكيميائي.",
        properties: [
            "الشحنة: موجبة",
            "المكان: النواة",
            "الرمز: p⁺"
        ]
    },

    electron: {
        title: "الإلكترون",
        icon: "−",
        color: "#00aaff",
        description:
            "جسيم سالب الشحنة يوجد في السحابة الإلكترونية " +
            "المحيطة بالنواة، وله دور مهم في الروابط الكيميائية.",
        properties: [
            "الشحنة: سالبة",
            "المكان: حول النواة",
            "الرمز: e⁻"
        ]
    },

    neutron: {
        title: "النيوترون",
        icon: "0",
        color: "#9455ff",
        description:
            "جسيم متعادل الشحنة يوجد داخل نواة الذرة، " +
            "ويساهم في استقرار النواة وتحديد العدد الكتلي.",
        properties: [
            "الشحنة: متعادلة",
            "المكان: النواة",
            "الرمز: n"
        ]
    },

    nucleus: {
        title: "النواة",
        icon: "⚛",
        color: "#d946ef",
        description:
            "الجزء المركزي الصغير من الذرة، وتحتوي النواة " +
            "على البروتونات والنيوترونات في معظم الذرات، " +
            "وتتركز فيها معظم كتلة الذرة.",
        properties: [
            "المكان: مركز الذرة",
            "الشحنة: موجبة",
            "الكتلة: معظم كتلة الذرة"
        ]
    },

    atomic: {
        title: "العدد الذري",
        icon: "Z",
        color: "#008cff",
        description:
            "هو عدد البروتونات الموجودة داخل نواة الذرة، " +
            "وهو الذي يحدد هوية العنصر الكيميائي.",
        properties: [
            "العدد الذري = عدد البروتونات",
            "مثال: الأكسجين = 8"
        ]
    },

    mass: {
        title: "العدد الكتلي",
        icon: "A",
        color: "#ff9800",
        description:
            "هو مجموع عدد البروتونات والنيوترونات " +
            "الموجودة داخل نواة الذرة.",
        properties: [
            "A = P + N",
            "مثال: الكربون-12"
        ]
    },

    isotope: {
        title: "النظائر",
        icon: "🧪",
        color: "#00b894",
        description:
            "ذرات للعنصر نفسه تتساوى في عدد البروتونات " +
            "وتختلف في عدد النيوترونات، ولذلك تختلف " +
            "في العدد الكتلي.",
        properties: [
            "نفس العدد الذري",
            "عدد كتلي مختلف",
            "مثال: كربون-12 وكربون-14"
        ]
    }
};

// ================================
// التحكم في القائمة الجانبية
// ================================

const partButtons = document.querySelectorAll(".part-btn");
const panel = document.getElementById("detailPanel");

function showPart(key) {

    const part = atomParts[key];

    document.getElementById("partTitle").textContent =
        part.title;

    document.getElementById("partDescription").textContent =
        part.description;

    const icon = document.getElementById("partIcon");

    icon.textContent = part.icon;
    icon.style.background = part.color;
    icon.style.boxShadow = `0 0 30px ${part.color}`;

    const properties = document.getElementById("properties");

    properties.replaceChildren();

    part.properties.forEach(text => {

        const item = document.createElement("span");

        item.className = "property";
        item.textContent = text;

        properties.appendChild(item);
    });

    partButtons.forEach(btn => {

        const selected = btn.dataset.part === key;

        btn.classList.toggle("active", selected);
        btn.setAttribute("aria-pressed", selected);
    });

    panel.animate(
        [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 350 }
    );
}

partButtons.forEach(btn => {

    btn.addEventListener("click", () => {
        showPart(btn.dataset.part);
    });

});

showPart("proton");

// ================================
// أسئلة الاختبار
// ================================

const questions = [

    {
        question: "ما الجسيم الذي يحمل شحنة موجبة؟",
        answers: ["الإلكترون", "البروتون", "النيوترون"],
        correct: 1
    },

    {
        question: "أين توجد البروتونات؟",
        answers: ["داخل النواة", "خارج الذرة", "في السحابة"],
        correct: 0
    },

    {
        question: "ما شحنة الإلكترون؟",
        answers: ["موجبة", "متعادلة", "سالبة"],
        correct: 2
    },

    {
        question: "ما الجسيم المتعادل الشحنة؟",
        answers: ["النيوترون", "البروتون", "الإلكترون"],
        correct: 0
    },

    {
        question: "العدد الذري يساوي ماذا؟",
        answers: [
            "عدد النيوترونات",
            "عدد البروتونات",
            "مجموع البروتونات والنيوترونات"
        ],
        correct: 1
    },

    {
        question: "ما العدد الكتلي لذرة بها 6 بروتونات و6 نيوترونات؟",
        answers: ["6", "18", "12"],
        correct: 2
    },

    {
        question: "ما العدد الذري للأكسجين؟",
        answers: ["8", "12", "26"],
        correct: 0
    },

    {
        question: "ما المقصود بالنظائر؟",
        answers: [
            "عناصر مختلفة تمامًا",
            "نفس العنصر مع اختلاف عدد النيوترونات",
            "ذرات بلا بروتونات"
        ],
        correct: 1
    }

];

let current = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const progress = document.getElementById("progress");

function loadQuestion() {

    answered = false;
    feedback.textContent = "";
    nextBtn.style.display = "none";
    restartBtn.style.display = "none";
    answersEl.replaceChildren();

    if (current >= questions.length) {

        questionEl.textContent = "🎉 انتهى الاختبار!";

        progress.textContent =
            `درجتك: ${score} من ${questions.length}`;

        feedback.textContent =
            score === questions.length
                ? "ممتاز! كل إجاباتك صحيحة."
                : "أحسنت! تقدر تعيد الاختبار وتحسن درجتك.";

        restartBtn.style.display = "inline-block";

        return;
    }

    const q = questions[current];

    progress.textContent =
        `السؤال ${current + 1} من ${questions.length} | الدرجة: ${score}`;

    questionEl.textContent = q.question;

    q.answers.forEach((answer, index) => {

        const btn = document.createElement("button");

        btn.className = "answer";
        btn.textContent = answer;

        btn.addEventListener("click", () => {
            checkAnswer(index, btn);
        });

        answersEl.appendChild(btn);
    });
}

function checkAnswer(index, btn) {

    if (answered) return;

    answered = true;

    const q = questions[current];
    const buttons = answersEl.querySelectorAll("button");

    buttons.forEach(b => b.disabled = true);

    if (index === q.correct) {

        score++;

        btn.classList.add("correct");

        feedback.textContent = "إجابة صحيحة! أحسنت 🎉";
        feedback.style.color = "#40ff9c";

    } else {

        btn.classList.add("wrong");
        buttons[q.correct].classList.add("correct");

        feedback.textContent = "إجابة خاطئة، ركز في الإجابة الصحيحة.";
        feedback.style.color = "#ff7893";
    }

    nextBtn.style.display = "inline-block";

    nextBtn.textContent =
        current === questions.length - 1
            ? "عرض النتيجة"
            : "السؤال التالي";
}

nextBtn.addEventListener("click", () => {

    current++;
    loadQuestion();

});

restartBtn.addEventListener("click", () => {

    current = 0;
    score = 0;

    loadQuestion();

});

loadQuestion();

// ================================
// القائمة على الموبايل
// ================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });

});

// ================================
// خلفية النجوم المتحركة
// ================================

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function createStars() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = [];

    for (let i = 0; i < 140; i++) {

        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.8 + 0.3,
            speed: Math.random() * 0.35 + 0.05,
            opacity: Math.random() * 0.7 + 0.2
        });

    }

    if (reduceMotion) drawStars();
}

function drawStars() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.r,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(180, 220, 255, ${star.opacity})`;

        ctx.fill();

        if (!reduceMotion) {

            star.y += star.speed;

            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        }
    });

    if (!reduceMotion) {
        requestAnimationFrame(drawStars);
    }
}

createStars();

if (!reduceMotion) drawStars();

window.addEventListener("resize", createStars);

// ================================
// حركة ظهور الأقسام
// ================================

if ("IntersectionObserver" in window && !reduceMotion) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        { opacity: 0, transform: "translateY(30px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ],
                    { duration: 700 }
                );

                observer.unobserve(entry.target);
            }

        });

    }, { threshold: 0.08 });

    document.querySelectorAll(".section").forEach(section => {
        observer.observe(section);
    });
}

console.log("Atom World is ready!");