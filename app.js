// app.js - First Aid Assistant Application Logic & Learning Hub

// --- Custom SVGs for Emergency Cards ---
const SVG_ICONS = {
    Burn: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emergency-card-svg"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    Cut: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emergency-card-svg"><line x1="14" y1="6" x2="6" y2="14"/><line x1="18" y1="10" x2="10" y2="18"/><path d="M14 6l4 4-8 8-4-4z"/></svg>`,
    Fever: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emergency-card-svg"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/></svg>`,
    "Snake Bite": `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emergency-card-svg"><path d="M12 2c5.5 0 10 2 10 4.5S17.5 11 12 11h-4a4 4 0 0 0-4 4v3a4 4 0 0 0 4 4h8a2 2 0 0 0 2-2v-1"/><path d="M19 14.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/></svg>`,
    Choking: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emergency-card-svg"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>`,
    Fracture: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emergency-card-svg"><rect x="8" y="2" width="8" height="20" rx="2" ry="2"/><circle cx="6" cy="4" r="2"/><circle cx="18" cy="4" r="2"/><circle cx="6" cy="20" r="2"/><circle cx="18" cy="20" r="2"/></svg>`,
    "Electric Shock": `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="emergency-card-svg"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
};

// --- Theme Icons ---
const SUN_SVG = `<svg class="btn-icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
const MOON_SVG = `<svg class="btn-icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

// --- Master Database & Configurations (Derived from first_aid.py) ---
const EMERGENCIES = {
    "Burn": {
        icon: SVG_ICONS["Burn"],
        steps: [
            "Cool the burn with running water for 20 minutes.",
            "Cover with a clean cloth."
        ],
        avoid: [
            "Do not apply toothpaste or ice.",
            "Do not burst blisters."
        ],
        question: "Is it a Minor Burn or a Major Burn?",
        options: [
            { label: "Minor Burn", action: "minor" },
            { label: "Major Burn", action: "major", alert: "Severe cases require immediate clinical assistance." }
        ],
        extraSteps: {
            "major": ["Call 108 immediately.", "Do not remove clothing stuck to the burn.", "Keep the patient warm and elevate the burned limbs if possible."]
        }
    },
    "Cut": {
        icon: SVG_ICONS["Cut"],
        steps: [
            "Wash the wound with clean water.",
            "Apply pressure to stop bleeding.",
            "Cover with a bandage."
        ],
        avoid: [
            "Do not use dirty cloths to apply pressure.",
            "Do not apply tourniquets unless trained."
        ],
        question: "Is the bleeding light or heavy?",
        options: [
            { label: "Light Bleeding", action: "light" },
            { label: "Heavy Bleeding", action: "heavy", alert: "Uncontrolled bleeding is a life-threatening emergency." }
        ],
        extraSteps: {
            "heavy": ["Apply firm, continuous pressure with a clean pad.", "Elevate the wound above heart level.", "Call 108 if bleeding does not stop after 10 minutes."]
        }
    },
    "Fever": {
        icon: SVG_ICONS["Fever"],
        steps: [
            "Drink plenty of water.",
            "Take proper rest.",
            "Visit a doctor if fever is very high."
        ],
        avoid: [
            "Do not take self-prescribed antibiotics.",
            "Do not use cold water baths to lower temperature rapidly."
        ],
        question: "How many days has the fever lasted?",
        options: [
            { label: "1 to 2 Days", action: "short" },
            { label: "3 or More Days", action: "long", alert: "A persistent fever requires medical diagnostic screening." }
        ],
        extraSteps: {
            "long": ["Consult a medical practitioner for a diagnostic blood test.", "Monitor temperature hourly.", "Administer standard fever medication only as advised by a doctor."]
        }
    },
    "Snake Bite": {
        icon: SVG_ICONS["Snake Bite"],
        steps: [
            "Keep the person calm.",
            "Do not suck the venom.",
            "Go to the nearest hospital immediately."
        ],
        avoid: [
            "Do not slash or cut the bite site.",
            "Do not apply ice or a tight tourniquet."
        ],
        question: "Do you suspect the snake is venomous?",
        options: [
            { label: "Yes / Unknown", action: "venomous" },
            { label: "No (Non-Venomous)", action: "nonvenomous" }
        ],
        extraSteps: {
            "venomous": ["Immobilize the bitten limb with a splint.", "Keep the bite level at or below the heart.", "Note the appearance of the snake if safe to do so."]
        }
    },
    "Choking": {
        icon: SVG_ICONS["Choking"],
        steps: [
            "Encourage coughing.",
            "Call emergency services if needed."
        ],
        avoid: [
            "Do not try to force water or food down the throat.",
            "Do not perform blind finger sweeps in the mouth."
        ],
        question: "Is the person able to speak, cough, or breathe at all?",
        options: [
            { label: "Yes, coughing forcefully", action: "partial" },
            { label: "No, silent / gasping / turning blue", action: "complete", alert: "Complete airway blockage requires emergency abdominal thrusts." }
        ],
        extraSteps: {
            "complete": ["Perform Heimlich maneuver (abdominal thrusts).", "Deliver up to 5 back blows between the shoulder blades.", "Call 108 immediately if the obstruction is not cleared."]
        }
    },
    "Fracture": {
        icon: SVG_ICONS["Fracture"],
        steps: [
            "Do not move the injured part.",
            "Support the injured limb.",
            "Visit the nearest hospital."
        ],
        avoid: [
            "Do not attempt to push or realign a broken bone.",
            "Do not massage the injured area."
        ],
        question: "Is the broken bone piercing the skin (open fracture)?",
        options: [
            { label: "Yes (Open Fracture)", action: "open", alert: "Open fractures carry a very high risk of infection." },
            { label: "No (Closed Fracture)", action: "closed" }
        ],
        extraSteps: {
            "open": ["Do not attempt to flush or poke the bone back in.", "Cover the wound with a sterile, moist dressing.", "Apply pressure to the borders of the wound to control bleeding."]
        }
    },
    "Electric Shock": {
        icon: SVG_ICONS["Electric Shock"],
        steps: [
            "Turn off the power source.",
            "Do not touch the person directly.",
            "Call 108 immediately."
        ],
        avoid: [
            "Do not approach the victim if they are still touching high-voltage wires.",
            "Do not use metallic or wet objects to separate the victim."
        ],
        question: "Is the victim still in contact with the electrical current?",
        options: [
            { label: "Yes, active contact", action: "contact", alert: "NEVER touch a person who is in contact with live electricity." },
            { label: "No, current is off / separated", action: "separated" }
        ],
        extraSteps: {
            "contact": ["Immediately shut off the main breaker switch.", "If switch is unreachable, push the victim away using dry wood or plastic.", "Stand on dry, non-conductive material (e.g. rubber mat)."]
        }
    }
};

// --- Learning Mode Console Mapping (HTML Pre-Highlighted Strings) ---
const LEARNING_DATABASE = {
    "screen-user-details": {
        code: `<span class="code-keyword">class</span> <span class="code-builtin">Person</span>:
    <span class="code-keyword">def</span> <span class="code-builtin">__init__</span>(<span class="code-keyword">self</span>):
        <span class="code-keyword">self</span>.name = <span class="code-string">""</span>
        <span class="code-keyword">self</span>.age = <span class="code-number">0</span>

    <span class="code-keyword">def</span> <span class="code-builtin">get_details</span>(<span class="code-keyword">self</span>, name, age):
        <span class="code-keyword">self</span>.name = name
        <span class="code-keyword">self</span>.age = age`,
        explanation: `This screen corresponds to initializing a <strong>Person</strong> class instance. The constructor (<code>__init__</code>) sets default placeholder instance attributes which are then updated using the <code>get_details()</code> method.`,
        concepts: ["Class", "Constructor (__init__)", "Instance Variables", "Self Reference"]
    },
    "screen-emergency-select": {
        code: `<span class="code-keyword">class</span> <span class="code-builtin">FirstAid</span>(<span class="code-builtin">Person</span>):  <span class="code-comment"># Inheritance</span>
    <span class="code-keyword">def</span> <span class="code-builtin">__init__</span>(<span class="code-keyword">self</span>):
        <span class="code-comment"># Call parent class constructor</span>
        <span class="code-builtin">Person</span>.<span class="code-builtin">__init__</span>(<span class="code-keyword">self</span>)
        
        <span class="code-comment"># Private variable (Encapsulation)</span>
        <span class="code-keyword">self</span>.__first_aid = {
            <span class="code-string">"Burn"</span>: [<span class="code-string">"Cool..."</span>, <span class="code-string">"Cover..."</span>],
            <span class="code-string">"Cut"</span>: [<span class="code-string">"Wash..."</span>, <span class="code-string">"Apply pressure..."</span>],
            <span class="code-comment"># ... other emergencies</span>
        }
        <span class="code-keyword">self</span>.history = []
        <span class="code-keyword">self</span>.counts = []

    <span class="code-keyword">def</span> <span class="code-builtin">emergencies</span>(<span class="code-keyword">self</span>):
        <span class="code-keyword">return</span> <span class="code-builtin">list</span>(<span class="code-keyword">self</span>.__first_aid.keys())`,
        explanation: `The <code>FirstAid</code> class inherits from <code>Person</code>, utilizing object inheritance. The dictionary containing medical procedures is stored as a private attribute (double underscore prefix) to achieve <strong>Encapsulation</strong>, exposing only keys via the <code>emergencies()</code> method.`,
        concepts: ["Inheritance", "Encapsulation", "Dictionary", "List Casting", "Private Attributes"]
    },
    "screen-assessment": {
        code: `<span class="code-keyword">def</span> <span class="code-builtin">check_emergency</span>(<span class="code-keyword">self</span>, emergency):
    <span class="code-comment"># Check membership using 'in' operator</span>
    <span class="code-keyword">if</span> emergency <span class="code-keyword">in</span> <span class="code-keyword">self</span>.__first_aid:
        <span class="code-keyword">self</span>.history.append(emergency)
        steps = <span class="code-keyword">self</span>.__first_aid[emergency]
        <span class="code-keyword">self</span>.counts.append(<span class="code-builtin">len</span>(steps))
        <span class="code-keyword">return</span> steps
    <span class="code-keyword">return</span> []`,
        explanation: `Conditional routing checks if the requested emergency string exists inside the dictionary keys using the membership operator <code>in</code>. If it exists, it appends the case to the user's history log and returns the instructions array.`,
        concepts: ["Conditional Statements (if)", "Membership (in)", "List Append", "Method Return"]
    },
    "screen-result": {
        code: `<span class="code-comment"># Retrieval & Display Loop</span>
choice = input(<span class="code-string">"Choose Emergency: "</span>).title()
steps = app.check_emergency(choice)

<span class="code-keyword">if</span> <span class="code-builtin">len</span>(steps) == <span class="code-number">0</span>:
    print(<span class="code-string">"Invalid Emergency"</span>)
<span class="code-keyword">else</span>:
    print(<span class="code-string">"\\nFirst Aid Steps"</span>)
    <span class="code-keyword">for</span> step <span class="code-keyword">in</span> steps:
        print(<span class="code-string">"✔"</span>, step)`,
        explanation: `Using a <code>for</code> loop to traverse the list of procedures returned by the class method. Dynamic assessment responses in our web app simulate conditional modifications to these lists before iterating.`,
        concepts: ["for loop", "Comparison Operators (==)", "len() built-in", "List Iteration"]
    },
    "screen-another-emergency": {
        code: `<span class="code-keyword">while</span> <span class="code-keyword">True</span>:
    <span class="code-comment"># ... [First Aid Assistant Loop] ...</span>
    again = input(<span class="code-string">"Check Another Emergency? (Y/N) : "</span>).upper()
    <span class="code-keyword">if</span> again != <span class="code-string">"Y"</span>:
        <span class="code-keyword">break</span>`,
        explanation: `A <code>while True</code> infinite loop keeps the session active. If the user decides not to proceed (input other than "Y"), the loop is broken using the <code>break</code> statement, directing control to compilation.`,
        concepts: ["while loop", "break statement", "Infinite Loops", "String normalizations (.upper())"]
    },
    "screen-summary": {
        code: `<span class="code-keyword">def</span> <span class="code-builtin">report</span>(<span class="code-keyword">self</span>):
    details = {}
    details[<span class="code-string">"User"</span>] = <span class="code-keyword">self</span>.name
    details[<span class="code-string">"Age"</span>] = <span class="code-keyword">self</span>.age
    details[<span class="code-string">"Emergencies Viewed"</span>] = <span class="code-keyword">self</span>.history
    details[<span class="code-string">"Total Emergencies"</span>] = <span class="code-builtin">len</span>(<span class="code-keyword">self</span>.history)
    details[<span class="code-string">"History Type"</span>] = <span class="code-builtin">type</span>(<span class="code-keyword">self</span>.history).__name__
    
    <span class="code-keyword">if</span> <span class="code-builtin">len</span>(<span class="code-keyword">self</span>.counts) > <span class="code-number">0</span>:
        details[<span class="code-string">"Total Steps"</span>] = <span class="code-builtin">sum</span>(<span class="code-keyword">self</span>.counts)
        details[<span class="code-string">"Maximum Steps"</span>] = <span class="code-builtin">max</span>(<span class="code-keyword">self</span>.counts)
        details[<span class="code-string">"Minimum Steps"</span>] = <span class="code-builtin">min</span>(<span class="code-keyword">self</span>.counts)
    <span class="code-keyword">else</span>:
        <span class="code-comment"># Default safe fallback</span>
        details[<span class="code-string">"Total Steps"</span>] = <span class="code-number">0</span>
    <span class="code-keyword">return</span> details`,
        explanation: `The final statistical breakdown constructs a dictionary return value. It leverages mathematical array functions like <code>sum()</code>, <code>max()</code>, and <code>min()</code> to analyze steps displayed across the session.`,
        concepts: ["sum()", "max()", "min()", "type()", "Dictionary return", "Nested conditionals"]
    }
};

// --- Application State Store ---
const state = {
    userName: "",
    userAge: 0,
    history: [], // List of strings (emergency names looked up)
    counts: [],   // List of integers (number of steps shown)
    currentEmergency: "",
    learningMode: false
};

// --- DOM Element Cache ---
const elements = {
    // Navigation Links
    navLinks: document.querySelectorAll('.nav-link'),
    pages: document.querySelectorAll('.app-page'),

    // Config Toggles
    btnToggleLearning: document.getElementById('toggle-learning'),
    btnToggleDark: document.getElementById('toggle-dark'),
    learningStatusVal: document.querySelector('#toggle-learning .status-val'),
    splitWrapper: document.getElementById('assistant-split-wrapper'),
    progressBar: document.getElementById('progress-bar'),

    // Page: Home Elements
    btnStartHome: document.getElementById('btn-start-home'),

    // Page: Assistant Screens & Sub-views
    screens: document.querySelectorAll('.assistant-screen'),
    formUserDetails: document.getElementById('form-user-details'),
    inputUserName: document.getElementById('user-name'),
    inputUserAge: document.getElementById('user-age'),
    btnUserNext: document.getElementById('btn-user-next'),

    emergencyCardsContainer: document.getElementById('emergency-cards-container'),

    assessmentSubtitle: document.getElementById('assessment-subtitle'),
    assessmentEmergencyBadge: document.getElementById('assessment-emergency-badge'),
    assessmentQuestionText: document.getElementById('assessment-question-text'),
    assessmentOptionsContainer: document.getElementById('assessment-options-container'),

    resultStepsList: document.getElementById('result-steps-list'),
    resultAvoidList: document.getElementById('result-avoid-list'),
    btnResultNext: document.getElementById('btn-result-next'),

    btnAnotherYes: document.getElementById('btn-another-yes'),
    btnAnotherNo: document.getElementById('btn-another-no'),

    // Session summary
    summaryUserName: document.getElementById('summary-user-name'),
    summaryUserAge: document.getElementById('summary-user-age'),
    statTotalViewed: document.getElementById('stat-total-viewed'),
    statTotalSteps: document.getElementById('stat-total-steps'),
    statMaxSteps: document.getElementById('stat-max-steps'),
    statMinSteps: document.getElementById('stat-min-steps'),
    summaryHistoryList: document.getElementById('summary-history-list'),
    metaUser: document.getElementById('meta-user'),
    metaAge: document.getElementById('meta-age'),
    btnRestartAssistant: document.getElementById('btn-restart-assistant'),

    // Learning console sidebar
    learningCodeBlock: document.getElementById('learning-code-block'),
    learningExplanation: document.getElementById('learning-explanation'),
    learningConceptsList: document.getElementById('learning-concepts-list')
};

// --- Progress Bar Manager ---
const SCREEN_STEPS = {
    'screen-user-details': 16.66,
    'screen-emergency-select': 33.33,
    'screen-assessment': 50.0,
    'screen-result': 66.66,
    'screen-another-emergency': 83.33,
    'screen-summary': 100.0
};

function updateProgressBar(screenId) {
    if (elements.progressBar && SCREEN_STEPS[screenId] !== undefined) {
        elements.progressBar.style.width = SCREEN_STEPS[screenId] + '%';
    }
}

// --- Initialization Logic ---
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initTheme();
    initEmergencySelector();
    initButtonHandlers();

    // Initial display config
    updateLearningSidebar("screen-user-details");
});

// --- Theme & Configuration Controller ---
function initTheme() {
    // Dark mode toggle click
    elements.btnToggleDark.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        elements.btnToggleDark.innerHTML = isDark ? SUN_SVG : MOON_SVG;
        localStorage.setItem('theme-dark', isDark ? 'true' : 'false');
    });

    // Load saved settings
    const savedTheme = localStorage.getItem('theme-dark');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-theme');
        elements.btnToggleDark.innerHTML = SUN_SVG;
    } else {
        elements.btnToggleDark.innerHTML = MOON_SVG;
    }

    const savedLearning = localStorage.getItem('learning-mode');
    if (savedLearning === 'true') {
        toggleLearningPanel(true);
    }
}

function toggleLearningPanel(forceState = null) {
    state.learningMode = forceState !== null ? forceState : !state.learningMode;
    localStorage.setItem('learning-mode', state.learningMode ? 'true' : 'false');

    if (state.learningMode) {
        elements.btnToggleLearning.classList.add('active');
        elements.btnToggleLearning.setAttribute('aria-pressed', 'true');
        if (elements.learningStatusVal) elements.learningStatusVal.innerText = "ON";
        if (elements.splitWrapper) elements.splitWrapper.classList.add('learning-active');
    } else {
        elements.btnToggleLearning.classList.remove('active');
        elements.btnToggleLearning.setAttribute('aria-pressed', 'false');
        if (elements.learningStatusVal) elements.learningStatusVal.innerText = "OFF";
        if (elements.splitWrapper) elements.splitWrapper.classList.remove('learning-active');
    }
}


// --- Navigation Controller ---
function initNavigation() {
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            navigateToPage(targetId);
        });
    });
}

function navigateToPage(targetPageId) {
    // Sync Navbar Links
    elements.navLinks.forEach(lnk => {
        if (lnk.getAttribute('data-target') === targetPageId) {
            lnk.classList.add('active');
        } else {
            lnk.classList.remove('active');
        }
    });

    // Toggle Visible Sections
    elements.pages.forEach(page => {
        if (page.id === targetPageId) {
            page.classList.add('active');
        } else {
            page.classList.remove('active');
        }
    });

    // Special setup hooks per page transition
    if (targetPageId === 'page-assistant') {
        // Force workspace context check
        const activeScreen = document.querySelector('.assistant-screen.active');
        if (activeScreen) {
            updateLearningSidebar(activeScreen.id);
        }
    }
}

// --- Screen Manager Helper ---
function showScreen(screenId) {
    elements.screens.forEach(screen => {
        if (screen.id === screenId) {
            screen.classList.add('active');
        } else {
            screen.classList.remove('active');
        }
    });
    updateLearningSidebar(screenId);
    updateProgressBar(screenId);
}

// --- Learning Mode Content Synchronization ---
function updateLearningSidebar(screenId) {
    // If we are looking at assessment or results, sync depending on chosen emergency
    let dataKey = screenId;

    // Map screen ID to correct python OOP console details
    const moduleDetails = LEARNING_DATABASE[dataKey];
    if (!moduleDetails) return;

    elements.learningCodeBlock.innerHTML = moduleDetails.code;
    elements.learningExplanation.innerHTML = moduleDetails.explanation;

    // Clear & rebuild concepts list
    elements.learningConceptsList.innerHTML = '';
    moduleDetails.concepts.forEach(concept => {
        const span = document.createElement('span');
        span.className = 'concept-tag';
        span.innerText = concept;
        elements.learningConceptsList.appendChild(span);
    });
}

// --- Emergency Card Grid Loader ---
function initEmergencySelector() {
    elements.emergencyCardsContainer.innerHTML = '';

    Object.keys(EMERGENCIES).forEach(name => {
        const item = EMERGENCIES[name];

        const card = document.createElement('div');
        card.className = 'emergency-card';
        card.innerHTML = `
            <span class="emergency-card-icon">${item.icon}</span>
            <span class="emergency-card-title">${name}</span>
        `;

        card.addEventListener('click', () => {
            selectEmergency(name);
        });

        elements.emergencyCardsContainer.appendChild(card);
    });
}

// --- Primary Assistant Flow Controllers ---

function selectEmergency(name) {
    state.currentEmergency = name;

    // Render Assessment Question
    const emergencyInfo = EMERGENCIES[name];
    elements.assessmentEmergencyBadge.innerText = name;
    elements.assessmentQuestionText.innerText = emergencyInfo.question;

    // Load answers
    elements.assessmentOptionsContainer.innerHTML = '';
    emergencyInfo.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-secondary';
        btn.innerHTML = `<span>${opt.label}</span>`;

        btn.addEventListener('click', () => {
            processAssessmentAnswer(name, opt.action);
        });

        elements.assessmentOptionsContainer.appendChild(btn);
    });

    showScreen('screen-assessment');
}

function processAssessmentAnswer(emergencyName, actionType) {
    const emergencyInfo = EMERGENCIES[emergencyName];

    // Start list compilation matching first_aid.py list append
    let finalStepsList = [...emergencyInfo.steps];

    // If selection triggered specific auxiliary details, insert/append them
    if (emergencyInfo.extraSteps && emergencyInfo.extraSteps[actionType]) {
        // Insert specific emergency steps at the beginning
        finalStepsList = [...emergencyInfo.extraSteps[actionType], ...finalStepsList];
    }

    // Append tracking details
    state.history.push(emergencyName);
    state.counts.push(finalStepsList.length);

    // Populate Results Screen
    elements.resultStepsList.innerHTML = '';
    finalStepsList.forEach(step => {
        const card = document.createElement('div');
        card.className = 'step-item-card do-item';
        card.innerHTML = `
            <span class="step-icon do-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
            </span>
            <span class="step-text">${step}</span>
        `;
        elements.resultStepsList.appendChild(card);
    });

    elements.resultAvoidList.innerHTML = '';
    emergencyInfo.avoid.forEach(avoidItem => {
        const card = document.createElement('div');
        card.className = 'step-item-card avoid-item';
        card.innerHTML = `
            <span class="step-icon avoid-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </span>
            <span class="step-text">${avoidItem}</span>
        `;
        elements.resultAvoidList.appendChild(card);
    });

    showScreen('screen-result');
}

function compileSessionReport() {
    // Generate identical logic variables computed by FirstAid.report() in Python script
    const totalViewedCount = state.history.length;
    const totalStepsShown = state.counts.reduce((sum, val) => sum + val, 0);
    const maxSteps = totalViewedCount > 0 ? Math.max(...state.counts) : 0;
    const minSteps = totalViewedCount > 0 ? Math.min(...state.counts) : 0;

    // Set UI displays
    elements.summaryUserName.innerText = state.userName;
    elements.summaryUserAge.innerText = `Age: ${state.userAge} Years`;

    elements.statTotalViewed.innerText = totalViewedCount;
    elements.statTotalSteps.innerText = totalStepsShown;
    elements.statMaxSteps.innerText = maxSteps;
    elements.statMinSteps.innerText = minSteps;

    // Render list
    elements.summaryHistoryList.innerHTML = '';
    if (state.history.length === 0) {
        elements.summaryHistoryList.innerHTML = '<li>None</li>';
    } else {
        state.history.forEach(item => {
            const li = document.createElement('li');
            li.innerText = item;
            elements.summaryHistoryList.appendChild(li);
        });
    }

    // Sync Metadata Table
    elements.metaUser.innerText = state.userName;
    elements.metaAge.innerText = state.userAge;

    showScreen('screen-summary');
}

// --- Dynamic Button Handlers ---
function initButtonHandlers() {
    // Learning Mode Toggle
    elements.btnToggleLearning.addEventListener('click', () => toggleLearningPanel());

    // Home Page Hooks
    elements.btnStartHome.addEventListener('click', () => {
        navigateToPage('page-assistant');
        showScreen('screen-user-details');
    });

    // User Form Submit
    elements.formUserDetails.addEventListener('submit', (e) => {
        e.preventDefault();

        state.userName = elements.inputUserName.value.trim();
        state.userAge = parseInt(elements.inputUserAge.value) || 0;

        if (state.userName && state.userAge > 0) {
            showScreen('screen-emergency-select');
        }
    });

    // Result continue screen transitions
    elements.btnResultNext.addEventListener('click', () => {
        showScreen('screen-another-emergency');
    });

    // Ask for another emergency loop
    elements.btnAnotherYes.addEventListener('click', () => {
        showScreen('screen-emergency-select');
    });

    elements.btnAnotherNo.addEventListener('click', () => {
        compileSessionReport();
    });

    // Reset back to new session
    elements.btnRestartAssistant.addEventListener('click', () => {
        state.history = [];
        state.counts = [];
        state.currentEmergency = "";

        elements.inputUserName.value = '';
        elements.inputUserAge.value = '';

        showScreen('screen-user-details');
    });
}
