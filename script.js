let currentMainSection = 'leitura';
let currentLeituraTab = 'lidos';
let currentThemeFilter = 'Todos';
let currentMeetFilter = 'Todos';
let currentCreatorFilter = 'Todos';

const tabNames = {
    'lidos': '✅ Lidos no Ano',
    'quero-ler': '📌 Quero Ler',
    'diario': '✍️ Diário de Leitura',
    'clube': '👥 Clube & Resenhas',
    'acervo': '🔄 Acervo & Trocas'
};

// Dados de Leitura
let books = JSON.parse(localStorage.getItem('clubeLivroV3')) || [
    { id: 1, tab: 'lidos', title: 'Torto Arado', author: 'Itamar Vieira Junior', member: 'Você', theme: 'Clássicos / Outros', rating: 5, acervoType: '', notes: 'Leitura marcante do ano.' },
    { id: 2, tab: 'quero-ler', title: 'O Priorado da Laranjeira', author: 'Samantha Shannon', member: 'Você', theme: 'Fantasia', rating: 0, acervoType: '', notes: 'Próxima fantasia épica da lista.' },
    { id: 3, tab: 'diario', title: 'A Biblioteca da Meia-Noite', author: 'Matt Haig', member: 'Você', theme: 'Ficção Científica', rating: 4, acervoType: '', notes: 'Página 142: Reflexão incrível sobre escolhas.' },
    { id: 4, tab: 'clube', title: 'Jantar Secreto', author: 'Raphael Montes', member: 'Mariana', theme: 'Suspense / Thriller', rating: 5, acervoType: '', notes: 'O final me deixou sem palavras! Melhor escolha do clube.' },
    { id: 5, tab: 'clube', title: 'O Hobbit', author: 'J.R.R. Tolkien', member: 'Lucas', theme: 'Fantasia', rating: 5, acervoType: '', notes: 'Clássico maravilhoso para ler em grupo.' },
    { id: 6, tab: 'acervo', title: 'Duna (Edição Capa Dura)', author: 'Frank Herbert', member: 'Lucas', theme: 'Ficção Científica', rating: 5, acervoType: '🤝 Empréstimo (Físico)', notes: 'Disponível para emprestar por 30 dias.' },
    { id: 7, tab: 'acervo', title: 'Solo Leveling - Vol. 1 (EPUB)', author: 'Chugong', member: 'Ana', theme: 'Mangá / Manhwa', rating: 5, acervoType: '📱 Digital (EPUB / PDF)', notes: 'Arquivo leve em português pronto para baixar.' }
];

// Dados do Mural de Encontros (Multitema)
let meetings = JSON.parse(localStorage.getItem('clubeEncontrosV2')) || [
    {
        id: 101,
        category: '📚 Leitura',
        title: 'Debate Final: Jantar Secreto',
        format: '💻 Online (Meet / Discord)',
        datetime: 'Domingo, 18h00',
        location: 'https://meet.google.com',
        host: 'Você',
        desc: 'Vamos comentar os capítulos finais e escolher o próximo livro do mês!'
    },
    {
        id: 102,
        category: '🎬 Filmes & Séries',
        title: 'Sessão Comentada: Ruptura (Severance)',
        format: '💻 Online (Meet / Discord)',
        datetime: 'Sexta-feira, 21h00',
        location: 'https://meet.google.com',
        host: 'Lucas',
        desc: 'Teorias para a próxima temporada!'
    }
];

// Indicações da Criadora (Multitema - você pode editar livremente aqui!)
const creatorPicks = [
    { category: '📚 Leitura', title: 'A Sombra do Vento', subtitle: 'Carlos Ruiz Zafón', rating: 5, notes: 'Um livro sobre o amor pelos livros, cheio de mistério e escrita poética.' },
    { category: '⛩️ Animes & Mangás', title: 'Omniscient Reader\'s Viewpoint', subtitle: 'Sing Shong (Manhwa)', rating: 5, notes: 'História inteligente e viciante para maratonar.' },
    { category: '🎬 Filmes & Séries', title: 'A Chegada (Arrival)', subtitle: 'Direção: Denis Villeneuve', rating: 5, notes: 'Ficção científica emocionante sobre linguagem e tempo.' },
    { category: '🎮 Games', title: 'Hollow Knight', subtitle: 'Team Cherry', rating: 5, notes: 'Trilha sonora impecável e exploração maravilhosa.' },
    { category: '🎵 Música', title: 'Folklore (Álbum)', subtitle: 'Taylor Swift', rating: 5, notes: 'Perfeito para colocar de fundo enquanto lê.' }
];

// Elementos da tela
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
const acervoSelect = document.getElementById('acervo-type');
const digitalBox = document.getElementById('digital-upload-box');
const formHeading = document.getElementById('form-heading');

function renderStars(num) {
    const n = Number(num);
    if (!n || n === 0) return '⏳ Sem nota';
    return '⭐'.repeat(n);
}

// NÍVEL 1: Trocar entre Leitura, Mural de Encontros e Cantinho da Criadora
mainButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        mainButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMainSection = btn.dataset.main;

        // Esconde tudo antes de mostrar a seção escolhida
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

// NÍVEL 2: Trocar sub-abas dentro de Leitura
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
    acervoSelect.style.display = isAcervo ? 'block' : 'none';
    themeFilters.style.display = isAcervo ? 'flex' : 'none';
    digitalBox.style.display = (isAcervo && acervoSelect.value.includes('Digital')) ? 'block' : 'none';

    renderBooks();
}

acervoSelect.addEventListener('change', () => {
    digitalBox.style.display = acervoSelect.value.includes('Digital') ? 'block' : 'none';
});

// Filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentThemeFilter = btn.dataset.filter;
        renderBooks();
    });
});

document.querySelectorAll('.meet-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.meet-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMeetFilter = btn.dataset.mfilter;
        renderMeetings();
    });
});

document.querySelectorAll('.creator-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.creator-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCreatorFilter = btn.dataset.cfilter;
        renderCreatorPicks();
    });
});

// Salvar Livro
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newBook = {
        id: Date.now(),
        tab: currentLeituraTab,
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        member: document.getElementById('member-name').value || 'Membro do Clube',
        theme: document.getElementById('theme').value,
        rating: Number(document.getElementById('rating').value),
        acervoType: currentLeituraTab === 'acervo' ? acervoSelect.value : '',
        notes: document.getElementById('notes').value
    };

    books.unshift(newBook);
    localStorage.setItem('clubeLivroV3', JSON.stringify(books));
    bookForm.reset();
    renderBooks();
});

// Salvar Encontro no Mural
meetingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newMeeting = {
        id: Date.now(),
        category: document.getElementById('meet-category').value,
        title: document.getElementById('meet-title').value,
        format: document.getElementById('meet-format').value,
        datetime: document.getElementById('meet-datetime').value,
        location: document.getElementById('meet-location').value,
        host: document.getElementById('meet-host').value,
        desc: document.getElementById('meet-desc').value
    };

    meetings.unshift(newMeeting);
    localStorage.setItem('clubeEncontrosV2', JSON.stringify(meetings));
    meetingForm.reset();
    renderMeetings();
});

function deleteBook(id) {
    books = books.filter(b => b.id !== id);
    localStorage.setItem('clubeLivroV3', JSON.stringify(books));
    renderBooks();
}

function deleteMeeting(id) {
    meetings = meetings.filter(m => m.id !== id);
    localStorage.setItem('clubeEncontrosV2', JSON.stringify(meetings));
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
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div>
                <div class="badges">
                    <span class="badge">${book.theme}</span>
                    ${book.acervoType ? `<span class="badge">${book.acervoType}</span>` : ''}
                </div>
                <h3>${book.title}</h3>
                <p class="author">por ${book.author}</p>
                <p style="margin: 8px 0;">${renderStars(book.rating)}</p>
                ${book.notes ? `<p class="notes">${book.notes}</p>` : ''}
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
        booksGrid.innerHTML = '<p style="color: #6e6259; font-family: sans-serif;">Avalie livros na sub-aba <strong>Clube & Resenhas</strong> para gerar o pódio!</p>';
        return;
    }

    topBooks.forEach((book, index) => {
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
            </div>
            <div class="card-footer">
                <span>Indicado por: ${book.member}</span>
            </div>
        `;
        booksGrid.appendChild(card);
    });
}

// Renderizar Mural de Encontros (Multitema)
function renderMeetings() {
    booksGrid.innerHTML = '';
    let filtered = meetings;
    if (currentMeetFilter !== 'Todos') {
        filtered = meetings.filter(m => m.category === currentMeetFilter);
    }

    if (filtered.length === 0) {
        booksGrid.innerHTML = '<p style="color: #6e6259; font-family: sans-serif;">Nenhum encontro agendado para esta categoria.</p>';
        return;
    }

    filtered.forEach(m => {
        const isLink = m.location.startsWith('http');
        const locationHtml = isLink
            ? `<a href="${m.location}" target="_blank" class="meet-link">🔗 Acessar link do encontro</a>`
            : `<p style="font-family: sans-serif; font-size: 0.9rem; margin-top: 8px;">📍 <strong>Local:</strong> ${m.location}</p>`;

        const card = document.createElement('div');
        card.className = 'book-card mural-card';
        card.innerHTML = `
            <div>
                <div class="badges">
                    <span class="badge">${m.category}</span>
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

// Renderizar Indicações da Criadora (Multitema)
function renderCreatorPicks() {
    booksGrid.innerHTML = '';
    let filtered = creatorPicks;
    if (currentCreatorFilter !== 'Todos') {
        filtered = creatorPicks.filter(p => p.category === currentCreatorFilter);
    }

    filtered.forEach(pick => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div>
                <div class="badges">
                    <span class="badge">${pick.category}</span>
                    <span class="badge rank-badge">✨ Indicação</span>
                </div>
                <h3>${pick.title}</h3>
                <p class="author">${pick.subtitle}</p>
                <p style="margin: 8px 0;">${renderStars(pick.rating)}</p>
                <p class="notes">${pick.notes}</p>
            </div>
        `;
        booksGrid.appendChild(card);
    });
}

// Inicia na aba Leitura
updateLeituraView();
