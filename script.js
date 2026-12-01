let currentMainSection = 'leitura';
let currentLeituraTab = 'lidos';
let currentThemeFilter = 'Todos';
let currentAcervoSubView = 'disponiveis'; // 'disponiveis' ou 'finalizados'

const tabNames = {
    'lidos': '✅ Lidos no Ano',
    'quero-ler': '📌 Quero Ler',
    'diario': '✍️ Diário de Leitura',
    'clube': '👥 Clube & Resenhas',
    'acervo': '💰 Vendas, Trocas & Acervo'
};

// Listas 100% vazias por padrão
let books = JSON.parse(localStorage.getItem('storyverseBooksV5')) || [];
let meetings = JSON.parse(localStorage.getItem('storyverseMeetingsV5')) || [];
let creatorPicks = JSON.parse(localStorage.getItem('storyverseCreatorPicksV5')) || [];

// Elementos
const mainButtons = document.querySelectorAll('.main-btn');
const leituraSubtabs = document.getElementById('leitura-subtabs');
const tabButtons = document.querySelectorAll('.tab-btn');

const bookFormSection = document.getElementById('book-form-section');
const meetingsView = document.getElementById('meetings-view');
const creatorView = document.getElementById('creator-view');
const top5Banner = document.getElementById('top5-banner');
const themeFilters = document.getElementById('theme-filters');
const acervoSubnav = document.getElementById('acervo-subnav');
const booksGrid = document.getElementById('books-grid');

const bookForm = document.getElementById('book-form');
const meetingForm = document.getElementById('meeting-form');
const creatorForm = document.getElementById('creator-form');

const acervoExtra = document.getElementById('acervo-extra');
const acervoSelect = document.getElementById('acervo-type');
const contactIgBox = document.getElementById('contact-ig-box');
const saleOptionsBox = document.getElementById('sale-options-box');
const deliveryMethod = document.getElementById('delivery-method');
const salePlatformLink = document.getElementById('sale-platform-link');
const digitalBox = document.getElementById('digital-upload-box');
const formHeading = document.getElementById('form-heading');

function renderStars(num) {
    const n = Number(num);
    if (!n || n === 0) return '⏳ Sem nota';
    return '⭐'.repeat(n);
}

// Alternar campos dinâmicos dentro de Vendas, Trocas & Acervo
function updateAcervoFormFields() {
    const type = acervoSelect.value;
    const isDigital = type.includes('Digital');
    const isSale = type.includes('Venda');

    contactIgBox.style.display = isDigital ? 'none' : 'block';
    saleOptionsBox.style.display = isSale ? 'block' : 'none';
    digitalBox.style.display = isDigital ? 'block' : 'none';

    if (isSale && deliveryMethod.value.includes('plataforma')) {
        salePlatformLink.style.display = 'block';
    } else {
        salePlatformLink.style.display = 'none';
    }
}

acervoSelect.addEventListener('change', updateAcervoFormFields);
deliveryMethod.addEventListener('change', updateAcervoFormFields);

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
        acervoSubnav.style.display = 'none';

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

// Sub-abas internas do Acervo (Disponíveis vs Finalizados)
document.querySelectorAll('.acervo-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.acervo-view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentAcervoSubView = btn.dataset.aview;
        renderBooks();
    });
});

function updateLeituraView() {
    bookFormSection.style.display = 'none';
    top5Banner.style.display = 'none';
    themeFilters.style.display = 'none';
    acervoSubnav.style.display = 'none';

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
    acervoSubnav.style.display = isAcervo ? 'flex' : 'none';

    if (isAcervo) updateAcervoFormFields();

    renderBooks();
}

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

    const selectedAvail = Array.from(document.querySelectorAll('input[name="avail-format"]:checked'))
        .map(cb => cb.value);

    const isAcervo = currentLeituraTab === 'acervo';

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
        affiliateLink: document.getElementById('affiliate-link').value.trim(),
        notes: document.getElementById('notes').value,

        // Campos de Vendas, Trocas & Acervo
        acervoType: isAcervo ? acervoSelect.value : '',
        ownerIg: isAcervo ? document.getElementById('owner-ig').value.trim() : '',
        salePrice: isAcervo ? document.getElementById('sale-price').value.trim() : '',
        deliveryMethod: isAcervo ? deliveryMethod.value : '',
        salePlatformLink: isAcervo ? salePlatformLink.value.trim() : '',

        // Controle de Negociação e Histórico
        dealStatus: 'disponivel', // 'disponivel', 'reservado', 'finalizado'
        partnerName: '',
        partnerIg: '',
        deliveryFeedback: ''
    };

    books.unshift(newBook);
    saveBooks();
    bookForm.reset();
    if (isAcervo) updateAcervoFormFields();
    renderBooks();
});

function saveBooks() {
    localStorage.setItem('storyverseBooksV5', JSON.stringify(books));
}

// Passo 1: Interessado solicita compra, troca, empréstimo ou doação
function requestDeal(id) {
    const buyerName = prompt('Qual o seu nome?');
    if (!buyerName) return;
    const buyerIg = prompt('Qual o seu @ do Instagram para o dono(a) entrar em contato?');
    if (!buyerIg) return;

    const book = books.find(b => b.id === id);
    if (book) {
        book.dealStatus = 'reservado';
        book.partnerName = buyerName.trim();
        book.partnerIg = buyerIg.trim().startsWith('@') ? buyerIg.trim() : '@' + buyerIg.trim();
        saveBooks();
        renderBooks();
    }
}

// Passo 2: Dono dá o aceite e finaliza (sai de Disponíveis e vai para Finalizados)
function acceptAndFinishDeal(id) {
    const book = books.find(b => b.id === id);
    if (!book) return;

    if (!book.partnerName) {
        const manualPartner = prompt('Qual o nome do membro que comprou/trocou/recebeu este livro?');
        if (!manualPartner) return;
        const manualIg = prompt('Qual o @ do Instagram dessa pessoa?');
        book.partnerName = manualPartner.trim();
        book.partnerIg = manualIg ? (manualIg.trim().startsWith('@') ? manualIg.trim() : '@' + manualIg.trim()) : '';
    }

    book.dealStatus = 'finalizado';
    saveBooks();
    renderBooks();
    alert('Negócio concluído! O livro saiu da lista de disponíveis e foi movido para a aba Finalizados.');
}

// Cancelar reserva caso desistam antes de concluir
function cancelReservation(id) {
    const book = books.find(b => b.id === id);
    if (book) {
        book.dealStatus = 'disponivel';
        book.partnerName = '';
        book.partnerIg = '';
        saveBooks();
        renderBooks();
    }
}

// Passo 3: Comprador/Recebedor confirma entrega e condições na aba Finalizados
function confirmDeliveryCondition(id) {
    const condition = prompt('O livro foi entregue? Como estão as condições dele? (ex: Entregue em mãos, perfeito estado!)');
    if (!condition) return;

    const book = books.find(b => b.id === id);
    if (book) {
        book.deliveryFeedback = condition.trim();
        saveBooks();
        renderBooks();
    }
}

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
    localStorage.setItem('storyverseMeetingsV5', JSON.stringify(meetings));
    meetingForm.reset();
    renderMeetings();
});

// Salvar Indicação da Criadora
creatorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const selectedAvail = Array.from(document.querySelectorAll('input[name="cp-avail"]:checked'))
        .map(cb => cb.value);

    const newPick = {
        id: Date.now(),
        title: document.getElementById('cp-title').value,
        author: document.getElementById('cp-author').value,
        theme: document.getElementById('cp-theme').value,
        readFormat: document.getElementById('cp-read-format').value,
        availableFormats: selectedAvail,
        rating: Number(document.getElementById('cp-rating').value),
        affiliateLink: document.getElementById('cp-link').value.trim(),
        notes: document.getElementById('cp-notes').value
    };

    creatorPicks.unshift(newPick);
    localStorage.setItem('storyverseCreatorPicksV5', JSON.stringify(creatorPicks));
    creatorForm.reset();
    renderCreatorPicks();
});

function deleteBook(id) {
    books = books.filter(b => b.id !== id);
    saveBooks();
    renderBooks();
}

function deleteMeeting(id) {
    meetings = meetings.filter(m => m.id !== id);
    localStorage.setItem('storyverseMeetingsV5', JSON.stringify(meetings));
    renderMeetings();
}

function deleteCreatorPick(id) {
    creatorPicks = creatorPicks.filter(p => p.id !== id);
    localStorage.setItem('storyverseCreatorPicksV5', JSON.stringify(creatorPicks));
    renderCreatorPicks();
}

// Renderizar Livros
function renderBooks() {
    booksGrid.innerHTML = '';
    let filtered = books.filter(b => b.tab === currentLeituraTab);

    if (currentLeituraTab === 'acervo') {
        if (currentAcervoSubView === 'disponiveis') {
            filtered = filtered.filter(b => b.dealStatus !== 'finalizado');
        } else {
            filtered = filtered.filter(b => b.dealStatus === 'finalizado');
        }

        if (currentThemeFilter !== 'Todos') {
            filtered = filtered.filter(b => b.theme === currentThemeFilter);
        }
    }

    if (filtered.length === 0) {
        booksGrid.innerHTML = '<p style="color: #6e6259; font-family: sans-serif;">Nenhum item cadastrado nesta visualização.</p>';
        return;
    }

    filtered.forEach(book => {
        const availText = (book.availableFormats && book.availableFormats.length > 0)
            ? `<p class="avail-info"><strong>Disponível em:</strong> ${book.availableFormats.join(' • ')}</p>`
            : '';

        const buyButton = book.affiliateLink
            ? `<a href="${book.affiliateLink}" target="_blank" rel="noopener noreferrer" class="buy-btn">🛒 Onde comprar</a>`
            : '';

        // Detalhes extras caso seja da aba Vendas, Trocas & Acervo
        let acervoDetailsHtml = '';
        let statusBadgeHtml = '';

        if (currentLeituraTab === 'acervo') {
            const isPhysicalDeal = !book.acervoType.includes('Digital');
            const formattedOwnerIg = book.ownerIg
                ? (book.ownerIg.startsWith('@') ? book.ownerIg : '@' + book.ownerIg)
                : 'Não informado';

            if (book.dealStatus === 'reservado') {
                statusBadgeHtml = `<span class="badge reserved-badge">⏳ Reservado</span>`;
            } else if (book.dealStatus === 'finalizado') {
                statusBadgeHtml = `<span class="badge done-badge">✅ Transação Concluída</span>`;
            }

            if (isPhysicalDeal) {
                acervoDetailsHtml += `
                    <div class="deal-info">
                        ${book.salePrice ? `<p><strong>💵 Valor:</strong> ${book.salePrice}</p>` : ''}
                        ${book.acervoType.includes('Venda') ? `<p><strong>🚚 Entrega:</strong> ${book.deliveryMethod}</p>` : ''}
                        <p><strong>📸 Contato do dono(a):</strong> ${formattedOwnerIg}</p>
                        ${book.salePlatformLink ? `<a href="${book.salePlatformLink}" target="_blank" class="meet-link">🔗 Ver anúncio na plataforma</a>` : ''}
                    </div>
                `;

                // Se estiver em Disponíveis
                if (book.dealStatus === 'disponivel') {
                    acervoDetailsHtml += `
                        <button class="action-btn btn-interest" onclick="requestDeal(${book.id})">🙋 Tenho interesse (Solicitar)</button>
                    `;
                } else if (book.dealStatus === 'reservado') {
                    acervoDetailsHtml += `
                        <div class="history-box">
                            <p><strong>Interessado(a):</strong> ${book.partnerName} (${book.partnerIg})</p>
                            <button class="action-btn" onclick="acceptAndFinishDeal(${book.id})">✅ Aceitar e Concluir Negócio</button>
                            <button class="btn-delete" style="width:100%; margin-top:6px;" onclick="cancelReservation(${book.id})">Cancelar reserva</button>
                        </div>
                    `;
                } else if (book.dealStatus === 'finalizado') {
                    // Histórico na aba Finalizados
                    acervoDetailsHtml += `
                        <div class="history-box">
                            <p><strong>📤 Anunciante:</strong> ${book.member} (${formattedOwnerIg})</p>
                            <p><strong>📥 Recebedor/Comprador:</strong> ${book.partnerName} (${book.partnerIg})</p>
                            <p style="margin-top:6px;"><strong>📦 Entrega e condições:</strong> ${book.deliveryFeedback ? book.deliveryFeedback : '<em>Aguardando confirmação do recebedor...</em>'}</p>
                            ${!book.deliveryFeedback ? `<button class="action-btn btn-confirm-delivery" onclick="confirmDeliveryCondition(${book.id})">📦 Confirmar Entrega e Condições</button>` : ''}
                        </div>
                    `;
                }
            }
        }

        const card = document.createElement('div');
        card.className = `book-card ${book.dealStatus === 'finalizado' ? 'finalizado-card' : ''}`;
        card.innerHTML = `
            <div>
                <div class="badges">
                    <span class="badge">${book.theme}</span>
                    ${book.readFormat ? `<span class="badge">${book.readFormat}</span>` : ''}
                    ${book.acervoType ? `<span class="badge">${book.acervoType}</span>` : ''}
                    ${statusBadgeHtml}
                </div>
                <h3>${book.title}</h3>
                <p class="author">por ${book.author}</p>
                ${availText}
                <p style="margin: 8px 0;">${renderStars(book.rating)}</p>
                ${book.notes ? `<p class="notes">${book.notes}</p>` : ''}
                ${acervoDetailsHtml}
                ${buyButton}
            </div>
            <div class="card-footer">
                <span>👤 ${book.member}</span>
                ${book.dealStatus !== 'finalizado' ? `<button class="btn-delete" onclick="deleteBook(${book.id})">Remover</button>` : '<span>🔒 Registro histórico</span>'}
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

// Renderizar Indicações da Criadora
function renderCreatorPicks() {
    booksGrid.innerHTML = '';
    if (creatorPicks.length === 0) {
        booksGrid.innerHTML = '<p style="color: #6e6259; font-family: sans-serif;">Nenhuma indicação publicada ainda.</p>';
        return;
    }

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
            <div class="card-footer">
                <span>✨ Indicação da Criadora</span>
                <button class="btn-delete" onclick="deleteCreatorPick(${pick.id})">Remover</button>
            </div>
        `;
        booksGrid.appendChild(card);
    });
}

// Inicia na aba Leitura
updateLeituraView();
