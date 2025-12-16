// ========================================
// ROADMAP DATA STRUCTURE
// ========================================

const ROADMAP_DATA = {
    0: {
        title: '🌱 Level 0: Programming Foundations',
        badge: '0-5%',
        topics: ['What is Programming', 'How Python Works', 'Installing Python & IDE', 'Python REPL', 'Writing First Program', 'Comments & Documentation', 'Variables & Memory', 'PEP 8 Style Guide']
    },
    1: {
        title: '🎯 Level 1: Python Basics',
        badge: '5-12%',
        topics: ['Variables & Constants', 'Data Types (int, float, str, bool)', 'Type Conversion', 'Input/Output Functions', 'Basic Operators', 'String Basics', 'Print Formatting', 'Escape Characters', 'Basic Math Operations', 'Comments Best Practices'],
        projects: ['Simple Calculator', 'Number Guessing Game', 'Temperature Converter']
    },
    2: {
        title: '🔄 Level 2: Control Flow & Functions',
        badge: '12-20%',
        topics: ['If/Elif/Else Statements', 'Comparison Operators', 'Logical Operators (and, or, not)', 'Nested Conditionals', 'For Loops', 'While Loops', 'Break & Continue', 'Pass Statement', 'Range Function', 'Nested Loops', 'Function Basics', 'Parameters & Arguments', 'Return Statement', 'Default Arguments', 'Keyword Arguments', '*args & **kwargs'],
        projects: ['To-Do List Application', 'Rock Paper Scissors Game', 'Password Generator']
    },
    3: {
        title: '📦 Level 3: Data Structures (Lists, Tuples, Sets)',
        badge: '20-28%',
        topics: ['List Creation & Indexing', 'List Methods (append, extend, insert)', 'List Slicing', 'List Comprehension', 'Tuples Basics', 'Tuple Operations', 'Sets Basics', 'Set Operations', 'Set Methods', 'Frozensets']
    },
    4: {
        title: '🗂️ Level 4: Dictionaries & String Manipulation',
        badge: '28-35%',
        topics: ['Dictionary Creation', 'Dictionary Methods', 'Dictionary Comprehension', 'Nested Dictionaries', 'String Methods', 'String Formatting (f-strings)', 'String Slicing', 'String Operations', 'Regular Expressions (Regex)', 'Pattern Matching'],
        projects: ['Contact Book', 'Word Counter', 'Simple Encryption Tool']
    },
    5: {
        title: '🎓 Level 5: File Handling & Modules',
        badge: '35-42%',
        topics: ['Opening & Closing Files', 'Reading Files', 'Writing Files', 'File Modes', 'With Statement', 'CSV File Handling', 'JSON File Handling', 'Import Statement', 'Creating Modules', 'Standard Library Modules', 'pip & Package Installation', 'Virtual Environments', '__name__ == "__main__"'],
        projects: ['CSV Data Analyzer', 'Log File Parser', 'Simple Database (JSON)'],
        milestone: true,
        milestoneType: 'dsa',
        milestoneTitle: '✅ You\'re Ready to Start DSA (Data Structures & Algorithms)!',
        milestoneText: 'You now have solid Python foundations. You can start learning DSA alongside continuing this roadmap! Recommended: Spend 40% time on DSA, 60% on continuing this roadmap.'
    },
    6: {
        title: '🏗️ Level 6: Object-Oriented Programming (OOP)',
        badge: '42-50%',
        topics: ['Classes & Objects', 'Constructors (__init__)', 'Instance Variables', 'Class Variables', 'Methods', 'self Parameter', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Method Overriding', 'super() Function', 'Abstract Classes', 'Magic/Dunder Methods', '__str__ & __repr__', 'Property Decorators'],
        projects: ['Library Management System', 'Banking System', 'Student Grade Manager']
    },
    7: {
        title: '⚠️ Level 7: Error Handling & Debugging',
        badge: '50-55%',
        topics: ['Try/Except Blocks', 'Multiple Except Blocks', 'Else & Finally', 'Raising Exceptions', 'Custom Exceptions', 'Exception Hierarchy', 'Assertions', 'Debugging with print()', 'Python Debugger (pdb)', 'Logging Module']
    },
    8: {
        title: '🔧 Level 8: Advanced Python Concepts',
        badge: '55-62%',
        topics: ['Lambda Functions', 'Map, Filter, Reduce', 'Decorators', 'Generators', 'Yield Statement', 'Iterators', '__iter__ & __next__', 'Context Managers', 'Closures', 'Recursion', 'Memoization', 'Type Hints', 'Collections Module (Counter, defaultdict)', 'itertools Module', 'functools Module']
    },
    9: {
        title: '📊 Level 9: NumPy Fundamentals',
        badge: '62-68%',
        topics: ['NumPy Installation', 'NumPy Arrays', 'Array Creation Methods', 'Array Indexing & Slicing', 'Array Shape & Reshape', 'Array Operations', 'Broadcasting', 'Mathematical Functions', 'Statistical Functions', 'Linear Algebra', 'Random Number Generation', 'Array Manipulation', 'Boolean Indexing'],
        projects: ['Matrix Calculator', 'Statistical Analysis Tool', 'Image Processing Basics']
    },
    10: {
        title: '📈 Level 10: Pandas for Data Analysis',
        badge: '68-75%',
        topics: ['Pandas Installation', 'Series & DataFrame', 'Reading Data (CSV, Excel)', 'DataFrame Basics', 'Selecting Data (loc, iloc)', 'Filtering Data', 'Sorting Data', 'GroupBy Operations', 'Merging & Joining', 'Handling Missing Data', 'Data Cleaning', 'Data Transformation', 'Apply Functions', 'Pivot Tables', 'Time Series Data'],
        projects: ['Sales Data Analyzer', 'COVID-19 Data Dashboard', 'Stock Price Analyzer'],
        milestone: true,
        milestoneType: 'ml',
        milestoneTitle: '✅ You\'re Ready to Start Machine Learning!',
        milestoneText: 'You now have all the Python fundamentals needed for ML! Start learning ML concepts alongside completing this roadmap. Recommended Split: 50% ML Learning, 30% Python Practice, 20% DSA'
    },
    11: {
        title: '📉 Level 11: Data Visualization (Matplotlib & Seaborn)',
        badge: '75-82%',
        topics: ['Matplotlib Basics', 'Line Plots', 'Scatter Plots', 'Bar Charts', 'Histograms', 'Pie Charts', 'Subplots', 'Customizing Plots', 'Seaborn Installation', 'Seaborn Basics', 'Distribution Plots', 'Categorical Plots', 'Heatmaps', 'Pair Plots', 'Styling & Themes'],
        projects: ['Interactive Data Dashboard', 'Weather Data Visualizer', 'Financial Charts Tool']
    },
    12: {
        title: '🌐 Level 12: Web Scraping & APIs',
        badge: '82-88%',
        topics: ['HTTP Basics', 'Requests Library', 'GET & POST Requests', 'API Authentication', 'JSON Handling', 'BeautifulSoup Basics', 'HTML Parsing', 'CSS Selectors', 'Selenium Basics', 'Web Automation', 'Handling Dynamic Content', 'Rate Limiting & Ethics'],
        projects: ['Web Scraper for Job Listings', 'News Aggregator', 'Price Tracker Bot']
    },
    13: {
        title: '🗄️ Level 13: Database & SQL Integration',
        badge: '88-93%',
        topics: ['SQL Basics', 'SQLite in Python', 'Creating Tables', 'INSERT, SELECT, UPDATE, DELETE', 'WHERE Clauses', 'JOINs', 'SQLAlchemy Basics', 'ORM Concepts', 'Database Connection', 'Transactions', 'Database Migration'],
        projects: ['Inventory Management System', 'User Authentication System', 'E-commerce Backend']
    },
    14: {
        title: '🧪 Level 14: Testing & Best Practices',
        badge: '93-97%',
        topics: ['Unit Testing Basics', 'unittest Module', 'pytest Basics', 'Test Cases', 'Assertions', 'Test Coverage', 'Mocking', 'Code Documentation', 'Docstrings', 'Type Checking', 'Code Profiling', 'Performance Optimization', 'Memory Management', 'PEP Standards']
    },
    15: {
        title: '🚀 Level 15: ML-Ready Advanced Topics',
        badge: '97-100%',
        topics: ['Multiprocessing', 'Multithreading', 'Asyncio Basics', 'Async/Await', 'Concurrent Futures', 'Performance Tuning', 'Memory Profiling', 'Cython Basics', 'C Extensions', 'Packaging Projects', 'PyPI Publishing', 'Virtual Environment Management', 'Git Version Control', 'Project Structure', 'ML Pipeline Basics'],
        projects: ['Custom ML Pipeline', 'Data Processing Framework', 'ML Model Deployment System', 'Real-time Prediction API'],
        milestone: true,
        milestoneType: 'complete',
        milestoneTitle: 'You\'re Now a Python Expert Ready for Advanced AI/ML!',
        milestoneText: 'You have mastered all Python fundamentals needed for AI and Machine Learning! Next Steps: Deep Learning, Neural Networks, NLP, Computer Vision, MLOps'
    }
};

// ========================================
// STATE MANAGEMENT
// ========================================

let concepts = [];
let sourceNames = ['YT - Techgun', 'YT - CWH', 'w3schools', 'DSA - FreeCodeCamp', 'DSA - w3resource', 'Gemini GEM'];
let checkboxStates = {}; // { conceptId: [bool, bool, bool, bool, bool, bool] }

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    initializeSourceNames();
    initializeConcepts();
    renderConcepts();
    updateStats();
    updateMilestones();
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
        // Initialize with roadmap data if first time
        initializeRoadmapConcepts();
    }
}

function initializeRoadmapConcepts() {
    concepts = [];

    // Create concepts from roadmap structure
    Object.keys(ROADMAP_DATA).forEach(levelKey => {
        const level = ROADMAP_DATA[levelKey];
        const levelId = generateId();

        // Add level header as a concept
        concepts.push({
            id: levelId,
            name: level.title,
            isLevel: true,
            levelKey: levelKey,
            expanded: false
        });

        // Initialize checkbox states for the level
        checkboxStates[levelId] = [false, false, false, false, false, false];

        // Add each topic as a concept
        level.topics.forEach(topic => {
            const topicId = generateId();
            concepts.push({
                id: topicId,
                name: topic,
                isLevel: false,
                parentLevel: levelKey
            });
            // checkboxStates[topicId] = [false, false, false, false, false, false];
        });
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

    // Render hierarchical concepts in sidebar
    let sidebarHTML = '';
    let sourcesHTML = '';
    let currentLevel = null;

    concepts.forEach((concept, index) => {
        if (concept.isLevel) {
            // Close previous level topics if any
            if (currentLevel !== null) {
                sidebarHTML += `</div></div>`;
            }

            // Render level header
            const isExpanded = concept.expanded || false;
            sidebarHTML += `
                <div class="level-item" data-level="${concept.levelKey}">
                    <div class="level-header ${isExpanded ? 'active' : ''}" onclick="toggleLevel('${concept.levelKey}')">
                        <span class="level-title">${escapeHtml(concept.name)}</span>
                        <span class="level-toggle">▼</span>
                    </div>
                    <div class="level-topics ${isExpanded ? 'active' : ''}" id="level-topics-${concept.levelKey}">
            `;
            currentLevel = concept.levelKey;

            // Render source checkboxes for this level
            const states = checkboxStates[concept.id] || [false, false, false, false, false, false];
            sourcesHTML += `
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
        } else {
            // Render topic item in sidebar (no checkboxes, just text)
            sidebarHTML += `
                <div class="topic-item" data-id="${concept.id}">
                    <span>${escapeHtml(concept.name)}</span>
                </div>
            `;
        }
    });

    // Close last level topics
    if (currentLevel !== null) {
        sidebarHTML += `<div></div> `;
    }

    conceptsList.innerHTML = sidebarHTML;
    sourcesContent.innerHTML = sourcesHTML;
}

function toggleLevel(levelKey) {
    // Find the level concept and toggle its expanded state
    const levelConcept = concepts.find(c => c.isLevel && c.levelKey === levelKey);
    if (levelConcept) {
        levelConcept.expanded = !levelConcept.expanded;
        saveToStorage();
    }

    // Toggle UI
    const levelTopics = document.getElementById(`level-topics-${levelKey}`);
    const levelHeader = document.querySelector(`[data-level="${levelKey}"] .level-header`);

    if (levelTopics && levelHeader) {
        levelTopics.classList.toggle('active');
        levelHeader.classList.toggle('active');
    }
}

function addConcept(name) {
    if (!name.trim()) return;

    const newConcept = {
        id: generateId(),
        name: name.trim(),
        isLevel: false
    };

    concepts.push(newConcept);
    checkboxStates[newConcept.id] = [false, false, false, false, false, false];

    saveToStorage();
    renderConcepts();
    updateStats();
    updateMilestones();
}

function deleteConcept(id) {
    if (!confirm('Are you sure you want to delete this concept?')) return;

    concepts = concepts.filter(c => c.id !== id);
    delete checkboxStates[id];

    saveToStorage();
    renderConcepts();
    updateStats();
    updateMilestones();
}

function toggleCheckbox(conceptId, sourceIndex) {
    if (!checkboxStates[conceptId]) {
        checkboxStates[conceptId] = [false, false, false, false, false, false];
    }

    checkboxStates[conceptId][sourceIndex] = !checkboxStates[conceptId][sourceIndex];

    saveToStorage();
    updateStats();
    updateMilestones();
}

// ========================================
// STATISTICS
// ========================================

function updateStats() {
    const totalTopicsEl = document.getElementById('totalTopics');
    const completedTopicsEl = document.getElementById('completedTopics');
    const overallProgressEl = document.getElementById('overallProgress');
    const progressFillEl = document.getElementById('progressFill');

    // Count only levels (level headers, not individual topics)
    const topics = concepts.filter(c => c.isLevel);
    const totalTopics = topics.length;

    // Count completed topics (topics where at least one source is checked)
    let completedTopics = 0;
    topics.forEach(topic => {
        const states = checkboxStates[topic.id] || [false, false, false, false, false, false];
        if (states.some(s => s)) {
            completedTopics++;
        }
    });

    const progress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    totalTopicsEl.textContent = totalTopics;
    completedTopicsEl.textContent = completedTopics;
    overallProgressEl.textContent = `${progress}% `;
    progressFillEl.style.width = `${progress}% `;
    progressFillEl.textContent = `${progress}% `;
}

// ========================================
// MILESTONES
// ========================================

function updateMilestones() {
    const topics = concepts.filter(c => c.isLevel);
    const totalTopics = topics.length;

    let completedTopics = 0;
    topics.forEach(topic => {
        const states = checkboxStates[topic.id] || [false, false, false, false, false, false];
        if (states.some(s => s)) {
            completedTopics++;
        }
    });

    const progress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    const dsaMilestone = document.getElementById('milestone-dsa');
    const mlMilestone = document.getElementById('milestone-ml');
    const expertMilestone = document.getElementById('milestone-expert');

    // DSA Ready (35%)
    if (progress >= 35) {
        dsaMilestone.classList.remove('locked');
        dsaMilestone.classList.add('unlocked-dsa');
        dsaMilestone.innerHTML = `
                < div class="milestone-icon" >🎉</div >
            <h3>DSA Ready!</h3>
            <p>Unlocked! Start Data Structures & Algorithms now!</p>
            `;
    }

    // ML Ready (65%)
    if (progress >= 65) {
        mlMilestone.classList.remove('locked');
        mlMilestone.classList.add('unlocked-ml');
        mlMilestone.innerHTML = `
                < div class="milestone-icon" >🚀</div >
            <h3>ML Ready!</h3>
            <p>Unlocked! Start Machine Learning now!</p>
            `;
    }

    // AI/ML Expert (100%)
    if (progress >= 100) {
        expertMilestone.classList.remove('locked');
        expertMilestone.classList.add('unlocked-expert');
        expertMilestone.innerHTML = `
                < div class="milestone-icon" >🏆</div >
            <h3>AI/ML Expert!</h3>
            <p>Congratulations! You're ready for advanced AI!</p>
            `;
    }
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
