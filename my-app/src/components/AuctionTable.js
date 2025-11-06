// components/AuctionTable.js

import React from 'react';
const MiniChart = ({ data }) => {
    // Dữ liệu mock: [20, 50, 40, 60, 30, 70, 50] -> Chuyển thành tỷ lệ phần trăm CSS
    // Dùng clip-path hoặc gradient phức tạp để mô phỏng hình dạng sóng
    // Để đơn giản hóa, ta sử dụng màu tím mờ. 
    
    // Lưu ý: Nếu muốn có hình dạng chính xác, bạn cần thư viện biểu đồ.
    return (
        <div 
            style={{ 
                height: 40, 
                width: 80, 
                background: 'rgba(124, 92, 255, 0.2)', // Nền tím mờ
                borderRadius: 4, 
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Thanh màu tím mô phỏng đường biểu đồ */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '70%', // Giả định mức trung bình của sóng
                background: 'linear-gradient(to top, #7c5cff, #4ea8ff)',
                // SỬ DỤNG CLIP-PATH ĐỂ MÔ PHỎNG HÌNH DẠNG SÓNG
                // Đây là một mẫu clip-path thủ công đơn giản:
                clipPath: 'polygon(0% 100%, 15% 50%, 30% 70%, 50% 30%, 70% 80%, 85% 60%, 100% 90%, 100% 100%)',
            }}></div>
        </div>
    );
};

const heartBtnStyle = (isFavorite) => ({
    width: 30, // Nhỏ hơn so với card (46px) để phù hợp với bảng
    height: 30,
    borderRadius: 999,
    border: isFavorite ? "none" : "2px solid rgba(255,255,255,0.2)", // Viền mờ hơn
    background: isFavorite ? "#ff6b81" : "transparent",
    color: isFavorite ? "#fff" : "#ff6b81", // Màu tim luôn là hồng/trắng
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "none",
    fontSize: 16,
    lineHeight: 1,
    transition: 'all 0.2s',
});

// --- COMPONENT AUCTION TABLE MỚI ---
export default function AuctionTable({ properties, openDetail, onToggleFavorite, favorites }) {
    
    // Dữ liệu mock (sử dụng properties đã được thêm mock data trong App.js)
    const tableData = properties;

    const tableStyles = {
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: 14,
        color: '#e6eefc',
    };

    const thStyle = {
        padding: '12px 10px',
        textAlign: 'left',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        fontWeight: 600,
        color: '#9fb4df',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
    };

    const rowHoverStyle = {
        background: 'rgba(78, 168, 255, 0.05)', 
        transition: 'background 0.2s',
    };

    const tdStyle = {
        padding: '15px 10px',
        whiteSpace: 'nowrap',
    };

    const statusStyle = (status) => ({
        padding: '4px 10px',
        borderRadius: 4,
        fontSize: 12,
        fontWeight: 600,
        // Dùng màu phù hợp với theme: Tím/Đỏ
        background: status === 'Rented' ? '#4a4087' : '#904040', 
        color: status === 'Rented' ? '#ccc7ff' : '#ffc7c7',
    });

    const priceChangeStyle = (change) => ({
        // Giả định priceChange là string như "+3.11%"
        color: change.includes('+') ? '#4caf50' : '#ff6b81', 
        fontWeight: 600,
    });

    const assetTitleStyle = {
        fontWeight: 600,
        fontSize: 15,
        color: '#e6eefc',
    };

    return (
        <div style={{ padding: '20px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 10px 10px' }}>
                <div style={{ color: '#e6eefc', fontSize: 18, fontWeight: 700 }}>Danh sách Đấu giá</div>
            </div>

            <table style={tableStyles}>
                <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <th style={{ ...thStyle, width: '25%' }}>Property</th>
                        <th style={{ ...thStyle, width: '10%' }}>Price</th>
                        <th style={{ ...thStyle, width: '15%' }}>Chart (30D)</th>
                        <th style={{ ...thStyle, width: '10%' }}>Operating Reserve</th>
                        <th style={{ ...thStyle, width: '8%' }}>Yield</th>
                        <th style={{ ...thStyle, width: '8%' }}>Cap Rate</th>
                        <th style={{ ...thStyle, width: '8%' }}>Status</th>
                        <th style={{ ...thStyle, width: '10%' }}>Market Cap</th>
                        <th style={{ ...thStyle, width: '10%' }}>Tokens Available</th>
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((item, index) => (
                        <tr 
                            key={item.id} 
                            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', cursor: 'pointer' }}
                            onMouseEnter={(e) => e.currentTarget.style.background = rowHoverStyle.background}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            onClick={() => openDetail(item.id)} // <--- CHUYỂN ĐẾN TRANG CHI TIẾT
                        >
                            <td style={tdStyle}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: 6, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                                        <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
                                    </div>
                                    <div>
                                        <div style={assetTitleStyle}>{item.title}</div>
                                        <div style={{ color: '#9aa6bf', fontSize: 13 }}>{item.location}</div>
                                    </div>
                                </div>
                            </td>
                            <td style={{ ...tdStyle, fontWeight: 600 }}>
                                {item.priceValue}
                                <div style={priceChangeStyle(item.priceChange)}>{item.priceChange}</div>
                            </td>
                            {/* THAY THẾ PLACEHOLDER BẰNG MINI CHART */}
                            <td style={tdStyle}>
                                <MiniChart data={item.chartData} /> 
                            </td>
                            <td style={tdStyle}>{item.opReserve}</td>
                            <td style={tdStyle}>{item.yieldValue}</td>
                            <td style={tdStyle}>{item.capRate}</td>
                            <td style={tdStyle}>
                                <span style={statusStyle(item.status)}>{item.status}</span>
                            </td>
                            <td style={tdStyle}>{item.marketCap}</td>
                            <td style={tdStyle}>
                                {item.tokensAvailable.split('/')[0]}
                                <div style={{ color: '#4caf50', fontSize: 13 }}>{item.tokensAvailable.split('/')[1]}</div>
                            </td>
                            <td style={tdStyle}>
                                <div style={{ color: item.isFavorite ? 'rgb(255, 107, 129)' : '#9aa6bf', cursor: 'pointer', fontSize: 20 }}>{item.isFavorite ? '♥' : '♡'}</div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}