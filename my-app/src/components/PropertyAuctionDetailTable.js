import React from 'react';

// --- STYLES PHỤ (Lấy từ AuctionTable) ---
const tdStyle = { padding: '15px 10px', whiteSpace: 'nowrap', borderBottom: '1px solid rgba(255,255,255,0.08)' };
const thStyle = { padding: '12px 10px', textAlign: 'left', borderBottom: '2px solid #7c5cff', fontWeight: 700, color: '#9fb4df', whiteSpace: 'nowrap', };
const assetTitleStyle = { fontWeight: 600, fontSize: 15, color: '#e6eefc', };
const priceChangeStyle = (change) => ({ color: change.includes('+') ? '#4caf50' : '#ff6b81', fontWeight: 600, });
const statusStyle = (status) => ({ padding: '4px 10px', borderRadius: 4, fontSize: 12, fontWeight: 600, background: status === 'Rented' ? '#4a4087' : '#904040', color: status === 'Rented' ? '#ccc7ff' : '#ffc7c7', });

// --- MOCK CHART (Giữ nguyên) ---
const MiniChart = ({ data }) => {
    return (
        <div style={{ height: 40, width: 80, background: 'rgba(124, 92, 255, 0.2)', borderRadius: 4, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '70%', background: 'linear-gradient(to top, #7c5cff, #4ea8ff)', clipPath: 'polygon(0% 100%, 15% 50%, 30% 70%, 50% 30%, 70% 80%, 85% 60%, 100% 90%, 100% 100%)', }}></div>
        </div>
    );
};


export default function PropertyAuctionDetailTable({ property, onBack }) {
    
    // Đã loại bỏ logic của PropertyDetail cũ, chỉ giữ lại table
    if (!property) return null;

    const item = property;

    // --- Tên Cột MỚI cho Trang Chi Tiết Đấu Giá ---
    const DETAIL_COLUMNS = [
        { name: "Thời gian còn lại", key: "timeRemaining", width: "10%" },
        { name: "Giá thầu Hiện tại", key: "currentPrice", width: "10%" },
        { name: "Giá khởi điểm", key: "startingPrice", width: "10%" },
        { name: "Bước giá", key: "minimumBid", width: "10%" },
        { name: "Lịch sử Giá (30D)", key: "chart", width: "15%" },
        { name: "Tình trạng", key: "status", width: "10%" },
        { name: "Giá trị (Market Cap)", key: "marketCap", width: "15%" },
        { name: "Lợi suất (Yield)", key: "yieldValue", width: "10%" },
    ];

    // Thêm mock data cần thiết cho trang chi tiết
    item.timeRemaining = "00:58:30";
    item.currentPrice = item.priceValue;
    item.startingPrice = "$49.00";
    item.minimumBid = "+ $0.50";

    return (
        <div style={{ padding: '20px 0', color: '#e6eefc' }}>
            {/* Header và Nút Quay lại */}
            <div style={{ marginBottom: 20 }}>
                <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#a58aff', cursor: 'pointer', fontSize: 16, marginBottom: 10 }}>
                    &larr; Quay lại Danh sách Đấu giá
                </button>
                <h1 style={{ fontSize: 24, fontWeight: 700, color: '#fff' }}>{item.title}</h1>
                <div style={{ color: '#9aa6bf', fontSize: 16 }}>{item.location}</div>
            </div>

            {/* Khối chính (Chứa ảnh) - Giả định đã có bố cục ảnh của PropertyDetail */}
            <div style={{ marginBottom: 20, height: 200, background: `url(${item.img}) center / cover`, borderRadius: 8 }}>
                {/* Đây là nơi bạn sẽ đặt component Gallery/ImageDetail */}
                <div style={{ padding: 10, background: 'rgba(0,0,0,0.5)', color: '#fff', borderRadius: 8 }}>
                    [Image Gallery Placeholder]
                </div>
            </div>


            {/* BẢNG THÔNG SỐ ĐẤU GIÁ CỦA SẢN PHẨM NÀY */}
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.15)' }}>
                        {DETAIL_COLUMNS.map(col => (
                            <th key={col.key} style={{ ...thStyle, width: col.width }}>{col.name}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        {/* 1. Thời gian còn lại */}
                        <td style={{ ...tdStyle, color: '#ff6b81', fontWeight: 700, fontSize: 18 }}>{item.timeRemaining}</td>
                        {/* 2. Giá thầu Hiện tại */}
                        <td style={{ ...tdStyle, color: '#4ea8ff', fontWeight: 700, fontSize: 18 }}>{item.currentPrice}</td>
                        {/* 3. Giá khởi điểm */}
                        <td style={tdStyle}>{item.startingPrice}</td>
                        {/* 4. Bước giá */}
                        <td style={{ ...tdStyle, color: '#4caf50' }}>{item.minimumBid}</td>
                        {/* 5. Lịch sử Giá (Chart) */}
                        <td style={tdStyle}><MiniChart data={item.chartData} /></td>
                        {/* 6. Tình trạng */}
                        <td style={tdStyle}><span style={statusStyle(item.status)}>{item.status}</span></td>
                        {/* 7. Giá trị (Market Cap) */}
                        <td style={tdStyle}>{item.marketCap}</td>
                        {/* 8. Lợi suất (Yield) */}
                        <td style={tdStyle}>{item.yieldValue}</td>
                    </tr>
                </tbody>
            </table>
            
            {/* Khu vực Đặt giá */}
            <div style={{ marginTop: 20, padding: 15, background: 'rgba(255,255,255,0.05)', borderRadius: 8, display: 'flex', justifyContent: 'flex-end', gap: 15 }}>
                <input 
                    type="number" 
                    placeholder="Nhập giá thầu của bạn" 
                    style={{ padding: '10px 15px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 6, background: 'transparent', color: '#fff' }} 
                />
                <button style={{ padding: '10px 20px', background: '#7c5cff', border: 'none', color: '#fff', borderRadius: 6, cursor: 'pointer', fontWeight: 600 }}>
                    Đặt giá
                </button>
            </div>

            {/* Bảng Lịch sử Đấu giá (Bid History Leaderboard) có thể đặt ở đây */}
        </div>
    );
}