function toggleSettings() {
    document.getElementById('settingsModal').classList.toggle('hidden');
}

function openSettingTab(name) {
    const guide = document.getElementById('panel-guide');
    const support = document.getElementById('panel-support');
    if (name === 'guide') {
        support.classList.add('hidden');
        guide.classList.remove('hidden');
    } else {
        guide.classList.add('hidden');
        support.classList.remove('hidden');
    }
}

let isFirstMsg = true;
const botReplies = [
    'Ой, у меня тут чай остывает, некогда.',
    'Перезагрузи роутер, говорят помогает.',
    'Я сейчас занят, спасаю мир от скуки.',
    'Интересный вопрос, но отвечать я конечно не буду.',
    'Попробуй нажать куда-нибудь ещё, вдруг сработает.'
];

function addChatMsg(text, type) {
    const log = document.getElementById('chatLog');
    const div = document.createElement('div');
    div.className = 'chat-msg ' + type;
    div.textContent = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
}

function sendSupportMessage() {
    const input = document.getElementById('supportInput');
    const text = input.value.trim();
    if (text === '') return;

    addChatMsg('Вы: ' + text, 'user-msg');
    input.value = '';

    if (isFirstMsg) {
        isFirstMsg = false;
        addChatMsg('Админ: Привет! Я могу отвечать с задержкой', 'admin-msg');
        setTimeout(function() {
            addChatMsg('Админ: Ну ты даёшь, открой инструкцию и почитай!', 'admin-msg');
        }, 30000);
    } else {
        const delay = (Math.floor(Math.random() * 6) + 5) * 1000;
        const rnd = Math.floor(Math.random() * botReplies.length);
        setTimeout(function() {
            addChatMsg('Админ: ' + botReplies[rnd], 'admin-msg');
        }, delay);
    }
}

function openTab(tabName) {
    const home = document.getElementById('tab-home');
    const wrapper = document.getElementById('workspaceWrapper');
    const tabs = document.querySelectorAll('#workspaceWrapper .tab-content');
    const btns = document.querySelectorAll('.menu-btn');

    for (let i = 0; i < tabs.length; i++) tabs[i].classList.remove('active');
    for (let i = 0; i < btns.length; i++) btns[i].classList.remove('active');

    if (tabName === 'home') {
        home.classList.add('active');
        wrapper.classList.add('hidden');
    } else {
        home.classList.remove('active');
        wrapper.classList.remove('hidden');
        document.getElementById('tab-' + tabName).classList.add('active');
        document.getElementById('btn-' + tabName).classList.add('active');
    }
}

const canvas = document.getElementById('artCanvas');
const ctx = canvas.getContext('2d');
let sourceImage = null;
let cols = 64;
let rows = 64;
let cellSize = 6;
let palette = [];
let numberMatrix = [];
let paintedMatrix = [];
let selectedNumber = 1;
let currentTool = 'brush';
let isMouseDown = false;

document.getElementById('imageInput').onchange = function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
        const img = new Image();
        img.onload = function() {
            sourceImage = img;
            document.getElementById('emptyCanvasHint').classList.add('hidden');
            canvas.classList.remove('hidden');
            buildPixelArt();
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
};

function buildPixelArt() {
    if (!sourceImage) return;
    cols = Number(document.getElementById('gridSize').value);
    rows = Math.max(16, Math.round(cols * (sourceImage.height / sourceImage.width)));

    const small = document.createElement('canvas');
    small.width = cols;
    small.height = rows;
    const sCtx = small.getContext('2d');
    sCtx.drawImage(sourceImage, 0, 0, cols, rows);
    const data = sCtx.getImageData(0, 0, cols, rows).data;

    palette = [];
    numberMatrix = [];
    paintedMatrix = [];
    let idx = 0;

    for (let y = 0; y < rows; y++) {
        const rNum = [];
        const rPaint = [];
        for (let x = 0; x < cols; x++) {
            const r = Math.min(255, Math.round(data[idx] / 64) * 64);
            const g = Math.min(255, Math.round(data[idx + 1] / 64) * 64);
            const b = Math.min(255, Math.round(data[idx + 2] / 64) * 64);
            idx = idx + 4;

            const rgb = 'rgb(' + r + ',' + g + ',' + b + ')';
            let cIdx = palette.indexOf(rgb);
            if (cIdx === -1) {
                palette.push(rgb);
                cIdx = palette.length - 1;
            }
            rNum.push(cIdx + 1);
            rPaint.push(false);
        }
        numberMatrix.push(rNum);
        paintedMatrix.push(rPaint);
    }

    cellSize = Math.max(1, Math.floor(420 / cols));
    selectedNumber = 1;
    document.getElementById('zoomText').textContent = cellSize + ' px';
    renderPalette();
    updateProgress();
    drawCanvas();
}
function drawCanvas() {
    if (!sourceImage) return;
    canvas.width = cols * cellSize;
    canvas.height = rows * cellSize;

    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            const num = numberMatrix[y][x];
            if (paintedMatrix[y][x]) {
                ctx.fillStyle = palette[num - 1];
            } else if (num === selectedNumber) {
                ctx.fillStyle = '#dcdcdc';
            } else {
                ctx.fillStyle = '#ffffff';
            }
            ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);

            if (!paintedMatrix[y][x] && cellSize >= 10) {
                ctx.fillStyle = '#333333';
                ctx.font = Math.floor(cellSize * 0.55) + 'px Courier New';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(num, x * cellSize + cellSize / 2, y * cellSize + cellSize / 2);
            }
        }
    }

    if (cellSize >= 6) {
        ctx.strokeStyle = '#cccccc';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        for (let x = 0; x <= cols; x++) {
            ctx.moveTo(x * cellSize, 0);
            ctx.lineTo(x * cellSize, canvas.height);
        }
        for (let y = 0; y <= rows; y++) {
            ctx.moveTo(0, y * cellSize);
            ctx.lineTo(canvas.width, y * cellSize);
        }
        ctx.stroke();
    }
}

function changeZoom(delta) {
    if (!sourceImage) return;
    cellSize = Math.min(24, Math.max(1, cellSize + delta));
    document.getElementById('zoomText').textContent = cellSize + ' px';
    drawCanvas();
}

function setTool(tool) {
    currentTool = tool;
    document.getElementById('toolBrush').classList.toggle('active-tool', tool === 'brush');
    document.getElementById('toolBomb').classList.toggle('active-tool', tool === 'bomb');
}

function renderPalette() {
    const box = document.getElementById('paletteBox');
    box.innerHTML = '';
    for (let i = 0; i < palette.length; i++) {
        const btn = document.createElement('button');
        btn.className = (selectedNumber === i + 1) ? 'color-btn active' : 'color-btn';
        btn.style.backgroundColor = palette[i];
        btn.textContent = i + 1;
        btn.onclick = function() {
            selectedNumber = i + 1;
            renderPalette();
            drawCanvas();
        };
        box.appendChild(btn);
    }
}

function paintAction(e) {
    if (!sourceImage) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / cellSize);
    const y = Math.floor((e.clientY - rect.top) / cellSize);
    if (x < 0 || x >= cols || y < 0 || y >= rows) return;

    if (currentTool === 'bomb') {
        for (let dy = -5; dy <= 5; dy++) {
            for (let dx = -5; dx <= 5; dx++) {
                if (dx * dx + dy * dy <= 25 && x + dx >= 0 && x + dx < cols && y + dy >= 0 && y + dy < rows) {
                    paintedMatrix[y + dy][x + dx] = true;
                }
            }
        }
    } else if (numberMatrix[y][x] === selectedNumber) {
        paintedMatrix[y][x] = true;
    }
    updateProgress();
    drawCanvas();
}

canvas.onmousedown = function(e) {
    isMouseDown = true;
    paintAction(e);
};

canvas.onmousemove = function(e) {
    if (isMouseDown && currentTool === 'brush') {
        paintAction(e);
    }
};

window.onmouseup = function() {
    isMouseDown = false;
};

function updateProgress() {
    if (!sourceImage) return;
    let count = 0;
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            if (paintedMatrix[y][x]) count++;
        }
    }
    document.getElementById('progressText').textContent = Math.round((count / (rows * cols)) * 100) + '%';
}

function fillAllCells() {
    if (!sourceImage) return;
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            paintedMatrix[y][x] = true;
        }
    }
    updateProgress();
    drawCanvas();
}
function openDownloadModal() {
    if (!sourceImage) return;
    document.getElementById('secretCodeInput').value = '';
    document.getElementById('downloadModal').classList.remove('hidden');
}

function closeDownloadModal() {
    document.getElementById('downloadModal').classList.add('hidden');
}

function confirmDownloadWithSecret() {
    const secretText = document.getElementById('secretCodeInput').value.trim();
    closeDownloadModal();

    const scale = Math.max(1, Math.ceil(256 / Math.min(cols, rows)));
    const expCanvas = document.createElement('canvas');
    expCanvas.width = cols * scale;
    expCanvas.height = rows * scale;
    const eCtx = expCanvas.getContext('2d');

    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            const num = numberMatrix[y][x];
            eCtx.fillStyle = paintedMatrix[y][x] ? palette[num - 1] : '#ffffff';
            eCtx.fillRect(x * scale, y * scale, scale, scale);
        }
    }

    expCanvas.toBlob(function(blob) {
        const finalBlob = new Blob([blob, '###SECRET:' + secretText + '###'], { type: 'image/png' });
        const link = document.createElement('a');
        link.download = 'arthub-art.png';
        link.href = URL.createObjectURL(finalBlob);
        link.click();
    }, 'image/png');
}

const dropZone = document.getElementById('dropZone');
const decodeFileInput = document.getElementById('decodeFileInput');

dropZone.onclick = function() {
    decodeFileInput.click();
};

decodeFileInput.onchange = function(e) {
    if (e.target.files[0]) readSecretFromFile(e.target.files[0]);
};

dropZone.ondragover = function(e) {
    e.preventDefault();
    dropZone.classList.add('dragover');
};

dropZone.ondragleave = function() {
    dropZone.classList.remove('dragover');
};

dropZone.ondrop = function(e) {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files[0]) readSecretFromFile(e.dataTransfer.files[0]);
};

function readSecretFromFile(file) {
    const reader = new FileReader();
    reader.onload = function(ev) {
        const content = ev.target.result;
        const box = document.getElementById('decodedBox');
        const res = document.getElementById('decodedText');
        box.classList.remove('hidden');

        const start = content.indexOf('###SECRET:');
        const end = content.lastIndexOf('###');

        if (start !== -1 && end > start + 10) {
            res.style.color = '#007a33';
            res.textContent = content.slice(start + 10, end);
        } else {
            res.style.color = '#cc0000';
            res.textContent = 'Секретный код не найден.';
        }
    };
    reader.readAsText(file);
}

const kCanvas = document.getElementById('kaleidoCanvas');
const kCtx = kCanvas.getContext('2d');
let drawK = false;
let lastX = 0;
let lastY = 0;
let kaleidoColor = '#cc0000';

function pickKaleidoColor(color, btn) {
    kaleidoColor = color;
    const btns = document.querySelectorAll('.pick-btn');
    for (let i = 0; i < btns.length; i++) btns[i].classList.remove('active');
    btn.classList.add('active');
}

function clearKaleido() {
    kCtx.clearRect(0, 0, 400, 400);
    const rays = Number(document.getElementById('raysCount').value);
    kCtx.strokeStyle = '#e0e0e0';
    kCtx.lineWidth = 1;
    for (let i = 0; i < rays; i++) {
        const a = (Math.PI * 2 / rays) * i;
        kCtx.beginPath();
        kCtx.moveTo(200, 200);
        kCtx.lineTo(200 + Math.cos(a) * 200, 200 + Math.sin(a) * 200);
        kCtx.stroke();
    }
}

kCanvas.onmousedown = function(e) {
    drawK = true;
    const rect = kCanvas.getBoundingClientRect();
    lastX = e.clientX - rect.left - 200;
    lastY = e.clientY - rect.top - 200;
};

window.onmouseup = function() {
    drawK = false;
};

kCanvas.onmousemove = function(e) {
    if (!drawK) return;
    const rect = kCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left - 200;
    const y = e.clientY - rect.top - 200;
    const rays = Number(document.getElementById('raysCount').value);
    kCtx.strokeStyle = kaleidoColor;
    kCtx.lineWidth = 3;
    kCtx.lineCap = 'round';

    for (let i = 0; i < rays; i++) {
        const a = (Math.PI * 2 / rays) * i;
        kCtx.beginPath();
        kCtx.moveTo(lastX * Math.cos(a) - lastY * Math.sin(a) + 200, lastX * Math.sin(a) + lastY * Math.cos(a) + 200);
        kCtx.lineTo(x * Math.cos(a) - y * Math.sin(a) + 200, x * Math.sin(a) + y * Math.cos(a) + 200);
        kCtx.stroke();
    }
    lastX = x;
    lastY = y;
};

clearKaleido();
