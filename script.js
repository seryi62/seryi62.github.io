// Загружаем список игр и рисуем плитки
fetch('games.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Не удалось загрузить games.json: ' + response.status);
        }
        return response.json();
    })
    .then(games => renderTiles(games))
    .catch(error => {
        console.error(error);
        document.getElementById('grid').textContent =
            'Не удалось загрузить список игр. Проверьте, что games.json лежит рядом с index.html.';
    });

function renderTiles(games) {
    const grid = document.getElementById('grid');

    games.forEach(game => {
        const tile = document.createElement('div');
        tile.className = 'tile';

        const img = document.createElement('img');
        img.src = game.image;
        img.alt = game.title;
        img.loading = 'lazy'; // ленивая загрузка — важно при большом количестве плиток

        const content = document.createElement('div');
        content.className = 'tile-content';

        const title = document.createElement('h2');
        title.className = 'tile-title';
        title.textContent = game.title;

        const description = document.createElement('p');
        description.className = 'tile-description';
        description.textContent = game.description;

        const link = document.createElement('a');
        link.className = 'tile-link';
        link.href = game.url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Скачать в RuStore';

        content.appendChild(title);
        content.appendChild(description);
        content.appendChild(link);

        tile.appendChild(img);
        tile.appendChild(content);
        grid.appendChild(tile);
    });
}
