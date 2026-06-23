// ── QUIZ ──────────────────────────────────────────────────

const questions = [
  { question: "What does HTML stand for?", answers: [{text:"Hyper Text Markup Language",correct:true},{text:"High Text Machine Language",correct:false},{text:"Home Tool Markup Language",correct:false},{text:"Hyper Transfer Markup Language",correct:false}] },
  { question: "Which language is used for styling web pages?", answers: [{text:"HTML",correct:false},{text:"CSS",correct:true},{text:"Python",correct:false},{text:"Java",correct:false}] },
  { question: "Which language is used for web interactivity?", answers: [{text:"JavaScript",correct:true},{text:"C++",correct:false},{text:"Java",correct:false},{text:"PHP",correct:false}] },
  { question: "Which HTML tag links an external CSS file?", answers: [{text:"<style>",correct:false},{text:"<script>",correct:false},{text:"<link>",correct:true},{text:"<css>",correct:false}] },
  { question: "What does CSS stand for?", answers: [{text:"Creative Style Sheets",correct:false},{text:"Cascading Style Sheets",correct:true},{text:"Computer Style Sheets",correct:false},{text:"Colorful Style Sheets",correct:false}] },
  { question: "Which symbol is used for JS single-line comments?", answers: [{text:"<!-- -->",correct:false},{text:"//",correct:true},{text:"#",correct:false},{text:"**",correct:false}] },
  { question: "Which of these is a JavaScript framework?", answers: [{text:"Django",correct:false},{text:"Laravel",correct:false},{text:"React",correct:true},{text:"Flask",correct:false}] },
  { question: "What does DOM stand for?", answers: [{text:"Document Object Model",correct:true},{text:"Data Object Management",correct:false},{text:"Display Object Mode",correct:false},{text:"Document Oriented Model",correct:false}] },
  { question: "Which CSS property changes text color?", answers: [{text:"font-color",correct:false},{text:"text-color",correct:false},{text:"color",correct:true},{text:"background-color",correct:false}] },
  { question: "Which method adds to the end of a JS array?", answers: [{text:"push()",correct:true},{text:"pop()",correct:false},{text:"shift()",correct:false},{text:"append()",correct:false}] }
];

const letters = ["A","B","C","D"];
let idx = 0, score = 0, answered = false;

function showQuestion() {
  answered = false;
  const q = questions[idx];
  document.getElementById("question-text").textContent = q.question;
  document.getElementById("q-counter").textContent = `Question ${idx+1} of ${questions.length}`;
  document.getElementById("score-badge").textContent = `Score: ${score}`;
  document.getElementById("progress").style.width = `${(idx/questions.length)*100}%`;
  document.getElementById("next-btn").style.display = "none";
  const existing = document.getElementById("wrong-toast");
  if (existing) existing.remove();

  const grid = document.getElementById("answers");
  grid.innerHTML = "";
  q.answers.forEach((a, i) => {
    const btn = document.createElement("button");
    btn.className = "ans-btn";
    btn.innerHTML = `<span class="ans-letter">${letters[i]}</span>${a.text}`;
    btn.onclick = () => selectAnswer(a.correct, btn, grid);
    grid.appendChild(btn);
  });
}

function selectAnswer(correct, btn, grid) {
  if (answered) return;
  answered = true;
  const correctAnswer = questions[idx].answers.find(a => a.correct);
  if (correct) {
    score++;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    grid.querySelectorAll(".ans-btn").forEach(b => {
      if (b.textContent.trim().slice(1).trim() === correctAnswer.text) b.classList.add("correct");
    });
    const toast = document.createElement("div");
    toast.id = "wrong-toast";
    toast.className = "wrong-toast";
    toast.innerHTML = `❌ Wrong! Correct answer: <strong style="color:#e8eaf0">${correctAnswer.text}</strong>`;
    grid.insertAdjacentElement("afterend", toast);
  }
  grid.querySelectorAll(".ans-btn").forEach(b => b.disabled = true);
  document.getElementById("score-badge").textContent = `Score: ${score}`;
  if (idx >= questions.length - 1) setTimeout(showResult, 1200);
  else document.getElementById("next-btn").style.display = "block";
}

document.getElementById("next-btn").onclick = () => {
  const toast = document.getElementById("wrong-toast");
  if (toast) toast.remove();
  idx++;
  showQuestion();
};

function showResult() {
  const pct = Math.round((score/questions.length)*100);
  const emoji = pct===100?"🎉":pct>=70?"👍":pct>=40?"📚":"😅";
  const label = pct===100?"Perfect score! You're a genius!":pct>=70?"Great job! Keep it up!":pct>=40?"Not bad, keep practising!":"Better luck next time!";
  const toast = document.getElementById("wrong-toast");
  if (toast) toast.remove();
  document.getElementById("question-text").style.display = "none";
  document.getElementById("answers").style.display = "none";
  document.getElementById("next-btn").style.display = "none";
  document.getElementById("progress").style.width = "100%";
  document.getElementById("result-screen").innerHTML = `
    <div class="result-box">
      <div class="result-emoji">${emoji}</div>
      <div class="result-score">${score}/${questions.length}</div>
      <div class="result-label">${label}</div>
      <button class="restart-btn" onclick="restartQuiz()">🔄 Try Again</button>
    </div>`;
}

function restartQuiz() {
  idx=0; score=0;
  document.getElementById("question-text").style.display="";
  document.getElementById("answers").style.display="";
  document.getElementById("result-screen").innerHTML="";
  const toast=document.getElementById("wrong-toast");
  if(toast) toast.remove();
  showQuestion();
}

// ── CAROUSEL ──────────────────────────────────────────────

let currentSlide = 0;
const totalSlides = 5;
let autoSlide;

function buildDots() {
  const dots = document.getElementById("dots");
  dots.innerHTML = "";
  for (let i = 0; i < totalSlides; i++) {
    const d = document.createElement("div");
    d.className = "dot" + (i === 0 ? " active" : "");
    d.onclick = () => goToSlide(i);
    dots.appendChild(d);
  }
}

function goToSlide(n) {
  currentSlide = (n + totalSlides) % totalSlides;
  document.getElementById("carousel-track").style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}

function moveCarousel(dir) {
  clearInterval(autoSlide);
  goToSlide(currentSlide + dir);
  startAutoSlide();
}

function startAutoSlide() {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 3500);
}

buildDots();
startAutoSlide();

// ── JOKE API ──────────────────────────────────────────────

let currentPunchline = "";

async function getJoke() {
  const btn      = document.getElementById("joke-btn");
  const setup    = document.getElementById("joke-setup");
  const punchline= document.getElementById("joke-punchline");
  const reveal   = document.getElementById("reveal-btn");
  const input    = document.getElementById("joke-answer");
  const submit   = document.getElementById("submit-btn");
  const feedback = document.getElementById("answer-feedback");
  const timerEl  = document.getElementById("joke-timer");

  btn.disabled = true;
  btn.textContent = "⏳ Loading...";
  punchline.style.display = "none";
  reveal.style.display = "none";
  input.style.display = "none";
  submit.style.display = "none";
  input.value = "";
  input.disabled = false;
  feedback.className = "feedback-box";
  feedback.innerHTML = "";
  timerEl.style.display = "none";

  if (window.jokeTimerInterval) clearInterval(window.jokeTimerInterval);

  try {
    const res  = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    setup.textContent = data.setup;
    currentPunchline  = data.punchline;
    reveal.style.display = "block";
    input.style.display  = "block";
    submit.style.display = "block";

    let timeLeft = 30;
    timerEl.style.display = "block";
    timerEl.textContent = `⏱ Time to guess: ${timeLeft}s`;
    timerEl.className = "joke-timer";

    window.jokeTimerInterval = setInterval(() => {
      timeLeft--;
      timerEl.textContent = `⏱ Time to guess: ${timeLeft}s`;
      if (timeLeft <= 10) timerEl.className = "joke-timer urgent";
      if (timeLeft <= 0) {
        clearInterval(window.jokeTimerInterval);
        timerEl.style.display = "none";
        punchline.textContent   = currentPunchline;
        punchline.style.display = "block";
        reveal.style.display    = "none";
        input.disabled          = true;
        submit.style.display    = "none";
        feedback.className      = "feedback-box neutral show";
        feedback.innerHTML      = `⏰ Time's up! Punchline: <strong style="color:#e8eaf0">${currentPunchline}</strong>`;
      }
    }, 1000);
  } catch {
    setup.textContent = "Couldn't fetch a joke. Check your connection!";
  }
  btn.disabled = false;
  btn.textContent = "🔄 Get Another Joke";
}

function revealPunchline() {
  const p = document.getElementById("joke-punchline");
  if (window.jokeTimerInterval) clearInterval(window.jokeTimerInterval);
  document.getElementById("joke-timer").style.display = "none";
  p.textContent = currentPunchline;
  p.style.display = "block";
  document.getElementById("reveal-btn").style.display = "none";
}

function submitAnswer() {
  const input    = document.getElementById("joke-answer");
  const feedback = document.getElementById("answer-feedback");
  const userText = input.value.trim();
  if (!userText) {
    feedback.className = "feedback-box neutral show";
    feedback.innerHTML = "✏️ Please write something first!";
    return;
  }
  if (window.jokeTimerInterval) clearInterval(window.jokeTimerInterval);
  document.getElementById("joke-timer").style.display = "none";
  const p = document.getElementById("joke-punchline");
  p.textContent = currentPunchline;
  p.style.display = "block";
  document.getElementById("reveal-btn").style.display = "none";

  const norm  = s => s.toLowerCase().replace(/[^a-z0-9\s]/g,"").split(/\s+/).filter(Boolean);
  const uW    = new Set(norm(userText));
  const pW    = new Set(norm(currentPunchline));
  const sim   = [...uW].filter(w => pW.has(w)).length / Math.max(pW.size, 1);

  if (sim >= 0.5) {
    feedback.className = "feedback-box good show";
    feedback.innerHTML = `🎉 Great guess! Real punchline: <em>${currentPunchline}</em>`;
  } else {
    feedback.className = "feedback-box neutral show";
    feedback.innerHTML = `😄 Good try! Real punchline: <strong style="color:#e8eaf0">${currentPunchline}</strong>`;
  }
  document.getElementById("submit-btn").style.display = "none";
  input.disabled = true;
}

// ── WEATHER API ───────────────────────────────────────────

async function getWeather() {
  const city = document.getElementById("city-input").value.trim();
  const out  = document.getElementById("weather-output");
  if (!city) { out.textContent = "Please enter a city name!"; return; }
  out.textContent = "⏳ Fetching weather...";
  try {
    const res  = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
    const data = await res.json();
    const cur  = data.current_condition[0];
    const desc = cur.weatherDesc[0].value;
    const temp = cur.temp_C;
    const feel = cur.FeelsLikeC;
    const hum  = cur.humidity;
    const wind = cur.windspeedKmph;
    out.innerHTML = `
      <strong style="color:#e8eaf0;font-size:16px">${city.toUpperCase()}</strong><br>
      🌡️ Temp: <strong>${temp}°C</strong> (Feels like ${feel}°C)<br>
      🌤️ ${desc}<br>
      💧 Humidity: ${hum}% &nbsp; 💨 Wind: ${wind} km/h
    `;
  } catch {
    out.textContent = "❌ City not found or API unavailable. Try another city.";
  }
}

document.getElementById("city-input").addEventListener("keydown", e => {
  if (e.key === "Enter") getWeather();
});

// ── DOG IMAGE API ─────────────────────────────────────────

async function getDog() {
  const out = document.getElementById("dog-output");
  out.innerHTML = "⏳ Fetching a good boy...";
  try {
    const res  = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await res.json();
    out.innerHTML = `<img src="${data.message}" alt="Random dog" style="width:100%;border-radius:10px;display:block;">`;
  } catch {
    out.textContent = "❌ Couldn't fetch dog image. Try again!";
  }
}

// ── MOBILE MENU ───────────────────────────────────────────

function toggleMenu() {
  document.getElementById("mobile-nav").classList.toggle("open");
}

// ── INIT ──────────────────────────────────────────────────

showQuestion();