const buttons = document.querySelectorAll('.tab-btn');
const tabs = document.querySelectorAll('.tab');
const sound = document.getElementById('clickSound');

// переключение главных вкладок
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

// открытие страницы редкости по клику на карточку
document.querySelectorAll('.rarity-card').forEach(card => {
    card.addEventListener('click', () => {
        const rarity = card.getAttribute('data-rarity');

        let pageId;
        if (rarity === 'white') pageId = 'whitePage';
        if (rarity === 'blue') pageId = 'bluePage';
        if (rarity === 'green') pageId = 'greenPage';
        if (rarity === 'pink') pageId = 'pinkPage';
        if (rarity === 'red') pageId = 'redPage';
        if (rarity === 'yellow') pageId = 'yellowPage';

        if (pageId) openPage(pageId);
    });
});

function openPage(pageId) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
    tabs.forEach(t => {
        t.classList.add('hidden');
        t.classList.remove('fade-in');
    });
    document.getElementById(pageId).classList.remove('hidden');
    document.getElementById(pageId).classList.add('fade-in');
}

// открытие страницы персонажа Лола
document.querySelectorAll('.char-card[data-hero="lola"]').forEach(card => {
    card.addEventListener('click', () => {
        openPage('lolaPage');
    });
});

// кнопка назад
document.querySelectorAll('.back-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        sound.currentTime = 0;
        sound.play().catch(() => {});
        const target = btn.getAttribute('data-back');
        openPage(target);
    });
});
