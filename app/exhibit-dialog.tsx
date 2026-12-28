import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Exhibit } from "./exhibits";
import { ExhibitDetails } from "./exhibit-details";


const moveQuery = "(min-width: 768px)";
const arrowOffsets: Record<string, readonly [number, number]> = {
  ArrowLeft: [-8, 0],
  ArrowRight: [8, 0],
  ArrowUp: [0, -8],
  ArrowDown: [0, 8],
};

function subscribeToWidth(onChange: () => void) {
  const query = window.matchMedia(moveQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function canMoveWindow() {
  return window.matchMedia(moveQuery).matches;
}

export function ExhibitDialog({ exhibit, onDismiss, onExplore }: {
  exhibit: Exhibit;
  onDismiss: () => void;
  onExplore: (exhibit: Exhibit) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const offset = useRef({ x: 0, y: 0 });
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const backdropPress = useRef(false);
  const movable = useSyncExternalStore(subscribeToWidth, canMoveWindow, () => false);

  // Title-bar pointer capture and viewport clamping adapted from
  // 21st.dev Floating Panel (component 38475).
  function moveWindow(dx: number, dy: number) {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;

    const current = offset.current;
    const bounds = dialog.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const x = canMoveWindow()
      ? current.x + Math.max(-bounds.left, Math.min(dx, width - bounds.right))
      : 0;
    const y = canMoveWindow()
      ? current.y + Math.max(-bounds.top, Math.min(dy, height - bounds.bottom))
      : 0;

    offset.current = { x, y };
    dialog.style.translate = `${x}px ${y}px`;
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    offset.current = { x: 0, y: 0 };
    drag.current = null;
    backdropPress.current = false;
    dialog.style.removeProperty("translate");
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });

    function clampPosition() {
      if (!canMoveWindow()) drag.current = null;
      moveWindow(0, 0);
    }

    const observer = new ResizeObserver(clampPosition);
    observer.observe(dialog);
    window.addEventListener("resize", clampPosition);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", clampPosition);
      dialog.close();
    };
  }, [exhibit.id]);

  return (
    <dialog ref={dialogRef} aria-labelledby="modalTitle" onCancel={onDismiss}
    onPointerDown={(event) => { backdropPress.current = event.target === event.currentTarget; }}
    onPointerMove={(event) => {
      const active = drag.current;
      if (!active || active.id !== event.pointerId) return;
      moveWindow(event.clientX - active.x, event.clientY - active.y);
      active.x = event.clientX;
      active.y = event.clientY;
    }}
    onPointerUp={(event) => {
      if (drag.current?.id === event.pointerId) drag.current = null;
    }}
    onPointerCancel={(event) => {
      if (drag.current?.id === event.pointerId) drag.current = null;
    }}
    onClick={(event) => {
      if (backdropPress.current && event.target === event.currentTarget) onDismiss();
      backdropPress.current = false;
    }}
    className="museum-dialog fixed inset-0 m-auto w-[calc(100%-1.5rem)] md:w-[calc(100%-3rem)] max-w-4xl max-h-[92dvh] bg-transparent p-0 overflow-visible">
    <div className="museum-dialog-frame relative w-full max-h-[92dvh] win98-box p-1 flex flex-col shadow-[8px_8px_0px_rgba(0,0,0,0.6)]">
      <div className="bg-gradient-to-r from-win-title-blue via-win-title-cyan to-win-title-blue px-2.5 py-1.5 flex shrink-0 items-center justify-between text-white select-none md:cursor-grab md:touch-none md:active:cursor-grabbing"
        onPointerDown={(event) => {
          if (!movable || !event.isPrimary || event.button !== 0 ||
            (event.target as Element).closest("button")) return;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onLostPointerCapture={(event) => {
          if (drag.current?.id === event.pointerId) drag.current = null;
        }}>
        <div className="flex min-w-0 flex-1 items-center gap-2 truncate focus-visible:outline-2 focus-visible:outline-cyber-yellow"
          role={movable ? "group" : undefined}
          tabIndex={movable ? 0 : undefined}
          aria-label={movable ? "Move exhibit window with the arrow keys" : undefined}
          onKeyDown={(event) => {
            const direction = Object.hasOwn(arrowOffsets, event.key) ? arrowOffsets[event.key] : undefined;
            if (!movable || !direction) return;
            event.preventDefault();
            moveWindow(...direction);
          }}>
          <span className="material-symbols-outlined text-[16px] text-cyber-yellow">memory</span>
          <span className="px-1.5 py-0.2 bg-white text-black font-mono-retro text-[10px] font-bold" id="modalAccessionBadge">{exhibit.accession}</span>
          <span className="font-tech text-xs tracking-wider uppercase font-bold truncate" id="modalCategoryBadge">{exhibit.detailCategory}</span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button ref={closeRef} className="win98-btn w-6 h-5 flex items-center justify-center text-black text-xs font-bold font-mono hover:bg-red-500 hover:text-white md:cursor-pointer" type="button" onClick={onDismiss} aria-label="Close exhibit" title="Close Window (Esc)">✕</button>
        </div>
      </div>
      <div className="p-4 md:p-6 bg-[#f7f5f9] overflow-y-auto flex flex-col gap-6 min-h-0">
        <ExhibitDetails exhibit={exhibit} onExplore={onExplore} />
      </div>
    <div className="bg-[#dedae3] px-3 py-1 border-t border-[#b8b3c2] flex flex-wrap shrink-0 items-center justify-between gap-x-2 text-[11px] font-mono-retro text-gray-600">
      <span className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-cyber-green"></span>
        <span>EXHIBIT DETAILS</span>
      </span>
      <span>PRESS ESC TO CLOSE WINDOW</span>
    </div>
    </div>
    </dialog>
  );
}
