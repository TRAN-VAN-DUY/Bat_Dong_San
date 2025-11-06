import React, { useEffect, useState } from "react";

export default function PhotoGallery({ images = [], open = false, startIndex = 0, onClose = () => {}, onIndexChange }) {
  const imgs = Array.isArray(images) ? images : [];
  const [current, setCurrent] = useState(Math.max(0, Math.min(imgs.length - 1, startIndex || 0)));

  // keep current synced when parent changes startIndex or images
  useEffect(() => {
    setCurrent(Math.max(0, Math.min(imgs.length - 1, startIndex || 0)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startIndex, imgs.length]);

  // keyboard navigation & escape — hooks must run unconditionally (we guard inside)
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setCurrent((c) => Math.max(0, c - 1));
      if (e.key === "ArrowRight") setCurrent((c) => Math.min(imgs.length - 1, c + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, imgs.length, onClose]);

  // notify parent when current changes
  useEffect(() => {
    onIndexChange?.(current);
  }, [current, onIndexChange]);

  if (!open) return null;

  const styles = {
    overlay: {
      position: "fixed", inset: 0, background: "rgba(3,6,20,0.88)", zIndex: 120,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    },
    container: { maxWidth: "1100px", width: "100%", maxHeight: "92vh", display: "flex", flexDirection: "column", gap: 12 },
    topBar: { display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff" },
    main: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" },
    imgWrap: { maxHeight: "78vh", maxWidth: "100%", display: "flex", alignItems: "center", justifyContent: "center" },
    img: { maxWidth: "100%", maxHeight: "78vh", borderRadius: 8, objectFit: "contain" },
    navBtn: { position: "absolute", top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.45)", color: "#fff", border: "none", width: 44, height: 44, borderRadius: 999, cursor: "pointer" },
    leftBtn: { left: 8 }, rightBtn: { right: 8 },
    thumbs: { display: "flex", gap: 8, overflowX: "auto", paddingTop: 8 },
    thumb: (active) => ({ width: 84, height: 56, borderRadius: 6, objectFit: "cover", cursor: "pointer", border: active ? "2px solid #7c5cff" : "2px solid transparent", opacity: active ? 1 : 0.9 }),
    close: { background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", padding: "6px 10px", borderRadius: 8, cursor: "pointer" },
    counter: { color: "rgba(255,255,255,0.8)", fontSize: 13 },
  };

  return (
    <div style={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={styles.container} onClick={(e) => e.stopPropagation()}>
        <div style={styles.topBar}>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <button style={styles.close} onClick={onClose}>✕ Close</button>
          </div>
          <div style={styles.counter}>{current + 1}/{imgs.length}</div>
        </div>

        <div style={styles.main}>
          <button style={{ ...styles.navBtn, ...styles.leftBtn }} onClick={() => setCurrent((c) => Math.max(0, c - 1))}>‹</button>

          <div style={styles.imgWrap}>
            {imgs[current] ? <img src={imgs[current]} alt={`photo-${current}`} style={styles.img} /> : <div style={{ color: "#fff" }}>Không có ảnh</div>}
          </div>

          <button style={{ ...styles.navBtn, ...styles.rightBtn }} onClick={() => setCurrent((c) => Math.min(imgs.length - 1, c + 1))}>›</button>
        </div>

        <div style={styles.thumbs}>
          {imgs.map((u, i) => (
            <img
              key={i}
              src={u}
              alt={`thumb-${i}`}
              style={styles.thumb(i === current)}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}