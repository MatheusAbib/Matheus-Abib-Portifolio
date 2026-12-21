import { useRef } from 'react';

export default function useDragScroll(onSwipe) {
  const gesture = useRef(null);
  const suppressClick = useRef(false);

  const finish = (event, cancelled = false) => {
    const current = gesture.current;

    if (!current || current.id !== event.pointerId) return;

    gesture.current = null;

    const element = event.currentTarget;
    const distance = event.clientX - current.x;

    element.classList.remove('is-dragging');

    if (element.hasPointerCapture(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }

    if (!cancelled && current.dragging && onSwipe && Math.abs(distance) >= 40) {
      onSwipe(distance < 0 ? 1 : -1);
    }
  };

  return {
    onPointerDown: event => {
      if (!event.isPrimary || event.button !== 0) return;

      suppressClick.current = false;

      if (!onSwipe && event.pointerType !== 'mouse') return;

      const element = event.currentTarget;

      if (!onSwipe && element.scrollWidth <= element.clientWidth) return;

      gesture.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        scrollLeft: element.scrollLeft,
        dragging: false
      };
    },

    onPointerMove: event => {
      const current = gesture.current;

      if (!current || current.id !== event.pointerId) return;

      const element = event.currentTarget;
      const dx = event.clientX - current.x;
      const dy = event.clientY - current.y;

      if (!current.dragging) {
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
          gesture.current = null;
          return;
        }

        if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy)) return;

        current.dragging = true;
        suppressClick.current = true;

        element.setPointerCapture(event.pointerId);
        element.classList.add('is-dragging');
      }

      if (event.cancelable) event.preventDefault();

      if (!onSwipe) {
        element.scrollLeft = current.scrollLeft - dx;
      }
    },

    onPointerUp: event => finish(event),

    onPointerCancel: event => finish(event, true),

    onLostPointerCapture: event => finish(event, true),

    onPointerLeave: event => {
      if (gesture.current && !gesture.current.dragging) {
        finish(event, true);
      }
    },

    onDragStart: event => event.preventDefault(),

    onClickCapture: event => {
      if (suppressClick.current && event.detail !== 0) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }
    }
  };
}