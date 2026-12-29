const GLYPHS = '!<>-_\\/[]{}=+*^?#01';

/** Huruf acak yang "terpecahkan" jadi teks asli. Mengembalikan fungsi pembatal. */
export function scramble(element: Element, text: string, duration = 600) {
  const start = performance.now();
  let frame = 0;
  const tick = (now: number) => {
    const done = Math.floor(((now - start) / duration) * text.length);
    element.textContent = [...text]
      .map((char, i) => (i < done || char === ' ' ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join('');
    if (done < text.length) frame = requestAnimationFrame(tick);
    else element.textContent = text;
  };
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    element.textContent = text;
  };
}
