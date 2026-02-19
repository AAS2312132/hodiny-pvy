let timerId = null;

export function startCountdown(targetDate, onTick) {
  stopCountdown();

  function tick() {
    const diff = targetDate - new Date();
    const safe = Math.max(diff, 0);

    const days = Math.floor(safe / (1000 * 60 * 60 * 24));
    const hours = Math.floor((safe / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((safe / (1000 * 60)) % 60);
    const seconds = Math.floor((safe / 1000) % 60);

    onTick({ days, hours, minutes, seconds });
  }

  tick();
  timerId = setInterval(tick, 1000);
}

export function stopCountdown() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}
