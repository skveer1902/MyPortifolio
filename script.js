var SKILL_ALIASES = {
    'react.js': ['react'], 'next.js': ['next.js', 'nextjs'], 'node.js': ['node.js', 'nodejs'],
    'scikit-learn': ['scikit-learn', 'scikit learn', 'sklearn'], 'html/css': ['html', 'css'],
    'llms': ['llm', 'llms', 'gpt', 'claude', 'large language model'], 'rag': ['rag', 'retrieval-augmented'],
    'embeddings & vector search': ['embedding', 'embeddings', 'vector'], 'mcp (model context protocol)': ['mcp'],
    'reinforcement learning': ['reinforcement learning', 'double-dqn'], 'deep reinforcement learning': ['reinforcement learning'],
    'prompt engineering': ['prompt', 'prompts'], 'nlp': ['nlp', 'natural language'], 'gpt-4o': ['gpt-4o'],
    'claude': ['claude'], 'aws (lambda, ec2, vpc, s3, rds, eventbridge, cloudwatch)': ['aws', 'lambda', 's3', 'rds', 'eventbridge', 'cloudwatch'],
    'ci/cd pipelines': ['ci/cd', 'github actions', 'ci'], 'rest apis': ['rest api', 'rest apis', 'api'],
    'deep learning': ['deep learning', 'cnn', 'lstm', 'ann'], 'data visualization': ['dashboard', 'visualization'],
    'feature engineering': ['feature selection', 'feature engineering'], 'git': ['git', 'github'],
    'tailwind': ['tailwind'], 'sql': ['sql', 'mysql', 'postgresql', 'sqlite'], 'power bi': ['power bi'],
    'tableau': ['tableau'], 'pytest': ['pytest', 'unit-tested', 'tests'], 'docker': ['docker']
};

// Initial Data from Prompt
const defaultData = {
    hero: {
        name: "Subhash Krishna Veer Buddhi",
        title: "AI/ML Engineer • LLM Applications & Agents • Full-Stack Developer",
        image: "assets/portrait.png",
        links: {
            resume: "assets/Subhash_Krishna_Veer_Buddhi_Resume.pdf",

            contact: "#contact",
            projects: "#projects"
        }
    },
    about: "I've watched AI grow from research papers into tools people use every day, and I've been hooked the whole way. Building with it is the career I want.\n\nToday I'm an AI/ML Engineer at Rebecca Everlene Trust Company, turning recommendation engines, retrieval-augmented chatbots and generative content pipelines into features real people use. Outside work I build agents: Job Hunt Assistant is an MCP server and Claude agent that finds jobs, scores my CV against them and drafts cover letters I approve.\n\nI care about AI people can trust. In a team project, we made an AI loan-approval system treat male and female applicants far more fairly, shrinking the gap between them by 95%. My background in security testing means I think about what can go wrong before it ships. I hold a Master's in Computer Science from UNC Charlotte, where I also taught graduate Machine Learning.",
    education: [
        {
            degree: "Master of Science in Computer Science",
            school: "University of North Carolina at Charlotte · Concentration: Artificial Intelligence",
            gpa: "GPA: 3.6/4.0",
            date: "Aug 2024 – Dec 2025",
            logo: "assets/logos/uncc.png",
            mono: "UNCC",
            coursework: "*Machine Learning, *Deep Reinforcement Learning, *Transformers, *NLP, *Applied AI, *Bias Mitigation, *Algorithms and Data Structures, *Data Security and Privacy, Parallel Computing, Principles of Information Security, Software Systems Development and Integration, Visual Analytics, VAPT, Front-End & Full-Stack Development, SDLC, Product Lifecycle Management"
        },
        {
            degree: "Bachelor of Technology in Computer Science and Engineering",
            school: "VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad · Specialization: Cyber Security",
            gpa: "GPA: 3.3/4.0",
            date: "Dec 2020 – May 2024",
            logo: "assets/logos/vnrvjiet.png",
            mono: "VNR",
            coursework: "Security: *Cybersecurity, *Ethical Hacking, *Network Security, *Cyber Forensics, *Web & Database Security, IoT Security, Platform & System Security, Secure Software Engineering, Internet Security Management | Machine Learning & Data: *Machine Learning, Statistical Data Analysis, Probability & Queuing Theory | Core Computer Science: *Algorithms, *Database Systems, Data Structures, Operating Systems, Computer Networks, Automata & Compiler Design, Computer Organization, Digital Logic Design, Web Technologies | Programming: OOP with C++, Java Programming, C# Application Development, C Programming | Mathematics: Math Foundations for CS, Linear Algebra & Advanced Calculus, Calculus"
        }
    ],
    experience: [
        {
            title: "AI/ML Engineer",
            company: "Rebecca Everlene Trust Company",
            logo: "assets/logos/rebecca-everlene.png",
            mono: "RET",
            location: "Remote",
            date: "Apr 2026 – Present",
            details: [
                "Built a human-in-the-loop generative AI pipeline (FastAPI, Claude, OpenAI) that turns approved medical facts into educational songs for children aged 4–10; in testing, all 36 songs it produced passed every safety check.",
                "Added guardrails so no unsafe content ships: medical-accuracy validation, 16 child-safety rule groups, weighted quality scoring, a 3-revision cap and mandatory human approval; delivered ~6,900 lines of Python with 142 passing tests.",
                "Co-designed a RAG recipe chatbot (embeddings, cosine similarity, allergen filtering) and a Python recommendation service with the team for a family recipe app, and grew its seed dataset from 10 to 65 standardized, allergen-tagged recipes.",
                "Built NLP preprocessing (tokenization, stopword removal, text normalization, allergen alias mapping) for recipe retrieval, and compared GPT and Claude for content generation with engineering, UX/UI and PM teams."
            ]
        },
        {
            title: "Graduate Teaching Assistant – Machine Learning (ITCS 6156)",
            company: "University of North Carolina at Charlotte",
            logo: "assets/logos/uncc.png",
            mono: "UNCC",
            location: "Charlotte, NC, USA",
            date: "Aug 2025 – Dec 2025",
            details: [
                "Taught ML lectures when the professor was away, built lecture slides, and answered questions in office hours and online.",
                "Wrote assignments, quizzes and exam questions, and built autograders and starter code in Python, TensorFlow and scikit-learn.",
                "Proctored and graded exams, assignments and projects, handled regrade requests and plagiarism checks, and kept the gradebook.",
                "Mentored project teams, helped students set up Python, Jupyter and GPU environments, and updated course materials each term."
            ]
        },
        {
            title: "Summer Intern – VAPT Analysis",
            company: "VNR Vignana Jyothi Institute of Engineering & Technology",
            logo: "assets/logos/vnrvjiet.png",
            mono: "VNR",
            location: "Hyderabad, India",
            date: "Jun 2023 – Dec 2023",
            details: [
                "Performed a security audit identifying and remediating XSS, CSRF, and SQL Injection vulnerabilities.",
                "Conducted penetration testing using Metasploit, OWASP ZAP, and Kali Linux.",
                "Enhanced overall website security posture by 40%.",
                "Implemented real-time threat monitoring and secure coding practices."
            ]
        }
    ],
    projects: [
        {
            title: "Job Hunt Assistant – MCP Server & Claude Agent",
            image: "assets/JobHunt.png",
            accent: "#7c8cff",
            description: "An MCP server and Claude agent for the job search: scores your CV against any posting, finds and ranks openings, reads job-alert and application emails, and drafts cover letters you approve.",
            tech: ["Python", "FastAPI", "MCP", "Claude Agent SDK", "Gemini API", "Gmail API", "SQLite", "GitHub Actions"],
            details: [
                "MCP server with 15 tools and a Claude Agent SDK agent that score a CV 0–100 against job postings and rank openings from five sources (Greenhouse, Lever, Ashby, Remotive, Adzuna), showing matched and missing skills.",
                "Read-only Gmail parses LinkedIn, Indeed and ZipRecruiter job alerts and auto-tracks applications by classifying confirmation, interview, offer and rejection emails across six hiring platforms.",
                "LLM-written cover letters stay behind a human approval step; SSRF attacks are blocked even after redirects.",
                "169 pytest tests running in GitHub Actions CI, plus a 30-day chart of application activity and status history."
            ],
            github: "https://github.com/skveer1902/Job-Hunt-Assistant",
            website: "",
            demo: ""
        },
        {
            title: "Corporate Credit Fundamentals Pipeline",
            image: "assets/CreditPipeline.png",
            accent: "#30d158",
            description: "An end-to-end data pipeline that pulls SEC EDGAR financial statements for US utilities, models them in a star schema, computes credit metrics in SQL and publishes a dashboard plus Power BI / Tableau extracts.",
            tech: ["Python", "pandas", "SQL", "AWS Lambda", "S3", "RDS PostgreSQL", "EventBridge"],
            details: [
                "Extracts XBRL companyfacts JSON with rate limiting and retries into a partitioned raw layer on S3.",
                "Normalizes messy XBRL tags, resolves restatements and upserts idempotently into a star schema.",
                "Credit ratios, YoY change and watchlist flags defined once in SQL views.",
                "Automated data-quality checks, run log, CI and a scheduled Lambda with CloudWatch alarms."
            ],
            github: "",
            website: "",
            demo: ""
        },
        {
            title: "FairRL: Reducing Bias with Reinforcement Learning (Team Project)",
            image: "assets/FairRL.png",
            accent: "#00c7e6",
            description: "A team project to reduce gender bias in loan-style approval decisions on the UCI Adult dataset, using a fairness-aware Double DQN with Integrated Gradients to explain each decision.",
            tech: ["Python", "Deep Reinforcement Learning", "Double DQN", "Integrated Gradients"],
            details: [
                "Fairness-aware Double DQN with prioritized replay, curriculum learning and Integrated Gradients to explain each approval decision.",
                "Cut the demographic-parity gap by 95% and the equal-opportunity gap by 87%, trading some accuracy (0.94 to 0.74) for much fairer decisions between male and female applicants.",
                "My part: dataset preprocessing and fairness evaluation with demographic parity and equal opportunity metrics."
            ],
            github: "https://github.com/skveer1902/FairRL.git",
            website: "",
            demo: ""
        },
        {
            title: "Student Information Chatbot System",
            image: "assets/Chatbot.png",
            accent: "#2f7bff",
            description: "An intelligent chatbot system that automates student information access using GPT-4o for natural language SQL query generation with sub-2 second response times.",
            tech: ["FastAPI", "GPT-4o", "React.js", "Tailwind", "MySQL"],
            details: [
                "Built chatbot to automate access to GPA, tuition, ID cards, schedules, etc.",
                "GPT-4o generates SQL queries dynamically in real time.",
                "Secure role-based access for students/faculty/admin.",
                "Sub-2 second latency, 100+ concurrent users, 99.9% uptime."
            ],
            github: "https://github.com/skveer1902/Student-Information-Chatbot.git",
            website: "",
            demo: ""
        },
        {
            title: "Intrusion Detection System for IoT Networks",
            image: "assets/IOT.png",
            accent: "#ff9f0a",
            description: "A machine learning-based intrusion detection system achieving 96% accuracy in identifying cyber threats across IoT networks using advanced feature selection.",
            tech: ["Python", "ANN", "CNN", "LSTM", "Random Forest"],
            details: [
                "Trained ANN, CNN, LSTM and Random Forest detectors on TON-IoT, NSL-KDD and UNSW data, reaching 96% accuracy.",
                "Applied PPGO feature selection to the network traffic features, raising detection accuracy by 15 percentage points.",
                "Built a real-time dashboard that alerts administrators to the threats the models detect."
            ],
            github: "https://github.com/skveer1902/IDS-IOT.git",
            website: "",
            demo: ""
        },
        {
            title: "Waste Classification System",
            image: "assets/waste.png",
            accent: "#2dd4bf",
            description: "An image-based waste classification system using deep learning to support sustainability initiatives with an intuitive web interface.",
            tech: ["Python", "Deep Learning"],
            details: [
                "Built an image-based waste classifier for sustainability applications.",
                "Deployed simple web interface for predictions."
            ],
            github: "https://github.com/skveer1902/Waste-Classification-system.git",
            website: "",
            demo: ""
        },
        {
            title: "AILogue – AI Conversation & Analytics Platform",
            image: "assets/AILogue.png",
            accent: "#ff3b6b",
            description: "A conversational AI platform with integrated logging and analytics capabilities for tracking and analyzing user interactions.",
            tech: ["Python", "FastAPI", "React", "LLM Integration"],
            details: [
                "Built conversational interface with logging + analytics for user queries."
            ],
            github: "https://github.com/skveer1902/AILogue.git",
            website: "",
            demo: ""
        },
        {
            title: "Weather App with CRUD & APIs",
            image: "assets/Weather.png",
            accent: "#ff5a36",
            description: "A full-stack weather dashboard with CRUD operations, REST API integration, and database management capabilities.",
            tech: ["Next.js/React", "REST APIs", "CI/CD"],
            details: [
                "Weather dashboard with CRUD functionalities and database integration."
            ],
            github: "https://github.com/skveer1902/Weather-App.git",
            website: "",
            demo: ""
        }
    ],
    skills: {
        "Programming Languages & Databases": ["Python", "C", "C++", "C#", "Java", "JavaScript", "SQL", "HTML/CSS", "MySQL", "PostgreSQL", "MongoDB", "SQLite", "TypeScript"],
        "Frameworks & Libraries": ["PyTorch", "TensorFlow", "Scikit-Learn", "FastAPI", "NumPy", "React.js", "Next.js", "Node.js", "Flask", "Express.js", "pandas", "SQLAlchemy", ".NET"],
        "AI, LLMs & Agents": ["LLMs", "AI Agents", "RAG", "LangChain", "LangGraph", "Fine-Tuning", "Embeddings & Vector Search", "MCP (Model Context Protocol)", "Claude Agent SDK", "Prompt Engineering", "GPT-4o", "Claude", "Gemini", "NLP"],
        "Machine Learning & Data Science": ["Data Preparation", "Feature Engineering", "EDA", "Data Visualization", "ANN", "CNN", "LSTM", "Reinforcement Learning", "BERT", "T5", "GPT-4o", "GPT-3.5", "Claude", "Random Forest", "Gradient Boosting"],
        "Tools & Paradigms": ["Git", "GitHub", "VSCode", "Jupyter Notebook", "REST APIs", "CI/CD Pipelines", "GitHub Actions", "Docker", "Kubernetes", "Model Deployment", "MLOps", "pytest", "Power BI", "Figma", "Tableau", "Agile", "Project Management"],
        "Cloud Platforms": ["AWS (Lambda, EC2, VPC, S3, RDS, EventBridge, CloudWatch)", "Azure", "Google Cloud (GPU, TPU)", "Databricks"],
        "Soft Skills": ["Communication", "teamwork", "adaptability", "problem-solving", "fast learner"]
    },
    certifications: [
        {
            title: "Generative AI with Large Language Models",
            org: "AWS",
            year: "2025",
            link: "https://www.coursera.org/account/accomplishments/records/LTI9JLL7Z1H1"
        },
        {
            title: "Deep Learning",
            org: "NPTEL",
            year: "2023",
            link: ""
        },
        {
            title: "Cloud Computing",
            org: "NPTEL",
            year: "2022",
            link: ""
        }
    ],
    contact: {
        email: "subhashkvbuddhi@gmail.com",
        linkedin: "https://www.linkedin.com/in/subhash-krishna-veer-buddhi",
        github: "https://github.com/skveer1902"
    }
};

// Initial State
const DATA_VERSION = '2026-12g';
let portfolioData = (function () {
    try {
        if (localStorage.getItem('portfolioDataVersion') !== DATA_VERSION) {
            localStorage.setItem('portfolioDataVersion', DATA_VERSION);
            localStorage.removeItem('portfolioData');
            return JSON.parse(JSON.stringify(defaultData));
        }
        return JSON.parse(localStorage.getItem('portfolioData')) || JSON.parse(JSON.stringify(defaultData));
    } catch (e) {
        return JSON.parse(JSON.stringify(defaultData));
    }
})();
let isOwner = false; // Initial state, will verify with server
// PASSWORD REMOVED from client-side code

// DOM Elements
const loginBtn = document.getElementById('login-btn');
const loginModal = document.getElementById('login-modal');
const editorModal = document.getElementById('editor-modal');

// Init
function init() {
    if (window.appInitialized) {
        console.warn("App already initialized. Skipping.");
        return;
    }
    window.appInitialized = true;
    console.log("App Init: Rendering Portfolio");

    // DATA MIGRATION: Convert old string certifications to objects if needed
    if (portfolioData.certifications.length > 0 && typeof portfolioData.certifications[0] === 'string') {
        console.log("Migrating certifications to objects...");
        portfolioData.certifications = portfolioData.certifications.map(c => {
            let title = c;
            let org = "";
            let year = "";
            if (c.includes('–')) {
                const parts = c.split('–');
                title = parts[0].trim();
                const rest = parts[1] ? parts[1].trim() : "";
                if (rest.includes('(')) {
                    const yearParts = rest.split('(');
                    org = yearParts[0].trim();
                    year = yearParts[1].replace(')', '').trim();
                } else {
                    org = rest;
                }
            }
            return { title, org, year, link: "" };
        });
        saveState();
    }

    // Ensure persistent link for specific AWS cert if missing
    const awsCert = portfolioData.certifications.find(c => c.title.includes("Generative AI") && c.org === "AWS");
    if (awsCert && (!awsCert.link || awsCert.link === "")) {
        awsCert.link = "https://www.coursera.org/account/accomplishments/records/LTI9JLL7Z1H1";
        saveState();
    }

    // Ensure persistent Resume link
    if (portfolioData.hero.links.resume === "#" || portfolioData.hero.links.resume === "") {
        portfolioData.hero.links.resume = "https://drive.google.com/file/d/1SkS6x7WPKm8V24tSGFd2VYqTX0RN6C0D/view?usp=sharing";
        saveState();
    }


    renderAll();
    setupEventListeners();
    checkObserver();
}

function renderAll() {
    renderHero();
    renderAbout();
    renderEducation();
    renderExperience();
    renderProjects();
    renderSkills();
    renderCertifications();
    renderContact();
    updateOwnerUI();
    if (window.setupReveals) window.setupReveals();
    if (window.relayoutScroll) window.relayoutScroll();
}

function saveState() {
    try { localStorage.setItem('portfolioData', JSON.stringify(portfolioData)); } catch (e) { }
    renderAll();
}

// Render Functions
function renderHero() {
    const hero = document.getElementById('hero');
    hero.innerHTML = `
        <div class="intro-stage">
        <div class="hero-glow" aria-hidden="true"><span class="g1"></span><span class="g2"></span><span class="g3"></span></div>
        <div class="hero-container">
            <div class="hero-portrait fade-in">
                <div class="portrait-halo" aria-hidden="true"></div>
                <img src="${portfolioData.hero.image}" alt="${portfolioData.hero.name}" class="portrait-img">
            </div>
            <div class="hero-copy">
            <p class="hero-eyebrow fade-in">Hi, I'm</p>
            <h1 class="hero-title fade-in-delay-1">
                ${portfolioData.hero.name}
                ${getEditBtn('hero')}
            </h1>
            <p class="hero-subtitle fade-in-delay-2">${portfolioData.hero.title}</p>
            <div class="hero-buttons fade-in-delay-2">
                <a href="${portfolioData.hero.links.resume}" target="_blank" class="btn btn-primary">View résumé</a>
                <a href="${portfolioData.hero.links.projects}" class="btn btn-link">See my work <span aria-hidden="true">›</span></a>
                <a href="${portfolioData.hero.links.contact}" class="btn btn-link">Get in touch <span aria-hidden="true">›</span></a>
            </div>
            </div>
        </div>
        <div class="intro-about">
            <p class="intro-about-label">About me</p>
            <div class="intro-about-text">${portfolioData.about.split(/\n\s*\n/).map(p => `<p>${p}</p>`).join('')}</div>
        </div>
        </div>
        <div class="snap-mark snap-a" aria-hidden="true"></div>
        <div class="snap-mark snap-b" aria-hidden="true"></div>
    `;
}

function renderAbout() {
    const container = document.getElementById('about-content');
    container.innerHTML = `
        <div class="about-text">
            ${portfolioData.about.replace(/\n/g, '<br>')}
        </div>
    `;
}

function escAttr(v) {
    return String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function timelineMarker(item) {
    const mono = escAttr(item.mono || (item.school || item.company || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 4));
    const logo = item.logo ? `<img src="${escAttr(item.logo)}" alt="" onload="this.parentNode.classList.add('has-logo')" onerror="this.remove()">` : '';
    return `<div class="tl-marker" aria-hidden="true"><span class="tl-mono">${mono}</span>${logo}</div>`;
}

// "Group: a, *b | Group2: c" or "a, *b, c". A leading * marks a highlight shown before "Show all".
function parseCoursework(text) {
    const groups = String(text || '').split('|').map(part => {
        let name = '';
        let list = part;
        const m = part.match(/^\s*([^:,]+):(.*)$/);
        if (m) { name = m[1].trim(); list = m[2]; }
        const courses = list.split(',').map(c => c.trim().replace(/\.$/, '')).filter(Boolean).map(c => ({
            name: c.replace(/^\*/, '').trim(),
            star: c.startsWith('*')
        }));
        return { name, courses };
    }).filter(g => g.courses.length);
    const all = groups.flatMap(g => g.courses);
    let highlights = all.filter(c => c.star);
    if (!highlights.length) highlights = all.slice(0, 8);
    return { groups, all, highlights };
}

function renderCoursework(text, idx) {
    const cw = parseCoursework(text);
    if (!cw.all.length) return '';
    const chip = c => `<span class="course-chip">${c.name}</span>`;
    const more = cw.all.length - cw.highlights.length;
    const full = cw.groups.map(g => `
        <div class="course-group">
            ${g.name ? `<div class="course-group-name">${g.name}</div>` : ''}
            <div class="course-chips">${g.courses.map(chip).join('')}</div>
        </div>`).join('');
    return `
        <div class="card-content coursework" id="coursework-${idx}">
            <div class="card-label">Coursework</div>
            <div class="course-summary course-chips">${cw.highlights.map(chip).join('')}</div>
            ${more > 0 ? `
            <div class="course-full">${full}</div>
            <button type="button" class="course-toggle" aria-expanded="false" onclick="toggleCoursework(${idx}, this)">Show all ${cw.all.length} courses <span aria-hidden="true">›</span></button>` : ''}
        </div>`;
}

window.toggleCoursework = function (idx, btn) {
    const box = document.getElementById('coursework-' + idx);
    const open = box.classList.toggle('expanded');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    const total = box.querySelectorAll('.course-full .course-chip').length;
    btn.innerHTML = open ? 'Show fewer <span aria-hidden="true">›</span>' : `Show all ${total} courses <span aria-hidden="true">›</span>`;
};

function renderEducation() {
    const s = document.getElementById('education-grid');
    let html = '<div class="timeline"><div class="timeline-fill"></div>';
    portfolioData.education.forEach((edu, idx) => {
        html += `
            <div class="tl-item">
                ${timelineMarker(edu)}
                <div class="card ${isOwner ? 'draggable-item' : ''}" ${isOwner ? `draggable="true" data-index="${idx}" data-section="education"` : ''}>
                    ${getItemActions('education', idx)}
                    <div class="card-date">${edu.date}</div>
                    <div class="card-header">
                        <div class="card-title">${edu.degree}</div>
                        <div class="card-institution">${edu.school}</div>
                    </div>
                    ${edu.gpa ? `<div class="card-meta"><span class="gpa-pill">${edu.gpa}</span></div>` : ''}
                    ${renderCoursework(edu.coursework, idx)}
                </div>
            </div>
        `;
    });
    html += '</div>';
    s.innerHTML = html;
}

function renderExperience() {
    const s = document.getElementById('experience-grid');
    let html = '<div class="timeline"><div class="timeline-fill"></div>';
    portfolioData.experience.forEach((exp, idx) => {
        html += `
            <div class="tl-item">
                ${timelineMarker(exp)}
                <div class="card ${isOwner ? 'draggable-item' : ''}" ${isOwner ? `draggable="true" data-index="${idx}" data-section="experience"` : ''}>
                    ${getItemActions('experience', idx)}
                    <div class="card-date">${exp.date}${exp.location ? ` <span class="meta-divider">·</span> ${exp.location}` : ''}</div>
                    <div class="card-header">
                        <div class="card-title">${exp.title}</div>
                        <div class="card-institution">${exp.company}</div>
                    </div>
                    <div class="card-content">
                        <ul class="card-list">
                            ${exp.details.map(d => `<li>${d}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    s.innerHTML = html;
}

function renderProjects() {
    const s = document.getElementById('projects-grid');
    let html = '';
    portfolioData.projects.forEach((proj, idx) => {
        html += `
            <div class="project-card ${isOwner ? 'draggable-item' : ''}" style="--accent: ${proj.accent || '#2997ff'}" ${isOwner ? `draggable="true" data-index="${idx}" data-section="projects"` : ''}>
                ${getItemActions('projects', idx)}
                ${proj.image ? `<div class="project-media"><img src="${proj.image}" alt="${proj.title}" class="project-image" loading="lazy" onerror="this.parentNode.classList.add('project-media-empty'); this.remove();"></div>` : `<div class="project-media project-media-empty"><span>${proj.title.split(/[–-]/)[0].trim()}</span></div>`}
                <div class="project-content">
                    <h3 class="project-title">${proj.title}</h3>
                    <p class="project-description">${proj.description}</p>
                    <div class="tech-tags">
                        ${proj.tech.map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
                    <div class="project-buttons">
                        ${proj.demo ? `<a href="${proj.demo}" target="_blank" rel="noopener" class="project-btn project-btn-demo">View demo</a>` : ''}
                        ${proj.website ? `<a href="${proj.website}" target="_blank" rel="noopener" class="project-btn project-btn-secondary">Visit site <span aria-hidden="true">›</span></a>` : ''}
                        ${proj.github ? `<a href="${proj.github}" target="_blank" class="project-btn project-btn-primary">View code <span aria-hidden="true">›</span></a>` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    s.innerHTML = html;
}

function renderSkills() {
    const s = document.getElementById('skills-grid');
    let html = '';

    // Icon/Color Mapping
    const categoryStyles = {
        "Programming Languages & Databases": { icon: "fas fa-code", color: "#2997ff" },
        "Frameworks & Libraries": { icon: "fas fa-layer-group", color: "#5e5ce6" },
        "AI, LLMs & Agents": { icon: "fas fa-robot", color: "#bf5af2" },
        "Machine Learning & Data Science": { icon: "fas fa-brain", color: "#ff375f" },
        "Tools & Paradigms": { icon: "fas fa-tools", color: "#30d158" },
        "Cloud Platforms": { icon: "fas fa-cloud", color: "#ffd60a" },
        "Soft Skills": { icon: "fas fa-users", color: "#ff9f0a" }
    };

    Object.keys(portfolioData.skills).forEach((cat) => {
        const style = categoryStyles[cat] || { icon: "fas fa-star", color: "#cbd5e1" };
        const skills = portfolioData.skills[cat];

        // Owner checks
        let deleteBtn = '';
        if (isOwner) {
            deleteBtn = `
                <div class="skill-card-controls">
                     <button class="category-pencil" onclick="deleteSkillCategory('${cat}')"><i class="fas fa-trash"></i></button>
                </div>
            `;
        }

        const tagsHtml = skills.map(skill => {
            const uses = findSkillUses(skill);
            if (!uses.length) return `<span class="skill-tag">${skill}</span>`;
            return `<button type="button" class="skill-tag has-uses" data-skill="${escAttr(skill)}" aria-haspopup="true">${skill}</button>`;
        }).join('');
        const addBtn = isOwner ? `<button class="add-list-item-btn" onclick="addSkillItem('${cat}')" style="margin-top:0.5rem; font-size:0.8rem;">+ Add</button>` : '';

        html += `
            <div class="skill-card">
                ${deleteBtn}
                <div class="skill-icon-outer">
                    <div class="skill-icon-wrapper" style="background: ${style.color}26;">
                        <i class="${style.icon} skill-icon" style="color: ${style.color};"></i>
                    </div>
                </div>
                <h3 class="skill-card-title">${cat}</h3>
                <hr class="skill-divider">
                <div class="skill-list">
                    ${tagsHtml}
                    ${addBtn}
                </div>
            </div>
        `;
    });
    s.innerHTML = html;
}

function renderCertifications() {
    const s = document.getElementById('certifications-grid');
    let html = '';
    portfolioData.certifications.forEach((cert, idx) => {
        const hasLink = cert.link && cert.link.trim() !== "";
        // If hasLink, add onclick to open new tab, otherwise default cursor
        const clickAttr = hasLink ? `onclick="window.open('${cert.link}', '_blank')"` : `style="cursor: default"`;
        const linkIndicator = hasLink ? `<i class="fas fa-external-link-alt" style="font-size:0.8rem; margin-left:0.5rem; opacity:0.5;"></i>` : '';

        const controls = isOwner ? `
            <div class="card-controls">
                <div class="drag-handle" title="Drag to reorder"><i class="fas fa-grip-lines"></i></div>
                <button class="edit-btn" onclick="event.stopPropagation(); editItem('certifications', ${idx})"><i class="fas fa-pen"></i></button>
                <button class="delete-btn" onclick="event.stopPropagation(); deleteItem('certifications', ${idx})"><i class="fas fa-trash"></i></button>
            </div>
        ` : '';

        html += `
            <div class="cert-card ${isOwner ? 'draggable-item' : ''}" ${clickAttr} ${isOwner ? `draggable="true" data-index="${idx}" data-section="certifications"` : ''}>
                ${controls}
                <i class="fas fa-award cert-icon"></i>
                <div class="cert-title">
                    ${cert.title}
                    ${linkIndicator}
                </div>
                <div class="cert-meta">
                    ${cert.org} ${cert.year ? '• ' + cert.year : ''}
                </div>
            </div>
        `;
    });
    s.innerHTML = html;
}

function renderContact() {
    const s = document.getElementById('contact-content');
    const c = portfolioData.contact;
    s.innerHTML = `
        <div class="contact-wrapper">
            <!-- Left Column: Links & Info -->
            <div class="contact-info">
                <p class="contact-note">
                    Want to collaborate, chat about AI, or build something cool together?
                </p>

                <p>
                    You can connect with me on LinkedIn, follow my work on GitHub, email me directly, or send a message here.
                </p>
                <br>
                
                <div class="contact-links-list">
                    <a href="mailto:${c.email}" class="contact-link-item">
                        <i class="fas fa-envelope"></i>
                        <span>${c.email}</span>
                    </a>
                    <a href="${c.linkedin}" target="_blank" class="contact-link-item">
                        <i class="fab fa-linkedin"></i>
                        <span style="word-break: break-all;">${c.linkedin}</span>
                    </a>
                    <a href="${c.github}" target="_blank" class="contact-link-item">
                        <i class="fab fa-github"></i>
                        <span>${c.github}</span>
                    </a>
                </div>
            </div>

            <!-- Right Column: Form Card -->
            <div class="contact-form-card">
                <h3 class="contact-form-title">Send a Message</h3>
                <form id="contact-form" onsubmit="handleContactSubmit(event)">
                    <input type="hidden" name="_captcha" value="false">
                    <input type="hidden" name="_template" value="table">
                    
                    <div class="form-group">
                        <label class="form-label">Name</label>
                        <input type="text" name="name" class="form-input" placeholder="Your Name" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" name="email" class="form-input" placeholder="Your Email" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Subject</label>
                        <input type="text" name="subject" class="form-input" placeholder="Subject" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Message</label>
                        <textarea name="message" class="form-textarea" placeholder="Your Message" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width:100%" id="contact-submit-btn">Send Message</button>
                    <p id="form-status" style="margin-top:1rem; text-align:center; font-size:0.9rem;"></p>
                </form>
            </div>
        </div>
    `;
}

window.handleContactSubmit = function (e) {
    e.preventDefault();
    const btn = document.getElementById('contact-submit-btn');
    const status = document.getElementById('form-status');
    const form = e.target;

    btn.disabled = true;
    btn.textContent = "Sending...";
    status.textContent = "";

    const formData = new FormData(form);

    fetch("https://formsubmit.co/ajax/8e12f2fa0d8042e4851f85a076e865e4", {
        method: "POST",
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            btn.textContent = "Message Sent!";
            status.textContent = "Thanks! I'll get back to you soon.";
            status.style.color = "var(--accent-teal)";
            form.reset();
            setTimeout(() => {
                btn.disabled = false;
                btn.textContent = "Send Message";
            }, 5000);
        })
        .catch(error => {
            console.error('Error:', error);
            btn.disabled = false;
            btn.textContent = "Try Again";
            status.textContent = "Oops! Something went wrong. Please email me directly.";
            status.style.color = "#ef4444";
        });
}

// Helpers for Owner UI
function getEditBtn(section) {
    if (!isOwner) return '';
    return `<button class="section-pencil" onclick="openEditor('${section}')" style="display:inline-block"><i class="fas fa-pen"></i></button>`;
}

function getItemActions(section, index) {
    if (!isOwner) return '';
    return `
        <div class="card-controls">
            <div class="drag-handle" title="Drag to reorder"><i class="fas fa-grip-lines"></i></div>
            <button class="edit-btn" onclick="editItem('${section}', ${index})"><i class="fas fa-pen"></i></button>
            <button class="delete-btn" onclick="deleteItem('${section}', ${index})"><i class="fas fa-trash"></i></button>
        </div>
    `;
}

function updateOwnerUI() {
    // Buttons in HTML handled by visibility classes, but we toggle 'hidden' class here
    const editBtns = document.querySelectorAll('.section-pencil');
    if (isOwner) {
        loginBtn.textContent = "Logout";
        loginBtn.classList.add('nav-logout-btn');
        editBtns.forEach(btn => btn.classList.remove('hidden'));
    } else {
        loginBtn.textContent = "Login";
        loginBtn.classList.remove('nav-logout-btn');
        editBtns.forEach(btn => btn.classList.add('hidden'));
    }
}

// Intersection Observer for Animations
function checkObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(s => observer.observe(s));
}

// Auth Functions
async function checkLoginStatus() {
    try {
        const res = await fetch('/api/auth/verify');
        if (res.ok) {
            isOwner = true;
        } else {
            isOwner = false;
        }
    } catch (e) {
        console.log("Auth check skipped (local/static mode)");
        isOwner = false;
    }
    renderAll();
}

async function logoutOwner() {
    try {
        await fetch('/api/auth/logout');
    } catch (e) { console.error(e); }
    isOwner = false;
    renderAll();
}

// Interaction
function setupEventListeners() {
    // Verify auth on load
    checkLoginStatus();

    // Navigation Smooth Scroll
    document.querySelectorAll('.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Login
    document.getElementById('login-btn').addEventListener('click', (e) => {
        if (isOwner) {
            // Logout
            logoutOwner();
        } else {
            loginModal.classList.add('active');
            document.getElementById('password-input').focus();
        }
    });

    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal-overlay').classList.remove('active');
        });
    });

    document.getElementById('submit-login').addEventListener('click', async () => {
        const pass = document.getElementById('password-input').value;
        const errorMsg = document.getElementById('login-error');

        errorMsg.textContent = "Verifying...";

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: pass })
            });
            const data = await res.json();

            if (res.ok && data.success) {
                isOwner = true;
                document.getElementById('password-input').value = '';
                errorMsg.textContent = '';
                loginModal.classList.remove('active');
                renderAll(); // Re-render to show edit buttons
            } else {
                errorMsg.textContent = data.error || "Incorrect password";
            }
        } catch (err) {
            console.error(err);
            errorMsg.textContent = "Error connecting to server. (Note: Auth works on Vercel/Node environment)";
            // Fallback for visual testing if API fails (e.g. localhost python)
            if (location.hostname === 'localhost' && !location.port.includes('3000')) {
                alert("API not available in simple static server. Please deploy to Vercel or use 'vercel dev'.");
            }
        }
    });

    // Close editor
    document.getElementById('close-editor').addEventListener('click', () => {
        editorModal.classList.remove('active');
    });

    // Drag and Drop implementation
    let draggedItem = null;

    document.addEventListener('dragstart', (e) => {
        if (isOwner && e.target.classList.contains('draggable-item')) {
            draggedItem = e.target;
            setTimeout(() => e.target.classList.add('dragging'), 0);
        }
    });

    document.addEventListener('dragend', (e) => {
        if (e.target.classList.contains('draggable-item')) {
            e.target.classList.remove('dragging');
            draggedItem = null;
            document.querySelectorAll('.draggable-item').forEach(el => el.classList.remove('drag-over-top', 'drag-over-bottom'));
        }
    });

    document.addEventListener('dragover', (e) => {
        if (isOwner && draggedItem) {
            const dropTarget = e.target.closest('.draggable-item');
            if (dropTarget && dropTarget !== draggedItem && dropTarget.dataset.section === draggedItem.dataset.section) {
                e.preventDefault(); // allow drop
                const bounding = dropTarget.getBoundingClientRect();
                const offset = bounding.y + (bounding.height / 2);
                if (e.clientY - offset > 0) {
                    dropTarget.classList.add('drag-over-bottom');
                    dropTarget.classList.remove('drag-over-top');
                } else {
                    dropTarget.classList.add('drag-over-top');
                    dropTarget.classList.remove('drag-over-bottom');
                }
            }
        }
    });

    document.addEventListener('dragleave', (e) => {
        const dropTarget = e.target.closest('.draggable-item');
        if (dropTarget) {
            dropTarget.classList.remove('drag-over-top', 'drag-over-bottom');
        }
    });

    document.addEventListener('drop', (e) => {
        if (isOwner && draggedItem) {
            const dropTarget = e.target.closest('.draggable-item');
            if (dropTarget && dropTarget !== draggedItem && dropTarget.dataset.section === draggedItem.dataset.section) {
                e.preventDefault();
                const section = draggedItem.dataset.section;
                const fromIndex = parseInt(draggedItem.dataset.index);
                const toIndex = parseInt(dropTarget.dataset.index);
                
                const bounding = dropTarget.getBoundingClientRect();
                const offset = bounding.y + (bounding.height / 2);
                const insertAfter = e.clientY - offset > 0;
                
                let targetIndex = toIndex;
                if (insertAfter && fromIndex > toIndex) targetIndex++;
                if (!insertAfter && fromIndex < toIndex) targetIndex--;

                const arr = portfolioData[section];
                const itemToMove = arr.splice(fromIndex, 1)[0];
                arr.splice(targetIndex, 0, itemToMove);
                
                saveState();
            }
        }
        document.querySelectorAll('.draggable-item').forEach(el => el.classList.remove('drag-over-top', 'drag-over-bottom'));
    });
}


// Custom Modal Helpers (Promisified)
function showConfirm(message) {
    return new Promise((resolve) => {
        const modal = document.getElementById('confirm-modal');
        const msg = document.getElementById('confirm-message');
        const yesBtn = document.getElementById('confirm-yes');
        const noBtn = document.getElementById('confirm-no');

        msg.textContent = message;
        modal.classList.add('active');

        const cleanup = () => {
            modal.classList.remove('active');
            yesBtn.removeEventListener('click', onYes);
            noBtn.removeEventListener('click', onNo);
        };

        const onYes = () => {
            cleanup();
            resolve(true);
        };

        const onNo = () => {
            cleanup();
            resolve(false);
        };

        yesBtn.addEventListener('click', onYes);
        noBtn.addEventListener('click', onNo);
    });
}

function showPrompt(title, defaultValue = '') {
    return new Promise((resolve) => {
        const modal = document.getElementById('prompt-modal');
        const titleEl = document.getElementById('prompt-title');
        const input = document.getElementById('prompt-input');
        const okBtn = document.getElementById('prompt-ok');
        const cancelBtn = document.getElementById('prompt-cancel');

        titleEl.textContent = title;
        input.value = defaultValue;
        modal.classList.add('active');
        input.focus();

        const cleanup = () => {
            modal.classList.remove('active');
            okBtn.removeEventListener('click', onOk);
            cancelBtn.removeEventListener('click', onCancel);
        };

        const onOk = () => {
            const val = input.value;
            cleanup();
            resolve(val);
        };

        const onCancel = () => {
            cleanup();
            resolve(null);
        };

        okBtn.addEventListener('click', onOk);
        cancelBtn.addEventListener('click', onCancel);

        // Handle Enter key
        input.onkeydown = (e) => {
            if (e.key === 'Enter') onOk();
        };
    });
}

// Editing System
let currentEditContext = null;

window.openEditor = (sectionKey) => {
    currentEditContext = { type: 'section', key: sectionKey, mode: 'edit' };
    const data = portfolioData[sectionKey];
    const container = document.getElementById('editor-fields');
    container.innerHTML = '';

    if (sectionKey === 'hero') {
        container.innerHTML += createInput('Name', data.name, 'name');
        container.innerHTML += createInput('Title', data.title, 'title');
        container.innerHTML += createInput('Image URL', data.image, 'image');
    } else if (sectionKey === 'about') {
        container.innerHTML += createTextarea('Content', data, 'content');
    } else if (sectionKey === 'contact') {
        container.innerHTML += createInput('Email', data.email, 'email');
        container.innerHTML += createInput('LinkedIn', data.linkedin, 'linkedin');
        container.innerHTML += createInput('GitHub', data.github, 'github');
    }

    editorModal.classList.add('active');
};

window.editItem = (section, index) => {
    currentEditContext = { type: 'item', key: section, index: index, mode: 'edit' };
    const item = portfolioData[section][index];
    renderEditorFields(section, item);
    editorModal.classList.add('active');
};

function renderEditorFields(section, item) {
    const container = document.getElementById('editor-fields');
    container.innerHTML = '';

    if (section === 'education') {
        container.innerHTML += createInput('Degree', item.degree || '', 'degree');
        container.innerHTML += createInput('School', item.school || '', 'school');
        container.innerHTML += createInput('GPA', item.gpa || '', 'gpa');
        container.innerHTML += createInput('Date', item.date || '', 'date');
        container.innerHTML += createTextarea('Coursework', item.coursework || '', 'coursework');
    } else if (section === 'experience') {
        container.innerHTML += createInput('Title', item.title || '', 'title');
        container.innerHTML += createInput('Company', item.company || '', 'company');
        container.innerHTML += createInput('Location', item.location || '', 'location');
        container.innerHTML += createInput('Date', item.date || '', 'date');
        const details = Array.isArray(item.details) ? item.details.join('\n') : item.details || '';
        container.innerHTML += createTextarea('Details (New line per item)', details, 'details');
    } else if (section === 'projects') {
        container.innerHTML += createInput('Title', item.title || '', 'title');
        container.innerHTML += createInput('Image Filename', item.image || '', 'image');
        container.innerHTML += createTextarea('Description (Short)', item.description || '', 'description');
        const tech = Array.isArray(item.tech) ? item.tech.join(', ') : item.tech || '';
        container.innerHTML += createInput('Tech Stack (comma separated)', tech, 'tech');
        const details = Array.isArray(item.details) ? item.details.join('\n') : item.details || '';
        container.innerHTML += createTextarea('Internal Details (Bullets)', details, 'details');
        container.innerHTML += createInput('Demo URL (Optional)', item.demo || '', 'demo');
        container.innerHTML += createInput('Website URL (Optional)', item.website || '', 'website');
        container.innerHTML += createInput('GitHub URL', item.github || '', 'github');
    } else if (section === 'certifications') {
        container.innerHTML += createInput('Certification Title', item.title || '', 'title');
        container.innerHTML += createInput('Organization', item.org || '', 'org');
        container.innerHTML += createInput('Year', item.year || '', 'year');
        container.innerHTML += createInput('Link (Optional)', item.link || '', 'link');
    }
}

window.addItem = async (section) => {
    if (section === 'skills') {
        const newCat = await showPrompt("Enter new category name:");
        if (newCat) {
            portfolioData.skills[newCat] = ["New Skill"]; // Default single item
            saveState();
        }
        return;
    }

    // Prepare empty item
    currentEditContext = { type: 'item', key: section, index: -1, mode: 'create' };
    let newItem = {};
    if (section === 'education') newItem = { degree: "", school: "", gpa: "", date: "", coursework: "" };
    if (section === 'experience') newItem = { title: "", company: "", location: "", date: "", details: [] };
    if (section === 'projects') newItem = { title: "", image: "", description: "", tech: [], details: [], github: "", website: "", demo: "" };
    if (section === 'certifications') newItem = { title: "", org: "", year: "", link: "" };

    renderEditorFields(section, newItem);
    editorModal.classList.add('active');
};

window.deleteItem = async (section, index) => {
    const confirmed = await showConfirm("Delete this item permanently?");
    if (confirmed) {
        portfolioData[section].splice(index, 1);
        saveState();
    }
};

window.deleteSkillCategory = async (cat) => {
    const confirmed = await showConfirm(`Delete category "${cat}"?`);
    if (confirmed) {
        delete portfolioData.skills[cat];
        saveState();
    }
}

window.addSkillItem = async (cat) => {
    const s = await showPrompt("Add skill:");
    if (s) {
        portfolioData.skills[cat].push(s);
        saveState();
    }
}

document.getElementById('save-changes').addEventListener('click', () => {
    const inputs = document.querySelectorAll('#editor-fields input, #editor-fields textarea');
    let data = {};

    inputs.forEach(input => {
        data[input.dataset.key] = input.value;
    });

    if (currentEditContext.type === 'section') {
        if (currentEditContext.key === 'about') {
            portfolioData.about = data.content;
        } else if (currentEditContext.key === 'hero') {
            portfolioData.hero.name = data.name;
            portfolioData.hero.title = data.title;
            portfolioData.hero.image = data.image;
        } else if (currentEditContext.key === 'contact') {
            portfolioData.contact = data;
        }
    } else if (currentEditContext.type === 'item') {
        const section = currentEditContext.key;

        // Process arrays
        if (data.details) data.details = data.details.split('\n').filter(x => x.trim());
        if (data.tech) data.tech = data.tech.split(',').map(x => x.trim());

        if (section === 'certifications') {
            // Migrated to object structure, so handle same as others
            if (currentEditContext.mode === 'create') {
                portfolioData[section].unshift(data);
            } else {
                portfolioData[section][currentEditContext.index] = { ...portfolioData[section][currentEditContext.index], ...data };
            }
        } else {
            if (currentEditContext.mode === 'create') {
                portfolioData[section].unshift(data);
            } else {
                portfolioData[section][currentEditContext.index] = { ...portfolioData[section][currentEditContext.index], ...data };
            }
        }
    }

    saveState();
    editorModal.classList.remove('active');
});

// Utilities
function createInput(label, value, key) {
    return `
        <div class="form-group">
            <label class="form-label">${label}</label>
            <input type="text" value="${value}" class="form-input" data-key="${key}">
        </div>
    `;
}

function createTextarea(label, value, key) {
    return `
        <div class="form-group">
            <label class="form-label">${label}</label>
            <textarea rows="5" class="form-textarea" data-key="${key}">${value}</textarea>
        </div>
    `;
}

// Start
init();


// ===================================
// Skills: where each skill was used
// ===================================

function skillTerms(skill) {
    const key = skill.toLowerCase().trim();
    if (SKILL_ALIASES[key]) return SKILL_ALIASES[key];
    const base = key.replace(/\(.*?\)/g, '').trim();
    return base ? [base] : [];
}

function termRegex(term) {
    const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^a-z0-9])' + esc + '($|[^a-z0-9])', 'i');
}

function findSkillUses(skill) {
    const terms = skillTerms(skill);
    if (!terms.length) return [];
    const regs = terms.map(termRegex);
    const hit = text => regs.some(r => r.test(text));
    const uses = [];
    (portfolioData.experience || []).forEach(exp => {
        const text = [exp.title, ...(exp.details || [])].join(' \n ');
        if (hit(text)) uses.push({ kind: 'Experience', name: `${exp.title} · ${exp.company}`, target: '#experience' });
    });
    (portfolioData.projects || []).forEach(proj => {
        const text = [proj.title, proj.description, ...(proj.tech || []), ...(proj.details || [])].join(' \n ');
        if (hit(text)) uses.push({ kind: 'Project', name: proj.title.split(/ [–-] /)[0], target: '#projects' });
    });
    return uses;
}

(function () {
    let pop = null;
    let current = null;
    let hideTimer = null;

    function ensurePop() {
        if (pop) return pop;
        pop = document.createElement('div');
        pop.className = 'skill-pop';
        pop.setAttribute('role', 'tooltip');
        pop.addEventListener('mouseenter', () => clearTimeout(hideTimer));
        pop.addEventListener('mouseleave', scheduleHide);
        document.body.appendChild(pop);
        return pop;
    }

    function show(tag) {
        clearTimeout(hideTimer);
        const skill = tag.dataset.skill;
        const uses = findSkillUses(skill);
        if (!uses.length) return;
        const el = ensurePop();
        el.innerHTML = `
            <div class="skill-pop-title">Where I used ${skill}</div>
            <ul>${uses.map(u => `<li><span class="skill-pop-kind ${u.kind === 'Project' ? 'is-project' : ''}">${u.kind}</span><a href="${u.target}">${u.name}</a></li>`).join('')}</ul>`;
        el.classList.add('visible');
        current = tag;
        tag.setAttribute('aria-expanded', 'true');
        const r = tag.getBoundingClientRect();
        const w = el.offsetWidth, h = el.offsetHeight;
        let left = r.left + r.width / 2 - w / 2;
        left = Math.max(12, Math.min(left, window.innerWidth - w - 12));
        let top = r.top - h - 10;
        el.classList.toggle('below', top < 12);
        if (top < 12) top = r.bottom + 10;
        el.style.left = left + 'px';
        el.style.top = top + 'px';
    }

    function hide() {
        if (pop) pop.classList.remove('visible');
        if (current) current.setAttribute('aria-expanded', 'false');
        current = null;
    }

    function scheduleHide() {
        clearTimeout(hideTimer);
        hideTimer = setTimeout(hide, 120);
    }

    const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    document.addEventListener('mouseover', e => {
        if (!canHover) return;
        const tag = e.target.closest && e.target.closest('.skill-tag.has-uses');
        if (tag) show(tag);
    });
    document.addEventListener('mouseout', e => {
        if (!canHover) return;
        const tag = e.target.closest && e.target.closest('.skill-tag.has-uses');
        if (tag && !tag.contains(e.relatedTarget)) scheduleHide();
    });
    document.addEventListener('click', e => {
        const tag = e.target.closest && e.target.closest('.skill-tag.has-uses');
        if (tag) {
            if (current === tag && !canHover) hide(); else show(tag);
            return;
        }
        if (pop && !pop.contains(e.target)) hide();
        if (pop && e.target.closest && e.target.closest('.skill-pop a')) hide();
    });
    document.addEventListener('focusin', e => {
        const tag = e.target.closest && e.target.closest('.skill-tag.has-uses');
        if (tag) show(tag);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('resize', hide);
})();

// ===================================
// Scroll animations (Apple-style)
// ===================================
(function () {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let revealObserver = null;

    // Cards cascade in, a beat apart, and play in reverse as they leave the screen,
    // so scrolling back up animates too. Project screenshots zoom and tilt into place.
    window.setupReveals = function () {
        const items = [];
        const groups = document.querySelectorAll('.projects-grid, .skills-grid, .certifications-grid, .contact-wrapper, .timeline');
        groups.forEach(group => {
            const kids = group.classList.contains('timeline')
                ? group.querySelectorAll(':scope > .tl-item')
                : group.children;
            Array.from(kids).forEach((el, i) => {
                if (el.classList.contains('reveal')) return;
                el.classList.add('reveal');
                el.style.setProperty('--reveal-delay', (group.classList.contains('timeline') ? 0 : Math.min(i % 3, 2) * 90) + 'ms');
                items.push(el);
            });
        });
        if (reduceMotion || !('IntersectionObserver' in window)) {
            items.forEach(el => el.classList.add('revealed'));
            return;
        }
        if (!revealObserver) {
            revealObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    const el = entry.target;
                    if (entry.isIntersecting) {
                        el.classList.add('revealed');
                        el.classList.remove('exit-up');
                    } else {
                        el.classList.remove('revealed');
                        // Left through the top: when scrolling back up it drops in from above.
                        el.classList.toggle('exit-up', entry.boundingClientRect.top < 0);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        }
        items.forEach(el => revealObserver.observe(el));
        updateTimelines();
    };

    const desktopMQ = window.matchMedia('(min-width: 861px)');
    const clamp01 = v => Math.min(Math.max(v, 0), 1);
    const seg = (p, a, b) => clamp01((p - a) / (b - a));
    const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const NAV = 48;
    let pinMode = false;
    let hscroll = false;
    let copyDx = 0;
    let copyDy = 0;
    let introP = 0;          // 0 = top page, 1 = About shown
    let introTarget = 0;
    let introAnim = null;
    let introLockUntil = 0;
    let settleTimer = null;
    let trackScroll = 0;

    // Education and experience timelines read as one line: the first one's track
    // runs on through the gap, and the fill is measured across both.
    function updateTimelines() {
        const mark = window.innerHeight * 0.6;
        const tls = Array.from(document.querySelectorAll('.timeline'));
        if (!tls.length) return;
        const rects = tls.map(t => t.getBoundingClientRect());
        const start = rects[0].top + 8;
        const end = rects[rects.length - 1].bottom - 8;
        const filled = reduceMotion ? Infinity : Math.min(Math.max(mark - start, 0), end - start);
        tls.forEach((tl, i) => {
            const r = rects[i];
            const ext = i < tls.length - 1 ? Math.max(rects[i + 1].top - r.bottom, 0) + 16 : 0;
            tl.style.setProperty('--tl-extend', ext + 'px');
            const segStart = r.top + 8;
            const segLen = (r.bottom - 8 + ext) - segStart;
            const h = Math.min(Math.max(filled - (segStart - start), 0), segLen);
            const fill = tl.querySelector(':scope > .timeline-fill');
            if (fill) fill.style.height = h + 'px';
            tl.querySelectorAll('.tl-marker').forEach(m => {
                const mr = m.getBoundingClientRect();
                m.classList.toggle('active', reduceMotion || mr.top + mr.height / 2 < mark);
            });
        });
    }

    // ---- Layout: decide which effects run (desktop, enough height, motion allowed) ----
    function layout() {
        const root = document.documentElement;
        const wantPin = desktopMQ.matches && !reduceMotion && window.innerHeight >= 600;
        pinMode = wantPin;
        root.classList.toggle('pin-mode', pinMode);

        // Measure how far the name must travel to reach the photo's column.
        const hero = document.getElementById('hero');
        const copy = hero && hero.querySelector('.hero-copy');
        const portrait = hero && hero.querySelector('.hero-portrait');
        const inner = hero && hero.querySelector('.hero-container');
        if (inner) { inner.style.transform = ''; inner.style.opacity = ''; }
        if (copy && portrait) {
            copy.style.transform = 'none';
            copyDx = pinMode ? portrait.getBoundingClientRect().left - copy.getBoundingClientRect().left : 0;
            const sub = copy.querySelector('.hero-subtitle');
            const btns = copy.querySelector('.hero-buttons');
            const gone = (sub ? sub.offsetHeight + 18 : 0) + (btns ? btns.offsetHeight + 36 : 0);
            copyDy = pinMode ? gone / 2 : 0;
            copy.style.transform = '';
        }

        // Projects: sideways track while the section holds still.
        const proj = document.getElementById('projects');
        const track = document.getElementById('projects-grid');
        hscroll = false;
        if (proj && track) {
            proj.classList.remove('h-scroll');
            proj.style.height = '';
            track.style.transform = '';
            if (pinMode) {
                proj.classList.add('h-scroll');
                const stage = proj.querySelector('.container');
                const fits = stage.scrollHeight <= window.innerHeight - NAV + 4;
                trackScroll = Math.max(track.scrollWidth - stage.clientWidth + 44, 0);
                if (fits && trackScroll > 0) {
                    hscroll = true;
                    proj.style.height = (trackScroll + window.innerHeight) + 'px';
                } else {
                    proj.classList.remove('h-scroll');
                }
            }
        }
        if (pinMode) {
            const atAbout = window.scrollY >= introRange() - 2;
            introTarget = atAbout ? 1 : 0;
            introP = introTarget;
        } else {
            introTarget = 0;
            introP = 0;
            document.querySelectorAll('.hero-subtitle, .hero-buttons').forEach(el => { el.style.opacity = ''; el.style.transform = ''; el.style.pointerEvents = ''; });
        }
        update();
    }

    // ---- Per-frame updates ----
    function updateIntro() {
        const hero = document.getElementById('hero');
        if (!hero) return;
        const portrait = hero.querySelector('.hero-portrait');
        const copy = hero.querySelector('.hero-copy');
        const about = hero.querySelector('.intro-about');
        const inner = hero.querySelector('.hero-container');
        if (!pinMode) {
            [portrait, copy, about].forEach(el => { if (el) { el.style.transform = ''; el.style.opacity = ''; } });
            // Simple version: the top shrinks and fades as you scroll past it.
            if (reduceMotion || !inner) return;
            const p = clamp01(window.scrollY / (hero.offsetHeight || 1));
            inner.style.transform = 'translateY(' + (p * 60).toFixed(1) + 'px) scale(' + (1 - p * 0.12).toFixed(3) + ')';
            inner.style.opacity = (1 - p * 0.9).toFixed(3);
            return;
        }
        const p = introP;
        const e1 = ease(seg(p, 0, 0.45));
        const e2 = ease(seg(p, 0.1, 0.7));
        const e3 = ease(seg(p, 0.45, 1));
        const eFade = ease(seg(p, 0, 0.3));
        if (portrait) {
            portrait.style.opacity = (1 - e1).toFixed(3);
            portrait.style.transform = 'translateY(' + (-30 * e1).toFixed(1) + 'px) scale(' + (1 - 0.08 * e1).toFixed(3) + ')';
        }
        if (copy) {
            copy.style.transform = 'translate(' + (copyDx * e2).toFixed(1) + 'px, ' + (copyDy * e2 * 0.8).toFixed(1) + 'px) scale(' + (1 - 0.12 * e2).toFixed(3) + ')';
            copy.querySelectorAll('.hero-subtitle, .hero-buttons').forEach(el => {
                el.style.opacity = (1 - eFade).toFixed(3);
                el.style.transform = 'translateY(' + (12 * eFade).toFixed(1) + 'px)';
                el.style.pointerEvents = eFade > 0.5 ? 'none' : '';
            });
        }
        if (about) {
            about.style.opacity = e3.toFixed(3);
            about.style.transform = 'translate(' + (80 * (1 - e3)).toFixed(1) + 'px, -50%)';
            about.style.pointerEvents = e3 > 0.5 ? 'auto' : 'none';
        }
    }

    // ---- One scroll plays the whole top-page-to-About change ----
    function introRange() {
        const hero = document.getElementById('hero');
        return hero ? hero.offsetHeight - (window.innerHeight - NAV) : 0;
    }

    function playIntro(target) {
        markMoved();
        introTarget = target;
        const from = introP;
        const dur = 950 * Math.abs(target - from) + 1;
        const t0 = performance.now();
        introLockUntil = t0 + dur + 350;
        cancelAnimationFrame(introAnim);
        const step = now => {
            const t = clamp01((now - t0) / dur);
            introP = from + (target - from) * t;
            updateIntro();
            if (t < 1) introAnim = requestAnimationFrame(step);
            else introAnim = null;
        };
        introAnim = requestAnimationFrame(step);
        // Jump the page to the matching end of the pinned stretch; the stage stays put.
        window.scrollTo({ top: target ? introRange() : 0, behavior: 'instant' });
    }

    function inIntroZone() {
        return pinMode && window.scrollY <= introRange() + 2;
    }

    function wantsDown(e) {
        if (e.type === 'wheel') return e.deltaY > 0;
        return ['ArrowDown', 'PageDown', ' ', 'Spacebar'].includes(e.key);
    }

    function wantsUp(e) {
        if (e.type === 'wheel') return e.deltaY < 0;
        return ['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
    }

    // ---- Between sections: at the end of one, one scroll lands on the top of the next ----
    const SECTION_IDS = ['hero', 'education', 'experience', 'projects', 'skills', 'certifications', 'contact'];
    let jumpLockUntil = 0;

    function sections() {
        return SECTION_IDS.map(id => document.getElementById(id)).filter(el => el && el.offsetHeight > 0);
    }

    function jumpTo(y) {
        markMoved();
        jumpLockUntil = performance.now() + 900;
        window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: 'smooth' });
    }

    function sectionJump(e, down) {
        const secs = sections();
        const vh = window.innerHeight;
        const line = NAV + 2;
        const i = secs.findIndex(sec => {
            const r = sec.getBoundingClientRect();
            return r.top <= line && r.bottom > line;
        });
        if (i < 0) return false;
        const r = secs[i].getBoundingClientRect();
        if (down) {
            if (r.bottom > vh + 2 || i === secs.length - 1) return false;
            jumpTo(window.scrollY + secs[i + 1].getBoundingClientRect().top - NAV);
            return true;
        }
        if (r.top < NAV - 2 || i === 0) return false;
        const prev = secs[i - 1];
        if (prev.id === 'hero') {
            // Land on the About view; the next scroll up turns it back into the top page.
            introTarget = 1; introP = 1; updateIntro();
            jumpTo(introRange());
            return true;
        }
        const pr = prev.getBoundingClientRect();
        const prevTop = window.scrollY + pr.top - NAV;
        const prevEnd = window.scrollY + pr.bottom - vh;
        jumpTo(Math.max(prevTop, prevEnd));
        return true;
    }

    // One swipe = one move. A trackpad keeps sending scroll events (momentum) for a
    // second or more after a swipe, so after any move we ignore events until there has
    // been a short pause, i.e. the next, separate scroll.
    let lastWheel = 0;
    let lastMag = 0;
    let needFreshGesture = false;
    const GESTURE_GAP = 220;

    function markMoved() { needFreshGesture = true; }

    function onIntroInput(e) {
        if (!pinMode) return;
        if (e.type === 'keydown' && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
        if (!(wantsDown(e) || wantsUp(e))) return;
        const now = performance.now();
        if (e.type === 'wheel') {
            const gap = now - lastWheel;
            const mag = Math.abs(e.deltaY);
            // A clearly stronger push during fading momentum is a new swipe.
            const newPush = mag > lastMag * 1.6 + 6;
            lastWheel = now;
            lastMag = mag;
            if (needFreshGesture) {
                if (gap < GESTURE_GAP && !newPush) { e.preventDefault(); return; }
                needFreshGesture = false;
            }
        }
        if (now < jumpLockUntil || now < introLockUntil) { e.preventDefault(); return; }
        if (!inIntroZone() || (introTarget === 1 && wantsDown(e))) {
            if (sectionJump(e, wantsDown(e))) { e.preventDefault(); return; }
            if (!inIntroZone()) return;
        }
        if (introTarget === 0 && wantsDown(e)) { e.preventDefault(); playIntro(1); }
        else if (introTarget === 1 && wantsUp(e) && window.scrollY <= introRange() + 2) { e.preventDefault(); playIntro(0); }
    }

    window.addEventListener('wheel', onIntroInput, { passive: false });
    window.addEventListener('keydown', onIntroInput);

    // Touch screens on laptops: a swipe counts as one scroll.
    let touchY = null;
    window.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
    window.addEventListener('touchmove', e => {
        if (!pinMode || touchY === null) return;
        if (performance.now() < jumpLockUntil) { e.preventDefault(); return; }
        const tdy = touchY - e.touches[0].clientY;
        if (Math.abs(tdy) > 12 && (!inIntroZone() || (introTarget === 1 && tdy > 0))) {
            if (sectionJump(e, tdy > 0)) { e.preventDefault(); touchY = null; return; }
        }
        if (!inIntroZone()) return;
        const dy = touchY - e.touches[0].clientY;
        if (performance.now() < introLockUntil) { e.preventDefault(); return; }
        if (introTarget === 0 && dy > 12) { e.preventDefault(); touchY = null; playIntro(1); }
        else if (introTarget === 1 && dy < -12 && window.scrollY <= introRange() + 2) { e.preventDefault(); touchY = null; playIntro(0); }
    }, { passive: false });

    // Anything else (scrollbar drag, page jumps) settles to one end, never halfway.
    function settleIntro() {
        if (!pinMode || introAnim) return;
        const y = window.scrollY, r = introRange();
        if (y >= r - 2) { if (introTarget !== 1) { introTarget = 1; introP = 1; updateIntro(); } return; }
        if (y <= 1) { if (introTarget !== 0) playIntro(0); return; }
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => {
            const yy = window.scrollY;
            if (yy > 1 && yy < introRange() - 2 && !introAnim) playIntro(yy > introRange() * 0.3 ? 1 : 0);
        }, 140);
    }

    function updateProjects() {
        if (!hscroll) return;
        const proj = document.getElementById('projects');
        const track = document.getElementById('projects-grid');
        const r = proj.getBoundingClientRect();
        const range = proj.offsetHeight - (window.innerHeight - NAV);
        const p = clamp01((NAV - r.top) / (range || 1));
        track.style.transform = 'translateX(' + (-p * trackScroll).toFixed(1) + 'px)';
    }

    // Depth: a section you are leaving sinks back and dims; the next rises up bright.
    // Not used on the joined timeline, so its line stays continuous.
    function updateDepth() {
        const ids = ['projects', 'skills', 'certifications', 'contact'];
        const vh = window.innerHeight;
        ids.forEach(id => {
            const sec = document.getElementById(id);
            const box = sec && sec.querySelector(':scope > .container');
            if (!box) return;
            if (!pinMode) { box.style.transform = ''; box.style.opacity = ''; return; }
            const r = sec.getBoundingClientRect();
            const enter = r.top > 0 ? clamp01(1 - r.top / vh) : 1;
            const leave = r.bottom < vh ? clamp01(1 - r.bottom / vh) : 0;
            const isLast = id === 'contact';
            const l = isLast ? 0 : leave;
            const scale = 0.94 + 0.06 * ease(enter) - 0.07 * l;
            const op = (0.35 + 0.65 * ease(enter)) * (1 - 0.65 * l);
            box.style.transform = 'scale(' + scale.toFixed(4) + ')';
            box.style.opacity = op.toFixed(3);
        });
    }

    function update() {
        updateIntro();
        updateProjects();
        updateDepth();
        updateTimelines();
    }

    let ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { ticking = false; update(); settleIntro(); });
    }

    let resizeTimer = null;
    function onResize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(layout, 120);
    }

    // The About link lands where the About text has fully slid in.
    document.addEventListener('click', e => {
        const a = e.target.closest && e.target.closest('a[href="#about"]');
        if (!a || !pinMode) return;
        const hero = document.getElementById('hero');
        e.preventDefault();
        if (hero) playIntro(1);
    });

    window.relayoutScroll = layout;

    function start() {
        window.setupReveals();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);
        if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', layout);
        layout();
        // Images change sizes once loaded.
        window.addEventListener('load', layout);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
