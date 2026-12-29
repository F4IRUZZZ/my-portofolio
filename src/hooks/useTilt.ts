import { useEffect, type RefObject } from 'react';
import { clamp, prefersReducedMotion } from '@/lib/dom';

export interface TiltLayer {
  selector: string;
  x: number;
  y: number;
  z: number;
}

export interface TiltOptions {
  perspective: number;
  rotateX: number;
  rotateY: number;
  moveX: number;
  moveY: number;
  gridShift: number;
  layers: TiltLayer[];
}

const formatCoord = (value: number) => {
  const n = Math.round(value * 24);
  return `${n >= 0 ? '+' : '-'}${String(Math.abs(n)).padStart(2, '0')}`;
};

/** Tilt 3D berlapis mengikuti pointer. `options` harus konstan (di luar komponen). */
export function useTilt(ref: RefObject<HTMLElement | null>, options: TiltOptions) {
  useEffect(() => {
    const stage = ref.current;
    if (!stage || prefersReducedMotion()) return;

    let frame = 0;
    let pointer: PointerEvent | null = null;
    const parts = () => ({
      grid: stage.querySelector<HTMLElement>('.manifesto-grid-bg'),
      coords: stage.querySelector<HTMLElement>('.stage-coords'),
      layers: options.layers.map((layer) => ({ ...layer, el: stage.querySelector<HTMLElement>(layer.selector) })),
    });

    const apply = () => {
      frame = 0;
      if (!pointer) return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = clamp(((pointer.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = clamp(((pointer.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      const { grid, coords, layers } = parts();

      stage.style.transform = `perspective(${options.perspective}px) rotateX(${(-ny * options.rotateX).toFixed(2)}deg) rotateY(${(nx * options.rotateY).toFixed(2)}deg) translate3d(${(nx * options.moveX).toFixed(1)}px, ${(ny * options.moveY).toFixed(1)}px, 0)`;
      layers.forEach(({ el, x, y, z }) => {
        if (el) el.style.transform = `translate3d(${(nx * x).toFixed(1)}px, ${(ny * y).toFixed(1)}px, ${z}px)`;
      });
      if (grid) grid.style.transform = `translate3d(${(-nx * options.gridShift).toFixed(1)}px, ${(-ny * options.gridShift).toFixed(1)}px, 0)`;
      if (coords) coords.textContent = `X:${formatCoord(nx)} Y:${formatCoord(ny)}`;
    };

    const enter = () => stage.classList.add('is-interacting');
    const move = (event: PointerEvent) => {
      pointer = event;
      frame ||= requestAnimationFrame(apply);
    };
    const leave = () => {
      pointer = null;
      cancelAnimationFrame(frame);
      frame = 0;
      const { grid, coords, layers } = parts();
      stage.classList.remove('is-interacting');
      stage.style.transform = '';
      layers.forEach(({ el }) => el && (el.style.transform = ''));
      if (grid) grid.style.transform = '';
      if (coords) coords.textContent = 'X:+00 Y:+00';
    };

    stage.addEventListener('pointerenter', enter);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener('pointerenter', enter);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerleave', leave);
    };
  }, [ref, options]);
}
