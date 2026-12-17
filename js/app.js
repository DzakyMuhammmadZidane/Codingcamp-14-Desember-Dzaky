// ========== Constants & State ==========
const STORAGE_KEYS = {
    TODOS: 'lifedashboard_todos',
    LINKS: 'lifedashboard_links',
    USERNAME: 'lifedashboard_username',
    TIMER_DURATION: 'lifedashboard_timer_duration'
};

let timerInterval = null;
let timerSeconds = 0;
let timerDuration = 25; // Default 25 minutes
let isTimerRunning = false;
let currentEditTodoId = null;

// ========== DOM Elements ==========
const elements = {
    // Clock & Greeting
    timeEl: document.getElementById('time'),
    dateEl: document.getElementById('date'),
    greetingEl: document.getElementById('greeting'),
    btnEditName: document.getElementById('btnEditName'),
    
    // Timer
    timerDisplay: document.getElementById('timerDisplay'),
    btnStart: document.getElementById('btnStart'),
    btnStop: document.getElementById('btnStop'),
    btnReset: document.getElementById('btnReset'),
    btnTimerSettings: document.getElementById('btnTimerSettings'),
    
    // To-Do List
    todoInput: document.getElementById('todoInput'),
    btnAddTodo: document.getElementById('btnAddTodo'),
    todoList: document.getElementById('todoList'),
    
    // Links
    linkName: document.getElementById('linkName'),
    linkUrl: document.getElementById('linkUrl'),
    btnAddLink: document.getElementById('btnAddLink'),
    linksContainer: document.getElementById('linksContainer'),
    
    // Modals
    modalEditName: document.getElementById('modalEditName'),
    inputUserName: document.getElementById('inputUserName'),
    btnSaveName: document.getElementById('btnSaveName'),
    btnCancelName: document.getElementById('btnCancelName'),
    
    modalEditTodo: document.getElementById('modalEditTodo'),
    inputEditTodo: document.getElementById('inputEditTodo'),
    btnSaveTodo: document.getElementById('btnSaveTodo'),
    btnCancelTodo: document.getElementById('btnCancelTodo'),
    
    modalTimerSettings: document.getElementById('modalTimerSettings'),
    inputTimerMinutes: document.getElementById('inputTimerMinutes'),
    btnSaveTimer: document.getElementById('btnSaveTimer'),
    btnCancelTimer: document.getElementById('btnCancelTimer')
};

// ========== Local Storage Functions ==========
function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function loadFromStorage(key, defaultValue = null) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
}

// ========== Clock & Greeting Functions ==========
function updateClock() {
    const now = new Date();
    
    // Update time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    elements.timeEl.textContent = `${hours}:${minutes}:${seconds}`;
    
    // Update date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    elements.dateEl.textContent = now.toLocaleDateString('id-ID', options);
    
    // Update greeting
    updateGreeting(now.getHours());
}

function updateGreeting(hour) {
    let greetingMessage;
    
    if (hour >= 5 && hour < 11) {
        greetingMessage = 'Selamat Pagi';
    } else if (hour >= 11 && hour < 15) {
        greetingMessage = 'Selamat Siang';
    } else if (hour >= 15 && hour < 18) {
        greetingMessage = 'Selamat Sore';
    } else {
        greetingMessage = 'Selamat Malam';
    }
    
    const userName = loadFromStorage(STORAGE_KEYS.USERNAME);
    if (userName) {
        greetingMessage += `, ${userName}`;
    }
    
    elements.greetingEl.textContent = greetingMessage;
}

// ========== Modal Functions ==========
function openModal(modal) {
    modal.classList.add('active');
}

function closeModal(modal) {
    modal.classList.remove('active');
}

// ========== User Name Functions ==========
function handleEditName() {
    const currentName = loadFromStorage(STORAGE_KEYS.USERNAME) || '';
    elements.inputUserName.value = currentName;
    openModal(elements.modalEditName);
    elements.inputUserName.focus();
}

function handleSaveName() {
    const name = elements.inputUserName.value.trim();
    if (name) {
        saveToStorage(STORAGE_KEYS.USERNAME, name);
        updateGreeting(new Date().getHours());
    }
    closeModal(elements.modalEditName);
}

// ========== Timer Functions ==========
function loadTimerDuration() {
    const savedDuration = loadFromStorage(STORAGE_KEYS.TIMER_DURATION);
    if (savedDuration) {
        timerDuration = savedDuration;
    }
    timerSeconds = timerDuration * 60;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    elements.timerDisplay.textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
    if (isTimerRunning) return;
    
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
        } else {
            stopTimer();
            playTimerSound();
            alert('⏰ Pomodoro selesai! Waktunya istirahat.');
        }
    }, 1000);
}

function stopTimer() {
    isTimerRunning = false;
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer() {
    stopTimer();
    timerSeconds = timerDuration * 60;
    updateTimerDisplay();
}

function playTimerSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

function handleTimerSettings() {
    elements.inputTimerMinutes.value = timerDuration;
    openModal(elements.modalTimerSettings);
    elements.inputTimerMinutes.focus();
}

function handleSaveTimer() {
    const minutes = parseInt(elements.inputTimerMinutes.value);
    if (minutes && minutes > 0 && minutes <= 120) {
        timerDuration = minutes;
        saveToStorage(STORAGE_KEYS.TIMER_DURATION, timerDuration);
        resetTimer();
    } else {
        alert('⚠️ Mohon masukkan durasi antara 1 dan 120 menit.');
        return;
    }
    closeModal(elements.modalTimerSettings);
}

// ========== To-Do List Functions ==========
function loadTodos() {
    return loadFromStorage(STORAGE_KEYS.TODOS, []);
}

function saveTodos(todos) {
    saveToStorage(STORAGE_KEYS.TODOS, todos);
}

function renderTodos() {
    const todos = loadTodos();
    elements.todoList.innerHTML = '';
    
    if (todos.length === 0) {
        elements.todoList.innerHTML = '<li style="text-align: center; color: var(--text-secondary); padding: 20px;">Belum ada tugas. Tambahkan tugas baru!</li>';
        return;
    }
    
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;
        
        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <div class="todo-actions">
                <button class="btn-icon edit" title="Edit">✏️</button>
                <button class="btn-icon delete" title="Hapus">🗑️</button>
            </div>
        `;
        
        // Event listeners
        const checkbox = li.querySelector('.todo-checkbox');
        checkbox.addEventListener('change', () => toggleTodo(todo.id));
        
        const editBtn = li.querySelector('.edit');
        editBtn.addEventListener('click', () => handleEditTodo(todo.id));
        
        const deleteBtn = li.querySelector('.delete');
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
        
        elements.todoList.appendChild(li);
    });
}

function addTodo() {
    const text = elements.todoInput.value.trim();
    
    if (!text) {
        alert('⚠️ Mohon masukkan tugas terlebih dahulu.');
        return;
    }
    
    // Check for duplicate tasks
    const todos = loadTodos();
    const isDuplicate = todos.some(todo => 
        todo.text.toLowerCase() === text.toLowerCase()
    );
    
    if (isDuplicate) {
        alert('⚠️ Tugas ini sudah ada dalam daftar!');
        return;
    }
    
    const newTodo = {
        id: Date.now().toString(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.push(newTodo);
    saveTodos(todos);
    renderTodos();
    
    elements.todoInput.value = '';
    elements.todoInput.focus();
}

function toggleTodo(id) {
    const todos = loadTodos();
    const todo = todos.find(t => t.id === id);
    
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos(todos);
        renderTodos();
    }
}

function handleEditTodo(id) {
    const todos = loadTodos();
    const todo = todos.find(t => t.id === id);
    
    if (todo) {
        currentEditTodoId = id;
        elements.inputEditTodo.value = todo.text;
        openModal(elements.modalEditTodo);
        elements.inputEditTodo.focus();
    }
}

function handleSaveEditTodo() {
    if (!currentEditTodoId) return;
    
    const newText = elements.inputEditTodo.value.trim();
    
    if (!newText) {
        alert('⚠️ Tugas tidak boleh kosong.');
        return;
    }
    
    const todos = loadTodos();
    
    // Check for duplicate (excluding current todo)
    const isDuplicate = todos.some(todo => 
        todo.id !== currentEditTodoId && 
        todo.text.toLowerCase() === newText.toLowerCase()
    );
    
    if (isDuplicate) {
        alert('⚠️ Tugas ini sudah ada dalam daftar!');
        return;
    }
    
    const todo = todos.find(t => t.id === currentEditTodoId);
    
    if (todo) {
        todo.text = newText;
        saveTodos(todos);
        renderTodos();
    }
    
    closeModal(elements.modalEditTodo);
    currentEditTodoId = null;
}

function deleteTodo(id) {
    if (confirm('❓ Apakah Anda yakin ingin menghapus tugas ini?')) {
        let todos = loadTodos();
        todos = todos.filter(t => t.id !== id);
        saveTodos(todos);
        renderTodos();
    }
}

// ========== Quick Links Functions ==========
function loadLinks() {
    return loadFromStorage(STORAGE_KEYS.LINKS, []);
}

function saveLinks(links) {
    saveToStorage(STORAGE_KEYS.LINKS, links);
}

function renderLinks() {
    const links = loadLinks();
    elements.linksContainer.innerHTML = '';
    
    if (links.length === 0) {
        elements.linksContainer.innerHTML = '<div style="text-align: center; color: var(--text-secondary); padding: 20px; grid-column: 1 / -1;">Belum ada tautan. Tambahkan tautan favorit Anda!</div>';
        return;
    }
    
    links.forEach(link => {
        const card = document.createElement('div');
        card.className = 'link-card';
        
        card.innerHTML = `
            <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(link.name)}
            </a>
            <div class="link-url">${escapeHtml(link.url)}</div>
            <button class="btn-delete-link">🗑️ Hapus</button>
        `;
        
        const deleteBtn = card.querySelector('.btn-delete-link');
        deleteBtn.addEventListener('click', () => deleteLink(link.id));
        
        elements.linksContainer.appendChild(card);
    });
}

function addLink() {
    const name = elements.linkName.value.trim();
    const url = elements.linkUrl.value.trim();
    
    if (!name || !url) {
        alert('⚠️ Mohon isi nama dan URL tautan.');
        return;
    }
    
    // Validate URL format
    if (!isValidUrl(url)) {
        alert('⚠️ Mohon masukkan URL yang valid (contoh: https://example.com).');
        return;
    }
    
    const links = loadLinks();
    
    const newLink = {
        id: Date.now().toString(),
        name: name,
        url: url,
        createdAt: new Date().toISOString()
    };
    
    links.push(newLink);
    saveLinks(links);
    renderLinks();
    
    elements.linkName.value = '';
    elements.linkUrl.value = '';
    elements.linkName.focus();
}

function deleteLink(id) {
    if (confirm('❓ Apakah Anda yakin ingin menghapus tautan ini?')) {
        let links = loadLinks();
        links = links.filter(l => l.id !== id);
        saveLinks(links);
        renderLinks();
    }
}

function isValidUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
}

// ========== Utility Functions ==========
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ========== Event Listeners ==========
function setupEventListeners() {
    // User Name
    elements.btnEditName.addEventListener('click', handleEditName);
    elements.btnSaveName.addEventListener('click', handleSaveName);
    elements.btnCancelName.addEventListener('click', () => closeModal(elements.modalEditName));
    
    // Timer
    elements.btnStart.addEventListener('click', startTimer);
    elements.btnStop.addEventListener('click', stopTimer);
    elements.btnReset.addEventListener('click', resetTimer);
    elements.btnTimerSettings.addEventListener('click', handleTimerSettings);
    elements.btnSaveTimer.addEventListener('click', handleSaveTimer);
    elements.btnCancelTimer.addEventListener('click', () => closeModal(elements.modalTimerSettings));
    
    // To-Do List
    elements.btnAddTodo.addEventListener('click', addTodo);
    elements.todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });
    elements.btnSaveTodo.addEventListener('click', handleSaveEditTodo);
    elements.btnCancelTodo.addEventListener('click', () => {
        closeModal(elements.modalEditTodo);
        currentEditTodoId = null;
    });
    
    // Quick Links
    elements.btnAddLink.addEventListener('click', addLink);
    elements.linkUrl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addLink();
    });
    
    // Modal close on outside click
    [elements.modalEditName, elements.modalEditTodo, elements.modalTimerSettings].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Escape to close modals
        if (e.key === 'Escape') {
            closeModal(elements.modalEditName);
            closeModal(elements.modalEditTodo);
            closeModal(elements.modalTimerSettings);
            currentEditTodoId = null;
        }
    });
}

// ========== Initialization ==========
function init() {
    // Load timer duration from storage
    loadTimerDuration();
    
    // Start clock
    updateClock();
    setInterval(updateClock, 1000);
    
    // Setup event listeners
    setupEventListeners();
    
    // Render initial data
    renderTodos();
    renderLinks();
    
    console.log('✅ Life Dashboard initialized successfully!');
}

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
