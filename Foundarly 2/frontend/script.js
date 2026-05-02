// ===== Configuration =====
const API_BASE_URL = window.location.protocol === 'file:' || window.location.origin === 'null'
    ? 'http://localhost:4000'
    : window.location.origin;

// ===== Job Roles Data =====
const roles = [
    {
        title: "Graphic Designers",
        description: "Create stunning visual content, brand assets, and marketing materials that communicate our clients' messages effectively.",
        tags: ["Design", "Creative", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`
    },
    {
        title: "Digital Marketers",
        description: "Develop and execute data-driven digital marketing strategies to drive growth and engagement for our clients.",
        tags: ["Marketing", "Strategy", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`
    },
    {
        title: "Market Experts",
        description: "Conduct in-depth market research and analysis to identify trends, opportunities, and competitive landscapes.",
        tags: ["Research", "Analysis", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
    },
    {
        title: "Social Media Managers",
        description: "Manage and grow social media presence across platforms with engaging content and community strategies.",
        tags: ["Social Media", "Content", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    },
    {
        title: "Content Creators",
        description: "Produce compelling content across formats — blogs, articles, social posts, and multimedia — that resonates with audiences.",
        tags: ["Content", "Creative", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`
    },
    {
        title: "Web Developers & SEO Experts",
        description: "Build responsive, high-performance websites and optimize them for search engines to maximize visibility.",
        tags: ["Development", "SEO", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`
    },
    {
        title: "Video Editors",
        description: "Craft professional video content — from raw footage to polished final cuts — for marketing and brand storytelling.",
        tags: ["Video", "Editing", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>`
    },
    {
        title: "Prompting Experts",
        description: "Master AI prompting techniques to generate high-quality outputs and optimize workflows using LLMs and AI tools.",
        tags: ["AI", "Prompting", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`
    },
    {
        title: "AI Designers",
        description: "Leverage AI tools to create innovative designs, automate workflows, and push the boundaries of creative output.",
        tags: ["AI", "Design", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`
    },
    {
        title: "Content & Script Writers",
        description: "Write persuasive scripts, copy, and narratives for videos, campaigns, and brand communications.",
        tags: ["Writing", "Creative", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`
    },
    {
        title: "Data Analysts & Researchers",
        description: "Analyze complex datasets, generate actionable insights, and support strategic decision-making with data.",
        tags: ["Data", "Analytics", "Remote"],
        icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`
    }
];

// ===== Render Positions =====
function renderPositions() {
    const grid = document.getElementById('positionsGrid');
    grid.innerHTML = roles.map((role, index) => `
        <div class="position-card" style="animation: messageSlide 0.4s ease ${index * 0.05}s both;">
            <div class="position-icon">${role.icon}</div>
            <h3>${role.title}</h3>
            <p>${role.description}</p>
            <div class="position-meta">
                ${role.tags.map(tag => `<span class="meta-tag${tag === 'Remote' ? ' highlight' : ''}">${tag}</span>`).join('')}
            </div>
            <button class="btn-apply" onclick="openApplyModal('${role.title}')">
                Apply Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                </svg>
            </button>
        </div>
    `).join('');
}

// ===== Modal =====
function openApplyModal(roleTitle) {
    document.getElementById('roleInput').value = roleTitle;
    document.getElementById('roleDisplay').value = roleTitle;
    document.getElementById('modalRoleTitle').textContent = roleTitle;
    document.getElementById('applyModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('applyModal').classList.remove('active');
    document.body.style.overflow = '';
    document.getElementById('applyForm').reset();
    removeFile();
}

// Close modal on overlay click
document.getElementById('applyModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

// Escape key to close modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
        if (document.getElementById('chatbotPanel').classList.contains('active')) {
            toggleChatbot();
        }
    }
});

// ===== File Upload =====
const fileUpload = document.getElementById('fileUpload');
const fileInput = document.getElementById('cv');
const fileSelected = document.getElementById('fileSelected');
const fileName = document.getElementById('fileName');

fileUpload.addEventListener('click', () => fileInput.click());

fileUpload.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileUpload.style.borderColor = 'var(--primary)';
    fileUpload.style.background = 'var(--primary-light)';
});

fileUpload.addEventListener('dragleave', () => {
    fileUpload.style.borderColor = '';
    fileUpload.style.background = '';
});

fileUpload.addEventListener('drop', (e) => {
    e.preventDefault();
    fileUpload.style.borderColor = '';
    fileUpload.style.background = '';
    const files = e.dataTransfer.files;
    if (files.length) {
        fileInput.files = files;
        showFileSelected(files[0].name);
    }
});

fileInput.addEventListener('change', () => {
    if (fileInput.files.length) {
        showFileSelected(fileInput.files[0].name);
    }
});

function showFileSelected(name) {
    fileName.textContent = name;
    fileUpload.querySelector('.file-upload-content').style.display = 'none';
    fileSelected.style.display = 'flex';
}

function removeFile(e) {
    if (e) e.stopPropagation();
    fileInput.value = '';
    fileUpload.querySelector('.file-upload-content').style.display = 'block';
    fileSelected.style.display = 'none';
}

// ===== Form Submission =====
document.getElementById('applyForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'block';
    
    const formData = new FormData(this);
    
    try {
        const response = await fetch(`${API_BASE_URL}/apply`, {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showToast('Success', 'Your application has been submitted successfully! We will get back to you soon.', 'success');
            closeModal();
        } else {
            showToast('Error', result.message || 'Something went wrong. Please try again.', 'error');
        }
    } catch (error) {
        showToast('Error', 'Network error. Please check your connection and try again.', 'error');
    } finally {
        submitBtn.disabled = false;
        btnText.style.display = 'block';
        btnLoader.style.display = 'none';
    }
});

// ===== Toast =====
function showToast(title, message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toastIcon');
    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');
    
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    
    if (type === 'error') {
        toast.classList.add('error');
        toastIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    } else {
        toast.classList.remove('error');
        toastIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`;
    }
    
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 5000);
}

// ===== Mobile Menu =====
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('active');
}

function scrollToPositions() {
    document.getElementById('positions').scrollIntoView({ behavior: 'smooth' });
}

// ===== Navbar Scroll Effect =====
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===== Chatbot =====
const CHATBOT_ROLE_LIST = [
    'Graphic Designer',
    'Digital Marketer',
    'Market Expert',
    'Social Media Manager',
    'Content Creator',
    'Web Developer & SEO Expert',
    'Video Editor',
    'Prompting Expert',
    'AI Designer',
    'Content & Script Writer',
    'Data Analyst & Researcher'
];

let chatOpen = false;
let pendingChatReplies = 0;

function toggleChatbot() {
    chatOpen = !chatOpen;
    const panel = document.getElementById('chatbotPanel');
    const toggle = document.getElementById('chatbotToggle');
    
    if (chatOpen) {
        panel.classList.add('active');
        toggle.classList.add('active');
        setTimeout(() => document.getElementById('chatInput').focus(), 300);
    } else {
        panel.classList.remove('active');
        toggle.classList.remove('active');
    }
}

function openChatbot() {
    if (!chatOpen) toggleChatbot();
}

function handleChatKeypress(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        sendChatMessage();
    }
}

function sendQuickReply(text) {
    processChatMessage(text);
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    input.value = '';
    processChatMessage(message);
}

function processChatMessage(message) {
    addMessage(message, 'user');
    queueBotReply(message);
}

function queueBotReply(message) {
    pendingChatReplies += 1;
    showTyping();

    const typingDelay = 700 + Math.min(message.length * 16, 900) + Math.floor(Math.random() * 250);

    window.setTimeout(() => {
        pendingChatReplies = Math.max(0, pendingChatReplies - 1);
        addBotMessage(getBotResponse(message));

        if (pendingChatReplies === 0) {
            hideTyping();
        }

        focusChatInput();
    }, typingDelay);
}

function focusChatInput() {
    const input = document.getElementById('chatInput');
    if (input) {
        input.focus();
    }
}

function scrollChatToBottom() {
    const container = document.getElementById('chatMessages');
    if (container) {
        container.scrollTop = container.scrollHeight;
    }
}

function addMessage(text, sender) {
    const container = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    
    const avatar = sender === 'bot' 
        ? `<div class="message-avatar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg></div>`
        : `<div class="message-avatar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>`;
    
    msgDiv.innerHTML = `${avatar}<div class="message-bubble"><p>${escapeHtml(text)}</p></div>`;
    container.appendChild(msgDiv);
    scrollChatToBottom();
}

function addBotMessage(html) {
    const container = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message bot';
    msgDiv.innerHTML = `
        <div class="message-avatar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
            </svg>
        </div>
        <div class="message-bubble">${html}</div>
    `;
    container.appendChild(msgDiv);
    scrollChatToBottom();
}

function showTyping() {
    const typing = document.getElementById('chatTyping');
    if (typing) {
        typing.style.display = 'flex';
    }

    scrollChatToBottom();
}

function hideTyping() {
    if (pendingChatReplies === 0) {
        const typing = document.getElementById('chatTyping');
        if (typing) {
            typing.style.display = 'none';
        }
    }
}

function getBotResponse(message) {
    const normalized = normalizeChatMessage(message);
    const wantsInternship = matchesAny(normalized, [
        /\binternship\b/,
        /\bintern\b/,
        /\bduration\b/,
        /\bunpaid\b/,
        /\bcertificate\b/,
        /\bcertification\b/
    ]);
    const wantsRoles = matchesAny(normalized, [
        /\broles?\b/,
        /\bjobs?\b/,
        /\bopenings?\b/,
        /\bpositions?\b/,
        /available roles?/,
        /open positions?/
    ]);
    const wantsApply = matchesAny(normalized, [
        /\bapply\b/,
        /\bapplication\b/,
        /how to apply/,
        /\bsubmit\b/,
        /\bcv\b/,
        /\bresume\b/,
        /\bform\b/
    ]);
    const wantsContact = matchesAny(normalized, [
        /\bcontact\b/,
        /\bphone\b/,
        /\bemail\b/,
        /\bhr\b/,
        /\breach\b/,
        /\bcall\b/
    ]);

    const sections = [];

    if (wantsInternship) {
        sections.push(buildInternshipSection());
    }

    if (wantsRoles) {
        sections.push(buildRolesSection());
    }

    if (wantsApply) {
        sections.push(buildApplySection());
    }

    if (wantsContact) {
        sections.push(buildContactSection());
    }

    if (!sections.length) {
        return '<p>I can help with internships, roles, or applications. What would you like to know?</p>';
    }

    const intro = sections.length > 1
        ? '<p>Here is a combined answer based on your question:</p>'
        : '<p>Here is the info you asked for:</p>';

    return `${intro}${sections.join('<div style="height: 10px;"></div>')}`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function normalizeChatMessage(message) {
    return String(message || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function matchesAny(text, patterns) {
    return patterns.some((pattern) => pattern.test(text));
}

function buildInternshipSection() {
    return `
        <p><strong>Internship</strong></p>
        <ul>
            <li>3 months unpaid internship</li>
            <li>Certificate + offer letter on successful completion</li>
        </ul>
    `;
}

function buildRolesSection() {
    return `
        <p><strong>Available Roles</strong></p>
        <ul>
            ${CHATBOT_ROLE_LIST.map((role) => `<li>${escapeHtml(role)}</li>`).join('')}
        </ul>
    `;
}

function buildApplySection() {
    return `
        <p><strong>How to Apply</strong></p>
        <ol>
            <li>Click the Apply button.</li>
            <li>Fill the form with your details.</li>
            <li>Upload your CV.</li>
            <li>Or email your resume to <a href="mailto:officialfoundarly@gmail.com">officialfoundarly@gmail.com</a>.</li>
        </ol>
    `;
}

function buildContactSection() {
    return `
        <p><strong>Contact Info</strong></p>
        <ul>
            <li>Phone: <a href="tel:+918928466820">+91 8928466820</a></li>
            <li>Email: <a href="mailto:officialfoundarly@gmail.com">officialfoundarly@gmail.com</a></li>
        </ul>
    `;
}

function initializeChatbot() {
    const welcomeBubble = document.querySelector('#chatMessages .message.bot .message-bubble');

    if (welcomeBubble) {
        welcomeBubble.innerHTML = `
            <p>Hi 👋 I'm Foundarly Hiring Assistant. How can I help you today?</p>
            <div class="quick-replies">
                <button type="button" onclick="sendQuickReply('internship details')">Internship details</button>
                <button type="button" onclick="sendQuickReply('available roles')">Available roles</button>
                <button type="button" onclick="sendQuickReply('how to apply')">How to apply</button>
                <button type="button" onclick="sendQuickReply('contact info')">Contact info</button>
            </div>
        `;
    }

    scrollChatToBottom();
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderPositions();
    initializeChatbot();
});