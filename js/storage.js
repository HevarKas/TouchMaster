const Storage = (() => {
  const KEY = "touchmaster_v1";

  function getDefault() {
    return {
      currentLesson:        1,
      completedLessons:     [],
      bestAccuracy:         0,
      bestWpm:              0,
      totalPracticeTime:    0,
      totalCharactersTyped: 0,
      totalErrors:          0,
      lessonsData:          {},
      achievements:         [],
      theme:                "dark",
      practiceMode:         "guided"
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return getDefault();
      return { ...getDefault(), ...JSON.parse(raw) };
    } catch {
      return getDefault();
    }
  }

  function save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      console.error("TouchMaster: failed to save data", e);
    }
  }

  function update(partial) {
    const data = { ...load(), ...partial };
    save(data);
    return data;
  }

  function recordLessonResult(lessonId, accuracy, wpm, timeSeconds, charsTyped, errors) {
    const data = load();

    const prev = data.lessonsData[lessonId] || {};
    data.lessonsData[lessonId] = {
      accuracy:    Math.max(prev.accuracy || 0, accuracy),
      wpm:         Math.max(prev.wpm      || 0, wpm),
      attempts:    (prev.attempts || 0) + 1,
      completedAt: new Date().toISOString()
    };

    if (accuracy >= 90 && !data.completedLessons.includes(lessonId)) {
      data.completedLessons.push(lessonId);
      const nextId = lessonId + 1;
      if (nextId <= LESSONS_DATA.length) {
        data.currentLesson = Math.max(data.currentLesson, nextId);
      }
    }

    data.bestAccuracy          = Math.max(data.bestAccuracy, accuracy);
    data.bestWpm               = Math.max(data.bestWpm || 0, wpm);
    data.totalPracticeTime    += timeSeconds;
    data.totalCharactersTyped += charsTyped;
    data.totalErrors          += errors;

    const newlyUnlocked = checkAchievements(data);

    save(data);
    return { data, newlyUnlocked };
  }

  function checkAchievements(data) {
    const newlyUnlocked = [];
    ACHIEVEMENTS.forEach(ach => {
      if (!data.achievements.includes(ach.id) && ach.condition(data)) {
        data.achievements.push(ach.id);
        newlyUnlocked.push(ach);
      }
    });
    return newlyUnlocked;
  }

  function getProgress() {
    const data  = load();
    const total = LESSONS_DATA.length;
    const done  = data.completedLessons.length;
    return {
      percent:   Math.round((done / total) * 100),
      completed: done,
      total
    };
  }

  function isLessonUnlocked(lessonId) {
    if (lessonId === 1) return true;
    const data = load();
    return data.completedLessons.includes(lessonId - 1) || data.currentLesson >= lessonId;
  }

  function reset() {
    save(getDefault());
  }

  return { load, save, update, recordLessonResult, checkAchievements, getProgress, isLessonUnlocked, reset };
})();
