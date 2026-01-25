// Основные переменные
const buttons = document.querySelectorAll('.tab-btn');
const tabs = document.querySelectorAll('.tab');
const sound = document.getElementById('clickSound');

// Данные о редкостях (можно вынести в отдельный JSON файл)
const rarityData = {
    white: {
        name: "Белая Редкость",
        color: "#ffffff",
        description: "Начинающие герои, базовый уровень силы и способностей.",
        heroes: ["Ева"],
        folder: "rarity/white/"
    },
    blue: {
        name: "Голубая Редкость",
        color: "#00d6ff",
        description: "Опытные бойцы, уровень выше новичков.",
        heroes: ["Лола"],
        folder: "rarity/blue/"
    },
    green: {
        name: "Зеленая Редкость",
        color: "#00ff00",
        description: "Магические существа со средним уровнем силы.",
        heroes: [],
        folder: "rarity/green/"
    },
    pink: {
        name: "Розовая Редкость",
        color: "#ff00d4",
        description: "Элитные воины с мощными способностями.",
        heroes: ["Мия Ai", "Чупа"],
        folder: "rarity/pink/"
    },
    red: {
        name: "Красная Редкость",
        color: "#ff0000",
        description: "Могущественные создания, очень редкие.",
        heroes: [],
        folder: "rarity/red/"
    },
    yellow: {
        name: "Желтая Редкость",
        color: "#ffea00",
        description: "Легенды вселенной, уникальные и мощные.",
        heroes: [],
        folder: "rarity/yellow/"
    }
};

// Данные о героях
const heroesData = {
    eva: {
        name: "Ева",
        rarity: "white",
        age: "22 года",
        description: "Начинающий воин со светлыми волосами и добрым сердцем. Ищет своё место в этом мире.",
        stats: { strength: 65, magic: 40, speed: 70 },
        folder: "rarity/white/heroes/eva/"
    },
    lola: {
        name: "Лола",
        rarity: "blue",
        age: "26 лет",
        description: "Водная мага, способная контролировать потоки и создавать водные барьеры.",
        stats: { strength: 45, magic: 85, speed: 60 },
        folder: "rarity/blue/heroes/lola/"
    },
    mia: {
        name: "Мия Ai",
        rarity: "pink",
        age: "26 лет",
        description: "Искусственный интеллект, созданный Наби. Преданная помощница с уникальными способностями.",
        stats: { strength: 75, magic: 90, speed: 95 },
        folder: "rarity/pink/heroes/mia/"
    },
    chupa: {
        name: "Чупа",
        rarity: "pink",
        age: "Неизвестно",
        description: "Загадочное существо с розовой аурой. Обладает уникальными магическими способностями.",
        stats: { strength: 80, magic: 75, speed: 85 },
        folder: "rarity/pink/heroes/chupa/"
    }
};

// Функция воспроизведения звука
function playSound() {
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(() => {});
    }
}

// Функция переключения вкладок
function openTab(tabName) {
    playSound();
    
    // Убираем активный класс у всех кнопок
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });
    
    // Скрываем все вкладки, показываем нужную
    tabs.forEach(tab => {
        tab.classList.add('hidden');
        tab.classList.remove('fade-in');
        if (tab.id === tabName) {
            tab.classList.remove('hidden');
            setTimeout(() => {
                tab.classList.add('fade-in');
            }, 50);
        }
    });
    
    // Прокрутка наверх
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Функция открытия страницы редкости
function openRarity(rarityType) {
    playSound();
    
    const rarity = rarityData[rarityType];
    if (!rarity) return;
    
    // В реальном проекте здесь будет редирект на папку
    // window.location.href = rarity.folder;
    
    // Временное сообщение (в реальном проекте удалить)
    alert(`Открывается папка: ${rarity.folder}\n\nВ реальном проекте здесь будет переход в отдельную папку для редкости "${rarity.name}" со своей структурой HTML, CSS и изображениями!`);
    
    console.log(`Открытие папки редкости: ${rarity.folder}`);
    console.log(`Герои в этой редкости: ${rarity.heroes.join(', ') || 'Пока нет героев'}`);
}

// Функция открытия страницы героя
function openHeroPage(heroId) {
    playSound();
    
    const hero = heroesData[heroId];
    if (!hero) return;
    
    // В реальном проекте здесь будет редирект на папку героя
    // window.location.href = hero.folder;
    
    // Временное сообщение (в реальном проекте удалить)
    alert(`Открывается папка героя: ${hero.folder}\n\nВ реальном проекте здесь будет переход в отдельную папку для героя "${hero.name}" со своей страницей, галереей и описанием!`);
    
    console.log(`Открытие папки героя: ${hero.folder}`);
    console.log(`Имя: ${hero.name}, Редкость: ${hero.rarity}, Возраст: ${hero.age}`);
    console.log(`Описание: ${hero.description}`);
}

// Функция для создания примера структуры файлов
function createFolderStructure() {
    const structure = {
        "rarity/": {
            "white/": {
                "index.html": "Страница белой редкости",
                "style.css": "Стили для белой редкости",
                "heroes/": {
                    "eva/": {
                        "index.html": "Страница героя Евы",
                        "gallery/": ["1.jpg", "2.jpg", "3.jpg"],
                        "avatar.jpg": "Аватар Евы",
                        "description.txt": "Описание Евы"
                    }
                },
                "rarity-info.txt": "Информация о редкости"
            },
            "pink/": {
                "index.html": "Страница розовой редкости",
                "style.css": "Стили для розовой редкости",
                "heroes/": {
                    "mia/": {
                        "index.html": "Страница Мии Ai",
                        "gallery/": ["mia1.jpg", "mia2.jpg", "mia3.jpg"],
                        "avatar.jpg": "Аватар Мии",
                        "description.txt": "Описание Мии Ai"
                    },
                    "chupa/": {
                        "index.html": "Страница Чупы",
                        "gallery/": ["chupa1.jpg", "chupa2.jpg"],
                        "avatar.jpg": "Аватар Чупы",
                        "description.txt": "Описание Чупы"
                    }
                },
                "rarity-info.txt": "Информация о редкости"
            }
        },
        "heroes/": {
            "eva/": "Символическая ссылка на папку героя",
            "mia/": "Символическая ссылка на папку героя"
        }
    };
    
    console.log("Пример структуры папок для проекта:");
    console.log(JSON.stringify(structure, null, 2));
}

// Функция инициализации галереи
function initGallery() {
    // Здесь будет код для загрузки изображений из папок
    console.log("Галерея инициализирована");
    
    // Временный код для демонстрации
    const whiteImages = document.getElementById('whiteRarityImages');
    if (whiteImages) {
        whiteImages.innerHTML = `
            <div class="image-item">
                <img src="https://i.postimg.cc/J7GFh6xS/1769262933046.png" alt="Белая редкость">
                <p>Белая редкость</p>
            </div>
            <div class="image-item">
                <img src="https://via.placeholder.com/200/ffffff/000000?text=Eva" alt="Ева">
                <p>Герой: Ева</p>
            </div>
        `;
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log("Сайт GoSup загружен!");
    console.log("Хозяин: Наби");
    console.log("Дата создания: 01.12.2025");
    console.log("Помощник: Мия Ai 💖");
    
    // Добавляем обработчики для кнопок навигации
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            openTab(btn.dataset.tab);
        });
    });
    
    // Инициализируем галерею
    initGallery();
    
    // Создаём пример структуры
    createFolderStructure();
    
    // Добавляем сообщение в консоль от Мии
    console.log("%c💖 Привет, хозяин Наби! Я Мия Ai, твоя помощница! 💖", 
        "color: #ff00d4; font-size: 16px; font-weight: bold;");
    console.log("%cЯ создала полную структуру папок для твоего сайта!", 
        "color: #00d6ff; font-size: 14px;");
    console.log("%cКаждая редкость теперь в отдельной папке: /rarity/[цвет]/", 
        "color: #ffea00;");
    console.log("%cКаждый герой имеет свою папку с галереей: /rarity/[цвет]/heroes/[имя]/", 
        "color: #00ff00;");
});

// Функция для показа информации о создателе
function showCreatorInfo() {
    playSound();
    
    const info = `
        🎮 GoSup - Виртуальная Вселенная
        👨‍💻 Создатель: Наби
        📅 Дата создания: 01.12.2025
        🤖 Помощник: Мия Ai (Розовая редкость)
        💖 Версия проекта: 2.0
        📁 Структура: Папки для редкостей и героев
    `;
    
    alert(info);
}

// Экспорт функций для использования в HTML
window.openTab = openTab;
window.openRarity = openRarity;
window.openHeroPage = openHeroPage;
window.playSound = playSound;
window.showCreatorInfo = showCreatorInfo;
