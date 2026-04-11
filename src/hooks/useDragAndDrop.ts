import { use, useCallback, useState } from "react";

export function useDragAndDrop(
  onReorder: (fromIndex: number, toIndex: number) => void,
) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = useCallback((e: React.DragEvent, index: number) => {
    setIsDragging(true);
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  }, []);

  const handleDragOver = useCallback(
    (e: React.DragEvent, index: number) => {
      e.preventDefault();

      if (draggedIndex === null || draggedIndex === index) return;

      if (dragOverIndex !== index) {
        setDragOverIndex(index);
        onReorder(draggedIndex, index);
      }
    },
    [draggedIndex, dragOverIndex, onReorder],
  );

  const handleDrop = useCallback(() => {
    setIsDragging(false);
    setDraggedIndex(null);
    setDragOverIndex(null);
  }, []);

  const handleDragEnd = handleDrop;

  return {
    isDragging,
    draggedIndex,
    dragOverIndex,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDrop,
  };
}
