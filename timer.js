const timerEl = document.getElementById('timer');
const statusEl = document.getElementById('status');
const finishSound = document.getElementById('finish-sound');

const btnStart = document.getElementById('btn-start');
const btnPause = document.getElementById('btn-pause');
const btnComplete = document.getElementById('btn-complete');
const btnReset = document.getElementById('btn-reset');

let startTime = 0;
let elapsed = 0;
let rafId = null;
let completed = false;

function formatTime(ms) {
  const totalCentis = Math.floor(ms / 10);
  const centis = totalCentis % 100;
  const totalSeconds = Math.floor(totalCentis / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;
}

function tick() {
  const current = elapsed + (performance.now() - startTime);
  timerEl.textContent = formatTime(current);
  rafId = requestAnimationFrame(tick);
}

function startTimer() {
  if (rafId !== null) return;
  if (completed) {
    elapsed = 0;
    completed = false;
    statusEl.textContent = '';
  }
  startTime = performance.now();
  rafId = requestAnimationFrame(tick);
}

function pauseTimer() {
  if (rafId === null) return;
  elapsed += performance.now() - startTime;
  cancelAnimationFrame(rafId);
  rafId = null;
  timerEl.textContent = formatTime(elapsed);
}

function playFinishSound() {
  if (!finishSound) return;
  finishSound.currentTime = 0;
  finishSound.play().catch(() => {
    // En algunos navegadores o widgets web el audio requiere interaccion previa del usuario
  });
}

function completeRun() {
  if (rafId !== null) {
    elapsed += performance.now() - startTime;
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  completed = true;
  timerEl.textContent = formatTime(elapsed);
  statusEl.textContent = 'RUN COMPLETADA';
  playFinishSound();
}

function resetTimer() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  elapsed = 0;
  completed = false;
  timerEl.textContent = '00:00.00';
  statusEl.textContent = '';
  if (finishSound) {
    finishSound.pause();
    finishSound.currentTime = 0;
  }
}

btnStart.addEventListener('click', startTimer);
btnPause.addEventListener('click', pauseTimer);
btnComplete.addEventListener('click', completeRun);
btnReset.addEventListener('click', resetTimer);

document.addEventListener('keydown', (event) => {
  if (event.code === 'Space') {
    event.preventDefault();
    if (rafId === null) {
      startTimer();
    } else {
      pauseTimer();
    }
  } else if (event.key === 'c' || event.key === 'C') {
    completeRun();
  } else if (event.key === 'r' || event.key === 'R') {
    resetTimer();
  }
});
