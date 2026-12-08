function toggleHomePanel(name) {
    const guide = document.getElementById('panel-guide');
    const support = document.getElementById('panel-support');

    if (name === 'guide') {
        support.classList.add('hidden');
        guide.classList.toggle('hidden');
    } else {
        guide.classList.add('hidden');
        support.classList.toggle('hidden');
    }
}

function sendSupportMessage() {
    const input = document.getElementById('supportInput');
    const text = input.value.trim();
    if (text === '') return;

    const log = document.getElementById('chatLog');

    const userDiv = document.createElement('div');
    userDiv.className = 'chat-msg user-msg';
    userDiv.textContent = 'Вы: ' + text;
    log.appendChild(userDiv);

    const adminDiv = document.createElement('div');
    adminDiv.className = 'chat-msg admin-msg';
    adminDiv.textContent = 'Администрация: НЕ ПИШИТЕ СЮДА';
    log.appendChild(adminDiv);

    input.value = '';
    log.scrollTop = log.scrollHeight;
}

function openTab(tabName) {
    const home = document.getElementById('tab-home');
    const wrapper = document.getElementById('workspaceWrapper');
    const tabs = document.querySelectorAll('#workspaceWrapper .tab-content');
    const btns = document.querySelectorAll('.menu-btn');

    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active');
    }
    for (let i = 0; i < btns.length; i++) {
        btns[i].classList.remove('active');
    }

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

document.getElementById('imageInput').addEventListener('change', function(e) {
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
});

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
                ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
            } else {
                if (num === selectedNumber) {
                    ctx.fillStyle = '#dcdcdc';
                } else {
                    ctx.fillStyle = '#ffffff';
                }
                ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);

                if (cellSize >= 10) {
                    ctx.fillStyle = '#333333';
                    ctx.font = Math.floor(cellSize * 0.55) + 'px Courier New';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(num, x * cellSize + cellSize / 2, y * cellSize + cellSize / 2);
                }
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
    let step = delta;
    if ((cellSize <= 4 && delta < 0) || (cellSize < 4 && delta > 0)) {
        step = Math.sign(delta);
    }
    cellSize = Math.min(24, Math.max(1, cellSize + step));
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
        if (selectedNumber === i + 1) {
            btn.className = 'color-btn active';
        } else {
            btn.className = 'color-btn';
        }
        btn.style.backgroundColor = palette[i];
        btn.textContent = i + 1;
        const nums = palette[i].slice(4, -1).split(',');
        const bright = (Number(nums[0]) + Number(nums[1]) + Number(nums[2])) / 3;
        if (bright > 128) {
            btn.style.color = '#000';
        } else {
            btn.style.color = '#fff';
        }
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

canvas.addEventListener('mousedown', function(e) {
    isMouseDown = true;
    paintAction(e);
});

canvas.addEventListener('mousemove', function(e) {
    if (isMouseDown && currentTool === 'brush') {
        paintAction(e);
    }
});

window.addEventListener('mouseup', function() {
    isMouseDown = false;
});

function updateProgress() {
    if (!sourceImage) return;
    let count = 0;
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            if (paintedMatrix[y][x]) {
                count++;
            }
        }
    }
    document.getElementById('progressText').textContent = Math.round((count / (rows * cols)) * 100) + '%';
}

function fillAllCells() {
    if (!sourceImage) {
        alert('Сначала загрузите своё фото!');
        return;
    }
    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            paintedMatrix[y][x] = true;
        }
    }
    updateProgress();
    drawCanvas();
}
function openDownloadModal() {
    if (!sourceImage) {
        alert('Сначала загрузите фото!');
        return;
    }
    document.getElementById('secretCodeInput').value = '';
    document.getElementById('downloadModal').classList.remove('hidden');
}

function closeDownloadModal() {
    document.getElementById('downloadModal').classList.add('hidden');
}

function textToBits(text) {
    const fullText = 'CODE:' + text + '#END';
    let bits = '';
    for (let i = 0; i < fullText.length; i++) {
        const code = fullText.charCodeAt(i);
        const bin = code.toString(2).padStart(16, '0');
        bits = bits + bin;
    }
    return bits;
}

function bitsToText(bits) {
    let text = '';
    for (let i = 0; i + 16 <= bits.length; i = i + 16) {
        const part = bits.slice(i, i + 16);
        const code = parseInt(part, 2);
        if (code === 0) break;
        text = text + String.fromCharCode(code);
        if (text.endsWith('#END')) {
            break;
        }
    }
    if (text.startsWith('CODE:') && text.endsWith('#END')) {
        return text.slice(5, -4);
    }
    return '';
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
            if (paintedMatrix[y][x]) {
                eCtx.fillStyle = palette[num - 1];
            } else {
                eCtx.fillStyle = '#ffffff';
            }
            eCtx.fillRect(x * scale, y * scale, scale, scale);
        }
    }

    if (secretText.length > 0) {
        const bits = textToBits(secretText);
        const imgData = eCtx.getImageData(0, 0, expCanvas.width, expCanvas.height);
        const pixels = imgData.data;

        for (let i = 0; i < bits.length; i++) {
            const pIndex = i * 4;
            if (pIndex >= pixels.length) break;
            let red = pixels[pIndex];
            if (bits[i] === '1') {
                if (red % 2 === 0) red = red + 1;
            } else {
                if (red % 2 === 1) red = red - 1;
            }
            pixels[pIndex] = red;
            pixels[pIndex + 3] = 255;
        }
        eCtx.putImageData(imgData, 0, 0);
    }

    const link = document.createElement('a');
    link.download = 'arthub-art.png';
    link.href = expCanvas.toDataURL('image/png');
    link.click();
}

const dropZone = document.getElementById('dropZone');
const decodeFileInput = document.getElementById('decodeFileInput');

dropZone.addEventListener('click', function() {
    decodeFileInput.click();
});

decodeFileInput.addEventListener('change', function(e) {
    if (e.target.files[0]) {
        readSecretFromFile(e.target.files[0]);
    }
});

dropZone.addEventListener('dragover', function(e) {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', function() {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', function(e) {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        readSecretFromFile(e.dataTransfer.files[0]);
    }
});

window.addEventListener('dragover', function(e) {
    e.preventDefault();
});

window.addEventListener('drop', function(e) {
    if (e.target.closest('#dropZone')) return;
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        openTab('secret');
        readSecretFromFile(e.dataTransfer.files[0]);
    }
});

function readSecretFromFile(file) {
    const reader = new FileReader();
    reader.onload = function(ev) {
        const img = new Image();
        img.onload = function() {
            const tmp = document.createElement('canvas');
            tmp.width = img.width;
            tmp.height = img.height;
            const tCtx = tmp.getContext('2d');
            tCtx.drawImage(img, 0, 0);

            const pixels = tCtx.getImageData(0, 0, tmp.width, tmp.height).data;
            let bits = '';
            const maxPixels = Math.min(pixels.length / 4, 3000);

            for (let i = 0; i < maxPixels; i++) {
                const red = pixels[i * 4];
                if (red % 2 === 1) {
                    bits = bits + '1';
                } else {
                    bits = bits + '0';
                }
            }

            const secret = bitsToText(bits);
            const box = document.getElementById('decodedBox');
            const res = document.getElementById('decodedText');
            box.classList.remove('hidden');

            if (secret.length > 0) {
                res.style.color = '#007a33';
                res.textContent = secret;
            } else {
                res.style.color = '#cc0000';
                res.textContent = 'Секретный код не найден.';
            }
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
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
    for (let i = 0; i < btns.length; i++) {
        btns[i].classList.remove('active');
    }
    btn.classList.add('active');
}

function clearKaleido() {
    kCtx.clearRect(0, 0, 400, 400);
    const rays = Number(document.getElementById('raysCount').value);
    kCtx.strokeStyle = '#e0e0e0';
    kCtx.lineWidth = 1;
    if (rays === 2) {
        kCtx.beginPath();
        kCtx.moveTo(200, 0);
        kCtx.lineTo(200, 400);
        kCtx.stroke();
    } else {
        for (let i = 0; i < rays; i++) {
            const a = (Math.PI * 2 / rays) * i;
            kCtx.beginPath();
            kCtx.moveTo(200, 200);
            kCtx.lineTo(200 + Math.cos(a) * 200, 200 + Math.sin(a) * 200);
            kCtx.stroke();
        }
    }
}

kCanvas.addEventListener('mousedown', function(e) {
    drawK = true;
    const rect = kCanvas.getBoundingClientRect();
    lastX = e.clientX - rect.left - 200;
    lastY = e.clientY - rect.top - 200;
});

window.addEventListener('mouseup', function() {
    drawK = false;
});

kCanvas.addEventListener('mousemove', function(e) {
    if (!drawK) return;
    const rect = kCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left - 200;
    const y = e.clientY - rect.top - 200;
    const rays = Number(document.getElementById('raysCount').value);
    kCtx.strokeStyle = kaleidoColor;
    kCtx.lineWidth = 3;
    kCtx.lineCap = 'round';

    if (rays === 2) {
        kCtx.beginPath();
        kCtx.moveTo(lastX + 200, lastY + 200);
        kCtx.lineTo(x + 200, y + 200);
        kCtx.stroke();
        kCtx.beginPath();
        kCtx.moveTo(-lastX + 200, lastY + 200);
        kCtx.lineTo(-x + 200, y + 200);
        kCtx.stroke();
    } else {
        for (let i = 0; i < rays; i++) {
            const a = (Math.PI * 2 / rays) * i;
            kCtx.beginPath();
            kCtx.moveTo(lastX * Math.cos(a) - lastY * Math.sin(a) + 200, lastX * Math.sin(a) + lastY * Math.cos(a) + 200);
            kCtx.lineTo(x * Math.cos(a) - y * Math.sin(a) + 200, x * Math.sin(a) + y * Math.cos(a) + 200);
            kCtx.stroke();
        }
    }
    lastX = x;
    lastY = y;
});

clearKaleido();
