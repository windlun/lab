(function () {
  'use strict';

  /* =========================================================
   * 可自定义配置 —— 主人改这里就行
   * =======================================================*/
  const CONFIG = {
    titleText: '🎂 生日快乐',
    subtitleText: '对着手机吹一口气，吹灭蜡烛许个愿吧～',
    starName: '亲爱的你',       // 寿星名字
    brandText: 'from 一份小惊喜', // 卡片底部小字
  };

  /* ----------------------- DOM ----------------------- */
  const $ = (id) => document.getElementById(id);
  const titleEl = $('title');
  const subtitleEl = $('subtitle');
  const candleCanvas = $('candle');
  const confettiCanvas = $('confetti');

  const panels = {
    start: $('panel-start'),
    blow: $('panel-blow'),
    hold: $('panel-hold'),
    wish: $('panel-wish'),
    card: $('panel-card'),
  };
  const btnStart = $('btn-start');
  const btnAlt = $('btn-alt');
  const btnHold = $('btn-hold');
  const btnCard = $('btn-card');
  const btnAgain = $('btn-again');
  const meterFill = $('meter-fill');
  const blowHint = $('blow-hint');
  const wishInput = $('wish-input');

  titleEl.textContent = CONFIG.titleText;
  subtitleEl.textContent = CONFIG.subtitleText;

  let state = 'start';

  function showPanel(name) {
    state = name;
    Object.keys(panels).forEach((k) => {
      panels[k].classList.toggle('hidden', k !== name);
    });
  }

  /* --------------------- 高清画布适配 --------------------- */
  function fitCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || canvas.clientWidth || 320;
    const h = rect.height || canvas.clientHeight || 480;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h, dpr };
  }

  /* ===================== 蜡烛场景 ===================== */
  class CandleScene {
    constructor(canvas) {
      this.canvas = canvas;
      this.flame = 1;       // 1=旺, 0=灭
      this.sway = 0;
      this.resize();
    }
    resize() {
      const f = fitCanvas(this.canvas);
      this.ctx = f.ctx;
      this.w = f.w;
      this.h = f.h;
    }
    blow(amt) {
      this.flame = Math.max(0, this.flame - amt);
    }
    isOut() {
      return this.flame <= 0.02;
    }
    render(t) {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const candleW = Math.min(46, w * 0.16);
      const candleH = Math.min(h * 0.34, 180);
      const baseY = h * 0.92;
      const topY = baseY - candleH;

      // 烛台盘子
      ctx.fillStyle = '#e9d9c3';
      this.roundRect(ctx, cx - candleW * 1.4, baseY - 10, candleW * 2.8, 16, 8);
      ctx.fill();

      // 蜡烛主体
      const grad = ctx.createLinearGradient(cx - candleW / 2, 0, cx + candleW / 2, 0);
      grad.addColorStop(0, '#fff4f7');
      grad.addColorStop(0.5, '#ffe3ee');
      grad.addColorStop(1, '#f6c9dc');
      ctx.fillStyle = grad;
      this.roundRect(ctx, cx - candleW / 2, topY, candleW, candleH, 10);
      ctx.fill();

      // 蜡油滴
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      this.roundRect(ctx, cx - candleW / 2 - 3, topY + candleH * 0.2, 6, 26, 3);
      ctx.fill();

      // 烛芯
      ctx.strokeStyle = '#5b3a4a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, topY);
      ctx.lineTo(cx, topY - 10);
      ctx.stroke();

      // 火焰
      if (this.flame > 0.02) {
        this.sway = Math.sin(t / 380) * 0.18 + Math.sin(t / 130) * 0.06;
        const fScale = this.flame;
        const flameH = (candleW * 2.2) * fScale;
        const flameW = (candleW * 0.9) * (0.7 + 0.3 * fScale);
        const fx = cx + this.sway * candleW;
        const fy = topY - 10;

        // 外焰（橙）
        ctx.beginPath();
        ctx.moveTo(fx - flameW / 2, fy);
        ctx.quadraticCurveTo(fx - flameW / 2, fy - flameH * 0.5, fx, fy - flameH);
        ctx.quadraticCurveTo(fx + flameW / 2, fy - flameH * 0.5, fx + flameW / 2, fy);
        ctx.quadraticCurveTo(fx, fy + flameH * 0.12, fx - flameW / 2, fy);
        ctx.closePath();
        const og = ctx.createRadialGradient(fx, fy - flameH * 0.4, 2, fx, fy - flameH * 0.4, flameH);
        og.addColorStop(0, '#fff3b0');
        og.addColorStop(0.4, '#ffb347');
        og.addColorStop(1, 'rgba(255,120,40,0.15)');
        ctx.fillStyle = og;
        ctx.fill();

        // 内焰（黄白）
        ctx.beginPath();
        ctx.moveTo(fx - flameW * 0.28, fy);
        ctx.quadraticCurveTo(fx - flameW * 0.28, fy - flameH * 0.42, fx, fy - flameH * 0.78);
        ctx.quadraticCurveTo(fx + flameW * 0.28, fy - flameH * 0.42, fx + flameW * 0.28, fy);
        ctx.quadraticCurveTo(fx, fy + flameH * 0.06, fx - flameW * 0.28, fy);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255,250,210,0.95)';
        ctx.fill();

        // 光晕
        ctx.save();
        ctx.globalAlpha = 0.18 * fScale;
        const glow = ctx.createRadialGradient(fx, fy - flameH * 0.4, 4, fx, fy - flameH * 0.4, flameH * 1.8);
        glow.addColorStop(0, '#ffd36b');
        glow.addColorStop(1, 'rgba(255,211,107,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(fx, fy - flameH * 0.4, flameH * 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  }

  /* ===================== 纸屑粒子 ===================== */
  class Confetti {
    constructor(canvas) {
      this.canvas = canvas;
      this.parts = [];
      this.active = false;
      this.resize();
    }
    resize() {
      const f = fitCanvas(this.canvas);
      this.ctx = f.ctx;
      this.w = f.w;
      this.h = f.h;
    }
    burst() {
      this.parts = [];
      const colors = ['#ff8fab', '#ffd36b', '#b18cff', '#7ad7c1', '#ff5d8f', '#8a5cff'];
      const n = 90;
      for (let i = 0; i < n; i++) {
        this.parts.push({
          x: Math.random() * this.w,
          y: -Math.random() * this.h * 0.5,
          vx: (Math.random() - 0.5) * 3,
          vy: 2 + Math.random() * 3.5,
          size: 5 + Math.random() * 7,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          color: colors[(Math.random() * colors.length) | 0],
          shape: Math.random() > 0.5 ? 'rect' : 'circle',
        });
      }
      this.active = true;
    }
    render() {
      if (!this.active) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);
      let alive = 0;
      for (const p of this.parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.rot += p.vr;
        if (p.y < this.h + 20) alive++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive === 0) {
        this.active = false;
        ctx.clearRect(0, 0, this.w, this.h);
      }
    }
  }

  /* ===================== 麦克风吹气 ===================== */
  let audioCtx = null;
  let analyser = null;
  let micStream = null;
  let freqData = null;
  let micOn = false;

  async function startMic() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('no-getUserMedia');
    }
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = audioCtx.createMediaStreamSource(micStream);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.6;
    src.connect(analyser);
    freqData = new Uint8Array(analyser.frequencyBinCount);
    micOn = true;
  }

  function micVolume() {
    if (!analyser) return 0;
    analyser.getByteFrequencyData(freqData);
    let sum = 0;
    for (let i = 0; i < freqData.length; i++) sum += freqData[i];
    return sum / freqData.length / 255; // 0..1
  }

  function stopMic() {
    micOn = false;
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  }

  /* ===================== 主循环 ===================== */
  const candle = new CandleScene(candleCanvas);
  const confetti = new Confetti(confettiCanvas);
  let holding = false;

  function loop(t) {
    candle.render(t);

    if (state === 'blow' && micOn) {
      const v = micVolume();
      meterFill.style.width = Math.min(100, v * 420) + '%';
      if (v > 0.12) {
        candle.blow(v * 0.06);
        blowHint.textContent = v > 0.3 ? '快吹灭啦！💨' : '用力吹气～ 让火苗小下去！';
      }
      if (candle.isOut()) onBlowOut();
    }

    if (state === 'hold' && holding) {
      candle.blow(0.012);
      if (candle.isOut()) onBlowOut();
    }

    confetti.render();
    requestAnimationFrame(loop);
  }

  function onBlowOut() {
    if (state === 'wish' || state === 'card') return;
    stopMic();
    confetti.burst();
    subtitleEl.textContent = '愿望已许下 ✨';
    showPanel('wish');
  }

  /* ===================== 祝福卡片 ===================== */
  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, maxWidth) {
    const lines = [];
    let line = '';
    for (const ch of text) {
      if (ctx.measureText(line + ch).width > maxWidth && line) {
        lines.push(line);
        line = ch;
      } else {
        line += ch;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function makeCard(wish) {
    const c = $('card');
    const ctx = c.getContext('2d');
    const W = c.width;
    const H = c.height;

    // 背景
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#ffe3ef');
    bg.addColorStop(0.55, '#f3e0ff');
    bg.addColorStop(1, '#e3ecff');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 装饰小圆点
    ctx.save();
    for (let i = 0; i < 26; i++) {
      const x = Math.random() * W;
      const y = Math.random() * H;
      const r = 3 + Math.random() * 6;
      ctx.fillStyle = ['#ff8fab', '#ffd36b', '#b18cff', '#7ad7c1'][(Math.random() * 4) | 0];
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 外框
    ctx.strokeStyle = 'rgba(255,93,143,0.5)';
    ctx.lineWidth = 3;
    roundRectPath(ctx, 24, 24, W - 48, H - 48, 28);
    ctx.stroke();

    // 顶部
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff5d8f';
    ctx.font = '700 30px -apple-system, "PingFang SC", sans-serif';
    ctx.fillText('🎂 HAPPY BIRTHDAY', W / 2, 120);

    // 寿星名字
    ctx.fillStyle = '#5b3a4a';
    ctx.font = '800 56px -apple-system, "PingFang SC", sans-serif';
    ctx.fillText(CONFIG.starName, W / 2, 210);

    // 愿望框
    const boxX = 80;
    const boxW = W - 160;
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    roundRectPath(ctx, boxX, 280, boxW, 300, 24);
    ctx.fill();
    ctx.strokeStyle = '#ffc2d6';
    ctx.lineWidth = 2;
    roundRectPath(ctx, boxX, 280, boxW, 300, 24);
    ctx.stroke();

    // 愿望文字
    ctx.fillStyle = '#5b3a4a';
    ctx.font = '500 34px -apple-system, "PingFang SC", sans-serif';
    const wishText = (wish && wish.trim()) ? wish.trim() : '愿所有美好如期而至 🌸';
    const lines = wrapText(ctx, wishText, boxW - 60);
    const startY = 280 + 300 / 2 - (lines.length - 1) * 24;
    lines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, startY + i * 48);
    });

    // 日期
    const d = new Date();
    const dateStr = d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate();
    ctx.fillStyle = '#9a7c8c';
    ctx.font = '500 24px -apple-system, sans-serif';
    ctx.fillText('📅 ' + dateStr, W / 2, 660);

    // 底部
    ctx.fillStyle = '#b18cff';
    ctx.font = '600 26px -apple-system, "PingFang SC", sans-serif';
    ctx.fillText(CONFIG.brandText, W / 2, 740);

    // 导出为图片，便于长按保存
    const dataURL = c.toDataURL('image/png');
    let img = $('card-img');
    if (!img) {
      img = document.createElement('img');
      img.id = 'card-img';
      img.style.cssText = 'width:100%;max-width:320px;border-radius:18px;box-shadow:0 12px 30px rgba(120,60,100,.25);display:block;margin:0 auto;';
      panels.card.insertBefore(img, panels.card.querySelector('.hint'));
    }
    img.src = dataURL;
    c.style.display = 'none';
  }

  /* ===================== 事件绑定 ===================== */
  btnStart.addEventListener('click', async () => {
    showPanel('blow');
    blowHint.textContent = '正在请求麦克风权限…';
    try {
      await startMic();
      blowHint.textContent = '用力吹气～ 让火苗小下去！';
    } catch (e) {
      // 不支持或被拒绝 → 降级
      showPanel('hold');
    }
  });

  btnAlt.addEventListener('click', () => showPanel('hold'));

  const holdStart = (e) => { e.preventDefault(); holding = true; };
  const holdEnd = () => { holding = false; };
  btnHold.addEventListener('touchstart', holdStart, { passive: false });
  btnHold.addEventListener('mousedown', holdStart);
  btnHold.addEventListener('touchend', holdEnd);
  btnHold.addEventListener('mouseup', holdEnd);
  btnHold.addEventListener('mouseleave', holdEnd);

  btnCard.addEventListener('click', () => {
    makeCard(wishInput.value);
    showPanel('card');
  });

  btnAgain.addEventListener('click', () => {
    candle.flame = 1;
    confetti.active = false;
    wishInput.value = '';
    const c = $('card');
    c.style.display = 'block';
    showPanel('start');
    subtitleEl.textContent = CONFIG.subtitleText;
  });

  /* ===================== 初始化 ===================== */
  window.addEventListener('resize', () => {
    candle.resize();
    confetti.resize();
  });

  showPanel('start');
  requestAnimationFrame(loop);
})();
