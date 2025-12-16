// ========================================
// STATE MANAGEMENT
// ========================================

let concepts = [];
let sourceNames = ['Source 1', 'Source 2', 'Source 3', 'Source 4', 'Source 5'];
let checkboxStates = {}; // { conceptId: [bool, bool, bool, bool, bool] }

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    initializeSourceNames();
    initializeConcepts();
    renderConcepts();
    updateStats();
    attachEventListeners();
});

// ========================================
// LOCAL STORAGE
// ========================================

function saveToStorage() {
    const data = {
        concepts,
        sourceNames,
        checkboxStates
    };
    localStorage.setItem('pythonLearningTracker', JSON.stringify(data));
}

function loadFromStorage() {
    const stored = localStorage.getItem('pythonLearningTracker');
    if (stored) {
        const data = JSON.parse(stored);
        concepts = data.concepts || [];
        sourceNames = data.sourceNames || sourceNames;
        checkboxStates = data.checkboxStates || {};
    } else {
        // Initialize with sample data if first time
        initializeDefaultConcepts();
    }
}

function initializeDefaultConcepts() {
    concepts = [
        { id: generateId(), name: 'Variables & Data Types' },
        { id: generateId(), name: 'Control Flow (if/else)' },
        { id: generateId(), name: 'Loops (for/while)' },
        { id: generateId(), name: 'Functions' },
        { id: generateId(), name: 'Lists & Tuples' },
        { id: generateId(), name: 'Dictionaries' },
        { id: generateId(), name: 'Classes & Objects' },
        { id: generateId(), name: 'File I/O' },
        { id: generateId(), name: 'Exception Handling' },
        { id: generateId(), name: 'Modules & Packages' }
    ];
    
    // Initialize checkbox states
    concepts.forEach(concept => {
        checkboxStates[concept.id] = [false, false, false, false, false];
    });
    
    saveToStorage();
}

function generateId() {
    return 'concept_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// ========================================
// SOURCE NAMES MANAGEMENT
// ========================================

function initializeSourceNames() {
    const inputs = document.querySelectorAll('.source-name-input');
    inputs.forEach((input, index) => {
        input.value = sourceNames[index];
        input.addEventListener('change', (e) => {
            sourceNames[index] = e.target.value || `Source ${index + 1}`;
            saveToStorage();
        });
    });
}

// ========================================
// CONCEPTS MANAGEMENT
// ========================================

function initializeConcepts() {
    const conceptsList = document.getElementById('conceptsList');
    
    // Show empty state if no concepts
    if (concepts.length === 0) {
        showEmptyState();
    }
}

function showEmptyState() {
    const conceptsList = document.getElementById('conceptsList');
    conceptsList.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">📚</div>
            <div class="empty-state-text">No concepts yet</div>
            <div class="empty-state-hint">Click the + button to add your first Python concept</div>
        </div>
    `;
}

function renderConcepts() {
    const conceptsList = document.getElementById('conceptsList');
    const sourcesContent = document.getElementById('sourcesContent');
    
    if (concepts.length === 0) {
        showEmptyState();
        sourcesContent.innerHTML = '';
        return;
    }
    
    // Render concepts in sidebar
    conceptsList.innerHTML = concepts.map((concept, index) => {
        const progress = calculateProgress(concept.id);
        return `
            <div class="concept-item" draggable="true" data-id="${concept.id}" data-index="${index}">
                <div class="concept-header">
                    <span class="concept-name">${escapeHtml(concept.name)}</span>
                    <button class="delete-btn" onclick="deleteConcept('${concept.id}')" title="Delete concept">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
                <div class="concept-progress">
                    <div class="concept-progress-bar" style="width: ${progress}%"></div>
                </div>
            </div>
        `;
    }).join('');
    
    // Render source checkboxes
    sourcesContent.innerHTML = concepts.map(concept => {
        const states = checkboxStates[concept.id] || [false, false, false, false, false];
        return `
            <div class="source-row" data-concept-id="${concept.id}">
                ${states.map((checked, sourceIndex) => `
                    <div class="source-checkbox-wrapper">
                        <label class="custom-checkbox">
                            <input type="checkbox" 
                                   ${checked ? 'checked' : ''} 
                                   onchange="toggleCheckbox('${concept.id}', ${sourceIndex})">
                            <span class="checkmark"></span>
                        </label>
                    </div>
                `).join('')}
            </div>
        `;
    }).join('');
    
    // Attach drag and drop listeners
    attachDragListeners();
}

function addConcept(name) {
    if (!name.trim()) return;
    
    const newConcept = {
        id: generateId(),
        name: name.trim()
    };
    
    concepts.push(newConcept);
    checkboxStates[newConcept.id] = [false, false, false, false, false];
    
    saveToStorage();
    renderConcepts();
    updateStats();
}

function deleteConcept(id) {
    if (!confirm('Are you sure you want to delete this concept?')) return;
    
    concepts = concepts.filter(c => c.id !== id);
    delete checkboxStates[id];
    
    saveToStorage();
    renderConcepts();
    updateStats();
}

function toggleCheckbox(conceptId, sourceIndex) {
    if (!checkboxStates[conceptId]) {
        checkboxStates[conceptId] = [false, false, false, false, false];
    }
    
    checkboxStates[conceptId][sourceIndex] = !checkboxStates[conceptId][sourceIndex];
    
    saveToStorage();
    updateConceptProgress(conceptId);
    updateStats();
}

function calculateProgress(conceptId) {
    const states = checkboxStates[conceptId] || [false, false, false, false, false];
    const completed = states.filter(s => s).length;
    return (completed / 5) * 100;
}

function updateConceptProgress(conceptId) {
    const conceptItem = document.querySelector(`[data-id="${conceptId}"]`);
    if (conceptItem) {
        const progressBar = conceptItem.querySelector('.concept-progress-bar');
        const progress = calculateProgress(conceptId);
        progressBar.style.width = `${progress}%`;
    }
}

// ========================================
// DRAG AND DROP
// ========================================

let draggedElement = null;
let draggedIndex = null;

function attachDragListeners() {
    const conceptItems = document.querySelectorAll('.concept-item');
    
    conceptItems.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragover', handleDragOver);
        item.addEventListener('drop', handleDrop);
        item.addEventListener('dragenter', handleDragEnter);
        item.addEventListener('dragleave', handleDragLeave);
        item.addEventListener('dragend', handleDragEnd);
    });
}

function handleDragStart(e) {
    draggedElement = this;
    draggedIndex = parseInt(this.dataset.index);
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', this.innerHTML);
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    e.dataTransfer.dropEffect = 'move';
    return false;
}

function handleDragEnter(e) {
    if (this !== draggedElement) {
        this.classList.add('drag-over');
    }
}

function handleDragLeave(e) {
    this.classList.remove('drag-over');
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }
    
    this.classList.remove('drag-over');
    
    if (draggedElement !== this) {
        const targetIndex = parseInt(this.dataset.index);
        
        // Reorder concepts array
        const [removed] = concepts.splice(draggedIndex, 1);
        concepts.splice(targetIndex, 0, removed);
        
        saveToStorage();
        renderConcepts();
    }
    
    return false;
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    
    // Remove drag-over class from all items
    document.querySelectorAll('.concept-item').forEach(item => {
        item.classList.remove('drag-over');
    });
}

// ========================================
// STATISTICS
// ========================================

function updateStats() {
    const totalConceptsEl = document.getElementById('totalConcepts');
    const overallProgressEl = document.getElementById('overallProgress');
    
    totalConceptsEl.textContent = concepts.length;
    
    if (concepts.length === 0) {
        overallProgressEl.textContent = '0%';
        return;
    }
    
    let totalChecks = 0;
    let completedChecks = 0;
    
    concepts.forEach(concept => {
        const states = checkboxStates[concept.id] || [false, false, false, false, false];
        totalChecks += 5;
        completedChecks += states.filter(s => s).length;
    });
    
    const progress = totalChecks > 0 ? Math.round((completedChecks / totalChecks) * 100) : 0;
    overallProgressEl.textContent = `${progress}%`;
}

// ========================================
// EVENT LISTENERS
// ========================================

function attachEventListeners() {
    const addConceptBtn = document.getElementById('addConceptBtn');
    const addConceptForm = document.getElementById('addConceptForm');
    const conceptInput = document.getElementById('conceptInput');
    const saveConceptBtn = document.getElementById('saveConceptBtn');
    const cancelConceptBtn = document.getElementById('cancelConceptBtn');
    
    addConceptBtn.addEventListener('click', () => {
        addConceptForm.classList.remove('hidden');
        conceptInput.focus();
    });
    
    cancelConceptBtn.addEventListener('click', () => {
        addConceptForm.classList.add('hidden');
        conceptInput.value = '';
    });
    
    saveConceptBtn.addEventListener('click', () => {
        const name = conceptInput.value;
        if (name.trim()) {
            addConcept(name);
            conceptInput.value = '';
            addConceptForm.classList.add('hidden');
        }
    });
    
    conceptInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveConceptBtn.click();
        } else if (e.key === 'Escape') {
            cancelConceptBtn.click();
        }
    });
}

// ========================================
// UTILITIES
// ========================================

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
