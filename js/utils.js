/**
 * UTILS.JS - Các hàm tiện ích
 */

const Utils = {
    // Chuyển đổi Unix timestamp sang giờ (HH:mm)
    formatTime: (timestamp, timezoneOffset) => {
        // Cộng timezone offset để ra giờ địa phương chuẩn
        const date = new Date((timestamp + timezoneOffset) * 1000);
        // Vì offset đã cộng, dùng getUTC... để lấy giờ chuẩn
        const hours = date.getUTCHours().toString().padStart(2, '0');
        const minutes = date.getUTCMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    },

    // Chuyển đổi Unix timestamp sang Ngày (Thứ, ngày/tháng)
    formatDay: (timestamp) => {
        const date = new Date(timestamp * 1000);
        return new Intl.DateTimeFormat('vi-VN', { 
            weekday: 'short', 
            day: 'numeric', 
            month: 'numeric' 
        }).format(date);
    },

    // Làm tròn nhiệt độ (VD: 25.6 -> 26)
    roundTemp: (temp) => {
        return Math.round(temp);
    },

    // Viết hoa chữ cái đầu (mây cụm -> Mây cụm)
    capitalize: (str) => {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
};