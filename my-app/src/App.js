// ...existing code...
import React, { useState, useMemo, useRef, useEffect } from "react";
import "./App.css";
import styles from "./styles";
import PropertyCard from "./components/PropertyCard";
import Pagination from "./components/Pagination";
import PropertyDetail from "./components/PropertyDetail";
import AuctionTable from "./components/AuctionTable";
import PropertyAuctionDetailTable from "./components/PropertyAuctionDetailTable";
// ...existing code...

const baseProps = [
  {
    id: "p1", title: "68 Madison Ave", location: "New York, NY", price: "$1,250,000", images: ["https://picsum.photos/seed/madison1/1200/800", "https://picsum.photos/seed/madison2/1200/800", "https://picsum.photos/seed/madison3/1200/800"]
  },
  {
    id: "p2", title: "2208 Murray Ave", location: "Atlanta, GA", price: "$480,000", images: ["https://picsum.photos/seed/murray1/1200/800", "https://picsum.photos/seed/murray2/1200/800"]
  },
  {
    id: "p3", title: "230 Seacrest Ln", location: "Miami, FL", price: "$2,100,000", images: ["https://picsum.photos/seed/seacrest1/1200/800", "https://picsum.photos/seed/seacrest2/1200/800", "https://picsum.photos/seed/seacrest3/1200/800"]
  },
  {
    id: "p4", title: "9 Country Club Ln", location: "Dallas, TX", price: "$760,000", images: ["https://picsum.photos/seed/country1/1200/800", "https://picsum.photos/seed/country2/1200/800"]
  },
  {
    id: "p5", title: "591 San Francisco St", location: "San Jose, CA", price: "$960,000", images: ["https://picsum.photos/seed/sf1/1200/800", "https://picsum.photos/seed/sf2/1200/800", "https://picsum.photos/seed/sf3/1200/800"]
  },
  {
    id: "p6", title: "3761 Jade Ave", location: "Orlando, FL", price: "$320,000", images: ["https://picsum.photos/seed/jade1/1200/800", "https://picsum.photos/seed/jade2/1200/800"]
  },
  {
    id: "p7", title: "14018 Arcadia Road NE", location: "Phoenix, AZ", price: "$410,000", images: ["https://picsum.photos/seed/arcadia1/1200/800", "https://picsum.photos/seed/arcadia2/1200/800"]
  },
  {
    id: "p8", title: "9501 E Hearn Rd", location: "Austin, TX", price: "$1,150,000", images: ["https://picsum.photos/seed/hearn1/1200/800", "https://picsum.photos/seed/hearn2/1200/800", "https://picsum.photos/seed/hearn3/1200/800"]
  },
  {
    id: "p9", title: "12 Ocean View Dr", location: "Santa Monica, CA", price: "$3,200,000", images: ["https://picsum.photos/seed/ocean1/1200/800", "https://picsum.photos/seed/ocean2/1200/800", "https://picsum.photos/seed/ocean3/1200/800"]
  },
  {
    id: "p10", title: "405 Pine St", location: "Seattle, WA", price: "$890,000", images: ["https://picsum.photos/seed/pine1/1200/800", "https://picsum.photos/seed/pine2/1200/800"]
  },
  {
    id: "p11", title: "88 Willow Lane", location: "Portland, OR", price: "$675,000", images: ["https://picsum.photos/seed/willow1/1200/800", "https://picsum.photos/seed/willow2/1200/800"]
  },
  {
    id: "p12", title: "17 Maple Court", location: "Burlington, VT", price: "$520,000", images: ["https://picsum.photos/seed/maple1/1200/800", "https://picsum.photos/seed/maple2/1200/800", "https://picsum.photos/seed/maple3/1200/800"]
  }
];

const properties = Array.from({ length: 30 }).map((_, i) => {
  const b = baseProps[i % baseProps.length];
  return {
    id: `p${i + 1}`,
    title: `${b.title} #${i + 1}`,
    location: b.location,
    price: b.price,
    images: b.images,
    img: (Array.isArray(b.images) && b.images[0]) ? b.images[0] : `https://picsum.photos/seed/p${i + 1}/800/600`,
    // THÊM CÁC TRƯỜNG MOCK DATA CHO AUCTIONTABLE
    priceValue: `$${(50 + Math.random() * 5).toFixed(2)}`,
    priceChange: `${(Math.random() * 4 * (Math.random() > 0.5 ? 1 : -1)).toFixed(2)}%`,
    opReserve: `$${Math.floor(Math.random() * 3000)}`,
    yieldValue: `${(Math.random() * 15).toFixed(2)}%`,
    capRate: `${(Math.random() * 10).toFixed(2)}%`,
    status: Math.random() > 0.5 ? 'Rented' : 'Vacant',
    marketCap: `$${Math.floor(Math.random() * 2000000)}`,
    tokensAvailable: `${Math.floor(Math.random() * 20000)} / ${(Math.random() * 100).toFixed(2)}%`,
    isFavorite: Math.random() > 0.7,
  };
});


function Header({ search, setSearch, onLoginClick, onSignupClick, onLogoClick, onAuctionClick }) {
  return (
    <header style={styles.header}>
      <div style={styles.headerInner}>
        <div
          style={{ ...styles.brand, cursor: "pointer" }}
          onClick={onLogoClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter") onLogoClick && onLogoClick(); }}
          aria-label="Go to listings"
        >
          <div style={styles.logoCircle}>B</div>
          <div style={{ marginLeft: 10 }}>
            <div style={styles.brandTitle}>BDS Market</div>
            <div style={styles.brandSubtitle}>Real estate listings</div>
          </div>
        </div>

        <nav style={styles.nav}>
          <button style={styles.navBtn} onClick={onAuctionClick}>Đấu giá</button> {/* <--- ĐÃ THÊM onClick */}
          <button style={styles.navBtn}>Ví</button>
          <button style={styles.navBtn}>Commercial</button>
        </nav>

        <div className="search" role="search" style={styles.search}>
          <form
            onSubmit={(e) => e.preventDefault()}
            style={{ display: "flex", gap: 8, alignItems: "center", width: "100%" }}
          >
            <div className="search-input-wrap" style={{ display: "flex", alignItems: "center", flex: 1 }}>
              <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#9fb4df" strokeWidth="2" style={{ marginLeft: 10 }}>
                <circle cx="11" cy="11" r="6"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>
              <input
                className="search-input"
                placeholder="Tìm theo địa chỉ hoặc tên dự án..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Tìm kiếm bất động sản"
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "rgba(255,255,255,0.95)",
                  padding: "10px 12px",
                  fontSize: 14,
                }}
              />
              {search && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearch("")}
                  aria-label="Xoá tìm kiếm"
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "rgba(255,255,255,0.6)",
                    padding: "6px 8px",
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
              )}
            </div>

            <button
              type="button"
              className="search-btn"
              onClick={() => {}}
              style={{
                background: "#4ea8ff",
                border: "none",
                color: "#04212a",
                padding: "8px 12px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Search
            </button>
          </form>
        </div>

        <div style={styles.actions}>
          <button
            className="btn-login"
            style={styles.loginBtn}
            aria-label="Đăng nhập"
            onClick={onLoginClick}
          >
            Đăng nhập
          </button>
          <button
            className="btn-signup"
            style={styles.signupBtn}
            aria-label="Đăng ký"
            onClick={onSignupClick}
          >
            Đăng ký
          </button>
        </div>
      </div>
    </header>
  );
}

// Modal component - Login
function LoginModal({ open, onClose, onSwitchToSignup }) {
  const emailRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => emailRef.current?.focus(), 60);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Đã submit đăng nhập (demo)");
    onClose();
  };

  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" role="dialog" aria-modal="true" aria-label="Đăng nhập" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Đóng">✕</button>
        <h3 className="modal-title">Đăng nhập</h3>
        <form className="modal-form" onSubmit={handleSubmit}>
          <input ref={emailRef} className="modal-input" placeholder="Email hoặc username" />
          <input type="password" className="modal-input" placeholder="Mật khẩu" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
            <button type="button" className="modal-switch-link" onClick={() => { onClose(); onSwitchToSignup(); }}>
              Chưa có tài khoản? Đăng ký
            </button>
            <div className="modal-actions">
              <button type="button" className="btn modal-cancel" onClick={onClose}>Huỷ</button>
              <button type="submit" className="btn modal-submit">Đăng nhập</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

// New: Signup modal
function SignupModal({ open, onClose, onSwitchToLogin }) {
  const nameRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => nameRef.current?.focus(), 60);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Đã tạo tài khoản (demo)");
    onClose();
  };

  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" role="dialog" aria-modal="true" aria-label="Đăng ký" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Đóng">✕</button>
        <h3 className="modal-title">Đăng ký</h3>
        <form className="modal-form" onSubmit={handleSubmit}>
          <input ref={nameRef} className="modal-input" placeholder="Họ và tên" />
          <input className="modal-input" placeholder="Email" />
          <input type="password" className="modal-input" placeholder="Mật khẩu" />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
            <button
              type="button"
              className="modal-switch-link"
              onClick={() => {
                onClose();
                onSwitchToLogin && onSwitchToLogin();
              }}
            >
              Đã có tài khoản? Đăng nhập
            </button>

            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn modal-cancel" onClick={onClose}>Huỷ</button>
              <button type="submit" className="btn modal-submit">Tạo tài khoản</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

// ...existing code...
export default function App() {
  const [query, setQuery] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null); // id ô đất đang xem chi tiết
  // favorites: lưu id các ô được yêu thích (persist vào localStorage)
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("favorites") || "[]"); } catch { return []; }
  });
  const [isAuctionMode, setIsAuctionMode] = useState(false);
  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem("favorites", JSON.stringify(next));
      return next;
    });
  };
  const itemsPerPage = 18;

  const mainRef = useRef(null);

  const handleLogoClick = () => {
    setQuery("");
    setLoginOpen(false);
    setSignupOpen(false);
    setSelectedId(null);
    setIsAuctionMode(false);
    setTimeout(() => mainRef.current?.scrollTo?.({ top: 0, behavior: "smooth" }), 50);
    window.location.reload();
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return properties;
    return properties.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
    );
  }, [query]);

  // reset to page 1 when filter changes
  useEffect(() => setCurrentPage(1), [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const start = (currentPage - 1) * itemsPerPage;
  const paged = filtered.slice(start, start + itemsPerPage);
  const selectedProperty = selectedId ? properties.find((x) => x.id === selectedId) : null;
  const openDetail = (id) => {
    setSelectedId(id);
    setTimeout(() => mainRef.current?.scrollTo?.({ top: 0, behavior: "smooth" }), 50);
  };

  const closeDetail = () => setSelectedId(null);
  return (
    <div style={styles.page}>
      <Header
        search={query}
        setSearch={setQuery}
        onLoginClick={() => setLoginOpen(true)}
        onSignupClick={() => setSignupOpen(true)}
        onLogoClick={handleLogoClick}
        onAuctionClick={() => {
            setIsAuctionMode(true);
            setSelectedId(null); 
            setCurrentPage(1);
            setTimeout(() => mainRef.current?.scrollTo?.({ top: 0, behavior: "smooth" }), 50);
        }}
      />

      <main style={styles.main} ref={mainRef}>
        {selectedProperty ? (
          <PropertyDetail property={selectedProperty} onBack={closeDetail} />
        ) : isAuctionMode ? (
            // HIỂN THỊ BẢNG ĐẤU GIÁ
          <AuctionTable 
                properties={filtered} 
                openDetail={openDetail}
                // TRUYỀN PROPS YÊU THÍCH MỚI
                onToggleFavorite={toggleFavorite} 
                favorites={favorites}
            />
        ) : (
          <>
            {/* pagination in the middle / top of listings */}
            <div style={{ display: "flex", justifyContent: "center", margin: "10px 0 18px" }}>
              <Pagination totalPages={totalPages} currentPage={currentPage} onChange={setCurrentPage} />
            </div>

            <div style={styles.grid}>
              {paged.map((p) => (
                <PropertyCard
                  key={p.id}
                  p={p}
                  onOpen={openDetail}
                  favorite={favorites.includes(p.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>

            {/* pagination at the end / bottom */}
            <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
              <Pagination totalPages={totalPages} currentPage={currentPage} onChange={setCurrentPage} />
            </div>
          </>
        )}
      </main>
      <div style={styles.fab}>💬</div>

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToSignup={() => setSignupOpen(true)}
      />
      <SignupModal
        open={signupOpen}
        onClose={() => setSignupOpen(false)}
        onSwitchToLogin={() => {
          setSignupOpen(false);
          setLoginOpen(true);
        }}
      />
    </div>
  );
}
