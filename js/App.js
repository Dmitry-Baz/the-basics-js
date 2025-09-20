/**
 * Класс App управляет всем приложением
 */
class App {
    static instance = null;
    static isInitialized = false;

    /**
     * Инициализация приложения
     */
    static init() {
        if (this.isInitialized) {
            console.warn('Приложение уже инициализировано');
            return this.instance;
        }

        try {
            console.log('Инициализация приложения WebCloud...');
            
            // Инициализируем компоненты
            this.initializeComponents();
            this.setupEventListeners();
            this.checkSavedTokens();
            
            this.isInitialized = true;
            this.instance = this;
            
            console.log('Приложение успешно инициализировано');
            return this.instance;
            
        } catch (error) {
            console.error('Ошибка инициализации приложения:', error);
        }
    }

    /**
     * Инициализирует основные компоненты UI
     */
    static initializeComponents() {
        console.log('Инициализация компонентов...');
        
        // Инициализируем блок поиска
        const searchBlockElement = document.querySelector('.search-block');
        if (searchBlockElement) {
            this.searchBlock = new SearchBlock(searchBlockElement);
            console.log('SearchBlock инициализирован');
        } else {
            console.error('Элемент блока поиска не найден');
        }
    }

    /**
     * Устанавливает обработчики событий
     */
    static setupEventListeners() {
        console.log('Установка обработчиков событий...');
        
        // Обработчик ошибок JavaScript
        window.addEventListener('error', (event) => {
            console.error('Глобальная ошибка:', event.error);
        });

        // Обработчик необработанных Promise
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Необработанное отклонение Promise:', event.reason);
        });

        console.log('Обработчики событий установлены');
    }

    /**
     * Проверяет сохраненные токены
     */
    static checkSavedTokens() {
        const vkToken = localStorage.getItem('vkAccessToken');
        const yandexToken = localStorage.getItem('yaDiskOAuthToken');
        
        console.log('Статус токенов:', {
            vk: !!vkToken,
            yandex: !!yandexToken
        });
    }

    /**
     * Показывает уведомление
     */
    static showNotification(message, type = 'info') {
        console.log(`Уведомление [${type}]:`, message);
    }
}

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    App.init();
});