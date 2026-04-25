// ===== KEYBOARD.JS =====
const Keyboard = (() => {
  const container = document.getElementById('virtualKeyboard');
  const rows = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
    ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
    ['Caps', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
    ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'ShiftR'],
    ['Ctrl', 'Win', 'Alt', 'Space', 'Alt', 'Win', 'Menu', 'CtrlR']
  ];

  const keyMap = {}; // Maps event.code or event.key to element

  function init() {
    if (!container) return;
    container.innerHTML = '';
    
    rows.forEach(row => {
      const rowEl = document.createElement('div');
      rowEl.className = 'kb-row';
      
      row.forEach(key => {
        const keyEl = document.createElement('div');
        keyEl.className = 'kb-key';
        
        let label = key;
        let mapCode = key.toLowerCase();
        
        // Handle special keys formatting
        if (key === 'Backspace') { keyEl.classList.add('wide-2'); mapCode = 'backspace'; }
        else if (key === 'Tab') { keyEl.classList.add('wide-1'); mapCode = 'tab'; }
        else if (key === 'Caps') { keyEl.classList.add('wide-2'); mapCode = 'capslock'; label = 'Caps'; }
        else if (key === 'Enter') { keyEl.classList.add('wide-2'); mapCode = 'enter'; }
        else if (key === 'Shift') { keyEl.classList.add('wide-3'); mapCode = 'shiftleft'; }
        else if (key === 'ShiftR') { keyEl.classList.add('wide-3'); mapCode = 'shiftright'; label = 'Shift'; }
        else if (key === 'Space') { keyEl.classList.add('space-key'); mapCode = 'space'; label = ''; }
        else if (['Ctrl', 'Win', 'Alt', 'Menu', 'CtrlR'].includes(key)) {
           keyEl.classList.add('wide-1');
           if (key === 'Ctrl') mapCode = 'controlleft';
           if (key === 'CtrlR') { mapCode = 'controlright'; label = 'Ctrl'; }
           if (key === 'Alt') mapCode = 'altleft'; // Need differentiation for AltRight but simplifed here
           if (key === 'Win') mapCode = 'metaleft';
        }

        keyEl.textContent = label;
        keyEl.dataset.key = mapCode;
        rowEl.appendChild(keyEl);
        
        // Map common inputs
        keyMap[mapCode] = keyEl;
        if (key.length === 1) {
            keyMap[key.toLowerCase()] = keyEl;
            keyMap['key' + key.toLowerCase()] = keyEl;
        }
      });
      container.appendChild(rowEl);
    });

    // Special mappings for event.code
    keyMap['space'] = document.querySelector('[data-key="space"]');
    keyMap['backspace'] = document.querySelector('[data-key="backspace"]');
    keyMap['enter'] = document.querySelector('[data-key="enter"]');
  }

  function handleDown(e) {
    const code = e.code ? e.code.toLowerCase() : '';
    const key = e.key ? e.key.toLowerCase() : '';
    const el = keyMap[code] || keyMap[key] || keyMap[key.replace('key', '')];
    if (el) {
        el.classList.add('pressed');
    }
  }

  function handleUp(e) {
    const code = e.code ? e.code.toLowerCase() : '';
    const key = e.key ? e.key.toLowerCase() : '';
    const el = keyMap[code] || keyMap[key] || keyMap[key.replace('key', '')];
    if (el) {
        el.classList.remove('pressed');
        el.classList.remove('correct-flash');
        el.classList.remove('error-flash');
    }
  }

  function flash(key, isCorrect) {
     const code = key === ' ' ? 'space' : key.toLowerCase();
     const el = keyMap[code] || keyMap['key' + code];
     if (el) {
         // Reset animation
         el.classList.remove('correct-flash', 'error-flash');
         void el.offsetWidth; // trigger reflow
         el.classList.add(isCorrect ? 'correct-flash' : 'error-flash');
         setTimeout(() => {
             el.classList.remove('correct-flash', 'error-flash');
         }, 200);
     }
  }

  return { init, handleDown, handleUp, flash };
})();
