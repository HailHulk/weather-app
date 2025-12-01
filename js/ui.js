/**
 * UI.JS - Quản lý giao diện người dùng
 */

const UI = {
    // Cache các DOM elements
    elements: {
        // Search & Loading
        searchForm: document.getElementById('searchForm'),
        searchInput: document.getElementById('searchInput'),
        loadingState: document.getElementById('loadingState'),
        errorAlert: document.getElementById('errorAlert'),
        errorMessage: document.getElementById('errorMessage'),
        weatherContent: document.getElementById('weatherContent'),

        // Current Weather
        cityName: document.getElementById('cityName'),
        weatherDesc: document.getElementById('weatherDesc'),
        
        // 👇 SỬA 1: Thay weatherIcon bằng iconWrapper
        iconWrapper: document.getElementById('iconWrapper'), 
        
        temperature: document.getElementById('temperature'),
        feelsLike: document.getElementById('feelsLike'),
        updateTime: document.getElementById('updateTime'),

        // Sections
        detailsGrid: document.getElementById('detailsGrid'),
        hourlyContainer: document.getElementById('hourlyContainer'),
        dailyContainer: document.getElementById('dailyContainer')
    },

    showLoading() {
        this.elements.loadingState.classList.remove('hidden');
        this.elements.weatherContent.classList.add('hidden');
        this.elements.errorAlert.classList.add('hidden');
    },

    hideLoading() {
        this.elements.loadingState.classList.add('hidden');
        this.elements.weatherContent.classList.remove('hidden');
    },

    showError(message) {
        this.elements.loadingState.classList.add('hidden');
        this.elements.weatherContent.classList.add('hidden');
        this.elements.errorAlert.classList.remove('hidden');
        this.elements.errorMessage.textContent = Utils.capitalize(message);
    },

    renderCurrentWeather(data) {
        const { weather, main, sys, dt, name } = data;
        
        this.elements.cityName.textContent = `${name}, ${sys.country}`;
        this.elements.weatherDesc.textContent = Utils.capitalize(weather[0].description);
        this.elements.temperature.textContent = Utils.roundTemp(main.temp);
        this.elements.feelsLike.textContent = Utils.roundTemp(main.feels_like);
        
        // 👇 SỬA 2: Xử lý icon an toàn hơn
        const iconCode = weather[0].icon;
        const iconUrl = `${CONFIG.ICON_URL}${iconCode}@4x.png`;
        
        // Chúng ta thay đổi nội dung của Wrapper, Wrapper luôn tồn tại nên không bị lỗi null
        this.elements.iconWrapper.innerHTML = `
            <img src="${iconUrl}" alt="Weather Icon" class="weather-icon" style="width: 100%; height: 100%">
        `;

        this.elements.updateTime.textContent = `Cập nhật: ${Utils.formatTime(dt, 0)}`;
    },

    renderDetails(data) {
        const details = [
            { label: 'Độ ẩm', value: `${data.main.humidity}%`, icon: 'fa-tint' },
            { label: 'Gió', value: `${data.wind.speed} m/s`, icon: 'fa-wind' },
            { label: 'Áp suất', value: `${data.main.pressure} hPa`, icon: 'fa-tachometer-alt' },
            { label: 'Tầm nhìn', value: `${data.visibility / 1000} km`, icon: 'fa-eye' }
        ];

        this.elements.detailsGrid.innerHTML = details.map(item => `
            <div class="detail-item">
                <i class="fas ${item.icon} detail-icon"></i>
                <p class="detail-label">${item.label}</p>
                <p class="detail-value">${item.value}</p>
            </div>
        `).join('');
    },

    renderHourlyForecast(list, timezone) {
        const next8Hours = list.slice(0, 8);
        
        this.elements.hourlyContainer.innerHTML = next8Hours.map(item => {
            const iconUrl = `${CONFIG.ICON_URL}${item.weather[0].icon}.png`;
            return `
                <div class="hourly-card">
                    <p class="hourly-time">${Utils.formatTime(item.dt, timezone)}</p>
                    <img src="${iconUrl}" alt="icon" class="hourly-icon" style="width: 50px; height: 50px">
                    <p class="hourly-temp">${Utils.roundTemp(item.main.temp)}°</p>
                </div>
            `;
        }).join('');
    },

    renderDailyForecast(list) {
        const dailyData = list.filter(item => item.dt_txt.includes("12:00:00"));

        this.elements.dailyContainer.innerHTML = dailyData.map(item => {
            const iconUrl = `${CONFIG.ICON_URL}${item.weather[0].icon}@2x.png`;
            return `
                <div class="daily-card">
                    <p class="daily-date">${Utils.formatDay(item.dt)}</p>
                    <img src="${iconUrl}" alt="icon" class="daily-icon" style="width: 60px; margin: 0 auto;">
                    <p class="daily-desc">${item.weather[0].description}</p>
                    <div class="daily-temps">
                        <span class="daily-max">${Utils.roundTemp(item.main.temp_max)}°</span>
                        <span class="daily-min">${Utils.roundTemp(item.main.temp_min)}°</span>
                    </div>
                </div>
            `;
        }).join('');
    }
};