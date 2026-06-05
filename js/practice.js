(function () {

  const state = {
    lessonId:    1,
    lesson:      null,
    mode:        "guided",
    exercises:   [],
    exIndex:     0,
    chars:       [],
    pos:         0,
    correct:     0,
    errors:      0,
    cumCorrect:  0,
    cumErrors:   0,
    cumElapsed:  0,
    started:     false,
    startTime:   null,
    elapsed:     0,
    timerInterval: null,
    completed:   false
  };

  const typingArea  = document.getElementById("typing-area");
  const typingInput = document.getElementById("typing-input");
  const typingHint  = document.getElementById("typing-hint");
  const typingWrap  = document.getElementById("typing-wrap");

  const elWpm       = document.getElementById("stat-wpm");
  const elAccuracy  = document.getElementById("stat-accuracy");
  const elCorrect   = document.getElementById("stat-correct");
  const elErrors    = document.getElementById("stat-errors");
  const elTime      = document.getElementById("stat-time");
  const elExLabel   = document.getElementById("ex-label");
  const elExChars   = document.getElementById("ex-chars");
  const elExProg    = document.getElementById("ex-progress");
  const elModeLabel = document.getElementById("mode-label");

  function init() {
    const lessonId = parseInt(App.getParam("lesson") || "1", 10);
    const lesson   = LESSONS_DATA.find(l => l.id === lessonId);
    if (!lesson) { window.location.href = "lessons.html"; return; }

    if (!Storage.isLessonUnlocked(lessonId)) {
      window.location.href = "lessons.html";
      return;
    }

    state.lessonId  = lessonId;
    state.lesson    = lesson;
    state.mode      = Storage.load().practiceMode || "guided";
    state.exercises = lesson.exercises;

    renderHeader(lesson);
    renderInstructions(lesson);
    renderFingerGuide(lesson);
    buildKeyboard();
    buildFingerLegend();
    loadExercise(0);
    bindModeButtons();
    bindInstructionsToggle();
    bindInput();
    focusInput();
  }

  function renderHeader(lesson) {
    document.getElementById("lesson-badge").textContent =
      `Lesson ${lesson.id} · Stage ${lesson.stage} — ${lesson.stageName}`;
    document.getElementById("lesson-title").textContent = lesson.title;
    document.getElementById("lesson-desc").textContent  = lesson.description || lesson.subtitle;
    document.title = `${lesson.title} — TouchMaster`;
  }

  function renderInstructions(lesson) {
    const list = document.getElementById("instructions-list");
    lesson.instructions.forEach(ins => {
      const li = document.createElement("li");
      li.textContent = ins;
      list.appendChild(li);
    });
  }

  function bindInstructionsToggle() {
    document.getElementById("btn-instructions").addEventListener("click", () => {
      document.getElementById("instructions-panel").classList.toggle("hidden");
    });
  }

  function renderFingerGuide(lesson) {
    if (!lesson.fingerGuide || !lesson.fingerGuide.length) return;
    const wrap  = document.getElementById("finger-guide-wrap");
    const guide = document.getElementById("finger-guide");
    wrap.classList.remove("hidden");

    lesson.fingerGuide.forEach(fg => {
      const card = document.createElement("div");
      card.className = "finger-card";
      card.innerHTML = `
        <div class="finger-dot" style="background:${fg.color}"></div>
        <div>
          <div class="finger-name">${fg.finger}</div>
          <div class="finger-keys">
            ${fg.keys.map(k => `<span class="finger-key-chip" style="color:${fg.color}; border-color:${fg.color}30">${k}</span>`).join("")}
          </div>
        </div>
      `;
      guide.appendChild(card);
    });
  }

  function buildKeyboard() {
    Keyboard.render("keyboard", state.mode);
    setModeLabel(state.mode);
  }

  function buildFingerLegend() {
    const legend = document.getElementById("finger-legend");
    const fingerNames = [
      ["left-pinky",   "L. Pinky"],
      ["left-ring",    "L. Ring"],
      ["left-middle",  "L. Middle"],
      ["left-index",   "L. Index"],
      ["right-index",  "R. Index"],
      ["right-middle", "R. Middle"],
      ["right-ring",   "R. Ring"],
      ["right-pinky",  "R. Pinky"],
    ];
    fingerNames.forEach(([key, label]) => {
      const item = document.createElement("div");
      item.className = "legend-item";
      item.innerHTML = `
        <div class="legend-dot" style="background:${FINGER_COLORS[key]}"></div>
        <span>${label}</span>
      `;
      legend.appendChild(item);
    });
  }

  function loadExercise(index, resetCum = true) {
    state.exIndex = index;
    state.pos     = 0;
    state.correct = 0;
    state.errors  = 0;
    if (resetCum) {
      state.cumCorrect = 0;
      state.cumErrors  = 0;
      state.cumElapsed = 0;
    }
    state.started = false;
    state.elapsed = 0;
    clearInterval(state.timerInterval);

    const text  = state.exercises[index];
    state.chars = text.split("").map(ch => ({ ch, status: "pending" }));

    renderText();
    updateStats();
    updateExerciseProgress();
    Keyboard.clearHighlight();
    highlightNext();
    typingHint.textContent   = "Click here or press any key to start typing";
    typingHint.style.display = "";
    focusInput();
  }

  function renderText() {
    while (typingArea.firstChild !== typingInput) {
      typingArea.removeChild(typingArea.firstChild);
    }

    state.chars.forEach((c, i) => {
      const span = document.createElement("span");
      span.className = "char" +
        (c.status === "correct"   ? " correct"   : "") +
        (c.status === "incorrect" ? " incorrect" : "") +
        (i === state.pos          ? " current"   : "") +
        (c.ch === " "             ? " space"     : "");
      span.textContent  = c.ch === " " ? " " : c.ch;
      span.dataset.index = i;
      typingArea.insertBefore(span, typingInput);
    });

    const curSpan = typingArea.querySelector(".current");
    if (curSpan) curSpan.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function updateCharSpan(i) {
    const spans = typingArea.querySelectorAll(".char");
    const c = state.chars[i];
    if (!spans[i]) return;
    spans[i].className = "char" +
      (c.status === "correct"   ? " correct"   : "") +
      (c.status === "incorrect" ? " incorrect" : "") +
      (i === state.pos          ? " current"   : "") +
      (c.ch === " "             ? " space"     : "");
  }

  function handleKey(e) {
    if (state.completed) return;

    const key = e.key;

    if (key.length > 1 && key !== "Backspace" && key !== " ") return;

    if (key === " " || key === "/" || key === ";") e.preventDefault();

    if (!state.started) {
      startTimer();
      state.started = true;
      typingHint.style.display = "none";
    }

    if (key === "Backspace") {
      handleBackspace();
      return;
    }

    if (state.pos >= state.chars.length) return;

    const expected  = state.chars[state.pos].ch;
    const isCorrect = key === expected;

    const prevStatus = state.chars[state.pos].status;
    state.chars[state.pos].status = isCorrect ? "correct" : "incorrect";

    if (isCorrect) {
      state.correct++;
      Keyboard.press(key, true);
    } else {
      if (prevStatus !== "incorrect") state.errors++;
      Keyboard.press(key, false);
      typingArea.classList.add("shake");
      setTimeout(() => typingArea.classList.remove("shake"), 300);
    }

    updateCharSpan(state.pos);
    state.pos++;
    if (state.pos < state.chars.length) updateCharSpan(state.pos);

    updateStats();
    updateExerciseProgress();
    highlightNext();

    const curSpan = typingArea.querySelector(".current");
    if (curSpan) curSpan.scrollIntoView({ block: "nearest" });

    if (state.pos >= state.chars.length) {
      onExerciseDone();
    }
  }

  function handleBackspace() {
    if (state.pos <= 0) return;
    state.pos--;
    const c = state.chars[state.pos];
    if (c.status === "correct") state.correct--;
    c.status = "pending";
    updateCharSpan(state.pos);
    if (state.pos + 1 < state.chars.length) updateCharSpan(state.pos + 1);
    updateStats();
    updateExerciseProgress();
    highlightNext();
  }

  function onExerciseDone() {
    state.cumCorrect += state.correct;
    state.cumErrors  += state.errors;
    state.cumElapsed += state.elapsed;

    const nextIndex = state.exIndex + 1;

    if (nextIndex < state.exercises.length) {
      typingHint.textContent   = "✓ Exercise complete! Loading next…";
      typingHint.style.display = "";
      setTimeout(() => {
        loadExercise(nextIndex, false);
      }, 800);
    } else {
      onLessonComplete();
    }
  }

  function onLessonComplete() {
    stopTimer();
    state.completed = true;

    const finalCorrect = state.cumCorrect;
    const finalErrors  = state.cumErrors;
    const finalElapsed = state.cumElapsed || 1;
    const total        = finalCorrect + finalErrors;
    const accuracy     = total > 0
      ? Math.max(0, Math.round((finalCorrect / total) * 100))
      : 100;
    const minutes = finalElapsed / 60;
    const wpm     = Math.round((finalCorrect / 5) / Math.max(minutes, 1 / 60));

    const { data, newlyUnlocked } = Storage.recordLessonResult(
      state.lessonId, accuracy, wpm, finalElapsed, finalCorrect, finalErrors
    );

    showCompletionModal(accuracy, wpm, finalCorrect, finalErrors, newlyUnlocked, data);
  }

  function startTimer() {
    state.startTime    = Date.now();
    state.timerInterval = setInterval(() => {
      state.elapsed = Math.floor((Date.now() - state.startTime) / 1000);
      const m = Math.floor(state.elapsed / 60);
      const s = state.elapsed % 60;
      elTime.textContent = m + ":" + String(s).padStart(2, "0");
      updateWpm();
    }, 500);
  }

  function stopTimer() {
    clearInterval(state.timerInterval);
  }

  function updateStats() {
    const total = state.correct + state.errors;
    const acc   = total > 0 ? Math.round((state.correct / total) * 100) : 100;
    elAccuracy.textContent = acc;
    elCorrect.textContent  = state.correct;
    elErrors.textContent   = state.errors;
    updateWpm();
  }

  function updateWpm() {
    if (!state.started || state.elapsed < 1) { elWpm.textContent = "0"; return; }
    const wpm = Math.round((state.correct / 5) / (state.elapsed / 60));
    elWpm.textContent = wpm;
  }

  function updateExerciseProgress() {
    const total = state.chars.length;
    const done  = Math.min(state.pos, total);
    const pct   = total > 0 ? Math.round((done / total) * 100) : 0;
    elExLabel.textContent = `Exercise ${state.exIndex + 1} / ${state.exercises.length}`;
    elExChars.textContent = `${done} / ${total} chars`;
    elExProg.style.width  = pct + "%";
    elExProg.className    = "progress-fill";
    if (pct === 100) elExProg.classList.add("success");
  }

  function highlightNext() {
    Keyboard.clearHighlight();
    Keyboard.clearFingerHighlight();
    if (state.mode === "challenge") return;
    if (state.pos >= state.chars.length) return;

    const ch = state.chars[state.pos].ch;
    Keyboard.highlight(ch);

    if (state.mode === "guided") {
      const fingerForKey = getFingerForKey(ch);
      if (fingerForKey) Keyboard.highlightFinger(fingerForKey);
    }
  }

  function getFingerForKey(ch) {
    for (const row of KEYBOARD_LAYOUT) {
      for (const keyDef of row) {
        if (keyDef.key === ch || keyDef.key === ch.toLowerCase()) {
          return keyDef.finger || null;
        }
      }
    }
    return null;
  }

  function bindModeButtons() {
    document.querySelectorAll(".mode-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });

    document.querySelectorAll(".mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        Storage.update({ practiceMode: state.mode });
        document.querySelectorAll(".mode-btn").forEach(b =>
          b.classList.toggle("active", b.dataset.mode === state.mode)
        );
        Keyboard.setMode(state.mode);
        setModeLabel(state.mode);
        highlightNext();
        focusInput();
      });
    });
  }

  function setModeLabel(mode) {
    const labels = {
      guided:    "Guided Mode — keyboard + finger hints",
      normal:    "Normal Mode — keyboard visible",
      challenge: "Challenge Mode — keyboard hidden"
    };
    elModeLabel.textContent = labels[mode] || mode;
  }

  function bindInput() {
    typingInput.addEventListener("keydown", e => {
      handleKey(e);
      e.preventDefault();
    });
    typingWrap.addEventListener("click", focusInput);
    typingArea.addEventListener("click", focusInput);
    document.addEventListener("keydown", e => {
      if (document.activeElement !== typingInput &&
          !["F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12"].includes(e.key)) {
        focusInput();
      }
    });
  }

  function focusInput() {
    typingInput.focus();
  }

  function showCompletionModal(accuracy, wpm, correct, errors, newlyUnlocked, data) {
    const modal      = document.getElementById("completion-modal");
    const modalInner = document.getElementById("completion-modal-inner");
    const passed     = accuracy >= 90;

    document.getElementById("modal-icon").textContent     = passed ? "🎉" : "💪";
    document.getElementById("modal-title").textContent    = passed ? "Lesson Complete!" : "Keep Practicing!";
    document.getElementById("modal-subtitle").textContent = passed
      ? `Great job! You passed Lesson ${state.lessonId} with ${accuracy}% accuracy.`
      : `You need 90% accuracy to unlock the next lesson. You got ${accuracy}%. Try again!`;

    document.getElementById("modal-accuracy").textContent = accuracy + "%";
    document.getElementById("modal-wpm").textContent      = wpm;
    document.getElementById("modal-correct").textContent  = correct;
    document.getElementById("modal-errors").textContent   = errors;

    modalInner.className = "modal " + (passed ? "modal-pass" : "modal-fail");

    const achContainer = document.getElementById("modal-achievements");
    achContainer.innerHTML = "";
    newlyUnlocked.forEach(ach => {
      const el = document.createElement("div");
      el.className = "ach-toast";
      el.innerHTML = `
        <span class="ach-icon">${ach.icon}</span>
        <div class="ach-text">
          <div class="ach-title">Achievement Unlocked: ${ach.title}</div>
          <div class="ach-desc">${ach.description}</div>
        </div>
      `;
      achContainer.appendChild(el);
    });

    const actions = document.getElementById("modal-actions");
    actions.innerHTML = "";

    const retryBtn = document.createElement("button");
    retryBtn.className   = "btn btn-secondary";
    retryBtn.textContent = "🔄 Try Again";
    retryBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
      state.completed = false;
      loadExercise(0);
      focusInput();
    });
    actions.appendChild(retryBtn);

    if (passed) {
      const nextId = state.lessonId + 1;
      if (nextId <= LESSONS_DATA.length) {
        const nextBtn = document.createElement("button");
        nextBtn.className   = "btn btn-primary";
        nextBtn.textContent = "Next Lesson →";
        nextBtn.addEventListener("click", () => {
          window.location.href = "practice.html?lesson=" + nextId;
        });
        actions.appendChild(nextBtn);
      } else {
        const finishBtn = document.createElement("button");
        finishBtn.className   = "btn btn-success";
        finishBtn.textContent = "🏆 View Statistics";
        finishBtn.addEventListener("click", () => {
          window.location.href = "statistics.html";
        });
        actions.appendChild(finishBtn);
      }
    }

    const lessonsBtn = document.createElement("button");
    lessonsBtn.className   = "btn btn-secondary btn-sm";
    lessonsBtn.textContent = "← All Lessons";
    lessonsBtn.addEventListener("click", () => {
      window.location.href = "lessons.html";
    });
    actions.appendChild(lessonsBtn);

    modal.classList.remove("hidden");
  }

  init();

})();
