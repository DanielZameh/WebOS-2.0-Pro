
lucide.createIcons();


function updateClock() {
  const clock = document.getElementById('clock');
  const now = new Date();
  clock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
setInterval(updateClock, 1000);
updateClock();


let activeZIndex = 100;

function openWindow(id) {
  const win = document.getElementById(`win-${id}`);
  win.classList.add('active');
  bringToFront(win);
  updateTaskbar();
}

function closeWindow(id) {
  const win = document.getElementById(`win-${id}`);
  win.classList.remove('active');
  win.classList.remove('maximized');
  updateTaskbar();
}

function minimizeWindow(id) {
  const win = document.getElementById(`win-${id}`);
  win.classList.remove('active');
  updateTaskbar();
}

function toggleMaximize(id) {
  const win = document.getElementById(`win-${id}`);
  win.classList.toggle('maximized');
}

function bringToFront(win) {
  activeZIndex++;
  win.style.zIndex = activeZIndex;
}


document.querySelectorAll('.window').forEach(win => {
  const titleBar = win.querySelector('.title-bar');
  let isDragging = false, startX, startY, initialLeft, initialTop;

  win.addEventListener('mousedown', () => bringToFront(win));

  titleBar.addEventListener('mousedown', e => {
    if (win.classList.contains('maximized')) return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    initialLeft = win.offsetLeft;
    initialTop = win.offsetTop;
  });

  document.addEventListener('mousemove', e => {
    if (!isDragging) return;
    win.style.left = `${initialLeft + (e.clientX - startX)}px`;
    win.style.top = `${initialTop + (e.clientY - startY)}px`;
  });

  document.addEventListener('mouseup', () => isDragging = false);
});


function toggleStartMenu() {
  document.getElementById('start-menu').classList.toggle('open');
}


function updateTaskbar() {
  const container = document.getElementById('taskbar-apps');
  container.innerHTML = '';
  
  const appMap = {
    terminal: { name: 'Terminal', icon: 'terminal' },
    files: { name: 'Explorer', icon: 'folder-git-2' },
    editor: { name: 'Editor', icon: 'file-code-2' },
    calculator: { name: 'Calculator', icon: 'calculator' },
    browser: { name: 'Browser', icon: 'globe' },
    settings: { name: 'Settings', icon: 'settings' }
  };

  document.querySelectorAll('.window').forEach(win => {
    const id = win.id.replace('win-', '');
    if (win.classList.contains('active')) {
      const btn = document.createElement('button');
      btn.className = 'tb-app-btn active';
      btn.innerHTML = `<i data-lucide="${appMap[id].icon}"></i> ${appMap[id].name}`;
      btn.onclick = () => bringToFront(win);
      container.appendChild(btn);
    }
  });
  lucide.createIcons();
}


function setBg(themeClass) {
  document.body.className = themeClass;
}


const termInput = document.getElementById('term-input');
const termOutput = document.getElementById('term-output');

termInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const cmd = termInput.value.trim().toLowerCase();
    const line = document.createElement('p');
    const prompt = document.createElement('span');
    prompt.className = 'prompt';
    prompt.textContent = 'user@webos:~$';
    line.append(prompt, ` ${termInput.value}`);
    termOutput.appendChild(line);
    
    let res = document.createElement('p');
    res.style.marginBottom = "8px";

    switch(cmd) {
      case 'help':
        res.innerHTML = 'Available commands: <span class="accent">help, neofetch, matrix, date, clear</span>';
        break;
      case 'neofetch':
        res.innerHTML = `<pre style="color:#a855f7">
   /\\_/\\    WebOS 2.0 Pro x86_64
  ( o.o )   OS: Browser Kernel v2.0
   > ^ <    Icons: Lucide SVGs
            Memory: 16GB Allocated</pre>`;
        break;
      case 'matrix':
        res.style.color = '#10b981';
        res.textContent = '01001001 01101110 01101001 01110100 01101001 01100001 01101100 01101001 01111010 01101001 01101110 01100111... System breach successful.';
        break;
      case 'date':
        res.textContent = new Date().toString();
        break;
      case 'clear':
        termOutput.innerHTML = '';
        termInput.value = '';
        return;
      default:
        res.style.color = '#ef4444';
        res.textContent = `Command not recognized: '${cmd}'. Type 'help' for options.`;
    }

    termOutput.appendChild(res);
    termInput.value = '';
    termOutput.parentElement.scrollTop = termOutput.parentElement.scrollHeight;
  }
});


// Small arithmetic parser: * and / bind tighter than + and -, no eval().
function evaluate(expression) {
  const tokens = expression.match(/\d+\.?\d*|\.\d+|[+\-*/]/g) || [];
  let pos = 0;

  function number() {
    let sign = 1;
    while (tokens[pos] === '-' || tokens[pos] === '+') if (tokens[pos++] === '-') sign = -sign;
    const value = parseFloat(tokens[pos++]);
    if (Number.isNaN(value)) throw new Error('Expected a number');
    return sign * value;
  }
  function term() {
    let value = number();
    while (tokens[pos] === '*' || tokens[pos] === '/') value = tokens[pos++] === '*' ? value * number() : value / number();
    return value;
  }

  let result = term();
  while (tokens[pos] === '+' || tokens[pos] === '-') result = tokens[pos++] === '+' ? result + term() : result - term();
  if (pos < tokens.length || !Number.isFinite(result)) throw new Error('Invalid expression');
  return parseFloat(result.toPrecision(12));
}

let calcVal = '0';
function calcNum(n) {
  calcVal = calcVal === '0' ? n : calcVal + n;
  document.getElementById('calc-display').textContent = calcVal;
}
function calcOp(op) { calcVal += ` ${op} `; document.getElementById('calc-display').textContent = calcVal; }
function calcClear() { calcVal = '0'; document.getElementById('calc-display').textContent = '0'; }
function calcEqual() {
  try {
    calcVal = String(evaluate(calcVal));
    document.getElementById('calc-display').textContent = calcVal;
  } catch {
    document.getElementById('calc-display').textContent = 'Error';
    calcVal = '0';
  }
}
