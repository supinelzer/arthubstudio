function tg(id) {
    document.getElementById(id).classList.toggle('hid');
}

function st(k) {
    const a = ['g', 'a', 'h', 's'];
    for (let i = 0; i < a.length; i++) {
        document.getElementById('p-' + a[i]).classList.add('hid');
    }
    document.getElementById('p-' + k).classList.remove('hid');
}

const fc = [
    'У Моны Лизы нет бровей — в эпоху Возрождения их сбривали ради высокого лба, а да Винчи просто честно это нарисовал.',
    'В Средние века синяя краска стоила дороже золота, поэтому ею рисовали только самых важных героев.',
    'Полное имя Пабло Пикассо состоит из 23 слов — если писать его на каждой картине, на сам рисунок не останется места.',
    'Всего 15 минут раскрашивания клеточек снижают стресс так же эффективно, как прогулка в парке.',
    'Оранжевый цвет назвали в честь апельсина, а не наоборот — до этого его называли просто «жёлто-красным».',
    'В студиях ArtHub действует золотое правило: мы учим людей смеяться и рисовать, вдохновляться и ещё раз рисовать!'
];

function sfx() {
    const r = Math.floor(Math.random() * fc.length);
    document.getElementById('fx').innerHTML = '<strong>Интересный факт:</strong> ' + fc[r];
}

const t1 = ['Сеньор', 'Маэстро', 'Граф', 'Барон', 'Дон', 'Великий', 'Профессор', 'Герцог'];
const t2 = ['иссимо', 'ассо', 'елли', 'ардо', 'ини', 'они', 'еску', 'ович'];
const t3 = ['дель Пиксель', 'ван Калейдоскоп', 'да Кисть', 'де ля Палитра', 'фон Холст', 'из Синей Клетки', 'Повелитель Бомбы', 'Мастер Сетки 256'];

function gen() {
    let n = document.getElementById('un').value.trim();
    if (n === '') n = 'Аноним';
    const g = 'аеёиоуыэюяАЕЁИОУЫЭЮЯ';
    if (g.indexOf(n[n.length - 1]) !== -1 && n.length > 2) {
        n = n.slice(0, -1);
    }
    const a = t1[Math.floor(Math.random() * t1.length)];
    const b = t2[Math.floor(Math.random() * t2.length)];
    const c = t3[Math.floor(Math.random() * t3.length)];
    const u = document.getElementById('ur');
    u.textContent = a + ' ' + n + b + ' ' + c;
    u.classList.remove('hid');
}

let f1 = true;
const br = [
    'Ой, у меня тут чай остывает, некогда.',
    'Перезагрузи роутер, говорят помогает.',
    'Я сейчас занят, спасаю мир от скуки.',
    'Интересный вопрос, но отвечать я конечно не буду.',
    'Попробуй нажать куда-нибудь ещё, вдруг сработает.',
    'Пельмени сами себя не сварят, пиши позже.',
    'У меня лапки, но я стараюсь.',
    'А ты пробовал выключить и включить монитор?',
    'Это не баг, это авторская задумка supinelzer international.',
    'Спроси у кота, он лучше разбирается.',
    'Я на обеде, буду через никогда.',
    'Все документы подписаны, претензии не принимаются.'
];

function msg(t, cl) {
    const l = document.getElementById('cl');
    const d = document.createElement('div');
    d.className = 'cm ' + cl;
    d.textContent = t;
    l.appendChild(d);
    l.scrollTop = l.scrollHeight;
}

function snd() {
    const inp = document.getElementById('si');
    const t = inp.value.trim();
    if (t === '') return;

    msg('Вы: ' + t, 'um');
    inp.value = '';

    if (f1) {
        f1 = false;
        msg('Женёк67: Привет! Я могу отвечать с задержкой', 'am');
        setTimeout(function() {
            msg('Женёк67: Ну ты даёшь, читай инструкцию!', 'am');
        }, 30000);
    } else {
        const z = (Math.floor(Math.random() * 6) + 5) * 1000;
        const r = Math.floor(Math.random() * br.length);
        setTimeout(function() {
            msg('Женёк67: ' + br[r], 'am');
        }, z);
    }
}

function go(n) {
    const h = document.getElementById('th');
    const w = document.getElementById('ws');
    const ts = document.querySelectorAll('#ws .tc');
    const bs = document.querySelectorAll('.mb');

    for (let i = 0; i < ts.length; i++) ts[i].classList.remove('act');
    for (let i = 0; i < bs.length; i++) bs[i].classList.remove('act');

    if (n === 'h') {
        h.classList.add('act');
        w.classList.add('hid');
        sfx();
    } else {
        h.classList.remove('act');
        w.classList.remove('hid');
        document.getElementById('t' + n).classList.add('act');
        document.getElementById('b' + n).classList.add('act');
    }
}

sfx();

const c1 = document.getElementById('c1');
const x1 = c1.getContext('2d');
let im = null;
let cl = 64;
let rw = 64;
let cs = 6;
let pl = [];
let nm = [];
let pm = [];
let sn = 1;
let ct = 'b';
let md = false;

document.getElementById('ii').onchange = function(e) {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = function(ev) {
        const g = new Image();
        g.onload = function() {
            im = g;
            document.getElementById('eh').classList.add('hid');
            c1.classList.remove('hid');
            bld();
        };
        g.src = ev.target.result;
    };
    r.readAsDataURL(f);
};

function bld() {
    if (!im) return;
    cl = Number(document.getElementById('gs').value);
    rw = Math.max(16, Math.round(cl * (im.height / im.width)));

    const sm = document.createElement('canvas');
    sm.width = cl;
    sm.height = rw;
    const sx = sm.getContext('2d');
    sx.drawImage(im, 0, 0, cl, rw);
    const d = sx.getImageData(0, 0, cl, rw).data;

    pl = [];
    nm = [];
    pm = [];
    let k = 0;

    for (let y = 0; y < rw; y++) {
        const rn = [];
        const rp = [];
        for (let x = 0; x < cl; x++) {
            const r = Math.min(255, Math.round(d[k] / 64) * 64);
            const g = Math.min(255, Math.round(d[k + 1] / 64) * 64);
            const b = Math.min(255, Math.round(d[k + 2] / 64) * 64);
            k = k + 4;

            const s = 'rgb(' + r + ',' + g + ',' + b + ')';
            let i = pl.indexOf(s);
            if (i === -1) {
                pl.push(s);
                i = pl.length - 1;
            }
            rn.push(i + 1);
            rp.push(false);
        }
        nm.push(rn);
        pm.push(rp);
    }

    cs = Math.max(1, Math.floor(420 / cl));
    sn = 1;
    document.getElementById('zt').textContent = cs + ' px';
    rpl();
    prg();
    drw();
}
function drw() {
    if (!im) return;
    c1.width = cl * cs;
    c1.height = rw * cs;

    for (let y = 0; y < rw; y++) {
        for (let x = 0; x < cl; x++) {
            const v = nm[y][x];
            if (pm[y][x]) {
                x1.fillStyle = pl[v - 1];
            } else if (v === sn) {
                x1.fillStyle = '#dcdcdc';
            } else {
                x1.fillStyle = '#ffffff';
            }
            x1.fillRect(x * cs, y * cs, cs, cs);

            if (!pm[y][x] && cs >= 10) {
                x1.fillStyle = '#333333';
                x1.font = Math.floor(cs * 0.55) + 'px Courier New';
                x1.textAlign = 'center';
                x1.textBaseline = 'middle';
                x1.fillText(v, x * cs + cs / 2, y * cs + cs / 2);
            }
        }
    }

    if (cs >= 6) {
        x1.strokeStyle = '#cccccc';
        x1.lineWidth = 0.5;
        x1.beginPath();
        for (let x = 0; x <= cl; x++) {
            x1.moveTo(x * cs, 0);
            x1.lineTo(x * cs, c1.height);
        }
        for (let y = 0; y <= rw; y++) {
            x1.moveTo(0, y * cs);
            x1.lineTo(c1.width, y * cs);
        }
        x1.stroke();
    }
}

function zm(d) {
    if (!im) return;
    cs = Math.min(24, Math.max(1, cs + d));
    document.getElementById('zt').textContent = cs + ' px';
    drw();
}

function tl(t) {
    ct = t;
    document.getElementById('tB').classList.toggle('at', t === 'b');
    document.getElementById('tM').classList.toggle('at', t === 'm');
}

function rpl() {
    const b = document.getElementById('pb');
    b.innerHTML = '';
    for (let i = 0; i < pl.length; i++) {
        const bt = document.createElement('button');
        bt.className = (sn === i + 1) ? 'clb act' : 'clb';
        bt.style.backgroundColor = pl[i];
        bt.textContent = i + 1;
        bt.onclick = function() {
            sn = i + 1;
            rpl();
            drw();
        };
        b.appendChild(bt);
    }
}

function pnt(e) {
    if (!im) return;
    const rc = c1.getBoundingClientRect();
    const x = Math.floor((e.clientX - rc.left) / cs);
    const y = Math.floor((e.clientY - rc.top) / cs);
    if (x < 0 || x >= cl || y < 0 || y >= rw) return;

    if (ct === 'm') {
        for (let dy = -5; dy <= 5; dy++) {
            for (let dx = -5; dx <= 5; dx++) {
                if (dx * dx + dy * dy <= 25 && x + dx >= 0 && x + dx < cl && y + dy >= 0 && y + dy < rw) {
                    pm[y + dy][x + dx] = true;
                }
            }
        }
    } else if (nm[y][x] === sn) {
        pm[y][x] = true;
    }
    prg();
    drw();
}

c1.onmousedown = function(e) {
    md = true;
    pnt(e);
};

c1.onmousemove = function(e) {
    if (md && ct === 'b') pnt(e);
};

window.onmouseup = function() {
    md = false;
};

function prg() {
    if (!im) return;
    let cnt = 0;
    for (let y = 0; y < rw; y++) {
        for (let x = 0; x < cl; x++) {
            if (pm[y][x]) cnt++;
        }
    }
    document.getElementById('pt').textContent = Math.round((cnt / (rw * cl)) * 100) + '%';
}

function fll() {
    if (!im) return;
    for (let y = 0; y < rw; y++) {
        for (let x = 0; x < cl; x++) {
            pm[y][x] = true;
        }
    }
    prg();
    drw();
}
function odm() {
    if (!im) return;
    document.getElementById('scIn').value = '';
    tg('dm');
}

function dl() {
    const s = document.getElementById('scIn').value.trim().slice(0, 20);
    tg('dm');

    const sc = Math.max(1, Math.ceil(256 / Math.min(cl, rw)));
    const ec = document.createElement('canvas');
    ec.width = cl * sc;
    ec.height = rw * sc;
    const ex = ec.getContext('2d');

    for (let y = 0; y < rw; y++) {
        for (let x = 0; x < cl; x++) {
            const v = nm[y][x];
            ex.fillStyle = pm[y][x] ? pl[v - 1] : '#ffffff';
            ex.fillRect(x * sc, y * sc, sc, sc);
        }
    }

    ec.toBlob(function(bl) {
        const fb = new Blob([bl, '###SECRET:' + s + '###'], { type: 'image/png' });
        const a = document.createElement('a');
        a.download = 'arthub-art.png';
        a.href = URL.createObjectURL(fb);
        a.click();
    }, 'image/png');
}

function rd(inp) {
    const f = inp.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = function(ev) {
        const txt = ev.target.result;
        const b = document.getElementById('db');
        const t = document.getElementById('dt');
        b.classList.remove('hid');

        const p1 = txt.indexOf('###SECRET:');
        const p2 = txt.lastIndexOf('###');

        if (p1 !== -1 && p2 > p1 + 10) {
            t.style.color = '#007a33';
            t.textContent = txt.slice(p1 + 10, p2);
        } else {
            t.style.color = '#cc0000';
            t.textContent = 'Секретный код не найден.';
        }
    };
    r.readAsText(f);
}

const c2 = document.getElementById('c2');
const x2 = c2.getContext('2d');
let dk = false;
let lx = 0;
let ly = 0;
let kc = '#cc0000';

function pk(col, bt) {
    kc = col;
    const bs = document.querySelectorAll('.pk');
    for (let i = 0; i < bs.length; i++) bs[i].classList.remove('act');
    bt.classList.add('act');
}

function clr() {
    x2.clearRect(0, 0, 400, 400);
    const n = Number(document.getElementById('rc').value);
    x2.strokeStyle = '#e0e0e0';
    x2.lineWidth = 1;
    for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 / n) * i;
        x2.beginPath();
        x2.moveTo(200, 200);
        x2.lineTo(200 + Math.cos(a) * 200, 200 + Math.sin(a) * 200);
        x2.stroke();
    }
}

function rnd() {
    clr();
    const n = Number(document.getElementById('rc').value);
    x2.strokeStyle = kc;
    x2.lineWidth = 3;
    for (let s = 0; s < 5; s++) {
        const x0 = Math.floor(Math.random() * 140) - 70;
        const y0 = Math.floor(Math.random() * 140) - 70;
        const x1p = Math.floor(Math.random() * 160) - 80;
        const y1p = Math.floor(Math.random() * 160) - 80;
        for (let i = 0; i < n; i++) {
            const a = (Math.PI * 2 / n) * i;
            x2.beginPath();
            x2.moveTo(x0 * Math.cos(a) - y0 * Math.sin(a) + 200, x0 * Math.sin(a) + y0 * Math.cos(a) + 200);
            x2.lineTo(x1p * Math.cos(a) - y1p * Math.sin(a) + 200, x1p * Math.sin(a) + y1p * Math.cos(a) + 200);
            x2.stroke();
        }
    }
}

c2.onmousedown = function(e) {
    dk = true;
    const rc = c2.getBoundingClientRect();
    lx = e.clientX - rc.left - 200;
    ly = e.clientY - rc.top - 200;
};

window.onmouseup = function() {
    dk = false;
};

c2.onmousemove = function(e) {
    if (!dk) return;
    const rc = c2.getBoundingClientRect();
    const x = e.clientX - rc.left - 200;
    const y = e.clientY - rc.top - 200;
    const n = Number(document.getElementById('rc').value);
    x2.strokeStyle = kc;
    x2.lineWidth = 3;
    x2.lineCap = 'round';

    for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 / n) * i;
        x2.beginPath();
        x2.moveTo(lx * Math.cos(a) - ly * Math.sin(a) + 200, lx * Math.sin(a) + ly * Math.cos(a) + 200);
        x2.lineTo(x * Math.cos(a) - y * Math.sin(a) + 200, x * Math.sin(a) + y * Math.cos(a) + 200);
        x2.stroke();
    }
    lx = x;
    ly = y;
};

clr();
