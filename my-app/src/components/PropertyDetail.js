import React, { useState } from "react";
import PriceChart from "./PriceChart";
import PhotoGallery from "./PhotoGallery";

// --- Component phụ: Hiển thị nội dung tab Financials ---
const FinancialsContent = ({ property }) => {
    const financials = {
        totalInvestmentValue: property.totalInvestmentValue || '$3,795,700',
        underlyingAssetPrice: property.underlyingAssetPrice || '$3,793,150',
        closingCosts: property.closingCosts || '$2,000',
        upfrontDAOLFees: property.upfrontDAOLFees || '$550',
        operatingReserve: property.operatingReserve || '$288.38 / $0',
        projectedAnnualReturn: property.projectedAnnualReturn || '6.33%',
        projectedRentalYield: property.projectedRentalYield || '5.63%',
        projectedAppreciation: property.projectedAppreciation || '0.70%',
    };

    const rowStyle = {
        display: "flex",
        justifyContent: "space-between",
        padding: "12px 0",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        fontSize: 15,
    };
    const valueStyle = { fontWeight: 600, color: "#fff" };
    const labelStyle = { color: "#9aa6bf" };
    const headerStyle = { fontSize: 18, fontWeight: 700, margin: "20px 0 10px 0" };
    const highlightValueStyle = { ...valueStyle, fontSize: 22, color: '#a58aff' };

    return (
        <div style={{ padding: "10px 0" }}>
            <div style={{ ...rowStyle, borderBottom: "none" }}>
                <div style={headerStyle}>Total Investment Value</div>
                <div style={highlightValueStyle}>{financials.totalInvestmentValue}</div>
            </div>
            <div style={{ paddingLeft: 10 }}>
                <div style={rowStyle}><div style={labelStyle}>Underlying asset price</div><div style={valueStyle}>{financials.underlyingAssetPrice}</div></div>
                <div style={rowStyle}><div style={labelStyle}>Closing costs (includes inspection & appraisal costs)</div><div style={valueStyle}>{financials.closingCosts}</div></div>
                <div style={rowStyle}><div style={labelStyle}>Upfront DAO LLC fees:</div><div style={valueStyle}>{financials.upfrontDAOLFees}</div></div>
                <div style={rowStyle}><div style={labelStyle}>Operating reserve (0%)</div><div style={valueStyle}>{financials.operatingReserve}</div></div>
            </div>
            <div style={headerStyle}>Projected Annual Return</div>
            <div style={{ ...rowStyle, borderBottom: "none" }}><div style={valueStyle}>{financials.projectedAnnualReturn}</div></div>
            <div style={{ paddingLeft: 10 }}>
                <div style={rowStyle}><div style={labelStyle}>Projected Rental Yield</div><div style={valueStyle}>{financials.projectedRentalYield}</div></div>
                <div style={rowStyle}><div style={labelStyle}>Projected Appreciation</div><div style={valueStyle}>{financials.projectedAppreciation}</div></div>
                <div style={rowStyle}><div style={labelStyle}>Rental Yield</div><div style={valueStyle}>{financials.projectedRentalYield}</div></div>
            </div>
        </div>
    );
};

// --- Component phụ: Hiển thị nội dung tab Details ---
const DetailsContent = ({ property }) => {
    const detailStyle = { fontSize: 15, lineHeight: 1.6, color: "#e6eefc" };
    const headerStyle = { fontSize: 20, fontWeight: 700, margin: "20px 0 10px 0", color: "#fff" };
    const boldTextStyle = { color: '#a58aff', fontWeight: 600 }; 

    return (
        <div style={{ padding: "10px 0" }}>
            <h3 style={headerStyle}>About the Property</h3>
            <p style={detailStyle}>
                <span style={boldTextStyle}>Pawsome Dog Lounge</span>: A Retail Use Property
            </p>
            <h3 style={headerStyle}>Offering Details</h3>
            <p style={detailStyle}>
                <span style={{ fontWeight: 600 }}>Chris R.</span> transferred his property's deed to a new LLC and is selling a portion of the LLC on the Lofty Marketplace. This property is the only asset owned by the LLC.
            </p>
        </div>
    );
};
// --------------------------------------------------------------------------

// --- Component MỚI: Xử lý bố cục ảnh tĩnh theo Grid ---
const PropertyImageGallery = ({ imgs, onOpenGallery }) => {
    
    // Nút View all photos
    const viewAllButton = (
        <button
            onClick={() => onOpenGallery(0)}
            style={{
                position: "absolute",
                right: 12,
                bottom: 12,
                background: "rgba(255,255,255,0.9)",
                color: "#0b1730",
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid rgba(0,0,0,0.1)",
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                fontWeight: 600,
                zIndex: 10,
            }}
        >
            <span style={{ marginRight: 5 }}>🖼️</span> View all photos
        </button>
    );

    // Bố cục Grid dựa trên số lượng ảnh
    return (
        <div style={{ 
            display: "grid", 
            // 1 ảnh: 1fr | 2 ảnh: 1fr 1fr | 3+ ảnh: 2fr 1fr (1 lớn, 2 nhỏ)
            gridTemplateColumns: imgs.length === 1 ? "1fr" : (imgs.length === 2 ? "1fr 1fr" : "2fr 1fr"), 
            gap: 12, 
            marginBottom: 24, 
            height: imgs.length >= 1 ? 400 : 'auto', 
            position: 'relative', 
            borderRadius: 12,
            overflow: 'hidden', 
        }}>
            {/* Ảnh lớn đầu tiên hoặc ảnh duy nhất (Index 0) */}
            {imgs[0] && (
                <div
                    onClick={() => onOpenGallery(0)}
                    role="button"
                    tabIndex={0}
                    style={{
                        backgroundImage: `url(${imgs[0]})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        cursor: "pointer",
                        height: '100%',
                        // Đảm bảo ảnh chiếm đúng vị trí: toàn bộ nếu 1 ảnh, cột 1 nếu 2/3+ ảnh
                        gridColumn: imgs.length === 1 ? '1 / -1' : '1 / 2', 
                        borderRadius: 12, 
                    }}
                />
            )}

            {/* Các ảnh nhỏ hơn (Chỉ hiển thị nếu có từ 2 ảnh trở lên) */}
            {imgs.length >= 2 && (
                <div style={{ 
                    display: "grid", 
                    gridTemplateRows: imgs.length >= 3 ? "1fr 1fr" : "1fr", // 3+ ảnh chia 2 hàng, 2 ảnh 1 hàng
                    gap: 12, 
                    height: '100%', 
                    gridColumn: '2 / 3', // Luôn ở cột thứ 2 (phải)
                }}>
                    {/* Ảnh 1 (Index 1) */}
                    {imgs[1] && (
                        <div
                            onClick={() => onOpenGallery(1)}
                            role="button"
                            tabIndex={0}
                            style={{ backgroundImage: `url(${imgs[1]})`, backgroundSize: "cover", backgroundPosition: "center", cursor: "pointer", borderRadius: 12, height: '100%' }}
                        />
                    )}
                    {/* Ảnh 2 (Index 2 - chỉ hiện khi có 3+ ảnh) */}
                    {imgs[2] && ( 
                        <div
                            onClick={() => onOpenGallery(2)}
                            role="button"
                            tabIndex={0}
                            style={{ backgroundImage: `url(${imgs[2]})`, backgroundSize: "cover", backgroundPosition: "center", cursor: "pointer", borderRadius: 12, height: '100%' }}
                        />
                    )}
                </div>
            )}
            
            {imgs.length > 0 && viewAllButton}
        </div>
    );
};
// --------------------------------------------------------------------------


export default function PropertyDetail({ property, onBack }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('Details'); 
  const [activeChartTab, setActiveChartTab] = useState('Price'); 
  const [activeTimeRange, setActiveTimeRange] = useState('30D'); 
  // Loại bỏ activeImageIndex vì không dùng Carousel/Slider

  const TABS = ['Details', 'Financials', 'Order book', 'Documents', 'Market'];
  const TIME_RANGES = ['1D', '7D', '30D', '90D', '1Y', 'All'];

  if (!property) return null;

  const imgs = Array.isArray(property.images) && property.images.length ? property.images : [property.img].filter(Boolean);

    // Hàm mở Lightbox (Gallery đầy đủ)
    const handleOpenGallery = (index) => {
        setGalleryIndex(index);
        setGalleryOpen(true);
    };

    // --- STYLES ---
    const sidebarStyle = { position: 'sticky', top: 20, width: 320, padding: 20, background: '#1c2230', borderRadius: 12, boxShadow: "0 8px 20px rgba(0,0,0,0.3)", color: "#fff", marginLeft: 24, };
    const infoRowStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", };
    const labelStyle = { fontSize: 14, color: "#9aa6bf" };
    const highlightValueStyle = { fontSize: 26, fontWeight: "bold", color: '#a58aff' };
    const smallValueStyle = { fontSize: 18, fontWeight: 600, color: '#fff' };

    const tabStyle = (tab) => ({
        color: tab === activeTab ? "#a9b8e6" : "rgba(255,255,255,0.6)", borderBottom: tab === activeTab ? "2px solid #7c5cff" : "2px solid transparent", paddingBottom: 8, cursor: 'pointer', fontWeight: tab === activeTab ? 600 : 400, transition: 'all 0.2s',
    });
    const chartTabStyle = (tab) => ({
        padding: '0 8px 4px 0', marginRight: 10, cursor: 'pointer', fontWeight: tab === activeChartTab ? 600 : 400, color: tab === activeChartTab ? '#fff' : '#9aa6bf', borderBottom: tab === activeChartTab ? '2px solid #7c5cff' : 'none',
    });
    const timeRangeStyle = (range) => ({
        padding: '4px 10px', marginRight: 8, borderRadius: 4, fontSize: 13, cursor: 'pointer', background: range === activeTimeRange ? '#7c5cff' : 'transparent', color: range === activeTimeRange ? '#fff' : '#9aa6bf', border: range === activeTimeRange ? '1px solid #7c5cff' : '1px solid rgba(255,255,255,0.1)',
    });

    const renderTabContent = () => {
        switch (activeTab) {
            case 'Details': return <DetailsContent property={property} />;
            case 'Financials': return <FinancialsContent property={property} />;
            default: return <div style={{ minHeight: 200, padding: 20, color: '#9aa6bf' }}>Content for {activeTab} tab is not available yet.</div>;
        }
    };

    // --- RENDER ---
  return (
    <div style={{ color: "#e6eefc" }}>
        {/* Header/Title */}
        <div style={{ marginBottom: 10 }}>
            <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#a58aff', cursor: 'pointer', fontSize: 16, marginBottom: 10 }}>&larr; Back to Listings</button>
            <h1 style={{ fontSize: 32, fontWeight: 700, color: '#fff' }}>{property.title || 'Pawsome Dog Lounge'}</h1>
            <div style={{ color: '#9aa6bf', fontSize: 18 }}>{property.address || '2820 Rucker Ave, Everett, WA 98201'}</div>
        </div>

        {/* --- KHU VỰC ẢNH (Sử dụng Gallery tĩnh) --- */}
        <PropertyImageGallery
            imgs={imgs}
            onOpenGallery={handleOpenGallery}
        />
        {/* --- KẾT THÚC KHU VỰC ẢNH --- */}


        <div style={{ display: "flex", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>

                {/* --- KHU VỰC CHART/BIỂU ĐỒ --- */}
                <div style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 5 }}>
                        <div style={chartTabStyle('Price')} onClick={() => setActiveChartTab('Price')}>Price</div>
                        <div style={chartTabStyle('Yield')} onClick={() => setActiveChartTab('Yield')}>Yield</div>
                    </div>
                    <div style={{ display: 'flex', marginTop: 10 }}>
                        {TIME_RANGES.map(range => (
                            <div key={range} style={timeRangeStyle(range)} onClick={() => setActiveTimeRange(range)}>{range}</div>
                        ))}
                    </div>
                </div>
                
                <PriceChart 
                    labels={["Oct 5, 2025", "Oct 15, 2025", "Oct 27, 2025"]}
                    values={activeChartTab === 'Price' ? [49.5, 49.5, 49.5] : [5.63, 5.63, 5.63]}
                />
                {/* --- KẾT THÚC KHU VỰC CHART/BIỂU ĐỒ --- */}

                {/* Tabs Details/Financials */}
                <div style={{ marginTop: 24, borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 12 }}>
                    <div style={{ display: "flex", gap: 24 }}>
                        {TABS.map(tab => (
                            <div key={tab} style={tabStyle(tab)} onClick={() => setActiveTab(tab)}>{tab}</div>
                        ))}
                    </div>
                </div>
                {/* Icon Cards */}
                <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
                    <div style={{ background: "rgba(255,255,255,0.02)", padding: 12, borderRadius: 10, minWidth: 100, textAlign: "center" }}>
                        <div style={{ fontWeight: 700 }}>{property.sqft || '19166 sqft'}</div><div style={{ color: "rgba(255,255,255,0.65)", marginTop: 6 }}>Area</div>
                    </div>
                    <div style={{ background: "rgba(255,255,255,0.02)", padding: 12, borderRadius: 10, minWidth: 100, textAlign: "center" }}>
                        <div style={{ fontWeight: 700 }}>{property.type || 'Commercial'}</div><div style={{ color: "rgba(255,255,255,0.65)", marginTop: 6 }}>Type</div>
                    </div>
                </div>
                {renderTabContent()}
            </div>
            
            {/* Sidebar */}
            <div style={sidebarStyle}>
                <div style={infoRowStyle}><span style={labelStyle}>Starting Price</span><span style={highlightValueStyle}>{property.startingPrice || '$50.00'}</span></div>
                <div style={infoRowStyle}><span style={labelStyle}>Projected Annual Return</span><span style={smallValueStyle}>{property.projectedAnnualReturn || '6.33%'}</span></div>
                <div style={{ ...infoRowStyle, borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: 15, paddingBottom: 15 }}><span style={labelStyle}>Rental Yield</span><span style={smallValueStyle}>{property.rentalYield || '5.63%'}</span></div>
                <div style={{ display: "flex", gap: 10 }}>
                    <button style={{ flex: 1, padding: "12px 15px", borderRadius: 8, border: "none", background: "#7c5cff", color: "#fff", cursor: "pointer", fontWeight: "bold" }} onClick={() => {/* handle Buy */}}>Buy</button>
                    <button style={{ flex: 1, padding: "12px 15px", borderRadius: 8, border: "2px solid #7c5cff", background: "transparent", color: "#7c5cff", cursor: "pointer", fontWeight: "bold" }} onClick={() => {/* handle Sell */}}>Sell</button>
                </div>
            </div>
        </div>

      <PhotoGallery
        images={imgs}
        open={galleryOpen}
        startIndex={galleryIndex}
        onClose={() => setGalleryOpen(false)}
        onIndexChange={(i) => { setGalleryIndex(i); }}
      />
    </div>
  );
}