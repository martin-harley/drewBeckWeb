import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    
    let ringX = -100;
    let ringY = -100;
    let dotX = -100;
    let dotY = -100;
    
    const onMouseMove = (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
      // immediate update for dot
      const dot = cursor.querySelector('.cursor-dot');
      if (dot) dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
    };
    
    const onMouseOver = (e) => {
      // Find closest link or pointer element
      let isPointer = false;
      let target = e.target;
      while (target && target !== document.body) {
        if (target.tagName?.toLowerCase() === 'a' || getComputedStyle(target).cursor === 'pointer') {
          isPointer = true;
          break;
        }
        target = target.parentElement;
      }
      
      if (isPointer) {
        cursor.classList.add('hovering');
      } else {
        cursor.classList.remove('hovering');
      }
    };

    // Smooth physics for the ring
    const animate = () => {
      ringX += (dotX - ringX) * 0.15;
      ringY += (dotY - ringY) * 0.15;
      const ring = cursor.querySelector('.cursor-ring');
      if (ring) ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animate);
    };
    
    window.addEventListener('mousemove', onMouseMove);
    // Use capture phase for reliable pointer detection across complex DOM structures
    window.addEventListener('mouseover', onMouseOver, true);
    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver, true);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="custom-cursor-container" ref={cursorRef} style={{ pointerEvents: 'none', zIndex: 99999, position: 'fixed', top: 0, left: 0, width: '100%', height: '100%' }}>
      <div className="cursor-ring"></div>
      <div className="cursor-dot"></div>
    </div>
  );
}
