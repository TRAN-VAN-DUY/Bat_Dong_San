import React, { useState } from "react";
import styles from "../styles";

// ...existing code...
export default function PropertyCard({ p, onOpen, favorite = false, onToggleFavorite }) {
  const imgs = Array.isArray(p.images) && p.images.length ? p.images : [p.img].filter(Boolean);
  const [idx, setIdx] = useState(0);

  const prev = (e) => { e.stopPropagation(); setIdx((i) => (i - 1 + imgs.length) % imgs.length); };
  const next = (e) => { e.stopPropagation(); setIdx((i) => (i + 1) % imgs.length); };
  const goTo = (i, e) => { e?.stopPropagation(); setIdx(i); };

  // styles cụ thể cho giao diện ảnh/arrows/dots/heart
  const imgWrapStyle = {
    ...styles.cardImage,
    backgroundImage: `url(${imgs[idx]})`,
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    borderRadius: 12,
  };

  const sideBtn = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: 44,
    height: 44,
    borderRadius: 999,
    border: "none",
    background: "rgba(2,6,23,0.5)",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 6px 18px rgba(2,6,23,0.45)",
  };

  const dotsWrap = {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    bottom: 10,
    display: "flex",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  };

  const dot = (active) => ({
    width: active ? 10 : 8,
    height: active ? 10 : 8,
    borderRadius: 999,
    background: active ? "#fff" : "rgba(255,255,255,0.35)",
    opacity: active ? 1 : 0.9,
    cursor: "pointer",
    border: active ? "2px solid rgba(124,92,255,0.9)" : "none",
  });

  const heartBtn = {
    position: "absolute",
    right: 12,
    top: 12,
    width: 46,
    height: 46,
    borderRadius: 999,
    border: favorite ? "none" : "2px solid rgba(255,255,255,0.85)",
    background: favorite ? "#ff6b81" : "transparent",
    color: favorite ? "#fff" : "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: favorite ? "0 8px 20px rgba(255,107,129,0.18)" : "0 6px 14px rgba(0,0,0,0.35)",
    fontSize: 18,
    lineHeight: 1,
  };

  return (
    <div
      style={styles.card}
      className="property-card"
      onClick={() => onOpen && onOpen(p.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") onOpen && onOpen(p.id); }}
    >
      <div style={imgWrapStyle} className="property-image">
        <div style={styles.badge}>Đang đấu giá</div>

        {/* heart (lớn, rỗng khi chưa like) */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavorite && onToggleFavorite(p.id); }}
          aria-label="Yêu thích"
          title={favorite ? "Bỏ yêu thích" : "Yêu thích"}
          style={heartBtn}
        >
          {favorite ? "♥" : "♡"}
        </button>

        {/* side arrows (2 bên, vertically centered) */}
        {imgs.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Ảnh trước"
              style={{ ...sideBtn, left: 8 }}
            >
              ‹
            </button>
            <button
              onClick={next}
              aria-label="Ảnh sau"
              style={{ ...sideBtn, right: 8 }}
            >
              ›
            </button>

            {/* indicator dots centered below */}
            <div style={dotsWrap} onClick={(e) => e.stopPropagation()}>
              {imgs.map((_, i) => (
                <div
                  key={i}
                  onClick={(e) => goTo(i, e)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter") goTo(i, e); }}
                  style={dot(i === idx)}
                />
              ))}
            </div>


          </>
        )}

        <div style={styles.priceTag} className="priceTag">{p.price}</div>
      </div>

      <div style={styles.cardBody}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={styles.cardTitle}>{p.title}</div>
            <div style={styles.cardLocation}>{p.location}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={styles.smallMeta}>3.7% Yield</div>
            <div style={styles.smallMeta}>10.2% Projected Return</div>
          </div>
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <button
            style={styles.viewBtn}
            className="btn"
            onClick={(e) => { e.stopPropagation(); onOpen && onOpen(p.id); }}
          >
            Xem chi tiết
          </button>
          <button
            style={styles.contactBtn}
            className="btn primary"
            onClick={(e) => { e.stopPropagation(); /* handle bid action */ }}
          >
            Đấu giá
          </button>
        </div>
      </div>
    </div>
  );
}
// ...existing code...