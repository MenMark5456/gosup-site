document.addEventListener('DOMContentLoaded', () => {
    const sound = document.getElementById('clickSound');

    // Общий обработчик для кнопок меню (если нужно, но на главной они статичны)
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.currentTime = 0;
            sound.play().catch(() => {});
        });
    });

    // Для карточек редкостей (на rarities/index.html)
    document.querySelectorAll('.rarity-card').forEach(card => {
        card.addEventListener('click', () => {
            sound.currentTime = 0;
            sound.play().catch(() => {});
            const rarity = card.getAttribute('data-rarity');
            window.location.href = `${rarity}/index.html`;  // Переход в подпапку редкости
        });
    });

    // Для карточек персонажей (на страницах редкостей)
    document.querySelectorAll('.char-card').forEach(card => {
        card.addEventListener('click', () => {
            sound.currentTime = 0;
            sound.play().catch(() => {});
            const hero = card.getAttribute('data-hero');
            window.location.href = `../../heroes/${hero}/index.html`;  // Переход в папку героя (относительно rarities/rarity/)
        });
    });

    // Для кнопок "Назад"
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            sound.currentTime = 0;
            sound.play().catch(() => {});
            const target = btn.getAttribute('data-back');
            window.location.href = target;
        });
    });

    // Анимация fade-in для контента
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.add('fade-in');
    });
});
