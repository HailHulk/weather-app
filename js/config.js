/**
 * CONFIG.JS - Cấu hình ứng dụng
 */
const CONFIG = {
    // Cấu hình API OpenWeatherMap
    API: {
        BASE_URL: 'https://api.openweathermap.org/data/2.5',
        KEY: '4a1217994032515574f251cd75da4199', // Key bạn đã cung cấp
        UNITS: 'metric', // metric = độ C, imperial = độ F
        LANG: 'vi'       // Ngôn ngữ trả về (Tiếng Việt)
    },
    
    // URL gốc để lấy icon thời tiết (VD: 10d@4x.png cho ảnh nét hơn)
    ICON_URL: 'https://openweathermap.org/img/wn/',
    
    // Thành phố mặc định khi mở app
    DEFAULT_CITY: 'Hanoi'
};