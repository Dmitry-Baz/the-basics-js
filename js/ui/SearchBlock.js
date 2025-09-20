class SearchBlock {
    constructor(element) {
        this.element = element;
        this.registerEvents();
    }

    registerEvents() {
        console.log('SearchBlock: Регистрация событий');
        
        const addButton = this.element.querySelector('.add');
        const replaceButton = this.element.querySelector('.replace');
        const input = this.element.querySelector('input');

        if (addButton && replaceButton && input) {
            addButton.addEventListener('click', () => {
                this.handleAddClick(input.value);
            });

            replaceButton.addEventListener('click', () => {
                this.handleReplaceClick(input.value);
            });
        }
    }

    handleAddClick(userId) {
        console.log('Добавить пользователя:', userId);
        if (userId) {
            this.loadUserPhotos(userId, false);
        } else {
            alert('Введите ID пользователя VK');
        }
    }

    handleReplaceClick(userId) {
        console.log('Заменить пользователя:', userId);
        if (userId) {
            // Очищаем предыдущие изображения
            const imagesGrid = document.querySelector('.images-grid');
            if (imagesGrid) {
                imagesGrid.innerHTML = '';
            }
            this.loadUserPhotos(userId, true);
        } else {
            alert('Введите ID пользователя VK');
        }
    }

    async loadUserPhotos(userId, replace = false) {
        try {
            console.log('Загрузка фотографий для:', userId);
            
            // Показываем загрузку
            const imagesGrid = document.querySelector('.images-grid');
            if (imagesGrid) {
                imagesGrid.innerHTML = '<div class="ui active loader"></div>';
            }

            // Загружаем фото через VK API
            const photos = await VK.get(userId);
            
            if (photos && photos.length > 0) {
                this.displayPhotos(photos);
            } else {
                alert('Не удалось загрузить фотографии или у пользователя нет фото');
            }
            
        } catch (error) {
            console.error('Ошибка загрузки фото:', error);
            alert('Ошибка загрузки фотографий: ' + error.message);
        }
    }

    displayPhotos(photos) {
        const imagesGrid = document.querySelector('.images-grid');
        if (!imagesGrid) return;

        imagesGrid.innerHTML = '';
        
        photos.forEach(photo => {
            const photoElement = this.createPhotoElement(photo);
            imagesGrid.appendChild(photoElement);
        });
    }

    createPhotoElement(photo) {
        const col = document.createElement('div');
        col.className = 'four wide column';
        
        col.innerHTML = `
            <div class="ui card">
                <div class="image">
                    <img src="${photo.url}" style="height: 200px; object-fit: cover;">
                </div>
                <div class="content">
                    <div class="ui checkbox">
                        <input type="checkbox">
                        <label>Выбрать</label>
                    </div>
                </div>
            </div>
        `;
        
        return col;
    }
}