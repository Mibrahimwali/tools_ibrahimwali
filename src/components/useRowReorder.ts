import {
  useEffect,
  useRef,
  useState,
  type DragEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { moveTaxRow } from "../lib/invoice";

export function useRowReorder<T extends { id: string }>(
  setRows: (updater: (rows: T[]) => T[]) => void,
) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropId, setDropId] = useState<string | null>(null);
  const dragId = useRef<string | null>(null);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const dragActive = useRef(false);
  const moveRef = useRef<(fromId: string, toId: string) => void>(() => {});

  function move(fromId: string, toId: string) {
    if (fromId === toId) return;
    setRows((rows) => {
      const from = rows.findIndex((row) => row.id === fromId);
      const to = rows.findIndex((row) => row.id === toId);
      return moveTaxRow(rows, from, to);
    });
  }
  moveRef.current = move;

  function moveBy(id: string, delta: number) {
    setRows((rows) => {
      const from = rows.findIndex((row) => row.id === id);
      return moveTaxRow(rows, from, from + delta);
    });
  }

  function rowIdFromPoint(x: number, y: number) {
    const node = document.elementFromPoint(x, y);
    return node?.closest<HTMLElement>("[data-row-id]")?.dataset.rowId ?? null;
  }

  function endDrag() {
    dragId.current = null;
    dragStart.current = null;
    dragActive.current = false;
    setDraggingId(null);
    setDropId(null);
  }

  useEffect(() => {
    function onPointerMove(event: globalThis.PointerEvent) {
      if (!dragId.current || !dragStart.current) return;
      const dx = event.clientX - dragStart.current.x;
      const dy = event.clientY - dragStart.current.y;
      if (!dragActive.current && dx * dx + dy * dy < 36) return;
      dragActive.current = true;
      setDraggingId(dragId.current);
      if (event.clientY < 56) window.scrollBy(0, -18);
      else if (event.clientY > window.innerHeight - 56) window.scrollBy(0, 18);
      const targetId = rowIdFromPoint(event.clientX, event.clientY);
      setDropId(targetId);
      if (targetId) moveRef.current(dragId.current, targetId);
    }
    function onPointerUp(event: globalThis.PointerEvent) {
      if (!dragId.current) return;
      if (dragActive.current) {
        const targetId = rowIdFromPoint(event.clientX, event.clientY);
        if (targetId) moveRef.current(dragId.current, targetId);
      }
      endDrag();
    }
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return {
    draggingId,
    dropId,
    startDrag(event: PointerEvent<HTMLButtonElement>, id: string) {
      if (event.button !== 0) return;
      dragId.current = id;
      dragStart.current = { x: event.clientX, y: event.clientY };
      dragActive.current = false;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Window listeners still complete the drag.
      }
    },
    onHtmlDragStart(event: DragEvent<HTMLButtonElement>, id: string) {
      dragId.current = id;
      dragActive.current = true;
      setDraggingId(id);
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", id);
    },
    onHtmlDragOver(event: DragEvent<HTMLElement>, id: string) {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      setDropId(id);
      if (dragId.current) move(dragId.current, id);
    },
    onHtmlDrop(event: DragEvent<HTMLElement>, id: string) {
      event.preventDefault();
      const fromId = event.dataTransfer.getData("text/plain") || dragId.current;
      if (fromId) move(fromId, id);
      endDrag();
    },
    endDrag,
    onHandleKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string) {
      if (event.key === "ArrowUp") {
        event.preventDefault();
        moveBy(id, -1);
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveBy(id, 1);
      }
    },
  };
}
