(function () {
  const data     = Storage.load();
  const progress = Storage.getProgress();

  const statsData = [
    { label: "Lessons Completed",  value: data.completedLessons.length,                       sub: "of 24 total" },
    { label: "Overall Progress",   value: progress.percent + "%",                              sub: "course complete" },
    { label: "Best Accuracy",      value: (data.bestAccuracy || 0).toFixed(1) + "%",           sub: "all-time" },
    { label: "Best WPM",           value: data.bestWpm || 0,                                   sub: "words per minute" },
    { label: "Practice Time",      value: App.formatTime(data.totalPracticeTime),              sub: "total invested" },
    { label: "Characters Typed",   value: App.formatNumber(data.totalCharactersTyped),         sub: "total keystrokes" },
    { label: "Total Errors",       value: App.formatNumber(data.totalErrors || 0),             sub: "all sessions" },
    { label: "Error Rate",         value: calcErrorRate(data) + "%",                           sub: "errors per char" },
  ];

  function calcErrorRate(d) {
    const total = (d.totalCharactersTyped || 0) + (d.totalErrors || 0);
    if (!total) return "0.0";
    return (((d.totalErrors || 0) / total) * 100).toFixed(1);
  }

  const topStats = document.getElementById("top-stats");
  statsData.forEach(s => {
    const card = document.createElement("div");
    card.className = "stat-card";
    card.innerHTML = `
      <div class="stat-label">${s.label}</div>
      <div class="stat-value">${s.value}</div>
      <div class="stat-sub">${s.sub}</div>
    `;
    topStats.appendChild(card);
  });

  document.getElementById("prog-label").textContent = progress.percent + "%";
  document.getElementById("prog-fill").style.width  = progress.percent + "%";
  document.getElementById("prog-detail").textContent =
    `${progress.completed} of ${progress.total} lessons completed`;

  const tbody = document.getElementById("lessons-tbody");

  LESSONS_DATA.forEach(lesson => {
    const isCompleted = data.completedLessons.includes(lesson.id);
    const isUnlocked  = Storage.isLessonUnlocked(lesson.id);
    const ld          = data.lessonsData[lesson.id] || {};

    const tr       = document.createElement("tr");
    const accuracy = ld.accuracy || 0;
    const accColor = accuracy >= 95 ? "var(--success)"
                   : accuracy >= 90 ? "var(--warning)"
                   : accuracy > 0   ? "var(--error)"
                   : "var(--text-muted)";

    tr.innerHTML = `
      <td>${lesson.id}</td>
      <td>${lesson.title}</td>
      <td><span class="badge badge-muted">${lesson.stageName}</span></td>
      <td class="${isCompleted ? "complete" : isUnlocked ? "" : "locked"}">
        ${isCompleted ? "✅ Passed" : isUnlocked ? "⬜ In Progress" : "🔒 Locked"}
      </td>
      <td>
        ${accuracy > 0 ? `
          <div class="accuracy-bar-wrap">
            <div class="accuracy-bar">
              <div class="accuracy-fill" style="width:${accuracy}%; background:${accColor}"></div>
            </div>
            <span style="font-size:.82rem; color:${accColor}; font-weight:600; min-width:40px">${accuracy.toFixed(1)}%</span>
          </div>
        ` : '<span style="color:var(--text-muted)">—</span>'}
      </td>
      <td>${ld.wpm ? ld.wpm + " wpm" : "—"}</td>
      <td>${ld.attempts || 0}</td>
    `;
    tbody.appendChild(tr);
  });

  const achCount = document.getElementById("ach-count-badge");
  achCount.textContent = data.achievements.length + " / " + ACHIEVEMENTS.length;

  const achList = document.getElementById("achievements-list");
  ACHIEVEMENTS.forEach(ach => {
    const unlocked = data.achievements.includes(ach.id);
    const el = document.createElement("div");
    el.style.cssText = `
      display:flex; align-items:center; gap:.75rem; padding:.6rem .75rem;
      border-radius:var(--radius); background:var(--bg-secondary);
      border:1px solid ${unlocked ? "var(--warning)" : "var(--border)"};
      opacity:${unlocked ? 1 : .55};
      transition: opacity .2s;
    `;
    el.innerHTML = `
      <span style="font-size:1.5rem;">${ach.icon}</span>
      <div style="flex:1;">
        <div style="font-weight:700; font-size:.9rem;">${ach.title}</div>
        <div style="font-size:.8rem; color:var(--text-secondary);">${ach.description}</div>
      </div>
      ${unlocked
        ? '<span class="badge badge-warning" style="background:var(--warning-dim);color:var(--warning);">✓ Unlocked</span>'
        : '<span class="badge badge-muted">Locked</span>'}
    `;
    achList.appendChild(el);
  });

  const stageMap = {};
  LESSONS_DATA.forEach(l => {
    if (!stageMap[l.stage]) stageMap[l.stage] = { name: l.stageName, total: 0, done: 0 };
    stageMap[l.stage].total++;
    if (data.completedLessons.includes(l.id)) stageMap[l.stage].done++;
  });

  const stageContainer = document.getElementById("stage-summary");
  const stageIcons = { 1: "🏠", 2: "🔝", 3: "🔽", 4: "📝", 5: "💬", 6: "📖" };

  Object.entries(stageMap).forEach(([stageNum, s]) => {
    const pct  = Math.round((s.done / s.total) * 100);
    const done = s.done === s.total;
    const el   = document.createElement("div");
    el.style.cssText = "display:flex; flex-direction:column; gap:.4rem;";
    el.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <span style="font-size:.9rem; font-weight:600;">${stageIcons[stageNum] || "📚"} Stage ${stageNum} · ${s.name}</span>
        <span style="font-size:.82rem; color:var(--text-muted);">${s.done}/${s.total}</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill ${done ? "success" : ""}" style="width:${pct}%"></div>
      </div>
    `;
    stageContainer.appendChild(el);
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Are you sure? This will erase ALL your progress and cannot be undone.")) {
      Storage.reset();
      window.location.reload();
    }
  });

})();
