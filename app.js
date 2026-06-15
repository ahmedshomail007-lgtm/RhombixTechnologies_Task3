// Sample Mock Database Matrix with High-End Cover Image Links
const initialMockBooks = [
    { id: "101", title: "The Midnight Library", author: "Matt Haig", category: "Fiction", isBorrowed: false, cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&auto=format&fit=crop&q=60" },
    { id: "102", title: "Dune", author: "Frank Herbert", category: "Sci-Fi & Fantasy", isBorrowed: true, cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&auto=format&fit=crop&q=60" },
    { id: "103", title: "Steve Jobs", author: "Walter Isaacson", category: "Biography", isBorrowed: false, cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&auto=format&fit=crop&q=60" },
    { id: "104", title: "Atomic Habits", author: "James Clear", category: "Self-Help", isBorrowed: false, cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&auto=format&fit=crop&q=60" },
    { id: "105", title: "Clean Code", author: "Robert C. Martin", category: "Technology", isBorrowed: false, cover: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400&auto=format&fit=crop&q=60" },
    { id: "106", title: "Project Hail Mary", author: "Andy Weir", category: "Sci-Fi & Fantasy", isBorrowed: false, cover: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400&auto=format&fit=crop&q=60" },
    { id: "107", title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", isBorrowed: false, cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&auto=format&fit=crop&q=60" },
    { id: "108", title: "Deep Work", author: "Cal Newport", category: "Self-Help", isBorrowed: true, cover: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&auto=format&fit=crop&q=60" },
    { id: "109", title: "You Don't Know JS", author: "Kyle Simpson", category: "Technology", isBorrowed: false, cover: "https://images.unsplash.com/photo-1516116211223-5c359a36298a?w=400&auto=format&fit=crop&q=60" },
    { id: "110", title: "Elon Musk", author: "Walter Isaacson", category: "Biography", isBorrowed: false, cover: "https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?w=400&auto=format&fit=crop&q=60" },
    { id: "111", title: "The Hobbit", author: "J.R.R. Tolkien", category: "Sci-Fi & Fantasy", isBorrowed: false, cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=60" },
    { id: "112", title: "Can't Hurt Me", author: "David Goggins", category: "Self-Help", isBorrowed: false, cover: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&auto=format&fit=crop&q=60" },
    { id: "113", title: "Eloquent JavaScript", author: "Marijn Haverbeke", category: "Technology", isBorrowed: false, cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&auto=format&fit=crop&q=60" }
];

// Fallback logic initialization
let storedBooks = JSON.parse(localStorage.getItem('books'));
if (!storedBooks || storedBooks.length === 0) {
    storedBooks = initialMockBooks;
    localStorage.setItem('books', JSON.stringify(storedBooks));
}

let state = {
    books: storedBooks,
    history: JSON.parse(localStorage.getItem('history')) || [
        { id: "h1", title: "Dune", type: "borrow", timestamp: "02:14 PM" },
        { id: "h2", title: "Deep Work", type: "borrow", timestamp: "04:30 PM" }
    ],
    filters: {
        searchQuery: '',
        category: 'All'
    }
};

// Target Interface Nodes
const bookForm = document.getElementById('book-form');
const bookGrid = document.getElementById('book-grid');
const searchInput = document.getElementById('search-input');
const filterCategory = document.getElementById('filter-category');
const historyList = document.getElementById('history-list');
const emptyState = document.getElementById('empty-state');

// Target Tracker Elements
const totalCountEl = document.getElementById('total-books-count');
const borrowedCountEl = document.getElementById('borrowed-books-count');
const collectionBadge = document.getElementById('collection-badge');

// Commit Changes to LocalStorage and Redraw UI Components
function updateUI() {
    localStorage.setItem('books', JSON.stringify(state.books));
    localStorage.setItem('history', JSON.stringify(state.history));
    
    renderBooks();
    renderHistory();
    updateStats();
}

// Recalculate Dashboard Statistics
function updateStats() {
    const total = state.books.length;
    const borrowed = state.books.filter(b => b.isBorrowed).length;
    
    totalCountEl.textContent = total;
    borrowedCountEl.textContent = borrowed;
    collectionBadge.textContent = `${total} ${total === 1 ? 'Book' : 'Books'}`;
}

// Generate Book Showcase Cards on Grid Container
function renderBooks() {
    bookGrid.innerHTML = '';
    
    const filteredBooks = state.books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(state.filters.searchQuery.toLowerCase()) ||
                              book.author.toLowerCase().includes(state.filters.searchQuery.toLowerCase());
        const matchesCategory = state.filters.category === 'All' || book.category === state.filters.category;
        
        return matchesSearch && matchesCategory;
    });

    if (filteredBooks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }

    filteredBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = `book-card ${book.isBorrowed ? 'borrowed' : ''}`;
        
        // Define a fallback generic layout cover image if user custom adds a card without image link
        const coverImage = book.cover || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&auto=format&fit=crop&q=60';
        
        card.innerHTML = `
            <div style="display: flex; gap: 16px; align-items: flex-start;">
                <img src="${coverImage}" alt="${book.title}" style="width: 75px; height: 105px; object-fit: cover; border-radius: 8px; border: 1px solid var(--border-color); flex-shrink: 0;">
                <div style="flex-grow: 1; min-width: 0;">
                    <span class="card-tag">${book.category}</span>
                    <div class="book-info" style="margin-top: 8px;">
                        <h4 style="font-size: 16px; margin-bottom: 2px;" title="${book.title}">${book.title}</h4>
                        <p style="font-size: 13px;">by ${book.author}</p>
                    </div>
                </div>
            </div>
            <div class="card-actions">
                ${book.isBorrowed 
                    ? `<button class="btn-action btn-return" onclick="toggleBorrow('${book.id}')"><i class="fa-solid fa-rotate-left"></i> Return</button>`
                    : `<button class="btn-action btn-borrow" onclick="toggleBorrow('${book.id}')"><i class="fa-solid fa-hand-holding"></i> Borrow</button>`
                }
                <button class="btn-action btn-delete" onclick="deleteBook('${book.id}')" title="Delete Book">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>
        `;
        bookGrid.appendChild(card);
    });
}

// Generate Log Stream Items
function renderHistory() {
    historyList.innerHTML = '';
    
    if (state.history.length === 0) {
        historyList.innerHTML = `<li class="history-item" style="border:none; background:transparent; color:var(--text-muted)">No activity logged yet.</li>`;
        return;
    }

    [...state.history].reverse().forEach(item => {
        const li = document.createElement('li');
        li.className = `history-item ${item.type === 'return' ? 'returned' : ''}`;
        li.innerHTML = `
            <div>
                <strong>${item.title}</strong> was ${item.type === 'borrow' ? 'borrowed' : 'returned'}
            </div>
            <div class="history-time">${item.timestamp}</div>
        `;
        historyList.appendChild(li);
    });
}

// Listen for New Form Intake Event
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Choose a fallback generic image style layout dynamically matching added context
    const categoryImages = {
        "Fiction": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
        "Sci-Fi & Fantasy": "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400",
        "Biography": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
        "Self-Help": "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400",
        "Technology": "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400"
    };

    const selectedCategory = document.getElementById('book-category').value;
    
    const newBook = {
        id: Date.now().toString(),
        title: document.getElementById('book-title').value.trim(),
        author: document.getElementById('book-author').value.trim(),
        category: selectedCategory,
        isBorrowed: false,
        cover: categoryImages[selectedCategory] || categoryImages["Fiction"]
    };

    state.books.push(newBook);
    bookForm.reset();
    updateUI();
});

// Handle State Variable Alteration: Borrow Toggle
window.toggleBorrow = function(id) {
    const book = state.books.find(b => b.id === id);
    if (!book) return;

    book.isBorrowed = !book.isBorrowed;
    
    const logEntry = {
        id: Date.now().toString(),
        title: book.title,
        type: book.isBorrowed ? 'borrow' : 'return',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    state.history.push(logEntry);
    updateUI();
};

// Handle State Variable Alteration: Deletion Request
window.deleteBook = function(id) {
    state.books = state.books.filter(b => b.id !== id);
    updateUI();
};

// Bind Keyup and Filter State Value Change Listeners
searchInput.addEventListener('input', (e) => {
    state.filters.searchQuery = e.target.value;
    renderBooks();
});

filterCategory.addEventListener('change', (e) => {
    state.filters.category = e.target.value;
    renderBooks();
});

// Initialize Initial Core Rendering Pipeline
updateUI();