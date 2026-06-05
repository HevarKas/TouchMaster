const Keyboard = (() => {
  let container   = null;
  let keyElements = {};
  let currentMode = "guided";

  function render(containerId, mode = "guided") {
    container   = document.getElementById(containerId);
    currentMode = mode;
    if (!container) return;

    container.innerHTML = "";
    keyElements = {};

    KEYBOARD_LAYOUT.forEach((row, rowIndex) => {
      const rowEl = document.createElement("div");
      rowEl.className = `kb-row kb-row-${rowIndex}`;

      row.forEach(keyDef => {
        const keyEl = document.createElement("div");
        keyEl.className = "kb-key";
        if (keyDef.wide)   keyEl.classList.add(`kb-${keyDef.wide}`);
        if (keyDef.home)   keyEl.classList.add("kb-home");
        if (keyDef.finger) {
          keyEl.classList.add(`finger-${keyDef.finger}`);
          keyEl.style.setProperty("--finger-color", FINGER_COLORS[keyDef.finger]);
        }

        keyEl.dataset.key = keyDef.key;

        const label = document.createElement("span");
        label.className  = "kb-label";
        label.textContent = keyDef.display;
        keyEl.appendChild(label);

        rowEl.appendChild(keyEl);
        keyElements[keyDef.key] = keyEl;

        if (keyDef.key === " ") keyElements[" "] = keyEl;
      });

      container.appendChild(rowEl);
    });
  }

  function highlight(keyChar) {
    clearHighlight();
    if (currentMode === "challenge") return;
    const el = findKey(keyChar);
    if (el) el.classList.add("kb-highlight");
  }

  function press(keyChar, correct) {
    const el = findKey(keyChar);
    if (!el) return;
    const cls = correct ? "kb-correct" : "kb-wrong";
    el.classList.add("kb-pressed", cls);
    setTimeout(() => el.classList.remove("kb-pressed", cls), 220);
  }

  function clearHighlight() {
    container && container.querySelectorAll(".kb-highlight").forEach(el =>
      el.classList.remove("kb-highlight")
    );
  }

  function setMode(mode) {
    currentMode = mode;
    clearHighlight();
    if (container) container.dataset.mode = mode;
  }

  function highlightFinger(fingerName) {
    if (!container || currentMode === "challenge") return;
    container.querySelectorAll(`.finger-${fingerName}`).forEach(el =>
      el.classList.add("kb-finger-active")
    );
  }

  function clearFingerHighlight() {
    container && container.querySelectorAll(".kb-finger-active").forEach(el =>
      el.classList.remove("kb-finger-active")
    );
  }

  function findKey(char) {
    if (!container) return null;
    if (keyElements[char]) return keyElements[char];
    if (keyElements[char.toLowerCase()]) return keyElements[char.toLowerCase()];
    return null;
  }

  return { render, highlight, press, clearHighlight, highlightFinger, clearFingerHighlight, setMode };
})();
