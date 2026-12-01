let currentTab = 'lidos';
let currentThemeFilter = 'Todos';

const tabNames = {
    'lidos': '✅ Lidos no Ano',
    'quero-ler': '📌 Quero Ler',
    'diario': '✍️ Diário de Leitura',
    'clube': '👥 Clube & Resenhas',
    'acervo': '📚 Acervo & Trocas'
};

// Exemplos iniciais para você visualizar como fica
let books = JSON.parse(localStorage.getItem('clubeLivroV1')) || [
    { id: 1, tab: 'lidos', title: 'Torto Arado', author: 'Itamar Vieira Junior', member: 'Você', theme: 'Clássicos / Outros', rating: '⭐⭐⭐⭐⭐', acervoType: '', notes: 'Leitura marcante do ano.' },
    { id: 2, tab: 'quero-ler', title: 'O Priorado da Laranjeira', author: 'Samantha Shannon', member: 'Você', theme: 'Fantasia', rating: 'Sem nota', acervoType: '', notes: 'Próxima fantasia épica da lista.' },
    { id: 3, tab: 'diario', title: 'A Biblioteca da Meia-Noite', author: 'Matt Haig', member: 'Você', theme: 'Ficção Científica', rating: '⭐⭐⭐⭐', acervoType: '', notes: 'Página 142: Reflexão incrível sobre escolhas e arrependimentos.' },
    { id: 4, tab: 'clube', title: 'Jantar Secreto', author: 'Raphael Montes', member: 'Mariana', theme: 'Suspense / Thriller', rating: '⭐⭐⭐⭐⭐', acervoType: '', notes: 'O final me deixou sem palavras! Melhor escolha do clube.' },
    { id: 5, tab: 'acervo', title: 'Duna (Edição Capa Dura)', author: 'Frank Herbert', member: 'Lucas', theme: 'Ficção Científica', rating: '⭐⭐⭐⭐⭐', acervoType: '🤝 Empréstimo (Físico)', notes: 'Disponível para emprestar por 30 dias.' },
    { id: 6, tab: 'acervo', title: 'Solo Leveling - Vol. 1 (EPUB)', author: 'Chugong', member: 'Ana', theme: 'Mangá / Manhwa', rating: '⭐⭐⭐⭐⭐', acervoType: '📱 Digital (EPUB / PDF)', notes: 'Arquivo leve em português pronto para baixar.' }
];

const form = document.getElementById('book-form');
const booksGrid = document.getElementById('books-grid');
const tabButtons = document.querySelectorAll('.tab-btn');
const filterButtons = document.querySelectorAll('.filter-btn');
const acervoSelect = document.getElementById('acervo-type');
const digitalBox = document.getElementById('digital-upload-box');
const themeFilters = document.getElementById('theme-filters');
const formHeading = document.getElementById('form-heading');

// Alternar Abas
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTab = btn.dataset.tab;
        formHeading.textContent = `Adicionar em: ${tabNames[currentTab]}`;

        // Mostra opções extras apenas na aba Acervo
        const isAcervo = currentTab === 'acervo';
        acervoSelect.style.display = isAcervo ? 'block' : 'none';
        themeFilters.style.display = isAcervo ? 'flex' : 'none';
        digitalBox.style.display = (isAcervo && acervoSelect.value.includes('Digital')) ? 'block' : 'none';

        renderBooks();
    });
});

// Mostrar campo de arquivo se escolher "Digital"
acervoSelect.addEventListener('change', () => {
    digitalBox.style.display = acervoSelect.value.includes('Digital') ? 'block' : 'none';
});

// Filtrar por Tema no Acervo
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentThemeFilter = btn.dataset.filter;
        renderBooks();
    });
});

// Salvar novo livro
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const newBook = {
        id: Date.now(),
        tab: currentTab,
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        member: document.getElementById('member-name').value || 'Membro do Clube',
        theme: document.getElementById('theme').value,
        rating: document.getElementById('rating').value,
        acervoType: currentTab === 'acervo' ? acervoSelect.value : '',
        notes: document.getElementById('notes').value
    };

    books.unshift(newBook);
    localStorage.setItem('clubeLivroV1', JSON.stringify(books));
    form.reset();
    renderBooks();
});

function deleteBook(id) {
    books = books.filter(b => b.id !== id);
    localStorage.setItem('clubeLivroV1', JSON.stringify(books));
    renderBooks();
}

function renderBooks() {
    booksGrid.innerHTML = '';

    let filtered = books.filter(b => b.tab === currentTab);

    if (currentTab === 'acervo' && currentThemeFilter !== 'Todos') {
        filtered = filtered.filter(b => b.theme === currentThemeFilter);
    }

    if (filtered.length === 0) {
        booksGrid.innerHTML = '<p style="color: #6e6259; font-family: sans-serif;">Nenhum livro cadastrado aqui ainda.</p>';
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
                <p style="margin: 8px 0;">${book.rating}</p>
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

renderBooks();
