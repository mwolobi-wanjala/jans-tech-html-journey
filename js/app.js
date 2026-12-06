// ======================================================
// JANS TECH HTML JOURNEY
// Main application JavaScript
// Developed by Mwolobi Javanson
// ======================================================

const pageContent = document.getElementById("pageContent");
const sidebar = document.getElementById("sidebar");
const hamburger = document.getElementById("hamburger");

let currentPage = "dashboard";
let currentLessonId = null;

const STORAGE_KEYS = {
    completed: "jans_html_completed",
    bookmarks: "jans_html_bookmarks",
    notes: "jans_html_notes",
    student: "jans_html_student"
};

// ======================================================
// LOCAL STORAGE HELPERS
// ======================================================

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.error("Could not read saved data:", error);
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        alert("Your browser could not save this information.");
    }
}

function getCompleted() {
    return readStorage(STORAGE_KEYS.completed, []);
}

function getBookmarks() {
    return readStorage(STORAGE_KEYS.bookmarks, []);
}

function getNotes() {
    return readStorage(STORAGE_KEYS.notes, []);
}

function getStudent() {
    return readStorage(STORAGE_KEYS.student, {
        name: "",
        registration: ""
    });
}

// ======================================================
// BASIC HELPERS
// ======================================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function getLesson(id) {
    return lessons.find(lesson => lesson.id === Number(id));
}

function getLevelClass(level) {
    return level.toLowerCase();
}

function getLevelLessons(level) {
    return lessons.filter(lesson => lesson.level === level);
}

function getProgress() {
    const completed = getCompleted();
    return lessons.length
        ? Math.round((completed.length / lessons.length) * 100)
        : 0;
}

function updateFooterYear() {
    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

// ======================================================
// SPLASH SCREEN
// ======================================================

window.addEventListener("load", () => {
    setTimeout(() => {
        const splash = document.getElementById("splashScreen");

        if (splash) {
            splash.classList.add("hide");
        }
    }, 2300);
});

// ======================================================
// HAMBURGER MENU
// ======================================================

hamburger.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    hamburger.classList.toggle("open");

    const isOpen = sidebar.classList.contains("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
});

function closeMenu() {
    sidebar.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
}

// ======================================================
// NAVIGATION
// ======================================================

document.querySelectorAll(".nav-link").forEach(button => {
    button.addEventListener("click", () => {
        const page = button.dataset.page;
        navigate(page);
    });
});

function navigate(page) {
    currentPage = page;
    currentLessonId = null;

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    closeMenu();

    switch (page) {
        case "dashboard":
            showDashboard();
            break;

        case "lessons":
            showLessons();
            break;

        case "bookmarks":
            showBookmarks();
            break;

        case "notes":
            showNotes();
            break;

        case "playground":
            showPlayground();
            break;

        case "resources":
            showResources();
            break;

        case "certificate":
            showCertificate();
            break;

        case "about":
            showAbout();
            break;

        case "contact":
            showContact();
            break;

        default:
            showDashboard();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ======================================================
// DASHBOARD
// ======================================================

function showDashboard() {
    const completed = getCompleted();
    const percentage = getProgress();

    const beginnerDone = getLevelLessons("Beginner")
        .filter(lesson => completed.includes(lesson.id)).length;

    const intermediateDone = getLevelLessons("Intermediate")
        .filter(lesson => completed.includes(lesson.id)).length;

    const expertDone = getLevelLessons("Expert")
        .filter(lesson => completed.includes(lesson.id)).length;

    pageContent.innerHTML = `
        <section class="hero">
            <span class="eyebrow" style="color:#f6d48a">
                YOUR WEB DEVELOPMENT JOURNEY
            </span>

            <h1>Welcome to Jans Tech HTML Journey</h1>

            <p>
                Start with the fundamentals, practise real-world examples
                and gradually become confident in building webpages.
            </p>

            <button class="btn" onclick="navigate('lessons')">
                Start Learning →
            </button>
        </section>

        <div class="grid">
            <div class="card stat-card">
                <p class="muted">Total Lessons</p>
                <div class="stat-number">${lessons.length}</div>
                <small>Beginner to Expert</small>
            </div>

            <div class="card stat-card">
                <p class="muted">Completed Lessons</p>
                <div class="stat-number">${completed.length}</div>
                <small>Keep moving forward</small>
            </div>

            <div class="card stat-card">
                <p class="muted">Your Progress</p>
                <div class="stat-number">${percentage}%</div>
                <small>Overall completion</small>
            </div>
        </div>

        <div class="card" style="margin-top:20px">
            <div class="section-title">
                <h2>Your Learning Progress</h2>
                <strong>${percentage}%</strong>
            </div>

            <div class="progress-track">
                <div class="progress-fill" style="width:${percentage}%"></div>
            </div>

            <p class="muted">
                ${completed.length} out of ${lessons.length} lessons completed.
            </p>
        </div>

        <div class="section-title">
            <h2>Learning Levels</h2>
            <button class="btn btn-secondary btn-small"
                    onclick="navigate('lessons')">
                View All Lessons
            </button>
        </div>

        <div class="grid">
            <div class="card level-card">
                <span class="level-badge">BEGINNER</span>
                <h3 style="margin:12px 0">Build your foundation</h3>
                <p class="muted">Learn HTML basics, elements, text, links and images.</p>
                <p style="margin-top:15px">
                    ${beginnerDone}/${getLevelLessons("Beginner").length} completed
                </p>
            </div>

            <div class="card level-card intermediate">
                <span class="level-badge intermediate">INTERMEDIATE</span>
                <h3 style="margin:12px 0">Build practical skills</h3>
                <p class="muted">Learn forms, tables, attributes and semantic HTML.</p>
                <p style="margin-top:15px">
                    ${intermediateDone}/${getLevelLessons("Intermediate").length} completed
                </p>
            </div>

            <div class="card level-card expert">
                <span class="level-badge expert">EXPERT</span>
                <h3 style="margin:12px 0">Develop advanced skills</h3>
                <p class="muted">Explore accessibility, graphics, SEO and projects.</p>
                <p style="margin-top:15px">
                    ${expertDone}/${getLevelLessons("Expert").length} completed
                </p>
            </div>
        </div>

        <div class="section-title">
            <h2>Continue Learning</h2>
        </div>

        ${getNextLessonHTML()}
    `;
}

function getNextLessonHTML() {
    const completed = getCompleted();
    const next = lessons.find(lesson => !completed.includes(lesson.id));

    if (!next) {
        return `
            <div class="card">
                <h3>Congratulations!</h3>
                <p>You have completed every lesson.</p>
                <button class="btn" onclick="navigate('certificate')">
                    View Certificate
                </button>
            </div>
        `;
    }

    return `
        <div class="card">
            <span class="level-badge ${getLevelClass(next.level)}">
                ${escapeHTML(next.level)}
            </span>

            <h3 style="margin:12px 0">${escapeHTML(next.title)}</h3>

            <p class="muted">${escapeHTML(next.description)}</p>

            <button class="btn" style="margin-top:15px"
                    onclick="openLesson(${next.id})">
                Continue Lesson →
            </button>
        </div>
    `;
}

// ======================================================
// ALL LESSONS
// ======================================================

function lessonCardHTML(lesson) {
    const completed = getCompleted().includes(lesson.id);
    const bookmarked = getBookmarks().includes(lesson.id);

    return `
        <div class="card lesson-card">
            <div class="lesson-meta">
                <span class="level-badge ${getLevelClass(lesson.level)}">
                    ${escapeHTML(lesson.level)}
                </span>

                <span>${escapeHTML(lesson.duration)}</span>
            </div>

            <h3>${lesson.id}. ${escapeHTML(lesson.title)}</h3>

            <p>${escapeHTML(lesson.description)}</p>

            <div class="lesson-meta">
                <span>
                    ${completed
                        ? '<span class="completed-label">✓ Completed</span>'
                        : "Not completed"}
                </span>

                <span>${bookmarked ? "★ Saved" : ""}</span>
            </div>

            <button class="btn" onclick="openLesson(${lesson.id})">
                ${completed ? "Review Lesson" : "Start Lesson"}
            </button>
        </div>
    `;
}

function showLessons(filter = "All", search = "") {
    const levels = ["Beginner", "Intermediate", "Expert"];

    const filteredLessons = lessons.filter(lesson => {
        const matchesLevel = filter === "All" || lesson.level === filter;

        const term = search.toLowerCase();

        const matchesSearch =
            lesson.title.toLowerCase().includes(term) ||
            lesson.description.toLowerCase().includes(term) ||
            lesson.content.toLowerCase().includes(term);

        return matchesLevel && matchesSearch;
    });

    let html = `
        <div class="page-heading">
            <span class="eyebrow">YOUR LEARNING LIBRARY</span>
            <h1>HTML Lessons</h1>
            <p>Follow the lessons in order, from Beginner to Expert.</p>
        </div>

        <div class="lesson-toolbar">
            <input type="search" id="lessonSearch"
                   placeholder="Search lessons..."
                   value="${escapeHTML(search)}">

            <select id="levelFilter">
                <option value="All" ${filter === "All" ? "selected" : ""}>
                    All Levels
                </option>

                ${levels.map(level => `
                    <option value="${level}"
                        ${filter === level ? "selected" : ""}>
                        ${level}
                    </option>
                `).join("")}
            </select>
        </div>
    `;

    levels.forEach(level => {
        const group = filteredLessons.filter(lesson => lesson.level === level);

        if (group.length) {
            html += `
                <div class="level-heading">
                    <span class="level-badge ${getLevelClass(level)}">
                        ${level.toUpperCase()}
                    </span>
                    <h2 style="margin-top:10px">${level} Level</h2>
                </div>

                <div class="grid">
                    ${group.map(lessonCardHTML).join("")}
                </div>
            `;
        }
    });

    if (!filteredLessons.length) {
        html += `
            <div class="empty-state">
                <h3>No lessons found</h3>
                <p>Try another search term or select a different level.</p>
            </div>
        `;
    }

    pageContent.innerHTML = html;

    document.getElementById("lessonSearch").addEventListener("input", event => {
        const level = document.getElementById("levelFilter").value;
        showLessons(level, event.target.value);
        document.getElementById("lessonSearch").focus();
    });

    document.getElementById("levelFilter").addEventListener("change", event => {
        showLessons(event.target.value, document.getElementById("lessonSearch").value);
    });
}

// ======================================================
// OPEN A LESSON
// ======================================================

function openLesson(id) {
    const lesson = getLesson(id);

    if (!lesson) return;

    currentLessonId = lesson.id;

    const completed = getCompleted().includes(lesson.id);
    const bookmarked = getBookmarks().includes(lesson.id);

    const previous = lessons.find(item => item.id === lesson.id - 1);
    const next = lessons.find(item => item.id === lesson.id + 1);

    pageContent.innerHTML = `
        <div class="lesson-reading">

            <button class="btn btn-secondary btn-small no-print"
                    onclick="navigate('lessons')">
                ← All Lessons
            </button>

            <div style="margin-top:22px">
                <span class="level-badge ${getLevelClass(lesson.level)}">
                    ${escapeHTML(lesson.level)}
                </span>

                <p class="muted" style="margin-top:10px">
                    Lesson ${lesson.id} of ${lessons.length}
                    · ${escapeHTML(lesson.duration)}
                </p>

                <h1>${escapeHTML(lesson.title)}</h1>
                <p class="muted">${escapeHTML(lesson.description)}</p>
            </div>

            <div class="lesson-actions no-print">
                <button class="btn btn-secondary"
                        onclick="toggleBookmark(${lesson.id})">
                    ${bookmarked ? "★ Remove Bookmark" : "☆ Bookmark Lesson"}
                </button>

                <button class="btn btn-secondary"
                        onclick="copyExample(${lesson.id})">
                    Copy Example
                </button>

                <button class="btn btn-secondary"
                        onclick="openLessonQuiz(${lesson.id})">
                    Take Quiz
                </button>
            </div>

            <article class="lesson-content">
                ${lesson.content}
            </article>

            <div class="real-life-box">
                <h3>Real-Life Application</h3>
                <p>${escapeHTML(lesson.realLife)}</p>
            </div>

            <div class="example-box">
                <h3>Practise This Example</h3>

                <div class="example-preview">
                    ${lesson.example}
                </div>

                <button class="btn btn-secondary btn-small no-print"
                        style="margin-top:12px"
                        onclick="openExampleInPlayground(${lesson.id})">
                    Open in Playground
                </button>
            </div>

            <div class="assignment-box">
                <h2>Lesson Assignment</h2>

                <p style="margin:10px 0">
                    ${escapeHTML(lesson.task)}
                </p>

                <form onsubmit="submitAssignment(event, ${lesson.id})">

                    <label for="studentName">Your Full Name</label>
                    <input type="text" id="studentName"
                           placeholder="Enter your name" required>

                    <label for="studentReg">Registration Number</label>
                    <input type="text" id="studentReg"
                           placeholder="Enter registration number" required>

                    <label for="assignmentAnswer">
                        Your Assignment / HTML Code
                    </label>

                    <textarea id="assignmentAnswer"
                              placeholder="Write or paste your solution here..."
                              required></textarea>

                    <button type="submit" class="btn">
                        Submit Through WhatsApp →
                    </button>
                </form>

                <p class="muted" style="font-size:12px;margin-top:10px">
                    WhatsApp will open with your assignment prepared.
                    You must press Send in WhatsApp to submit it.
                </p>
            </div>

            <div class="card" style="margin-top:20px">
                <h2>Mark Your Progress</h2>
                <p class="muted">
                    Mark this lesson as completed when you have studied it
                    and attempted the assignment.
                </p>

                <button class="btn ${completed ? "btn-secondary" : ""}"
                        style="margin-top:15px"
                        onclick="toggleCompleted(${lesson.id})">
                    ${completed ? "✓ Completed – Undo" : "Mark as Completed"}
                </button>
            </div>

            <div class="lesson-navigation no-print">
                ${previous
                    ? `<button class="btn btn-outline"
                               onclick="openLesson(${previous.id})">
                           ← Previous Lesson
                       </button>`
                    : "<span></span>"}

                ${next
                    ? `<button class="btn"
                               onclick="openLesson(${next.id})">
                           Next Lesson →
                       </button>`
                    : `<button class="btn"
                               onclick="navigate('certificate')">
                           Finish Journey →
                       </button>`}
            </div>

        </div>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ======================================================
// COMPLETE A LESSON
// ======================================================

function toggleCompleted(id) {
    let completed = getCompleted();

    if (completed.includes(id)) {
        completed = completed.filter(item => item !== id);
    } else {
        completed.push(id);
    }

    saveStorage(STORAGE_KEYS.completed, completed);

    openLesson(id);
}

// ======================================================
// BOOKMARKS
// ======================================================

function toggleBookmark(id) {
    let bookmarks = getBookmarks();

    if (bookmarks.includes(id)) {
        bookmarks = bookmarks.filter(item => item !== id);
    } else {
        bookmarks.push(id);
    }

    saveStorage(STORAGE_KEYS.bookmarks, bookmarks);

    if (currentLessonId === id) {
        openLesson(id);
    } else {
        showBookmarks();
    }
}

function showBookmarks() {
    const bookmarks = getBookmarks();
    const savedLessons = lessons.filter(lesson =>
        bookmarks.includes(lesson.id)
    );

    pageContent.innerHTML = `
        <div class="page-heading">
            <span class="eyebrow">YOUR SAVED CONTENT</span>
            <h1>My Bookmarks</h1>
            <p>Keep important lessons close for revision.</p>
        </div>

        ${savedLessons.length
            ? `<div class="grid">${savedLessons.map(lessonCardHTML).join("")}</div>`
            : `<div class="empty-state">
                   <h3>No bookmarked lessons yet</h3>
                   <p>Open a lesson and click Bookmark Lesson to save it here.</p>
                   <button class="btn" style="margin-top:15px"
                           onclick="navigate('lessons')">
                       Browse Lessons
                   </button>
               </div>`}
    `;
}

// ======================================================
// STUDY NOTES
// ======================================================

function showNotes() {
    const notes = getNotes();

    pageContent.innerHTML = `
        <div class="page-heading">
            <span class="eyebrow">YOUR PERSONAL STUDY SPACE</span>
            <h1>My Study Notes</h1>
            <p>Write and save your own HTML revision notes.</p>
        </div>

        <div class="card">
            <form id="noteForm">
                <label for="noteTitle">Note Title</label>
                <input type="text" id="noteTitle"
                       placeholder="Example: HTML Forms Revision" required>

                <label for="noteContent">Your Notes</label>
                <textarea id="noteContent"
                          placeholder="Write your study notes here..."
                          required></textarea>

                <button type="submit" class="btn">
                    Save Study Note
                </button>
            </form>
        </div>

        <div class="section-title">
            <h2>Saved Notes (${notes.length})</h2>
        </div>

        <div id="savedNotes">
            ${notes.length
                ? notes.map((note, index) => `
                    <div class="card note-card">
                        <h3>${escapeHTML(note.title)}</h3>
                        <p class="muted" style="font-size:12px;margin:5px 0 10px">
                            ${escapeHTML(note.date)}
                        </p>
                        <p>${escapeHTML(note.content)}</p>

                        <button class="btn btn-danger btn-small"
                                style="margin-top:12px"
                                onclick="deleteNote(${index})">
                            Delete Note
                        </button>
                    </div>
                `).join("")
                : `<div class="empty-state">
                       <h3>No notes saved</h3>
                       <p>Your personal notes will appear here.</p>
                   </div>`}
        </div>
    `;

    document.getElementById("noteForm").addEventListener("submit", event => {
        event.preventDefault();

        const title = document.getElementById("noteTitle").value.trim();
        const content = document.getElementById("noteContent").value.trim();

        if (!title || !content) return;

        const updatedNotes = getNotes();

        updatedNotes.unshift({
            title,
            content,
            date: new Date().toLocaleString()
        });

        saveStorage(STORAGE_KEYS.notes, updatedNotes);
        showNotes();
    });
}

function deleteNote(index) {
    if (!confirm("Delete this study note?")) return;

    const notes = getNotes();
    notes.splice(index, 1);

    saveStorage(STORAGE_KEYS.notes, notes);
    showNotes();
}

// ======================================================
// QUIZZES
// ======================================================

function openLessonQuiz(id) {
    const lesson = getLesson(id);

    if (!lesson || !lesson.quiz || !lesson.quiz.length) {
        alert("There is no quiz available for this lesson.");
        return;
    }

    currentLessonId = id;

    pageContent.innerHTML = `
        <div class="lesson-reading">
            <button class="btn btn-secondary btn-small"
                    onclick="openLesson(${id})">
                ← Back to Lesson
            </button>

            <div class="page-heading" style="margin-top:20px">
                <span class="eyebrow">TEST YOUR KNOWLEDGE</span>
                <h1>${escapeHTML(lesson.title)} Quiz</h1>
                <p>Answer all questions and check your score.</p>
            </div>

            <form id="quizForm" class="card">
                ${lesson.quiz.map((question, index) => `
                    <div class="quiz-question">
                        <h3>${index + 1}. ${escapeHTML(question.question)}</h3>

                        ${question.options.map((option, optionIndex) => `
                            <label class="quiz-option">
                                <input type="radio"
                                       name="question${index}"
                                       value="${optionIndex}"
                                       required>
                                ${escapeHTML(option)}
                            </label>
                        `).join("")}
                    </div>
                `).join("")}

                <button type="submit" class="btn">
                    Submit Quiz
                </button>

                <div id="quizResult"></div>
            </form>
        </div>
    `;

    document.getElementById("quizForm").addEventListener("submit", event => {
        event.preventDefault();

        const formData = new FormData(event.target);
        let score = 0;

        lesson.quiz.forEach((question, index) => {
            const selected = Number(formData.get(`question${index}`));

            if (selected === question.answer) {
                score++;
            }
        });

        const percentage = Math.round((score / lesson.quiz.length) * 100);

        document.getElementById("quizResult").innerHTML = `
            <div class="quiz-result">
                You scored ${score} out of ${lesson.quiz.length}
                (${percentage}%).
                <br>
                ${percentage >= 70
                    ? "Excellent work! Keep practising."
                    : "Keep studying the lesson and try again."}
            </div>
        `;
    });
}

// ======================================================
// HTML PLAYGROUND
// ======================================================

const starterCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My First Website</title>
</head>
<body>

    <h1>Welcome to My Website</h1>

    <p>I am learning HTML at Jans Tech.</p>

    <button>My First Button</button>

</body>
</html>`;

function showPlayground(code = starterCode) {
    pageContent.innerHTML = `
        <div class="page-heading">
            <span class="eyebrow">PRACTICAL LEARNING</span>
            <h1>HTML Playground</h1>
            <p>Write HTML code and view the result instantly.</p>
        </div>

        <div class="card">
            <div class="section-title">
                <h2>HTML Editor</h2>
                <button class="btn btn-secondary btn-small"
                        id="resetCode">
                    Reset Code
                </button>
            </div>

            <div class="playground-grid">
                <div>
                    <label for="codeEditor">Write Your HTML</label>
                    <textarea id="codeEditor"
                              spellcheck="false">${escapeHTML(code)}</textarea>

                    <button class="btn" id="runCode">
                        Run HTML →
                    </button>
                </div>

                <div>
                    <label>Live Preview</label>
                    <iframe id="previewFrame"
                            class="preview-frame"
                            title="HTML code preview"
                            sandbox="allow-scripts"></iframe>
                </div>
            </div>

            <p class="muted" style="margin-top:12px;font-size:12px">
                The preview runs in a separate sandboxed frame.
                Do not enter sensitive information into code from unknown sources.
            </p>
        </div>
    `;

    const editor = document.getElementById("codeEditor");
    const preview = document.getElementById("previewFrame");

    function runPreview() {
        preview.srcdoc = editor.value;
    }

    document.getElementById("runCode").addEventListener("click", runPreview);

    document.getElementById("resetCode").addEventListener("click", () => {
        editor.value = starterCode;
        runPreview();
    });

    runPreview();
}

function openExampleInPlayground(id) {
    const lesson = getLesson(id);

    if (!lesson) return;

    showPlayground(lesson.example);
    currentPage = "playground";

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === "playground"
        );
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function copyExample(id) {
    const lesson = getLesson(id);

    if (!lesson) return;

    navigator.clipboard.writeText(lesson.example)
        .then(() => alert("Example code copied successfully."))
        .catch(() => alert("Copy failed. You can select the example code manually."));
}

// ======================================================
// ASSIGNMENT SUBMISSION THROUGH WHATSAPP
// ======================================================

function submitAssignment(event, lessonId) {
    event.preventDefault();

    const lesson = getLesson(lessonId);

    const name = document.getElementById("studentName").value.trim();
    const registration = document.getElementById("studentReg").value.trim();
    const answer = document.getElementById("assignmentAnswer").value.trim();

    if (!name || !registration || !answer) {
        alert("Please complete all assignment fields.");
        return;
    }

    const message = `
JANS TECH - HTML JOURNEY
ASSIGNMENT SUBMISSION

Student Name: ${name}
Registration Number: ${registration}

Lesson: ${lesson.title}
Level: ${lesson.level}

Assignment:
${lesson.task}

Student's Answer:
${answer}

Submitted through Jans Tech HTML Journey.
Developed by Mwolobi Javanson.
    `.trim();

    const phoneNumber = "254750115608";
    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

// ======================================================
// READ MORE / LEARNING RESOURCES
// ======================================================

function showResources() {
    const resources = [
        {
            title: "HTML Tutorial",
            description: "Learn HTML concepts, elements and examples.",
            url: "https://www.w3schools.com/html/"
        },
        {
            title: "HTML Exercises",
            description: "Practise HTML through interactive exercises.",
            url: "https://www.w3schools.com/html/html_exercises.asp"
        },
        {
            title: "HTML Examples",
            description: "Explore practical HTML code examples.",
            url: "https://www.w3schools.com/html/html_examples.asp"
        },
        {
            title: "HTML Forms",
            description: "Learn how to build forms and collect information.",
            url: "https://www.w3schools.com/html/html_forms.asp"
        },
        {
            title: "HTML Semantic Elements",
            description: "Understand meaningful HTML page structures.",
            url: "https://www.w3schools.com/html/html5_semantic_elements.asp"
        },
        {
            title: "HTML Reference",
            description: "Explore HTML elements and their attributes.",
            url: "https://www.w3schools.com/tags/"
        },
        {
            title: "HTML Validator",
            description: "Check your HTML using the W3C validation service.",
            url: "https://validator.w3.org/nu/"
        },
        {
            title: "MDN HTML Guide",
            description: "Read detailed HTML documentation and tutorials.",
            url: "https://developer.mozilla.org/en-US/docs/Web/HTML"
        }
    ];

    pageContent.innerHTML = `
        <div class="page-heading">
            <span class="eyebrow">EXTRA LEARNING MATERIAL</span>
            <h1>Read More</h1>
            <p>Explore additional tutorials, exercises and documentation.</p>
        </div>

        <div class="grid">
            ${resources.map(resource => `
                <div class="card">
                    <h3>${escapeHTML(resource.title)}</h3>
                    <p class="muted" style="margin:12px 0">
                        ${escapeHTML(resource.description)}
                    </p>

                    <a href="${resource.url}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="btn btn-secondary">
                        Read More →
                    </a>
                </div>
            `).join("")}
        </div>
    `;
}

// ======================================================
// CERTIFICATE
// ======================================================

function showCertificate() {
    const completed = getCompleted();
    const student = getStudent();

    const allCompleted = lessons.every(lesson =>
        completed.includes(lesson.id)
    );

    pageContent.innerHTML = `
        <div class="page-heading">
            <span class="eyebrow">YOUR ACHIEVEMENT</span>
            <h1>HTML Journey Certificate</h1>
            <p>Complete every lesson to unlock your certificate.</p>
        </div>

        <div class="card">
            <h2>Certificate Requirements</h2>

            <div class="progress-track">
                <div class="progress-fill"
                     style="width:${getProgress()}%">
                </div>
            </div>

            <p>
                ${completed.length} of ${lessons.length} lessons completed.
            </p>

            ${allCompleted ? `
                <div style="margin-top:20px">
                    <p class="muted">
                        Congratulations! You have completed all the lessons.
                    </p>

                    <form id="certificateForm" style="margin-top:15px">
                        <label for="certificateName">Your Full Name</label>
                        <input type="text" id="certificateName"
                               value="${escapeHTML(student.name)}"
                               placeholder="Enter your full name" required>

                        <label for="certificateReg">Registration Number</label>
                        <input type="text" id="certificateReg"
                               value="${escapeHTML(student.registration)}"
                               placeholder="Enter registration number" required>

                        <button class="btn" type="submit">
                            Generate Certificate
                        </button>
                    </form>

                    <div id="certificateArea"></div>
                </div>
            ` : `
                <div class="empty-state" style="margin-top:20px">
                    <h3>Keep learning!</h3>
                    <p>Finish all lessons to unlock your certificate.</p>
                    <button class="btn" style="margin-top:15px"
                            onclick="navigate('lessons')">
                        Continue Lessons
                    </button>
                </div>
            `}
        </div>
    `;

    if (allCompleted) {
        document.getElementById("certificateForm")
            .addEventListener("submit", event => {
                event.preventDefault();

                const name = document.getElementById("certificateName")
                    .value.trim();

                const registration = document.getElementById("certificateReg")
                    .value.trim();

                if (!name || !registration) return;

                saveStorage(STORAGE_KEYS.student, {
                    name,
                    registration
                });

                document.getElementById("certificateArea").innerHTML = `
                    <div class="certificate" id="printCertificate">
                        <p style="letter-spacing:4px;color:#8c6821">
                            JANS TECH
                        </p>

                        <h1>Certificate of Completion</h1>

                        <p>This certificate is proudly presented to</p>

                        <div class="certificate-name">
                            ${escapeHTML(name)}
                        </div>

                        <p>
                            Registration Number:
                            <strong>${escapeHTML(registration)}</strong>
                        </p>

                        <p style="margin:20px auto;max-width:550px">
                            For successfully completing the
                            <strong>Jans Tech HTML Journey</strong>,
                            covering Beginner, Intermediate and Expert HTML lessons.
                        </p>

                        <p>Completed on ${new Date().toLocaleDateString()}</p>

                        <div style="margin-top:35px">
                            <strong>Mwolobi Javanson</strong>
                            <p>Course Developer</p>
                        </div>

                        <h3 style="margin-top:25px;color:#8c6821">
                            JANS TECH
                        </h3>
                    </div>

                    <button class="btn no-print"
                            onclick="window.print()">
                        Print / Save Certificate
                    </button>
                `;

                document.getElementById("certificateArea")
                    .scrollIntoView({ behavior: "smooth" });
            });
    }
}

// ======================================================
// ABOUT
// ======================================================

function showAbout() {
    pageContent.innerHTML = `
        <div class="page-heading">
            <span class="eyebrow">GET TO KNOW US</span>
            <h1>About Jans Tech</h1>
            <p>Empowering learners through practical technology education.</p>
        </div>

        <div class="card">
            <h2>Welcome to Jans Tech HTML Journey</h2>

            <p style="margin-top:15px">
                Jans Tech HTML Journey is an educational platform designed
                to help learners understand HTML from beginner to expert level.
            </p>

            <p style="margin-top:12px">
                The platform provides structured lessons, code demonstrations,
                real-life examples, assignments, quizzes and a practical HTML
                playground.
            </p>

            <h2 style="margin-top:25px">Our Learning Approach</h2>

            <ul style="padding-left:22px;margin-top:12px">
                <li>Start with the fundamentals.</li>
                <li>Learn through practical code examples.</li>
                <li>Apply concepts to real-life situations.</li>
                <li>Practise through assignments and quizzes.</li>
                <li>Build a complete HTML project.</li>
            </ul>

            <h2 style="margin-top:25px">Developer</h2>

            <p style="margin-top:10px">
                This platform was built by
                <strong>Mwolobi Javanson</strong>.
            </p>

            <h2 style="margin-top:25px">Support and Maintenance</h2>

            <p style="margin-top:10px">
                <strong>Jans Tech</strong> provides the platform's
                support and maintenance identity.
            </p>

            <div class="real-life-box" style="margin-top:25px">
                <h3>Our Goal</h3>
                <p>
                    To make learning HTML accessible, practical and enjoyable
                    for anyone interested in building websites.
                </p>
            </div>
        </div>
    `;
}

// ======================================================
// CONTACT
// ======================================================

function showContact() {
    pageContent.innerHTML = `
        <div class="page-heading">
            <span class="eyebrow">WE ARE HERE TO HELP</span>
            <h1>Contact Jans Tech</h1>
            <p>Reach out for assistance, enquiries and support.</p>
        </div>

        <div class="grid">
            <div class="card">
                <h3>Call Us</h3>
                <p class="muted" style="margin:10px 0">
                    Speak to Jans Tech directly.
                </p>

                <a class="btn" href="tel:0184452164">
                    ☎ 0184452164
                </a>
            </div>

            <div class="card">
                <h3>WhatsApp</h3>
                <p class="muted" style="margin:10px 0">
                    Send your assignments and enquiries.
                </p>

                <a class="btn" target="_blank"
                   rel="noopener noreferrer"
                   href="https://wa.me/254750115608">
                    Chat on WhatsApp
                </a>
            </div>

            <div class="card">
                <h3>Learning Support</h3>
                <p class="muted" style="margin:10px 0">
                    Use the lessons, quizzes and playground to practise.
                </p>

                <button class="btn btn-secondary"
                        onclick="navigate('lessons')">
                    Explore Lessons
                </button>
            </div>
        </div>

        <div class="card" style="margin-top:20px">
            <h2>Send an Enquiry</h2>

            <form id="contactForm" style="margin-top:15px">
                <label for="contactName">Your Name</label>
                <input type="text" id="contactName"
                       placeholder="Enter your name" required>

                <label for="contactMessage">Your Message</label>
                <textarea id="contactMessage"
                          placeholder="Write your enquiry..."
                          required></textarea>

                <button type="submit" class="btn">
                    Send Through WhatsApp
                </button>
            </form>
        </div>
    `;

    document.getElementById("contactForm")
        .addEventListener("submit", event => {
            event.preventDefault();

            const name = document.getElementById("contactName")
                .value.trim();

            const message = document.getElementById("contactMessage")
                .value.trim();

            const text = `Hello Jans Tech,

My name is ${name}.

${message}

Sent through Jans Tech HTML Journey.`;

            window.open(
                `https://wa.me/254750115608?text=${encodeURIComponent(text)}`,
                "_blank",
                "noopener,noreferrer"
            );
        });
}

// ======================================================
// START APPLICATION
// ======================================================

updateFooterYear();
showDashboard();