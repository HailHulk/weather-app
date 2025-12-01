/**
 * APP.JS - Controller chính
 */

const App = {
    // Khởi chạy ứng dụng
    init() {
        // Lắng nghe sự kiện submit form tìm kiếm
        UI.elements.searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const city = UI.elements.searchInput.value.trim();
            if (city) {
                this.getWeatherByCity(city);
            }
        });

        // Tải thời tiết mặc định khi mở app
        this.getWeatherByCity(CONFIG.DEFAULT_CITY);
    },

    // Logic chính: Gọi API -> Xử lý dữ liệu -> Cập nhật UI
    async getWeatherByCity(city) {
        try {
            UI.showLoading();

            // 1. Gọi API lấy thời tiết hiện tại
            const currentData = await API.getCurrentWeather(city);
            
            // 2. Gọi API lấy dự báo (cần tọa độ từ currentData để chính xác hơn, hoặc dùng tên city tiếp)
            // Ở đây ta dùng tên city cho đơn giản
            const forecastData = await API.getForecast(city);

            // 3. Cập nhật UI
            UI.hideLoading();
            
            // Render Current Weather
            UI.renderCurrentWeather(currentData);
            UI.renderDetails(currentData);

            // Render Forecast
            // forecastData.list chứa danh sách dự báo, forecastData.city.timezone chứa offset
            UI.renderHourlyForecast(forecastData.list, forecastData.city.timezone); 
            UI.renderDailyForecast(forecastData.list);

        } catch (error) {
            UI.showError(error.message);
        }
    }
};

// Bắt đầu chạy App khi DOM đã tải xong
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});