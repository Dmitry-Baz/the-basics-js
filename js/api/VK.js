class VK {
    static ACCESS_TOKEN = '';
    static API_VERSION = '5.131';

    static getToken() {
        if (!this.ACCESS_TOKEN) {
            const token = localStorage.getItem('vkAccessToken');
            if (!token || token === 'null') {
                const newToken = prompt('Введите VK Access Token для доступа к фотографиям:');
                if (newToken) {
                    localStorage.setItem('vkAccessToken', newToken);
                    this.ACCESS_TOKEN = newToken;
                    return newToken;
                }
                throw new Error('Токен не предоставлен');
            } else {
                this.ACCESS_TOKEN = token;
                return token;
            }
        }
        return this.ACCESS_TOKEN;
    }

    static async get(userId = '') {
        try {
            const token = this.getToken();
            console.log('Запрос к VK API для пользователя:', userId);
            
            // Простой запрос для тестирования - возвращаем mock данные
            return this.getMockPhotos();
            
            // Раскомментируйте для реального запроса:
            /*
            const response = await fetch(
                `https://api.vk.com/method/photos.get?owner_id=${userId}&album_id=profile&access_token=${token}&v=${this.API_VERSION}`
            );
            
            const data = await response.json();
            return this.processVKResponse(data);
            */
            
        } catch (error) {
            console.error('Ошибка VK API:', error);
            throw error;
        }
    }

    // Временный метод для тестирования - возвращает mock данные
    static getMockPhotos() {
        return [
            {
                url: 'https://via.placeholder.com/600x400/4a9eff/ffffff?text=VK+Photo+1',
                width: 600,
                height: 400,
                id: 'mock1',
                date: Date.now() / 1000
            },
            {
                url: 'https://via.placeholder.com/600x400/ff6b6b/ffffff?text=VK+Photo+2',
                width: 600,
                height: 400,
                id: 'mock2',
                date: Date.now() / 1000
            },
            {
                url: 'https://via.placeholder.com/600x400/51cf66/ffffff?text=VK+Photo+3',
                width: 600,
                height: 400,
                id: 'mock3',
                date: Date.now() / 1000
            }
        ];
    }

    static processVKResponse(response) {
        if (response.error) {
            throw new Error(`VK API Error: ${response.error.error_msg}`);
        }

        if (!response.response || !response.response.items) {
            throw new Error('Некорректный ответ от VK API');
        }

        const photos = response.response.items;
        const result = [];

        photos.forEach(photo => {
            if (photo.sizes && photo.sizes.length > 0) {
                const largestPhoto = photo.sizes.sort((a, b) => b.width - a.width)[0];
                result.push({
                    url: largestPhoto.url,
                    width: largestPhoto.width,
                    height: largestPhoto.height,
                    id: photo.id,
                    date: photo.date
                });
            }
        });

        return result;
    }
}
