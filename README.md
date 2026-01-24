# gosup-site
GoSup - Heroes
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>GoSup - Мир красочных героев!</title>

<style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
        font-family: 'Arial', sans-serif;
        background: url('https://i.postimg.cc/WzskFkVG/Karla.png') center/cover fixed no-repeat;
        color: #fff;
        overflow-x: hidden;
    }

    .top-bar {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        background: rgba(0,0,0,0.85);
        padding: 12px 16px;
        z-index: 999;
        display: flex;
        justify-content: space-between;
        align-items: center;
        backdrop-filter: blur(6px);
    }

    .logo {
        font-size: 16px;
        font-weight: 700;
        letter-spacing: 1px;
        color: #f4f4f4;
    }

    .menu {
        display: flex;
        gap: 10px;
    }

    .menu button {
        border: 0;
        background: rgba(255,255,255,0.08);
        color: #fff;
        padding: 10px 14px;
        border-radius: 14px;
        font-size: 13px;
        cursor: pointer;
        transition: 0.3s;
        box-shadow: 0 6px 12px rgba(0,0,0,0.35);
        backdrop-filter: blur(6px);
    }

    .menu button:hover {
        transform: translateY(-2px);
        background: rgba(255,255,255,0.18);
    }

    .menu button.active {
        background: rgba(255,255,255,0.28);
        border: 1px solid rgba(255,255,255,0.35);
    }

    .main-title {
        margin-top: 120px;
        text-align: center;
        font-size: 26px;
        font-weight: 900;
        text-shadow: 0 0 20px rgba(0,0,0,0.7);
        letter-spacing: 2px;
    }

    .main-title span {
        color: #ffea00;
        text-shadow: 0 0 25px rgba(255,234,0,0.9);
    }

    .fade-in {
        opacity: 0;
        animation: fadeIn 1.2s forwards;
    }

    @keyframes fadeIn {
        to { opacity: 1; }
    }

    .content {
        padding: 20px;
        text-align: center;
    }

    .hidden {
        display: none;
    }

    /* Секция редкостей */
    .rarity-container {
        margin-top: 30px;
        display: flex;
        gap: 18px;
        overflow-x: auto;
        padding-bottom: 20px;
        scroll-snap-type: x mandatory;
    }

    .rarity-card {
        min-width: 250px;
        background: rgba(0,0,0,0.55);
        border: 1px solid rgba(255,255,255,0.22);
        border-radius: 18px;
        padding: 14px;
        scroll-snap-align: start;
        box-shadow: 0 10px 20px rgba(0,0,0,0.5);
        backdrop-filter: blur(6px);
    }

    .rarity-card img {
        width: 100%;
        border-radius: 16px;
        border: 1px solid rgba(255,255,255,0.25);
    }

    .rarity-card h3 {
        margin-top: 12px;
        font-size: 18px;
        font-weight: 900;
        letter-spacing: 1px;
    }

    .rarity-card p {
        margin-top: 8px;
        font-size: 14px;
        color: rgba(255,255,255,0.85);
    }

    @media (max-width: 480px) {
        .main-title {
            font-size: 22px;
        }
        .menu button {
            padding: 9px 10px;
            font-size: 12px;
        }
        .rarity-card {
            min-width: 220px;
        }
    }
</style>
</head>

<body>

<div class="top-bar">
    <div class="logo">GoSup</div>

    <div class="menu">
        <button class="tab-btn active" data-tab="home">Главная</button>
        <button class="tab-btn" data-tab="universe">Вселенная</button>
        <button class="tab-btn" data-tab="rarity">Редкости</button>
        <button class="tab-btn" data-tab="gallery">Галерея</button>
        <button class="tab-btn" data-tab="about">О проекте</button>
    </div>
</div>

<div class="content">
    <div id="home" class="tab fade-in">
        <h1 class="main-title">GoSup - <span>Мир красочных героев!</span></h1>
    </div>

    <div id="universe" class="tab hidden">
        <h1 class="main-title">Вселенная</h1>
        <p>Тут будет описание вселенной...</p>
    </div>

    <!-- РЕДКОСТИ -->
    <div id="rarity" class="tab hidden">
        <h1 class="main-title">Редкости</h1>

        <div class="rarity-container">

            <!-- Белая Редкость -->
            <div class="rarity-card">
                <img src="https://i.postimg.cc/J7GFh6xS/1769262933046.png" alt="Белая Редкость">
                <h3>Белая Редкость</h3>
                <p>Кейс с героями слабого уровня.</p>
            </div>

            <!-- Голубая Редкость -->
            <div class="rarity-card">
                <img src="https://i.postimg.cc/K8xS47RW/Golubaa-Redkost'.png" alt="Голубая Редкость">
                <h3>Голубая Редкость</h3>
                <p>Выше слабих героев, лишь пешки.</p>
            </div>

            <!-- Зеленая Редкость -->
            <div class="rarity-card">
                <img src="https://i.postimg.cc/cHVPWwpm/Zelenaa-Redkost'.png" alt="Зеленая Редкость">
                <h3>Зеленая Редкость</h3>
                <p>Средняя сила, поистине на волшебство способны.</p>
            </div>

            <!-- Розовая Редкость -->
            <div class="rarity-card">
                <img src="https://i.postimg.cc/x8vpS7G4/Rozovaa-Redkost'.png" alt="Розовая Редкость">
                <h3>Розовая Редкость</h3>
                <p>Выше среднего, удивительно уничтожают и поражают на пути своём.</p>
            </div>

            <!-- Красная Редкость -->
            <div class="rarity-card">
                <img src="https://i.postimg.cc/FsxCWMHk/Krasnaa-Redkost'.png" alt="Красная Редкость">
                <h3>Красная Редкость</h3>
                <p>Могучие воины, редкость их знамя, трудно найти но легко победить!</p>
            </div>

            <!-- Желтая Редкость -->
            <div class="rarity-card">
                <img src="https://i.postimg.cc/8zKKDLWv/Zeltaa-Redkost'.png" alt="Желтая Редкость">
                <h3>Желтая Редкость</h3>
                <p>Легче горы раскопать, чем этих героев могучих откопать! Легендарные войска, красота их знамя.</p>
            </div>

        </div>
    </div>

    <div id="gallery" class="tab hidden">
        <h1 class="main-title">Галерея</h1>
        <p>Тут будут изображения героев...</p>
    </div>

    <div id="about" class="tab hidden">
        <h1 class="main-title">О проекте</h1>
        <p>Тут будет информация...</p>
    </div>
</div>

<audio id="clickSound" src="https://voicebot.su/ru/sound/9283-priglushennyy-klik-knopki/" preload="auto"></audio>

<script>
    const buttons = document.querySelectorAll('.tab-btn');
    const tabs = document.querySelectorAll('.tab');
    const sound = document.getElementById('clickSound');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            sound.currentTime = 0;
            sound.play().catch(() => {});

            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tabName = btn.getAttribute('data-tab');
            tabs.forEach(t => {
                t.classList.add('hidden');
                t.classList.remove('fade-in');
            });

            const activeTab = document.getElementById(tabName);
            activeTab.classList.remove('hidden');
            activeTab.classList.add('fade-in');
        });
    });
</script>

</body>
</html>
