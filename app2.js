
const questions = {
    html: [
        {q:"What does HTML stand for?", options:["Hyper Trainer Marking Language","Hyper Text Markup Language","Hyper Text Marketing Language","Hyper Tool Multi Language"], correct:1, topic:"basics", explanation:"HTML stands for Hyper Text Markup Language."},
        {q:"Which tag is used for hyperlinks?", options:["<link>","<a>","<href>","<url>"], correct:1, topic:"links", explanation:"<a> tag creates hyperlinks."},
        {q:"Which tag is used to display images?", options:["<img>","<image>","<src>","<pic>"], correct:0, topic:"media", explanation:"<img> tag displays images."},
        {q:"Which tag defines a paragraph?", options:["<para>","<p>","<text>","<pg>"], correct:1, topic:"text", explanation:"<p> tag is used for paragraphs."},
        {q:"Which tag creates a line break?", options:["<lb>","<br>","<break>","<ln>"], correct:1, topic:"text", explanation:"<br> creates a line break."},
        {q:"Which tag defines table row?", options:["<td>","<tr>","<th>","<table>"], correct:1, topic:"table", explanation:"<tr> defines a table row."},
        {q:"HTML file extension is?", options:[".ht",".html",".hml",".xml"], correct:1, topic:"basics", explanation:".html is the correct extension."},
        {q:"Which tag is for heading?", options:["<head>","<h1>","<heading>","<h>"], correct:1, topic:"text", explanation:"<h1> is the largest heading."},
        {q:"Which tag creates ordered list?", options:["<ul>","<ol>","<li>","<list>"], correct:1, topic:"list", explanation:"<ol> creates ordered list."},
        {q:"HTML comment syntax?", options:["// comment","/* comment */","<!-- comment -->","# comment"], correct:2, topic:"basics", explanation:"HTML comment uses <!-- comment -->."},
        {q:"Which attribute is used for image source?", options:["src","href","link","alt"], correct:0, topic:"media", explanation:"src attribute specifies image path."},
        {q:"Which tag is used for table header?", options:["<th>","<td>","<tr>","<thead>"], correct:0, topic:"table", explanation:"<th> defines table header."},
        {q:"Which tag is used for unordered list?", options:["<ul>","<ol>","<li>","<list>"], correct:0, topic:"list", explanation:"<ul> creates unordered list."},
        {q:"Which tag contains metadata?", options:["<meta>","<head>","<data>","<info>"], correct:1, topic:"structure", explanation:"<head> contains metadata."},
        {q:"Which tag is used for forms?", options:["<form>","<input>","<button>","<submit>"], correct:0, topic:"forms", explanation:"<form> defines form section."}
    ],
    css: [
        {q:"What does CSS stand for?", options:["Computer Style Sheets","Creative Style System","Cascading Style Sheets","Colorful Style Sheets"], correct:2, topic:"basics", explanation:"CSS stands for Cascading Style Sheets."},
        {q:"Which property changes text color?", options:["font-color","text-color","color","font-style"], correct:2, topic:"styling", explanation:"color property changes text color."},
        {q:"Background color property?", options:["bg-color","background-color","color-bg","back-color"], correct:1, topic:"styling", explanation:"background-color sets background."},
        {q:"Class selector syntax?", options:["#class",".class","*class","class"], correct:1, topic:"selectors", explanation:".class selects class."},
        {q:"ID selector syntax?", options:[".id","#id","*id","id"], correct:1, topic:"selectors", explanation:"#id selects ID."},
        {q:"Margin controls?", options:["Inner space","Outer space","Border","Font"], correct:1, topic:"box-model", explanation:"Margin is outer spacing."},
        {q:"Padding controls?", options:["Outer space","Inner space","Border","Height"], correct:1, topic:"box-model", explanation:"Padding is inner spacing."},
        {q:"Font size property?", options:["text-size","font-size","size","text-style"], correct:1, topic:"text", explanation:"font-size changes size."},
        {q:"Enable Flexbox?", options:["display: flex","flex: display","position: flex","align: flex"], correct:0, topic:"layout", explanation:"display: flex enables flexbox."},
        {q:"Which is inline CSS?", options:["<style>","External","style attribute","CSS file"], correct:2, topic:"basics", explanation:"Inline CSS uses style attribute."},
        {q:"Border property used for?", options:["Spacing","Outline","Text","Color"], correct:1, topic:"box-model", explanation:"Border defines element outline."},
        {q:"Position property example?", options:["static","flex","grid","inline"], correct:0, topic:"layout", explanation:"static is a position value."},
        {q:"Which property aligns text?", options:["align","text-align","font-align","position"], correct:1, topic:"text", explanation:"text-align aligns text."},
        {q:"Display property example?", options:["block","color","font","margin"], correct:0, topic:"layout", explanation:"block is display type."},
        {q:"Grid layout property?", options:["display: grid","grid: display","layout: grid","position: grid"], correct:0, topic:"layout", explanation:"display: grid enables grid."}
    ],
    javascript: [
        {q:"JavaScript is a?", options:["Markup","Programming","Styling","Database"], correct:1, topic:"basics", explanation:"JavaScript is a programming language."},
        {q:"Where can JS run?", options:["Browser","Server","Both","None"], correct:2, topic:"basics", explanation:"JS runs on both client and server."},
        {q:"Variable keyword?", options:["var","int","string","dim"], correct:0, topic:"variables", explanation:"var declares variables."},
        {q:"Modern variable keyword?", options:["let","define","create","varlet"], correct:0, topic:"variables", explanation:"let is modern."},
        {q:"Constant keyword?", options:["let","var","const","fixed"], correct:2, topic:"variables", explanation:"const defines constant."},
        {q:"Console output?", options:["print()","console.log()","echo()","display()"], correct:1, topic:"output", explanation:"console.log prints output."},
        {q:"Function syntax?", options:["function myFunc()","def myFunc()","func myFunc()","create myFunc()"], correct:0, topic:"functions", explanation:"function defines function."},
        {q:"Alert function?", options:["message()","alert()","show()","popup()"], correct:1, topic:"output", explanation:"alert shows popup."},
        {q:"Condition statement?", options:["for","while","if","loop"], correct:2, topic:"control", explanation:"if checks condition."},
        {q:"Loop example?", options:["repeat","loop","for","check"], correct:2, topic:"control", explanation:"for loop is common."},
        {q:"Array example?", options:["{}","[]","()","<>"], correct:1, topic:"data", explanation:"[] defines array."},
        {q:"Object syntax?", options:["{}","[]","()","<>"], correct:0, topic:"data", explanation:"{} defines object."},
        {q:"DOM means?", options:["Data Object Model","Document Object Model","Display Object Model","Digital Object Model"], correct:1, topic:"dom", explanation:"DOM = Document Object Model."},
        {q:"Event example?", options:["click","style","color","font"], correct:0, topic:"events", explanation:"click is an event."},
        {q:"Which method selects element?", options:["getElementById()","query()","find()","select()"], correct:0, topic:"dom", explanation:"getElementById selects element."}
    ]
};


const $ = id => document.getElementById(id);
const show = id => $(id).classList.remove('hidden');
const hide = id => $(id).classList.add('hidden');


function el(tag, text, cls) {
    const e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    if (cls) e.className = cls;
    return e;
}

function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}


const API = './api';
let usersData = {};

const storage = {
    load() { usersData = JSON.parse(localStorage.getItem('quizUsersData') || '{}'); },
    save() { localStorage.setItem('quizUsersData', JSON.stringify(usersData)); },
    get(u) { return usersData[u] || null; }
};


async function apiFetch(url, body = null) {
    const opts = body ? { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) } : {};
    const res = await fetch(url, opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
}

async function syncAllUsers() {
    try {
        const r = await apiFetch(`${API}/get_stats.php`);
        if (r.success && r.data) { usersData = r.data; storage.save(); return; }
    } catch (_) {}
    storage.load();
}

async function syncUser(username) {
    if (!username) return;
    try {
        const r = await apiFetch(`${API}/get_stats.php?username=${encodeURIComponent(username)}`);
        if (r.success && r.data?.[username]) { usersData[username] = r.data[username]; storage.save(); }
    } catch (_) {}
}


async function updateStats(username, subject, score, timeTaken, mistakes) {
    try {
        const r = await apiFetch(`${API}/save_attempt.php`, { username, subject, score, time_taken:timeTaken, mistakes });
        if (r.success && r.data) { usersData[username] = r.data; storage.save(); }
    } catch (_) {
        // Local fallback when API is unavailable
        if (!usersData[username]) usersData[username] = { stats:{}, lastActive:'' };
        const u = usersData[username];
        u.lastActive = new Date().toISOString();
        const s = u.stats[subject] ??= { attempts:0, bestScore:0, totalTime:0, avgTime:0, commonMistakes:{} };
        s.attempts++;
        s.bestScore = Math.max(s.bestScore, score);
        s.totalTime += timeTaken;
        s.avgTime = Math.round(s.totalTime / s.attempts);
        mistakes.forEach(t => { s.commonMistakes[t] = (s.commonMistakes[t] || 0) + 1; });
        storage.save();
    }
    renderUserStats(username);
}

function renderUserStats(username) {
    const user = username ? storage.get(username) : null;
    if (!username || !user) { hide('user-stats'); return; }
    show('user-stats');

    let html = `<p>Viewing: <strong>${username}</strong></p>`;

    if (!Object.keys(user.stats).length) {
        html += `<p>No quiz data yet. Complete a quiz to see your stats!</p>`;
    } else {
        for (const [subj, s] of Object.entries(user.stats)) {
            const top = Object.entries(s.commonMistakes).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([t,c])=>`${t} (${c})`).join(', ');
            html += `<div class="report-card">
                <h4>${subj.toUpperCase()}</h4>
                <p>Attempts: ${s.attempts} | Best: ${s.bestScore}/15 | Avg Time: ${Math.floor(s.avgTime/60)}m ${s.avgTime%60}s</p>
                ${top ? `<p>Common Mistakes: ${top}</p>` : ''}
            </div>`;
        }
    }

    const users = Object.keys(usersData);
    if (users.length > 1) {
        const opts = users.map(u => `<option value="${u}" ${u===username?'selected':''}>${u}</option>`).join('');
        html += `<div class="user-switcher"><h4>Switch User</h4>
            <select id="user-select">${opts}</select>
            <button id="switch-user-btn">Switch</button></div>`;
    }

    $('progress-data').innerHTML = html;
    $('switch-user-btn')?.addEventListener('click', async () => {
        const sel = $('user-select').value;
        $('username').value = sel;
        await syncUser(sel);
        renderUserStats(sel);
    });
}


const state = { question:0, score:0, time:600, subject:'html', questions:[], answers:[], flagged:[], timer:null };

function startQuiz() {
    const username = $('username').value.trim();
    if (!username) { alert('Please enter your name before starting the quiz.'); return; }
    Object.assign(state, { subject:$('subject-select').value, question:0, score:0, time:600 });
    state.questions = shuffle(questions[state.subject]).slice(0, 15);
    state.answers   = Array(state.questions.length).fill(null);
    state.flagged   = Array(state.questions.length).fill(false);
    hide('start-screen'); show('quiz-container');
    document.querySelector('.progress').style.width = '0%';
    startTimer(); renderQuestion();
}

function startTimer() {
    updateTimer();
    state.timer = setInterval(() => {
        if (--state.time <= 0) { clearInterval(state.timer); showResults(); }
        else updateTimer();
    }, 1000);
}

function updateTimer() {
    const m = Math.floor(state.time/60), s = state.time%60;
    const t = $('timer');
    t.textContent = `Time: ${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    t.classList.toggle('low-time', state.time <= 60);
}

function renderQuestion() {
    const { answers, flagged, question:idx, questions:qs } = state;
    const q = qs[idx];
    $('question-number').textContent = `Question ${idx+1}/${qs.length}`;
    $('question').textContent = q.q;

    const optEl = $('options');
    optEl.innerHTML = '';
    q.options.forEach((opt, i) => {
        const d = el('div', opt, `option ${answers[idx]===i?'selected':''} ${flagged[idx]?'flagged':''}`);
        d.onclick    = () => { state.answers[idx] = i; renderQuestion(); };
        d.ondblclick = () => { state.flagged[idx] = !state.flagged[idx]; renderQuestion(); };
        optEl.appendChild(d);
    });

    $('prev-btn').disabled = idx === 0;
    $('next-btn').disabled = idx === qs.length - 1;
    $('submit-btn').classList.toggle('hidden', idx !== qs.length - 1);
    document.querySelector('.progress').style.width = `${(idx+1)/qs.length*100}%`;
}

function navigate(dir) {
    state.question = Math.max(0, Math.min(state.questions.length-1, state.question+dir));
    renderQuestion();
}

async function showResults() {
    clearInterval(state.timer);
    hide('quiz-container'); show('result-container');

    const mistakes = [];
    state.score = state.questions.reduce((acc, q, i) => {
        if (state.answers[i] === q.correct) return acc + 1;
        mistakes.push(q.topic); return acc;
    }, 0);

    const timeTaken = 600 - state.time;
    const accuracy  = ((state.score / state.questions.length) * 100).toFixed(1);
    const username  = $('username').value.trim();
    if (username) await updateStats(username, state.subject, state.score, timeTaken, mistakes);

    const flagCount = state.flagged.filter(Boolean).length;
    $('scores').innerHTML = `
        <h3>📚 ${state.subject.toUpperCase()} RESULTS</h3>
        <div class="report-card">
            <p>✅ Correct: ${state.score}/15</p>
            <p>📈 Accuracy: ${accuracy}%</p>
            <p>⏱️ Time Taken: ${Math.floor(timeTaken/60)}m ${timeTaken%60}s</p>
            ${flagCount ? `<p>🚩 Flagged: ${flagCount}</p>` : ''}
        </div>`;

    $('recommendations').innerHTML = `
        <h4>🤖 AI Analysis</h4>
        <div class="report-card">${getRecommendations(timeTaken, accuracy, mistakes).map(r=>`<p>• ${r}</p>`).join('')}</div>`;

    renderFeedback();
}

function renderFeedback() {
    const container = $('answer-feedback');
    container.innerHTML = '';
    container.appendChild(el('h4', '📝 Question Review'));
    state.questions.forEach((q, i) => {
        const correct = state.answers[i] === q.correct;
        const userAns = state.answers[i] !== null ? q.options[state.answers[i]] : 'Unanswered';
        const item = el('div', undefined, `answer-item ${correct?'correct':'incorrect'}`);
        const qp = el('p'); qp.appendChild(el('strong', `Q${i+1}: `)); qp.appendChild(document.createTextNode(q.q));
        item.appendChild(qp);
        item.appendChild(el('p', `Your answer: ${userAns} ${correct?'✅':'❌'}`));
        if (!correct) item.appendChild(el('p', `Correct: ${q.options[q.correct]}`));
        item.appendChild(el('p', `💡 ${q.explanation}`, 'explanation'));
        container.appendChild(item);
    });
}

function getRecommendations(timeTaken, accuracy, mistakes) {
    const freq = mistakes.reduce((a,t) => { a[t]=(a[t]||0)+1; return a; }, {});
    const top  = Object.entries(freq).sort((a,b)=>b[1]-a[1])[0];
    const flagCount = state.flagged.filter(Boolean).length;
    const resources = { html:"Practice HTML from W3Schools", css:"Learn CSS Flexbox & Grid layouts", javascript:"Practice JS from W3Schools" };
    return [
        timeTaken < 200 ? "⚡ You finished quickly! Review each question carefully."
            : timeTaken > 400 ? "⏳ Practice with timed quizzes to improve pacing."
            : "⏱️ Good time management!",
        accuracy < 50 ? "📚 Focus on basic concepts before advanced topics."
            : accuracy < 75 ? "🎯 Concentrate on weak areas for improvement."
            : "🎉 Excellent accuracy! Keep it up.",
        ...(top       ? [`🔍 Focus Area: ${top[0]} (${top[1]} errors)`]         : []),
        ...(flagCount ? [`🚩 You flagged ${flagCount} questions — review carefully.`] : []),
        `📚 Resource: ${resources[state.subject]}`
    ];
}

function goHome() {
    clearInterval(state.timer);
    hide('quiz-container'); hide('result-container'); show('start-screen');
    renderUserStats();
}

async function saveUsername() {
    const username = $('username').value.trim();
    if (!username) return;
    try {
        await apiFetch(`${API}/save_user.php`, { username });
        await syncUser(username);
    } catch (_) {
        if (!usersData[username]) { usersData[username] = { stats:{}, lastActive:new Date().toISOString() }; storage.save(); }
    }
    renderUserStats(username);
}


$('start-btn').addEventListener('click', startQuiz);
$('prev-btn').addEventListener('click', () => navigate(-1));
$('next-btn').addEventListener('click', () => navigate(1));
$('submit-btn').addEventListener('click', showResults);
$('home-btn').addEventListener('click', goHome);
$('user-submit').addEventListener('click', saveUsername);

storage.load();
syncAllUsers().finally(() => renderUserStats());