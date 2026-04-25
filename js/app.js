// ===== APP.JS — Core Logic =====
document.addEventListener('DOMContentLoaded', () => {
  // Modules init
  Theme.init();
  Keyboard.init();

  // DOM Elements
  const els = {
    // Input & Display
    textDisplay: document.getElementById('textDisplay'),
    input: document.getElementById('typingInput'),
    overlay: document.getElementById('testOverlay'),
    
    // Stats
    statWpm: document.getElementById('statWpm'),
    statAcc: document.getElementById('statAccuracy'),
    statTimer: document.getElementById('statTimer'),
    statErr: document.getElementById('statErrors'),
    statChars: document.getElementById('statChars'),
    progressBar: document.getElementById('progressBar'),
    pbValue: document.getElementById('pbValue'),
    
    // Settings & Controls
    diffGroup: document.getElementById('difficultyGroup'),
    timerGroup: document.getElementById('timerGroup'),
    restartBtn: document.getElementById('restartBtn'),
    
    // Virtual Keyboard
    kbWrapper: document.getElementById('keyboardWrapper'),
    kbToggleBtn: document.getElementById('toggleKbBtn'),
    
    // Modals
    resultModal: document.getElementById('resultModal'),
    leaderboardModal: document.getElementById('leaderboardModal'),
    historyModal: document.getElementById('historyModal'),
    
    // Nav Buttons
    leaderboardBtn: document.getElementById('leaderboardBtn'),
    historyBtn: document.getElementById('historyBtn'),
    
    // Result specific
    rWpm: document.getElementById('rWpm'),
    rAcc: document.getElementById('rAccuracy'),
    rErr: document.getElementById('rErrors'),
    rChars: document.getElementById('rChars'),
    rMotiv: document.getElementById('resultMotivation'),
    pbBanner: document.getElementById('pbBanner'),
    playAgainBtn: document.getElementById('playAgainBtn'),
    viewLeaderboardBtn: document.getElementById('viewLeaderboardBtn'),
    
    // History Modal specific
    historyBody: document.getElementById('historyBody'),
    historyEmpty: document.getElementById('historyEmpty'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    closeHistoryBtn: document.getElementById('closeHistoryBtn'),
    filterDiff: document.getElementById('filterDifficulty'),
    filterDur: document.getElementById('filterDuration'),
    
    // Leaderboard Modal specific
    clearLeaderboardBtn: document.getElementById('clearLeaderboardBtn'),
    closeLeaderboardBtn: document.getElementById('closeLeaderboardBtn'),
  };

  // State
  let state = {
    text: '',
    chars: [], // array of objects { char: 'A', status: 'pending'|'correct'|'incorrect' }
    currentIndex: 0,
    errors: 0,
    totalTyped: 0,
    correctTyped: 0,
    difficulty: Storage.getPrefs().difficulty || 'easy',
    duration: Storage.getPrefs().timer || 60,
    isTestActive: false,
    kbVisible: true
  };

  // Setup Initial State
  function init() {
    updateSettingsUI();
    loadPersonalBest();
    resetTest();
    setupEventListeners();
  }

  // Generate HTML for text display
  function renderText() {
    els.textDisplay.innerHTML = state.chars.map((charObj, i) => {
      let className = 'char';
      if (i === state.currentIndex) className += ' current';
      if (charObj.status === 'correct') className += ' correct';
      if (charObj.status === 'incorrect') className += ' incorrect';
      return `<span class="${className}">${charObj.char}</span>`;
    }).join('');
    
    // Auto-scroll logic if needed
    const currentEl = els.textDisplay.querySelector('.current');
    if (currentEl) {
      const displayRect = els.textDisplay.getBoundingClientRect();
      const charRect = currentEl.getBoundingClientRect();
      if (charRect.bottom > displayRect.bottom || charRect.top < displayRect.top) {
        currentEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }
  }

  function resetTest() {
    Timer.stop();
    state.isTestActive = false;
    state.currentIndex = 0;
    state.errors = 0;
    state.totalTyped = 0;
    state.correctTyped = 0;
    
    state.text = getRandomText(state.difficulty);
    state.chars = state.text.split('').map(char => ({ char, status: 'pending' }));
    
    els.statWpm.textContent = '0';
    els.statAcc.textContent = '100%';
    els.statTimer.textContent = state.duration;
    els.statTimer.classList.remove('warning');
    els.statErr.textContent = '0';
    els.statChars.textContent = '0';
    els.progressBar.style.width = '0%';
    
    els.input.value = '';
    els.input.disabled = false;
    els.overlay.classList.remove('hidden');
    
    renderText();
    els.input.focus();
  }

  function startTest() {
    state.isTestActive = true;
    els.overlay.classList.add('hidden');
    Timer.start(state.duration, updateTimerDisplay, endTest);
  }

  function updateTimerDisplay(remaining, total) {
    els.statTimer.textContent = remaining;
    els.progressBar.style.width = `${((total - remaining) / total) * 100}%`;
    
    if (remaining <= 10) els.statTimer.classList.add('warning');
    else els.statTimer.classList.remove('warning');
    
    updateLiveStats();
  }

  function updateLiveStats() {
    const elapsed = Timer.getElapsed();
    const wpm = WPM.calculate(state.correctTyped, elapsed);
    const acc = WPM.accuracy(state.correctTyped, state.totalTyped);
    
    els.statWpm.textContent = wpm;
    els.statAcc.textContent = `${acc}%`;
    
    if(state.correctTyped % 5 === 0) pulseStat(els.statWpm);
  }
  
  function pulseStat(el) {
    el.classList.remove('pulse');
    void el.offsetWidth;
    el.classList.add('pulse');
  }

  function handleInput(e) {
    if (els.input.disabled) return;
    if (!state.isTestActive) startTest();

    const typedValue = els.input.value;
    
    if (typedValue.length > state.currentIndex) {
        state.totalTyped++;
        const typedChar = typedValue.slice(-1);
        if (typedValue.length <= state.chars.length) {
            const expectedChar = state.chars[typedValue.length - 1].char;
            Keyboard.flash(typedChar, typedChar === expectedChar);
        }
    }
    
    // Prevent typing beyond the paragraph length
    if (typedValue.length >= state.chars.length) {
        els.input.value = typedValue.substring(0, state.chars.length);
    }
    
    const finalTypedValue = els.input.value;
    state.currentIndex = finalTypedValue.length;

    state.errors = 0;
    state.correctTyped = 0;

    for (let i = 0; i < state.chars.length; i++) {
        if (i < finalTypedValue.length) {
            const isCorrect = finalTypedValue[i] === state.chars[i].char;
            state.chars[i].status = isCorrect ? 'correct' : 'incorrect';
            if (isCorrect) state.correctTyped++;
            else state.errors++;
        } else {
            state.chars[i].status = 'pending';
        }
    }

    els.statErr.textContent = state.errors;
    els.statChars.textContent = state.totalTyped;

    renderText();
    updateLiveStats();

    // Check if paragraph finished
    if (state.currentIndex === state.chars.length) {
        endTest();
    }
  }

  function endTest() {
    Timer.stop();
    state.isTestActive = false;
    els.input.disabled = true;
    els.progressBar.style.width = '100%';
    
    const elapsed = Timer.getElapsed();
    // Prevent Division by Zero if finished instantly
    const finalElapsed = elapsed === 0 ? 1 : elapsed; 
    
    const finalWpm = WPM.calculate(state.correctTyped, finalElapsed);
    const finalAcc = WPM.accuracy(state.correctTyped, state.totalTyped);
    
    const resultObj = {
      wpm: finalWpm,
      accuracy: finalAcc,
      errors: state.errors,
      chars: state.totalTyped,
      difficulty: state.difficulty,
      timer: state.duration
    };
    
    // Save data
    Storage.saveResult(resultObj);
    Storage.addToLeaderboard(resultObj);
    const isNewPB = Storage.updateHighScore(finalWpm);
    
    // Show Modal
    showResultModal(resultObj, isNewPB);
    loadPersonalBest();
  }

  function showResultModal(result, isNewPB) {
    els.rWpm.textContent = result.wpm;
    els.rAcc.textContent = `${result.accuracy}%`;
    els.rErr.textContent = result.errors;
    els.rChars.textContent = result.chars;
    
    els.pbBanner.style.display = isNewPB ? 'block' : 'none';
    
    if (result.wpm > 80) els.rMotiv.textContent = "Incredible speed! You're a typing master.";
    else if (result.wpm > 50) els.rMotiv.textContent = "Great job! Very solid typing skills.";
    else if (result.wpm > 30) els.rMotiv.textContent = "Good effort! Keep practicing to improve.";
    else els.rMotiv.textContent = "Every master was once a beginner. Keep at it!";
    
    openModal(els.resultModal);
  }

  function loadPersonalBest() {
    const pb = Storage.getHighScore();
    els.pbValue.textContent = pb > 0 ? pb : '—';
  }

  // --- Setting controls ---
  function updateSettingsUI() {
    const prefs = Storage.getPrefs();
    
    Array.from(els.diffGroup.children).forEach(btn => {
      btn.classList.toggle('active', btn.dataset.value === prefs.difficulty);
    });
    
    Array.from(els.timerGroup.children).forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.value) === prefs.timer);
    });
  }

  function setDifficulty(val) {
    state.difficulty = val;
    Storage.savePrefs({ difficulty: val });
    updateSettingsUI();
    resetTest();
  }

  function setTimer(val) {
    state.duration = parseInt(val);
    Storage.savePrefs({ timer: parseInt(val) });
    updateSettingsUI();
    resetTest();
  }

  // --- Modals & History ---
  function openModal(modal) { modal.classList.add('open'); }
  function closeModal(modal) { modal.classList.remove('open'); }
  
  function renderHistory() {
    const history = Storage.getHistory();
    const diffFilter = els.filterDiff.value;
    const durFilter = els.filterDur.value;
    
    const filtered = history.filter(item => {
      const matchDiff = diffFilter === 'all' || item.difficulty === diffFilter;
      const matchDur = durFilter === 'all' || item.timer.toString() === durFilter;
      return matchDiff && matchDur;
    });
    
    els.historyBody.innerHTML = '';
    
    if (filtered.length === 0) {
      els.historyEmpty.style.display = 'block';
      els.historyBody.parentElement.style.display = 'none';
      return;
    }
    
    els.historyEmpty.style.display = 'none';
    els.historyBody.parentElement.style.display = 'table';
    
    filtered.forEach(entry => {
      const tr = document.createElement('tr');
      const date = new Date(entry.id).toLocaleString(undefined, { 
        month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' 
      });
      tr.innerHTML = `
        <td style="color: var(--text-muted); font-size: 0.8rem;">${date}</td>
        <td style="font-family: var(--font-mono); font-weight: 700; color: var(--text-primary);">${entry.wpm}</td>
        <td>${entry.accuracy}%</td>
        <td>${entry.errors}</td>
        <td><span class="badge badge-${entry.difficulty}">${entry.difficulty}</span></td>
        <td>${entry.timer}s</td>
      `;
      els.historyBody.appendChild(tr);
    });
  }

  // --- Event Listeners ---
  function setupEventListeners() {
    // Input Handling
    els.input.addEventListener('input', handleInput);
    
    // Prevent focus loss when clicking around
    document.addEventListener('click', (e) => {
        const isClickInsideModals = e.target.closest('.modal') || e.target.closest('.modal-backdrop.open');
        const isClickInsideNav = e.target.closest('.navbar');
        const isClickInsideSettings = e.target.closest('.settings-bar');
        
        if (!isClickInsideModals && !isClickInsideNav && !isClickInsideSettings && !state.isTestActive) {
            els.input.focus();
        }
    });

    // Keyboard bindings
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        resetTest();
      }
      Keyboard.handleDown(e);
    });
    document.addEventListener('keyup', Keyboard.handleUp);

    // Restart button
    els.restartBtn.addEventListener('click', () => { resetTest(); els.input.focus(); });
    
    // Virtual KB toggle
    els.kbToggleBtn.addEventListener('click', () => {
      state.kbVisible = !state.kbVisible;
      if (state.kbVisible) {
        els.kbWrapper.classList.remove('collapsed');
        els.kbToggleBtn.textContent = 'Hide';
      } else {
        els.kbWrapper.classList.add('collapsed');
        els.kbToggleBtn.textContent = 'Show';
      }
    });

    // Settings
    els.diffGroup.addEventListener('click', (e) => {
      if (e.target.classList.contains('pill')) setDifficulty(e.target.dataset.value);
    });
    els.timerGroup.addEventListener('click', (e) => {
      if (e.target.classList.contains('pill')) setTimer(e.target.dataset.value);
    });
    
    // Modal controls
    els.leaderboardBtn.addEventListener('click', () => {
      Leaderboard.render();
      openModal(els.leaderboardModal);
    });
    els.historyBtn.addEventListener('click', () => {
      renderHistory();
      openModal(els.historyModal);
    });
    
    els.playAgainBtn.addEventListener('click', () => {
      closeModal(els.resultModal);
      resetTest();
    });
    els.viewLeaderboardBtn.addEventListener('click', () => {
      closeModal(els.resultModal);
      Leaderboard.render();
      openModal(els.leaderboardModal);
    });
    
    els.closeLeaderboardBtn.addEventListener('click', () => closeModal(els.leaderboardModal));
    els.closeHistoryBtn.addEventListener('click', () => closeModal(els.historyModal));
    
    els.clearLeaderboardBtn.addEventListener('click', () => {
      if(confirm('Clear all leaderboard entries?')) Leaderboard.clear();
    });
    els.clearHistoryBtn.addEventListener('click', () => {
      if(confirm('Clear all history?')) { Storage.clearHistory(); renderHistory(); }
    });
    
    // History filters
    els.filterDiff.addEventListener('change', renderHistory);
    els.filterDur.addEventListener('change', renderHistory);
    
    // Close modal on backdrop click
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });
    
    // Disable paste
    els.input.addEventListener('paste', e => e.preventDefault());
  }

  // Go!
  init();
});
