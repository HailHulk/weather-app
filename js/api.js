/**
 * API.JS - Xử lý gọi dữ liệu từ Server
 */

const API = {
    // Hàm gọi fetch chung để xử lý lỗi
    async fetchData(endpoint, params) {
        // Tạo chuỗi query parameters
        const queryString = new URLSearchParams({
            ...params,
            appid: CONFIG.API.KEY,
            units: CONFIG.API.UNITS,
            lang: CONFIG.API.LANG
        }).toString();

        const url = `${CONFIG.API.BASE_URL}/${endpoint}?${queryString}`;

        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Lỗi kết nối API');
            }
            
            return await response.json();
        } catch (error) {
            throw error; // Ném lỗi để UI xử lý hiển thị
        }
    },

    // Lấy thời tiết hiện tại
    async getCurrentWeather(city) {
        return await this.fetchData('weather', { q: city });
    },

    // Lấy dự báo (5 ngày / 3 giờ)
    async getForecast(city) {
        return await this.fetchData('forecast', { q: city });
    }
};