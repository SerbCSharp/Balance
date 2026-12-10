export function makeModalDraggable(modalEl, handleEl) {
  let dragging = false;
  let pointerId = null;
  let offsetX = 0;
  let offsetY = 0;

  const clampPosition = (left, top) => {
    const maxLeft = Math.max(8, window.innerWidth - modalEl.offsetWidth - 8);
    const maxTop = Math.max(8, window.innerHeight - 48);
    return {
      left: Math.min(maxLeft, Math.max(8, left)),
      top: Math.min(maxTop, Math.max(8, top)),
    };
  };

  handleEl.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;

    const rect = modalEl.getBoundingClientRect();
    modalEl.style.transform = "none";
    modalEl.style.right = "auto";
    modalEl.style.bottom = "auto";
    modalEl.style.left = `${rect.left}px`;
    modalEl.style.top = `${rect.top}px`;

    dragging = true;
    pointerId = e.pointerId;
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    handleEl.setPointerCapture(pointerId);
    modalEl.classList.add("is-dragging");
  });

  handleEl.addEventListener("pointermove", (e) => {
    if (!dragging || e.pointerId !== pointerId) return;
    const pos = clampPosition(e.clientX - offsetX, e.clientY - offsetY);
    modalEl.style.left = `${pos.left}px`;
    modalEl.style.top = `${pos.top}px`;
  });

  const stopDrag = (e) => {
    if (!dragging || e.pointerId !== pointerId) return;
    dragging = false;
    if (handleEl.hasPointerCapture(pointerId)) {
      handleEl.releasePointerCapture(pointerId);
    }
    pointerId = null;
    modalEl.classList.remove("is-dragging");
  };

  handleEl.addEventListener("pointerup", stopDrag);
  handleEl.addEventListener("pointercancel", stopDrag);

  window.addEventListener("resize", () => {
    if (modalEl.style.transform !== "none") return;
    const left = parseFloat(modalEl.style.left);
    const top = parseFloat(modalEl.style.top);
    if (Number.isNaN(left) || Number.isNaN(top)) return;
    const pos = clampPosition(left, top);
    modalEl.style.left = `${pos.left}px`;
    modalEl.style.top = `${pos.top}px`;
  });
}
