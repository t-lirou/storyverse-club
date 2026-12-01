let currentMainSection = 'leitura';
let currentLeituraTab = 'lidos';
let currentThemeFilter = 'Todos';

const tabNames = {
    'lidos': '✅ Lidos no Ano',
    'quero-ler': '📌 Quero Ler',
    'diario': '✍️ Diário de Leitura',
    'clube': '👥 Clube & Resenhas',
    'acervo': '🔄 Acervo & Trocas'
};

// Dados de Leitura (Exemplos iniciais)
let books = JSON.parse(localStorage.getItem('clubeLivroV4')) || [
    {
        id: 1,
        tab: 'lidos',
        title: 'Torto Arado',
        author: 'Itamar Vieira Junior',
        member: 'Você',
        theme: 'Clássicos / Outros',
        readFormat: '📖 Li no Físico',
        availableFormats: ['📖 Físico', '📱 Digital', '🎧 Audiobook'],
        rating: 5,
        acervoType: '',
        affiliateLink: 'https://www.amazon.com.br',
        notes: 'Leitura marcante do ano.'
    },
    {
        id: 2,
        tab: 'quero-ler',
        title: 'O Priorado da Laranjeira',
        author: 'Samantha Shannon',
        member: 'Você',
        theme: 'Fantasia',
        readFormat: '⏳ Ainda não li',
        availableFormats: ['📖 Físico', '📱 Digital'],
        rating: 0,
        acervoType: '',
        affiliateLink: '',
        notes: 'Próxima fantasia épica da lista.'
    },
    {
        id: 3,
        tab: 'diario',
        title: 'A Biblioteca da Meia-Noite',
        author: 'Matt Haig',
        member: 'Você',
        theme: 'Ficção Científica',
        readFormat: '🎧 Ouvi em Audiobook',
        availableFormats: ['📖 Físico', '📱 Digital', '🎧 Audiobook'],
        rating: 4,
        acervoType: '',
        affiliateLink: '',
        notes: 'Narração impecável! Reflexão incrível sobre escolhas.'
    },
    {
        id: 4,
        tab: 'clube',
        title: 'Jantar Secreto',
        author: 'Raphael Montes',
        member: 'Mariana',
        theme: 'Suspense / Thriller',
        readFormat: '📱 Li no Digital',
        availableFormats: ['📖 Físico', '📱 Digital', '🎧 Audiobook'],
        rating: 5,
        acervoType: '',
        affiliateLink: '',
        notes: 'O final me deixou sem palavras! Melhor escolha do clube.'
    },
    {
        id: 5,
        tab: 'clube',
        title: 'Omniscient Reader\'s Viewpoint',
        author: 'Sing Shong',
        member: 'Lucas',
        theme: 'Mangá / Manhwa / HQ',
        readFormat: '📱 Li no Digital',
        availableFormats: ['📖 Físico', '📱 Digital'],
        rating: 5,
        acervoType: '',
        affiliateLink: '',
        notes: 'Manhwa viciante demais para ler em grupo.'
    },
    {
        id: 6,
        tab: 'acervo',
        title: 'Duna (Edição Capa Dura)',
        author: 'Frank Herbert',
        member: 'Lucas',
        theme: 'Ficção Científica',
        readFormat: '📖 Li no Físico',
        availableFormats: ['📖 Físico', '📱 Digital', '🎧 Audiobook'],
        rating: 5,
        acervoType: '🤝 Empréstimo (Físico)',
        affiliateLink: '',
        notes: 'Disponível para emprestar por 30 dias.'
    }
];

// Dados do Mural de Encontros
let meetings = JSON.parse(localStorage.getItem('clubeEncontrosV3')) || [
    {
        id: 101,
        title: 'Debate Final: Jantar Secreto',
        format: '💻 Online (Meet / Discord)',
        datetime: 'Domingo, 18h00',
        location: 'https://meet.google.com',
        host: 'Você',
        desc: 'Vamos comentar os capítulos finais e escolher o próximo livro do mês!'
    }
];

// Indicações da Criadora (Focado apenas em Leitura + Link de Afiliado)
const creatorPicks = [
    {
        title: 'A Sombra do Vento',
        author: 'Carlos Ruiz Zafón',
        theme: 'Clássicos / Outros',
        readFormat: '📖 Li no Físico',
        availableFormats: ['📖 Físico', '📱 Digital', '🎧 Audiobook'],
        rating: 5,
        affiliateLink: 'https://www.amazon.com.br',
        notes: 'Um livro sobre o amor pelos livros, cheio de mistério e uma escrita poética inesquecível.'
    },
    {
        title: 'Omniscient Reader\'s Viewpoint',
        author: 'Sing Shong',
        theme: 'Mangá / Manhwa / HQ',
        readFormat: '📱 Li no Digital',
        availableFormats: ['📖 Físico', '📱 Digital'],
        rating: 5,
        affiliateLink: 'https://www.amazon.com.br',
        notes: 'Para quem quer começar nos manhwas com uma história inteligente e viciante.'
    }
];

// Elementos
const mainButtons = document.querySelectorAll('.main-btn');
const leituraSubtabs = document.getElementById('leitura-subtabs');
const tabButtons = document.querySelectorAll('.tab-btn');

const bookFormSection = document.getElementById('book-form-section');
const meetingsView = document.getElementById('meetings-view');
const creatorView = document.getElementById('creator-view');
const top5Banner = document.getElementById('top5-banner');
const themeFilters = document.getElementById('theme-filters');
const booksGrid = document.getElementById('books-grid');

const bookForm = document.getElementById('book-form');
const meetingForm = document.getElementById('meeting-form');
const acervoExtra = document.getElementById('acervo-extra');
const acervoSelect = document.getElementById('acervo-type');
const digitalBox = document.getElementById('digital-upload-box');
const formHeading = document.getElementById('form-heading');

function renderStars(num) {
    const n = Number(num);
    if (!n || n === 0) return '⏳ Sem nota';
    return '⭐'.repeat(n);
}

// Menu Principal
mainButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        mainButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMainSection = btn.dataset.main;

        leituraSubtabs.style.display = 'none';
        bookFormSection.style.display = 'none';
        meetingsView.style.display = 'none';
        creatorView.style.display = 'none';
        top5Banner.style.display = 'none';
        themeFilters.style.display = 'none';

        if (currentMainSection === 'leitura') {
            leituraSubtabs.style.display = 'flex';
            updateLeituraView();
        } else if (currentMainSection === 'encontros') {
            meetingsView.style.display = 'block';
            renderMeetings();
        } else if (currentMainSection === 'criadora') {
            creatorView.style.display = 'block';
            renderCreatorPicks();
        }
    });
});

// Sub-abas de Leitura
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentLeituraTab = btn.dataset.tab;
        updateLeituraView();
    });
});

function updateLeituraView() {
    bookFormSection.style.display = 'none';
    top5Banner.style.display = 'none';
    themeFilters.style.display = 'none';

    if (currentLeituraTab === 'top5') {
        top5Banner.style.display = 'block';
        renderTop5();
        return;
    }

    bookFormSection.style.display = 'block';
    formHeading.textContent = `Adicionar em: ${tabNames[currentLeituraTab]}`;

    const isAcervo = currentLeituraTab === 'acervo';
    acervoExtra.style.display = isAcervo ? 'block' : 'none';
    themeFilters.style.display = isAcervo ? 'flex' : 'none';
    digitalBox.style.display = (isAcervo && acervoSelect.value.includes('Digital')) ? 'block' : 'none';

    renderBooks();
}

acervoSelect.addEventListener('change', () => {
    digitalBox.style.display = acervoSelect.value.includes('Digital') ? 'block' : 'none';
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentThemeFilter = btn.dataset.filter;
        renderBooks();
    });
});

// Salvar Livro
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Pega todos os formatos disponíveis marcados nas caixinhas
    const selectedAvail = Array.from(document.querySelectorAll('input[name="avail-format"]:checked'))
        .map(cb => cb.value);

    const newBook = {
        id: Date.now(),
        tab: currentLeituraTab,
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        member: document.getElementById('member-name').value || 'Membro do Clube',
        theme: document.getElementById('theme').value,
        readFormat: document.getElementById('read-format').value,
        availableFormats: selectedAvail,
        rating: Number(document.getElementById('rating').value),
        acervoType: currentLeituraTab === 'acervo' ? acervoSelect.value : '',
        affiliateLink: document.getElementById('affiliate-link').value.trim(),
        notes: document.getElementById('notes').value
    };

    books.unshift(newBook);
    localStorage.setItem('clubeLivroV4', JSON.stringify(books));
    bookForm.reset();
    renderBooks();
});

// Salvar Encontro
meetingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newMeeting = {
        id: Date.now(),
        title: document.getElementById('meet-title').value,
        format: document.getElementById('meet-format').value,
        datetime: document.getElementById('meet-datetime').value,
        location: document.getElementById('meet-location').value,
        host: document.getElementById('meet-host').value,
        desc: document.getElementById('meet-desc').value
    };

    meetings.unshift(newMeeting);
    localStorage.setItem('clubeEncontrosV3', JSON.stringify(meetings));
    meetingForm.reset();
    renderMeetings();
});

function deleteBook(id) {
    books = books.filter(b => b.id !== id);
    localStorage.setItem('clubeLivroV4', JSON.stringify(books));
    renderBooks();
}

function deleteMeeting(id) {
    meetings = meetings.filter(m => m.id !== id);
    localStorage.setItem('clubeEncontrosV3', JSON.stringify(meetings));
    renderMeetings();
}

// Renderizar Livros
function renderBooks() {
    booksGrid.innerHTML = '';
    let filtered = books.filter(b => b.tab === currentLeituraTab);

    if (currentLeituraTab === 'acervo' && currentThemeFilter !== 'Todos') {
        filtered = filtered.filter(b => b.theme === currentThemeFilter);
    }

    if (filtered.length === 0) {
        booksGrid.innerHTML = '<p style="color: #6e6259; font-family: sans-serif;">Nenhum item cadastrado aqui ainda.</p>';
        return;
    }

    filtered.forEach(book => {
        const availText = (book.availableFormats && book.availableFormats.length > 0)
            ? `<p class="avail-info"><strong>Disponível em:</strong> ${book.availableFormats.join(' • ')}</p>`
            : '';

        const buyButton = book.affiliateLink
            ? `<a href="${book.affiliateLink}" target="_blank" rel="noopener noreferrer" class="buy-btn">🛒 Onde comprar</a>`
            : '';

        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div>
                <div class="badges">
                    <span class="badge">${book.theme}</span>
                    ${book.readFormat ? `<span class="badge">${book.readFormat}</span>` : ''}
                    ${book.acervoType ? `<span class="badge">${book.acervoType}</span>` : ''}
                </div>
                <h3>${book.title}</h3>
                <p class="author">por ${book.author}</p>
                ${availText}
                <p style="margin: 8px 0;">${renderStars(book.rating)}</p>
                ${book.notes ? `<p class="notes">${book.notes}</p>` : ''}
                ${buyButton}
            </div>
            <div class="card-footer">
                <span>👤 ${book.member}</span>
                <button class="btn-delete" onclick="deleteBook(${book.id})">Remover</button>
            </div>
        `;
        booksGrid.appendChild(card);
    });
}

// Renderizar Top 5
function renderTop5() {
    booksGrid.innerHTML = '';
    const topBooks = books
        .filter(b => b.tab === 'clube' && b.rating > 0)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5);

    if (topBooks.length === 0) {
        booksGrid.innerHTML = '<p style="color: #6e6259; font-family: sans-serif;">Avalie obras na sub-aba <strong>Clube & Resenhas</strong> para gerar o pódio!</p>';
        return;
    }

    topBooks.forEach((book, index) => {
        const buyButton = book.affiliateLink
            ? `<a href="${book.affiliateLink}" target="_blank" rel="noopener noreferrer" class="buy-btn">🛒 Onde comprar</a>`
            : '';

        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div>
                <div class="badges">
                    <span class="badge rank-badge">🏆 #${index + 1} Lugar</span>
                    <span class="badge">${book.theme}</span>
                </div>
                <h3>${book.title}</h3>
                <p class="author">por ${book.author}</p>
                <p style="margin: 8px 0;">${renderStars(book.rating)}</p>
                ${book.notes ? `<p class="notes">${book.notes}</p>` : ''}
                ${buyButton}
            </div>
            <div class="card-footer">
                <span>Indicado por: ${book.member}</span>
            </div>
        `;
        booksGrid.appendChild(card);
    });
}

// Renderizar Mural de Encontros
function renderMeetings() {
    booksGrid.innerHTML = '';
    if (meetings.length === 0) {
        booksGrid.innerHTML = '<p style="color: #6e6259; font-family: sans-serif;">Nenhum encontro agendado no momento.</p>';
        return;
    }

    meetings.forEach(m => {
        const isLink = m.location.startsWith('http');
        const locationHtml = isLink
            ? `<a href="${m.location}" target="_blank" class="meet-link">🔗 Acessar link do encontro</a>`
            : `<p style="font-family: sans-serif; font-size: 0.9rem; margin-top: 8px;">📍 <strong>Local:</strong> ${m.location}</p>`;

        const card = document.createElement('div');
        card.className = 'book-card mural-card';
        card.innerHTML = `
            <div>
                <div class="badges">
                    <span class="badge">${m.format}</span>
                    <span class="badge">🗓️ ${m.datetime}</span>
                </div>
                <h3>${m.title}</h3>
                ${locationHtml}
                ${m.desc ? `<p class="notes" style="margin-top: 10px;">${m.desc}</p>` : ''}
            </div>
            <div class="card-footer">
                <span>Organizado por: ${m.host}</span>
                <button class="btn-delete" onclick="deleteMeeting(${m.id})">Remover</button>
            </div>
        `;
        booksGrid.appendChild(card);
    });
}

// Renderizar Indicações da Criadora (Focado em Leitura + Link de compra)
function renderCreatorPicks() {
    booksGrid.innerHTML = '';
    creatorPicks.forEach(pick => {
        const availText = (pick.availableFormats && pick.availableFormats.length > 0)
            ? `<p class="avail-info"><strong>Disponível em:</strong> ${pick.availableFormats.join(' • ')}</p>`
            : '';

        const buyButton = pick.affiliateLink
            ? `<a href="${pick.affiliateLink}" target="_blank" rel="noopener noreferrer" class="buy-btn">🛒 Comprar pelo meu link</a>`
            : '';

        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div>
                <div class="badges">
                    <span class="badge">${pick.theme}</span>
                    <span class="badge">${pick.readFormat}</span>
                </div>
                <h3>${pick.title}</h3>
                <p class="author">por ${pick.author}</p>
                ${availText}
                <p style="margin: 8px 0;">${renderStars(pick.rating)}</p>
                <p class="notes">${pick.notes}</p>
                ${buyButton}
            </div>
        `;
        booksGrid.appendChild(card);
    });
}

// Inicia na aba Leitura
updateLeituraView();
