import { useEffect, useRef, useState } from 'react';

const faces = ['front', 'back', 'left', 'right', 'top', 'bottom'];
const start = { pitch: -22, yaw: 32 };
const reducedMotion = '(prefers-reduced-motion: reduce)';

function Cube({ layer }) {
  return (
    <div className={'structure-cube structure-' + layer}>
      {faces.map((face) => <span className={'structure-face structure-' + face} key={face} />)}
    </div>
  );
}

function clampPitch(value) {
  return Math.max(-75, Math.min(75, value));
}

export default function LogicStructure() {
  const surface = useRef(null);
  const gesture = useRef(null);
  const [angle, setAngle] = useState(start);
  const [spinning, setSpinning] = useState(() => !window.matchMedia(reducedMotion).matches);
  const [dragging, setDragging] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(reducedMotion);
    const onChange = () => setSpinning(!media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(surface.current);
    return () => observer.disconnect();
  }, []);

  function beginDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, angle };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function turn(event) {
    const origin = gesture.current;
    if (origin?.id !== event.pointerId) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    if (Math.abs(dx) + Math.abs(dy) < 3) return;
    setSpinning(false);
    setAngle({ pitch: clampPitch(origin.angle.pitch - dy * 0.55), yaw: (origin.angle.yaw + dx * 0.65) % 360 });
  }

  function endDrag(event) {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    setDragging(false);
  }

  function turnWithKeyboard(event) {
    const deltas = { ArrowLeft: [0, -12], ArrowRight: [0, 12], ArrowUp: [-12, 0], ArrowDown: [12, 0] };
    if (event.key === 'Home') {
      event.preventDefault();
      setAngle(start);
      return;
    }
    const delta = deltas[event.key];
    if (!delta) return;
    event.preventDefault();
    setSpinning(false);
    const [pitch, yaw] = delta;
    setAngle((current) => ({ pitch: clampPitch(current.pitch + pitch), yaw: (current.yaw + yaw) % 360 }));
  }

  return (
    <div className="logic-structure" data-playing={spinning && inView && !dragging}>
      <div className="structure-stage" role="group" tabIndex={0} aria-label="3D 큐브"
        aria-describedby="structure-hint" ref={surface} data-dragging={dragging}
        onPointerDown={beginDrag} onPointerMove={turn} onPointerUp={endDrag}
        onPointerCancel={endDrag} onLostPointerCapture={endDrag} onKeyDown={turnWithKeyboard}>
        <div className="structure-floor" aria-hidden="true" />
        <div className="structure-rig" aria-hidden="true" style={{ '--pitch': angle.pitch + 'deg', '--yaw': angle.yaw + 'deg' }}>
          <Cube layer="shell" />
          <Cube layer="core" />
        </div>
      </div>
      <div className="structure-controls">
        <p id="structure-hint">드래그 또는 방향키로 회전</p>
        <button className="ctrl-btn" type="button" aria-pressed={spinning} onClick={() => setSpinning((current) => !current)}>
          <span className="structure-indicator" aria-hidden="true" />자동 회전
        </button>
        <button className="ctrl-btn" type="button" onClick={() => setAngle(start)}>초기화</button>
      </div>
    </div>
  );
}
