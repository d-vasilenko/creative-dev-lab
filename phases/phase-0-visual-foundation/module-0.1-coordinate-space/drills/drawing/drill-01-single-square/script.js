const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

const CONFIG = {
  color: {
    fillColor: 'hsl(284 64% 53.3%)',
    lineColor: 'hsl(121 62.6% 48.4%)',
  },
  rectangle: {
    sx: 0.5,
    sy: 0.5,
    width: 0.2,
    height: 0.2,
  },
  lineY: {
    sx: 0.5,
    sy: 0.02,
    ex: 0.5,
    ey: 0.98, // должен быть одинаковый отступ от края при 0.98, ондако он тогда меньши, возможно это из-за полосы прокрутки.
  },
  lineX: {
    sx: 0.02,
    sy: 0.5,
    ex: 0.98, // должен быть одинаковый отступ от края при 0.98, ондако он тогда меньши, возможно это из-за полосы прокрутки.
    ey: 0.5,
  },
  lineWidth: 5,
};

const state = {
  width: 0,
  height: 0,
  dpr: 1,
}

function setupCanvas() {
  state.width = canvas.clientWidth;
  state.height = canvas.clientHeight;
  state.dpr = window.devicePixelRatio;

  canvas.width = state.width * state.dpr;
  canvas.height = state.height * state.dpr;

  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
}

function render() {
  const w = state.width;
  const h = state.height;

  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = CONFIG.color.fillColor;

  const x = w * CONFIG.rectangle.sx;
  const y = h * CONFIG.rectangle.sy;
  const rw = w * CONFIG.rectangle.width;
  const rh = h * CONFIG.rectangle.height;

  ctx.fillRect(x - rw / 2, y - rh / 2, rw, rh);

  const lineYStartX = w * CONFIG.lineY.sx;
  const lineYStartY = h * CONFIG.lineY.sy;
  const lineYEndX = w * CONFIG.lineY.ex;
  const linneYEndY = h * CONFIG.lineY.ey;

  const lineXStartX = w * CONFIG.lineX.sx;
  const lineXStartY = h * CONFIG.lineX.sy;
  const lineXEndX = w * CONFIG.lineX.ex;
  const lineXEndY = h * CONFIG.lineX.ey;

  ctx.lineWidth = CONFIG.lineWidth;

  ctx.beginPath();
  ctx.moveTo(lineYStartX, lineYStartY);
  ctx.lineTo(lineYEndX, linneYEndY);

  ctx.moveTo(lineXStartX, lineXStartY);
  ctx.lineTo(lineXEndX, lineXEndY)

  ctx.strokeStyle = CONFIG.color.lineColor;
  ctx.stroke();

  ctx.closePath();

}


const resizeObserver = new ResizeObserver(el => {
  setupCanvas();
  render();
})

setupCanvas();
render();
resizeObserver.observe(canvas);