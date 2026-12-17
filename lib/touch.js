// A change on cursor rest: only a real mouse movement counts, and only after it has rested for a moment.
let at = null, timer;
export const onTouch = (fn, wait = 140) => ({
  onPointerMove(e) {
    if (e.pointerType !== 'mouse' || e.buttons || !(e.movementX || e.movementY) || at === e.currentTarget) return;
    at = e.currentTarget; clearTimeout(timer); timer = setTimeout(fn, wait);
  },
  onPointerLeave() { at = null; clearTimeout(timer); },
  onPointerDown() { clearTimeout(timer); },
});
