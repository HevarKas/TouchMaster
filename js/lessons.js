(function () {
  const data      = Storage.load();
  const progress  = Storage.getProgress();
  const container = document.getElementById("lessons-container");

  document.getElementById("overall-chip").textContent =
    progress.completed + " / " + progress.total + " lessons completed (" + progress.percent + "%)";

  const stages = {};
  LESSONS_DATA.forEach(lesson => {
    if (!stages[lesson.stage]) stages[lesson.stage] = { name: lesson.stageName, lessons: [] };
    stages[lesson.stage].lessons.push(lesson);
  });

  const stageIcons = { 1: "🏠", 2: "🔝", 3: "🔽", 4: "📝", 5: "💬", 6: "📖" };

  Object.entries(stages).forEach(([stageNum, stageData]) => {
    const completedInStage = stageData.lessons.filter(l =>
      data.completedLessons.includes(l.id)
    ).length;

    const stageEl = document.createElement("div");
    stageEl.className = "lessons-stage";

    const header = document.createElement("div");
    header.className = "stage-header";
    header.innerHTML = `
      <span class="stage-icon">${stageIcons[stageNum] || "📚"}</span>
      <span class="stage-title">Stage ${stageNum} · ${stageData.name}</span>
      <span class="stage-progress-text">${completedInStage} / ${stageData.lessons.length} complete</span>
    `;
    stageEl.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "lessons-grid";

    stageData.lessons.forEach(lesson => {
      const isCompleted = data.completedLessons.includes(lesson.id);
      const isUnlocked  = Storage.isLessonUnlocked(lesson.id);
      const lessonData  = data.lessonsData[lesson.id] || {};

      const card = document.createElement("div");
      card.className = "lesson-card" +
        (isCompleted ? " completed" : "") +
        (!isUnlocked ? " locked" : "");

      const statusIcon = isCompleted ? "✅" : isUnlocked ? "▶" : "🔒";

      const newKeysHtml = lesson.newKeys.length
        ? lesson.newKeys.map(k =>
            `<span class="new-key-chip">${k === ";" ? ";" : k.toUpperCase()}</span>`
          ).join("")
        : '<span style="font-size:.8rem;color:var(--text-muted);">All keys</span>';

      const accuracyHtml = lessonData.accuracy
        ? `Best: <span>${lessonData.accuracy.toFixed(1)}%</span>`
        : isCompleted ? `<span>✓ Passed</span>` : "Not attempted";

      card.innerHTML = `
        <div class="lesson-card-header">
          <span class="lesson-number">Lesson ${lesson.id}</span>
          <span class="lesson-status-icon">${statusIcon}</span>
        </div>
        <div class="lesson-title">${lesson.title}</div>
        <div class="lesson-subtitle">${lesson.subtitle}</div>
        <div class="lesson-new-keys">${newKeysHtml}</div>
        <div class="lesson-accuracy">${accuracyHtml}</div>
        ${!isUnlocked ? '<div class="lesson-lock-overlay">🔒</div>' : ""}
      `;

      if (isUnlocked) {
        card.addEventListener("click", () => {
          window.location.href = "practice.html?lesson=" + lesson.id;
        });
      }

      grid.appendChild(card);
    });

    stageEl.appendChild(grid);
    container.appendChild(stageEl);
  });
})();
