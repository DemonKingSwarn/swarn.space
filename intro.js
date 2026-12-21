(() => {
  const intro = document.querySelector('.intro-text');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!intro || motion.matches) return;

  const phrases = ["I'm Swarnaditya.", 'Ich heiße Swarnaditya.', 'मेरा नाम स्वर्णादित्य है।'];
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;
  const letters = phrases.map(phrase => segmenter
    ? Array.from(segmenter.segment(phrase), part => part.segment)
    : Array.from(phrase));
  let phrase = 0;
  let length = 0;
  let deleting = false;
  let timer;

  function tick() {
    const characters = letters[phrase];
    length += deleting ? -1 : 1;
    const visible = characters.slice(0, length);
    intro.textContent = visible.slice(0, -1).join('');
    if (visible.length) {
      const last = visible[visible.length - 1];
      if (length === characters.length) {
        const punctuation = document.createElement('span');
        punctuation.textContent = last;
        intro.append(punctuation);
      } else {
        intro.append(last);
      }
    }

    let delay = deleting ? 55 : 110;
    if (!deleting && length === characters.length) {
      deleting = true;
      delay = 3000;
    } else if (deleting && length === 0) {
      deleting = false;
      phrase = (phrase + 1) % phrases.length;
      delay = 400;
    }
    timer = window.setTimeout(tick, delay);
  }

  intro.textContent = '';
  timer = window.setTimeout(tick, 400);
  motion.addEventListener('change', event => {
    if (event.matches) {
      window.clearTimeout(timer);
      intro.innerHTML = "I'm Swarnaditya<span>.</span>";
    }
  });
})();
