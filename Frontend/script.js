"use strict";

/* =====================================================
   CONFIGURATION
===================================================== */

const API_BASE = "https://dsro-backend-new.onrender.com/api";

/* =====================================================
   PERSONAL MY STUDY STORAGE
===================================================== */

const PERSONAL_STUDY_KEY =
    "dsrp_personal_my_study_v2";

function getPersonalStudyData() {
    try {
        const saved =
            localStorage.getItem(
                PERSONAL_STUDY_KEY
            );

        if (!saved) {
            return {
                tasks: [],
                exams: []
            };
        }

        const data = JSON.parse(saved);

        return {
            tasks: Array.isArray(data.tasks)
                ? data.tasks
                : [],

            exams: Array.isArray(data.exams)
                ? data.exams
                : []
        };

    } catch (error) {
        console.error(
            "Personal My Study data error:",
            error
        );

        return {
            tasks: [],
            exams: []
        };
    }
}

function savePersonalStudyData() {
    localStorage.setItem(
        PERSONAL_STUDY_KEY,
        JSON.stringify({
            tasks: state.tasks,
            exams: state.exams
        })
    );
}

/* =====================================================
   GLOBAL STATE
===================================================== */

const state = {
    currentPage: "dashboard",

    courses: [],
    resources: [],
    notes: [],
    practicals: [],
    tasks: [],
    exams: [],

    progress: null,
    streak: null,

    settings: {
        theme: "light",
        fontSize: "medium",
        studyNotifications: true,
        examNotifications: true,
        reducedMotion: false
    }
};


/* =====================================================
   DOM READY
===================================================== */

document.addEventListener("DOMContentLoaded", initializeApplication);

/* =====================================================
   AUTH MODAL
===================================================== */

function openAuthModal() {
    const modal = document.getElementById("authModal");

    if (!modal) return;

    modal.classList.remove("hidden");

    showLoginForm();
}


function closeAuthModal() {
    const modal = document.getElementById("authModal");

    if (!modal) return;

    modal.classList.add("hidden");
}


function showLoginForm() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    const title =
        document.getElementById("authTitle");

    const subtitle =
        document.getElementById("authSubtitle");

    if (!loginForm || !registerForm) return;

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    if (title) {
        title.textContent = "Welcome Back";
    }

    if (subtitle) {
        subtitle.textContent =
            "Login to access your personal study space.";
    }
}


function showRegisterForm() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    const title =
        document.getElementById("authTitle");

    const subtitle =
        document.getElementById("authSubtitle");

    if (!loginForm || !registerForm) return;

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    if (title) {
        title.textContent = "Create Account";
    }

    if (subtitle) {
        subtitle.textContent =
            "Create your personal student account.";
    }
}

/* =====================================================
   MAIN INITIALIZATION
===================================================== */

function initializeApplication() {

    loadSettings();

    initializeLandingPage();

    initializeNavigation();

    initializeSearch();

    initializeStudyCenter();

    initializeExamControls();

    initializeSettings();

    initializeMobileSidebar();

    initializeRefreshButtons();

    applySettings();

    updateLandingPreview();

}

/* =====================================================
   AUTH MODAL
===================================================== */

function openAuthModal() {
    const modal = document.getElementById("authModal");

    if (!modal) return;

    modal.classList.remove("hidden");

    showLoginForm();
}


function closeAuthModal() {
    const modal = document.getElementById("authModal");

    if (!modal) return;

    modal.classList.add("hidden");
}


function showLoginForm() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    const title =
        document.getElementById("authTitle");

    const subtitle =
        document.getElementById("authSubtitle");

    if (!loginForm || !registerForm) return;

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    if (title) {
        title.textContent = "Welcome Back";
    }

    if (subtitle) {
        subtitle.textContent =
            "Login to access your personal study space.";
    }
}


function showRegisterForm() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    const title =
        document.getElementById("authTitle");

    const subtitle =
        document.getElementById("authSubtitle");

    if (!loginForm || !registerForm) return;

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    if (title) {
        title.textContent = "Create Account";
    }

    if (subtitle) {
        subtitle.textContent =
            "Create your personal student account.";
    }
}

/* =====================================================
   LANDING PAGE
===================================================== */

function initializeLandingPage() {

    /* =====================================================
       START LEARNING → LOGIN
    ===================================================== */

    const startButtons = [
        document.getElementById("startLearningBtn"),
        document.getElementById("startLearningTopBtn")
    ];

    startButtons.forEach(button => {

        if (!button) return;

        button.addEventListener("click", () => {

            openAuthModal();

        });

    });


    /* =====================================================
       EXPLORE PORTAL → SHOW LANDING INFORMATION
    ===================================================== */

    const exploreButtons = [
        document.getElementById("explorePortalBtn"),
        document.getElementById("exploreLandingBtn"),
        document.getElementById("exploreStartBtn")
    ];

    exploreButtons.forEach(button => {

        if (!button) return;

        button.addEventListener("click", () => {

            scrollToExplore();

        });

    });


    /* =====================================================
       AUTH MODAL CLOSE BUTTON
    ===================================================== */

    const closeButton =
        document.getElementById("closeAuthModalBtn");

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeAuthModal
        );

    }


    /* =====================================================
       LOGIN / REGISTER SWITCH
    ===================================================== */

    const showRegisterButton =
        document.getElementById("showRegisterBtn");

    if (showRegisterButton) {

        showRegisterButton.addEventListener(
            "click",
            showRegisterForm
        );

    }


    const showLoginButton =
        document.getElementById("showLoginBtn");

    if (showLoginButton) {

        showLoginButton.addEventListener(
            "click",
            showLoginForm
        );

    }

}
 
/* =====================================================
   LOGIN → DASHBOARD
===================================================== */

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            const usernameInput =
                document.getElementById("loginUsername");

            const passwordInput =
                document.getElementById("loginPassword");

            const username =
                usernameInput ? usernameInput.value.trim() : "";

            const password =
                passwordInput ? passwordInput.value : "";

            if (!username || !password) {
                alert("Please enter username and password.");
                return;
            }

            try {

                const response = await fetch(
                    `${API_BASE}/auth/login`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            username,
                            password
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    alert(
                        data.message ||
                        "Login failed."
                    );
                    return;
                }

                // Save JWT token
                localStorage.setItem(
                    "dsrp_auth_token",
                    data.token
                );

                // Save logged-in user
                localStorage.setItem(
                    "dsrp_auth_user",
                    JSON.stringify(data.user)
                );

                /* Hide Landing Page */
                const landingPage =
                    document.getElementById("landingPage");

                if (landingPage) {
                    landingPage.classList.add("hidden");
                }

                /* Show Application */
                const appPage =
                    document.getElementById("appPage");

                if (appPage) {
                    appPage.classList.remove("hidden");
                }

                /* Close Login Modal */
                closeAuthModal();

                /* Open Dashboard */
                await showAppPage("dashboard");

            } catch (error) {

                console.error(
                    "Login error:",
                    error
                );

                alert(
                    "Unable to connect to the server."
                );
            }

        }
    );

}
/* =====================================================
   AUTH MODAL
===================================================== */

function openAuthModal() {
    const modal = document.getElementById("authModal");

    if (!modal) return;

    modal.classList.remove("hidden");

    showLoginForm();
}


function closeAuthModal() {
    const modal = document.getElementById("authModal");

    if (!modal) return;

    modal.classList.add("hidden");
}


function showLoginForm() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    const title =
        document.getElementById("authTitle");

    const subtitle =
        document.getElementById("authSubtitle");

    if (!loginForm || !registerForm) return;

    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    if (title) {
        title.textContent = "Welcome Back";
    }

    if (subtitle) {
        subtitle.textContent =
            "Login to access your personal study space.";
    }
}


function showRegisterForm() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    const title =
        document.getElementById("authTitle");

    const subtitle =
        document.getElementById("authSubtitle");

    if (!loginForm || !registerForm) return;

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");

    if (title) {
        title.textContent = "Create Account";
    }

    if (subtitle) {
        subtitle.textContent =
            "Create your personal student account.";
    }
}
/*===================================================
 EXPLORE
===================================================== */

function scrollToExplore() {

    const section =
        document.getElementById("explorePortalSection");

    if (!section) return;

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =====================================================
   NAVIGATION
===================================================== */

function initializeNavigation() {

    document
        .querySelectorAll(".sidebar-link")
        .forEach(button => {

            button.addEventListener("click", () => {

                const page =
                    button.dataset.page;

                showAppPage(page);

                closeMobileSidebar();

            });

        });


    document
        .querySelectorAll("[data-page-link]")
        .forEach(button => {

            button.addEventListener("click", () => {

                const page =
                    button.dataset.pageLink;

                showAppPage(page);

            });

        });

}


/* =====================================================
   SHOW APP PAGE
===================================================== */

async function showAppPage(page) {

    const validPages = [
        "dashboard",
        "courses",
        "notes",
        "resources",
        "study",
        "practical",
        "settings",
        "search"
    ];

    if (!validPages.includes(page)) {
        page = "dashboard";
    }

    state.currentPage = page;


    document
        .querySelectorAll(".app-page")
        .forEach(section => {

            section.classList.remove("active-page");

        });


    const target =
        document.getElementById(`page-${page}`);

    if (target) {
        target.classList.add("active-page");
    }


    document
        .querySelectorAll(".sidebar-link")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.page === page
            );

        });


    switch (page) {

        case "dashboard":
            await loadDashboardData();
            break;

        case "courses":
            await loadCourses();
            break;

        case "notes":
            await loadNotes();
            break;

        case "resources":
            await loadResources();
            break;

        case "study":
            await loadStudyCenter();
            break;

        case "practical":
            await loadPracticals();
            break;

        case "settings":
            loadSettingsIntoUI();
            break;

        case "search":
            break;

    }

}


/* =====================================================
   API HELPER
===================================================== */

async function apiRequest(
    endpoint,
    options = {}
) {

    try {

        const token =
            localStorage.getItem(
                "dsrp_auth_token"
            );

        const response =
            await fetch(
                `${API_BASE}${endpoint}`,
                {
                    ...options,

                    headers: {
                        "Content-Type":
                            "application/json",

                        ...(token
                            ? {
                                Authorization:
                                    `Bearer ${token}`
                            }
                            : {}),

                        ...(options.headers || {})
                    }
                }
            );


        let data = null;

        const contentType =
            response.headers.get(
                "content-type"
            ) || "";


        if (
            contentType.includes(
                "application/json"
            )
        ) {

            data =
                await response.json();

        } else {

            data =
                await response.text();

        }


        if (!response.ok) {

            const message =
                data?.message ||
                data?.error ||
                `Request failed (${response.status})`;

            throw new Error(message);

        }


        return data;

    } catch (error) {

        console.error(
            `API error: ${endpoint}`,
            error
        );

        throw error;

    }

}
/* =====================================================
   HEALTH CHECK
===================================================== */

async function checkServerHealth() {

    try {

        await apiRequest("/health");

        return true;

    } catch (error) {

        showToast(
            "Server unavailable. Please make sure the backend is running.",
            "error"
        );

        return false;

    }

}


/* =====================================================
   DASHBOARD
===================================================== */

async function loadDashboardData() {

    const serverOnline =
        await checkServerHealth();

    if (!serverOnline) return;


    try {

        const [
            coursesResponse,
            resourcesResponse,
            tasksResponse,
            progressResponse,
            streakResponse,
            examsResponse
        ] = await Promise.allSettled([

            apiRequest("/courses"),
            apiRequest("/resources"),
            apiRequest("/study/tasks"),
            apiRequest("/study/progress"),
            apiRequest("/study/streak"),
            apiRequest("/exams")

        ]);


        state.courses =
            coursesResponse.status === "fulfilled" &&
            Array.isArray(coursesResponse.value?.courses)
              ? coursesResponse.value.courses
              : [];

        state.resources =
            extractArray(resourcesResponse);

        updateDashboardUI();

        updateLandingPreview();

    } catch (error) {

        showToast(
            "Failed to load dashboard data.",
            "error"
        );

    }

}


/* =====================================================
   EXTRACT API DATA
===================================================== */

function extractArray(result) {

    if (!result) return [];

    if (result.status === "fulfilled") {

        const value = result.value;

        if (Array.isArray(value)) {
            return value;
        }
       
        if (Array.isArray(value?.courses)) {
            return value.courses;
        } 

        if (Array.isArray(value?.data)) {
            return value.data;
        }

        if (Array.isArray(value?.exams)) {
            return value.exams;
        }
        if (Array.isArray(value?.tasks)) {
             return value.tasks;
        }

        if (Array.isArray(value?.items)) {
            return value.items;
        }

        if (Array.isArray(value?.results)) {
            return value.results;
        }

    }

    return [];

}


function extractObject(result) {

    if (!result) return null;

    if (result.status === "fulfilled") {

        const value = result.value;

        if (value?.data && !Array.isArray(value.data)) {
            return value.data;
        }

        return value;

    }

    return null;

}
/* =====================================================
   DASHBOARD UI
===================================================== */

function updateDashboardUI() {

    const completedTasks =
        state.tasks.filter(
            task => isTaskCompleted(task)
        ).length;


    const totalTasks =
        state.tasks.length;


    const progress =
        calculateProgress(
            completedTasks,
            totalTasks
        );


    const upcomingExams =
        getUpcomingExams(state.exams);


    setText(
        "dashboardCoursesCount",
        state.courses.length
    );

    setText(
        "dashboardResourcesCount",
        state.resources.length
    );

    setText(
        "dashboardCompletedTasks",
        completedTasks
    );

    setText(
        "dashboardUpcomingExams",
        upcomingExams.length
    );


    setText(
        "dashboardProgressText",
        `${progress}%`
    );


    setWidth(
        "dashboardProgressBar",
        progress
    );


    setText(
        "dashboardProgressCompleted",
        `${completedTasks} completed`
    );


    setText(
        "dashboardProgressTotal",
        `${totalTasks} total`
    );


    const streak =
        getStreakValue(state.streak);

    setText(
        "dashboardStreak",
        streak
    );


    renderDashboardTasks();

    renderDashboardExams();

}


/* =====================================================
   PROGRESS CALCULATION
===================================================== */

function calculateProgress(
    completed,
    total
) {

    if (!total || total <= 0) {
        return 0;
    }

    return Math.round(
        (completed / total) * 100
    );

}


/* =====================================================
   TASK COMPLETION
===================================================== */

function isTaskCompleted(task) {

    return (
        task.completed === true ||
        task.completed === 1 ||
        task.completed === "1" ||
        task.is_completed === true ||
        task.is_completed === 1
    );

}


/* =====================================================
   STREAK
===================================================== */

function getStreakValue(streak) {

    if (!streak) {
        return 0;
    }

    return Number(
        streak.streak ??
        streak.current_streak ??
        streak.days ??
        0
    ) || 0;

}


/* =====================================================
   DASHBOARD TASKS
===================================================== */

function renderDashboardTasks() {

    const container =
        document.getElementById(
            "dashboardTasksList"
        );

    if (!container) return;


    if (!state.tasks.length) {

        container.innerHTML = emptyStateHTML(
            "✓",
            "No study tasks yet.",
            "Add a task from My Study Center."
        );

        return;

    }


    const latestTasks =
        [...state.tasks]
            .sort(
                (a, b) =>
                    Number(b.id || 0) -
                    Number(a.id || 0)
            )
            .slice(0, 5);


    container.innerHTML =
        latestTasks.map(task => `

            <div class="mini-list-item">

                <div>

                    <strong>
                        ${escapeHTML(
                            task.title ||
                            task.task ||
                            task.name ||
                            "Study Task"
                        )}
                    </strong>

                    <span>
                        ${
                            isTaskCompleted(task)
                                ? "Completed"
                                : "Pending"
                        }
                    </span>

                </div>

                <span>
                    ${
                        isTaskCompleted(task)
                            ? "✓"
                            : "•"
                    }
                </span>

            </div>

        `).join("");

}


/* =====================================================
   DASHBOARD EXAMS
===================================================== */

function renderDashboardExams() {

    const container =
        document.getElementById(
            "dashboardExamsList"
        );

    if (!container) return;


    const exams =
        getUpcomingExams(state.exams)
            .slice(0, 4);


    if (!exams.length) {

        container.innerHTML = emptyStateHTML(
            "📅",
            "No exam data available yet.",
            "Add exam information in Study Center."
        );

        return;

    }


    container.innerHTML =
        exams.map(exam => `

            <div class="mini-list-item">

                <div>

                    <strong>
                        ${escapeHTML(
                            exam.title ||
                            "Exam"
                        )}
                    </strong>

                    <span>
                        ${escapeHTML(
                            exam.subject ||
                            "Subject not specified"
                        )}
                    </span>

                </div>

                <span>
                    ${formatDate(
                        exam.exam_date
                    )}
                </span>

            </div>

        `).join("");

}


/* =====================================================
   COURSES
===================================================== */

async function loadCourses() {

    const container =
        document.getElementById(
            "coursesContainer"
        );

    if (!container) return;


    container.innerHTML =
        loadingHTML(
            "Loading courses..."
        );


    try {

        const response =
            await apiRequest(
                "/courses"
            );


        state.courses =
            Array.isArray(
                response?.courses
            )
                ? response.courses
                : [];


        state.courseFiles =
            Array.isArray(
                response?.files
            )
                ? response.files
                : [];


        renderCourses();


    } catch (error) {

        console.error(
            "Courses loading error:",
            error
        );


        container.innerHTML =
            errorStateHTML(
                "Failed to load courses.",
                "Please check that the backend is running."
            );


        showToast(
            "Failed to load courses.",
            "error"
        );

    }

}


/* =====================================================
   RENDER COURSES
===================================================== */

function renderCourses() {

    const container =
        document.getElementById(
            "coursesContainer"
        );


    if (!container) return;


    if (
        !Array.isArray(
            state.courses
        ) ||
        state.courses.length === 0
    ) {

        container.innerHTML =
            emptyStateHTML(
                "📚",
                "No courses available yet.",
                "Available courses will appear here."
            );

        return;

    }


    container.innerHTML = `

        <div class="course-list-grid">

            ${state.courses
                .map(course => {

                    const name =
                        course.name ||
                        "Course";


                    const fileCount =
                        (state.courseFiles || [])
                            .filter(
                                file =>
                                    file.course === name
                            )
                            .length;


                    return `

                        <article
                            class="course-main-card"
                        >

                            <div
                                class="course-card-icon"
                            >
                                📚
                            </div>


                            <div
                                class="course-card-content"
                            >

                                <span
                                    class="section-label"
                                >
                                    COURSE
                                </span>


                                <h2>
                                    ${escapeHTML(name)}
                                </h2>


                                <p>
                                    Explore learning files
                                    and study materials.
                                </p>


                                <div
                                    class="course-card-meta"
                                >

                                    <span>
                                        📄
                                        ${fileCount}
                                        ${
                                            fileCount === 1
                                                ? "file"
                                                : "files"
                                        }
                                    </span>

                                </div>


                                <button
                                    class="course-open-button"
                                    onclick="
                                        openCourse(
                                            '${escapeJS(name)}'
                                        )
                                    "
                                >
                                    Open Course
                                    <span>→</span>
                                </button>

                            </div>

                        </article>

                    `;

                })
                .join("")}

        </div>

    `;

}


/* =====================================================
   COURSE FILE PREVIEW
===================================================== */

async function viewCourseFile(
    key,
    fileName
) {

    if (!key) {

        showToast(
            "File information is missing.",
            "error"
        );

        return;

    }


    try {

        const response =
            await fetch(
                `${API_BASE}/courses/file-url?key=${encodeURIComponent(key)}&mode=view`
            );


        const data =
            await response.json();


        if (
            !response.ok ||
            !data.success ||
            !data.url
        ) {

            throw new Error(
                "Preview URL unavailable."
            );

        }


        const extension =
            getFileExtension(
                fileName
            ).toLowerCase();


        /*
         * PDF can be displayed directly
         * inside the browser.
         */

        if (extension === "pdf") {

            openCoursePreviewModal(
                fileName,
                data.url,
                "pdf"
            );

            return;

        }


        /*
         * DOCX preview.
         *
         * Microsoft Office Viewer is used
         * for browser preview.
         */

        if (
            extension === "docx" ||
            extension === "doc"
        ) {

            const officeViewer =
                "https://view.officeapps.live.com/op/view.aspx?src=" +
                encodeURIComponent(
                    data.url
                );


            openCoursePreviewModal(
                fileName,
                officeViewer,
                "office"
            );

            return;

        }


        window.open(
            data.url,
            "_blank",
            "noopener,noreferrer"
        );


    } catch (error) {

        console.error(
            "Course preview error:",
            error
        );


        showToast(
            "Unable to preview this file.",
            "error"
        );

    }

}


/* =====================================================
   COURSE FILE DOWNLOAD
===================================================== */

async function downloadCourseFile(
    key
) {

    if (!key) {

        showToast(
            "File information is missing.",
            "error"
        );

        return;

    }


    try {

        const response =
            await fetch(
                `${API_BASE}/courses/file-url?key=${encodeURIComponent(key)}&mode=download`
            );


        const data =
            await response.json();


        if (
            !response.ok ||
            !data.success ||
            !data.url
        ) {

            throw new Error(
                "Download URL unavailable."
            );

        }


        const link =
            document.createElement(
                "a"
            );


        link.href =
            data.url;


        link.target =
            "_blank";


        link.rel =
            "noopener,noreferrer";


        link.click();


    } catch (error) {

        console.error(
            "Course download error:",
            error
        );


        showToast(
            "Unable to download this file.",
            "error"
        );

    }

}


/* =====================================================
   COURSE PREVIEW MODAL
===================================================== */

function openCoursePreviewModal(
    fileName,
    url,
    type
) {

    const existing =
        document.getElementById(
            "coursePreviewModal"
        );


    if (existing) {
        existing.remove();
    }


    const content =
        type === "pdf"

            ? `
                <iframe
                    src="${escapeHTML(url)}"
                    title="${escapeHTML(fileName)}"
                    style="
                        width:100%;
                        height:70vh;
                        border:0;
                        border-radius:12px;
                        background:#fff;
                    "
                ></iframe>
            `

            : `
                <iframe
                    src="${escapeHTML(url)}"
                    title="${escapeHTML(fileName)}"
                    style="
                        width:100%;
                        height:70vh;
                        border:0;
                        border-radius:12px;
                        background:#fff;
                    "
                ></iframe>
            `;


    document.body.insertAdjacentHTML(
        "beforeend",
        `

        <div
            id="coursePreviewModal"
            class="course-preview-overlay"
            onclick="
                if(event.target === this)
                    closeCoursePreview()
            "
        >

            <div
                class="course-preview-modal"
            >

                <div
                    class="course-preview-header"
                >

                    <div>

                        <span
                            class="section-label"
                        >
                            FILE PREVIEW
                        </span>


                        <h2>
                            ${escapeHTML(fileName)}
                        </h2>

                    </div>


                    <button
                        class="course-preview-close"
                        onclick="
                            closeCoursePreview()
                        "
                    >
                        ×
                    </button>

                </div>


                <div
                    class="course-preview-body"
                >

                    ${content}

                </div>

            </div>

        </div>

        `
    );

}


/* =====================================================
   CLOSE COURSE PREVIEW
===================================================== */

function closeCoursePreview() {

    const modal =
        document.getElementById(
            "coursePreviewModal"
        );


    if (modal) {

        modal.remove();

    }

}


/* =====================================================
   OPEN COURSE
===================================================== */

function openCourse(courseName) {

    const container =
        document.getElementById(
            "coursesContainer"
        );

    if (!container) {
        return;
    }


    const allFiles =
        Array.isArray(state.courseFiles)
            ? state.courseFiles
            : [];


    const files =
        allFiles.filter(function (file) {

            return file.course === courseName;

        });


    let html = "";


    html += `
        <div class="course-detail-header">

            <button
                class="course-back-button"
                onclick="renderCourses()"
            >
                ← Back to Courses
            </button>


            <div class="course-detail-title">

                <span class="section-label">
                    COURSE
                </span>

                <h1>
                    ${escapeHTML(courseName)}
                </h1>

                <p>
                    Explore available learning
                    materials and resources.
                </p>

            </div>

        </div>
    `;


    html += `
        <section class="course-structure-section">

            <div class="course-structure-heading">

                <span class="section-label">
                    OVERVIEW
                </span>

                <h2>
                    ${escapeHTML(courseName)}
                    Materials
                </h2>

                <p>
                    Available learning files
                    for this course.
                </p>

            </div>

        </section>
    `;


    html += `
        <section class="course-structure-section">

            <div class="course-section-title">

                <span class="section-label">
                    STUDY MATERIALS
                </span>

                <h2>
                    Learning Files
                </h2>

            </div>
    `;


    if (files.length === 0) {

        html += `
            <div class="empty-state">

                <h3>
                    No files available yet.
                </h3>

                <p>
                    Files added to this course
                    will appear here.
                </p>

            </div>
        `;

    } else {

        html += `
            <div class="course-file-list">
        `;


        files.forEach(function (file) {

            const name =
                file.name ||
                "Course File";


            const extension =
                getFileExtension(name) ||
                "FILE";


            const size =
                formatFileSize(file.size);


            const date =
                file.lastModified
                    ? formatDate(
                        file.lastModified
                    )
                    : "Recently added";


            const safeKey =
                escapeJS(file.key || "");


            const safeName =
                escapeJS(name);


            html += `

                <article class="course-file-card">

                    <div class="course-file-icon">
                        ${getFileIcon(extension)}
                    </div>


                    <div class="course-file-info">

                        <h3>
                            ${escapeHTML(name)}
                        </h3>


                        <div class="course-file-details">

                            <span>
                                ${escapeHTML(
                                    extension.toUpperCase()
                                )}
                            </span>

                            <span>
                                ${escapeHTML(size)}
                            </span>

                            <span>
                                Updated
                                ${escapeHTML(date)}
                            </span>

                        </div>


                        <div class="course-file-actions">

                            <button
                                class="course-view-button"
                                onclick="
                                    viewCourseFile(
                                        '${safeKey}',
                                        '${safeName}'
                                    )
                                "
                            >
                                View
                            </button>


                            <button
                                class="course-download-button"
                                onclick="
                                    downloadCourseFile(
                                        '${safeKey}'
                                    )
                                "
                            >
                                Download
                            </button>

                        </div>

                    </div>

                </article>

            `;

        });


        html += `
            </div>
        `;

    }


    html += `
        </section>
    `;


    container.innerHTML = html;

}

/* =====================================================
   NOTES
===================================================== */

async function loadNotes() {

    const container =
        document.getElementById("notesContainer");

    if (!container) return;

    container.innerHTML =
        loadingHTML("Loading notes...");

    try {

        const response =
            await apiRequest("/resources?type=note");

        const allNotes =
            normalizeResources(response);

        state.notes =
            allNotes.filter(item => {

                const type =
                    String(
                        item.type ||
                        item.category ||
                        ""
                    ).toLowerCase();

                const key =
                    String(
                        item.s3_key ||
                        item.key ||
                        item.Key ||
                        ""
                    ).toLowerCase();

                return (
                    type.includes("note") ||
                    key.startsWith("notes/")
                );

            });

        renderNotes();

    } catch (error) {

        console.error(
            "Notes loading error:",
            error
        );

        container.innerHTML =
            errorStateHTML(
                "Failed to load notes.",
                "Please check the backend and S3 connection."
            );

    }

}


function renderNotes() {

    const container =
        document.getElementById("notesContainer");

    if (!container) return;

    if (!state.notes.length) {

        container.innerHTML =
            emptyStateHTML(
                "📚",
                "No notes available yet.",
                "Notes added to the S3 notes folder will appear here."
            );

        return;

    }

    container.innerHTML = `

        <div class="professional-file-grid">

            ${state.notes
                .map(
                    file =>
                        professionalFileCard(
                            file,
                            "notes"
                        )
                )
                .join("")}

        </div>

    `;

}
/* =====================================================
   STUDY RESOURCES
===================================================== */

async function loadResources() {

    const container =
        document.getElementById(
            "resourcesContainer"
        );

    if (!container) return;

    container.innerHTML =
        loadingHTML(
            "Loading study resources..."
        );

    try {

        const result =
            await Promise.allSettled([

                apiRequest(
                    "/resources"
                ),

                apiRequest(
                    "/resources/s3/list/files"
                )

            ]);

        const databaseFiles =
            normalizeResourcesFromResult(
                result[0]
            );

        const s3Files =
            normalizeResourcesFromResult(
                result[1]
            );

        const merged =
            mergeResources(
                databaseFiles,
                s3Files
            );

        state.resources =
            merged.filter(file => {

                const key =
                    String(
                        file.s3_key ||
                        file.key ||
                        file.Key ||
                        ""
                    ).toLowerCase();

                return (
                    key.startsWith(
                        "resources/"
                    )
                );

            });

        renderResources();

        updateDashboardResourceCount();

    } catch (error) {

        console.error(
            "Resources loading error:",
            error
        );

        container.innerHTML =
            errorStateHTML(
                "Failed to load resources.",
                "Please check the backend and S3 connection."
            );

    }

}


function renderResources() {

    const container =
        document.getElementById(
            "resourcesContainer"
        );

    if (!container) return;

    if (!state.resources.length) {

        container.innerHTML =
            emptyStateHTML(
                "📄",
                "No study resources available yet.",
                "Resources added to the S3 resources folder will appear here."
            );

        return;

    }

    container.innerHTML = `

        <div class="professional-file-grid">

            ${state.resources
                .map(
                    file =>
                        professionalFileCard(
                            file,
                            "resources"
                        )
                )
                .join("")}

        </div>

    `;

}


/* =====================================================
   PRACTICALS
===================================================== */

async function loadPracticals() {

    const container =
        document.getElementById(
            "practicalContainer"
        );

    if (!container) return;

    container.innerHTML =
        loadingHTML(
            "Loading practicals..."
        );

    try {

        const response =
            await apiRequest(
                "/practical"
            );

        const files =
            normalizeResources(
                response
            );

        state.practicals =
            files.filter(file => {

                const key =
                    String(
                        file.s3_key ||
                        file.key ||
                        file.Key ||
                        ""
                    ).toLowerCase();

                return (
                    key.startsWith(
                        "practicals/"
                    ) ||
                    !key
                );

            });

        renderPracticals();

    } catch (error) {

        console.error(
            "Practicals loading error:",
            error
        );

        container.innerHTML =
            errorStateHTML(
                "Failed to load practicals.",
                "Please check the backend and S3 connection."
            );

    }

}


function renderPracticals() {

    const container =
        document.getElementById(
            "practicalContainer"
        );

    if (!container) return;

    if (!state.practicals.length) {

        container.innerHTML =
            emptyStateHTML(
                "🧪",
                "No practicals available yet.",
                "Practical files added to S3 will appear here."
            );

        return;

    }

    container.innerHTML = `

        <div class="professional-file-grid">

            ${state.practicals
                .map(
                    file =>
                        professionalFileCard(
                            file,
                            "practicals"
                        )
                )
                .join("")}

        </div>

    `;

}


/* =====================================================
   PROFESSIONAL FILE CARD
===================================================== */

function professionalFileCard(
    resource,
    category
) {

    const title =
        resource.title ||
        resource.name ||
        resource.original_name ||
        resource.originalName ||
        resource.fileName ||
        resource.Key ||
        "File";


    const key =
        resource.s3_key ||
        resource.key ||
        resource.Key ||
        "";


    const extension =
        getFileExtension(title) ||
        "FILE";


    const size =
        formatFileSize(
            resource.size_bytes ||
            resource.size ||
            resource.Size
        );


    const modified =
        resource.lastModified ||
        resource.LastModified;


    const modifiedText =
        modified
            ? formatDate(modified)
            : "";


    return `

        <article class="professional-file-card">

            <div class="professional-file-icon">

                ${getFileIcon(extension)}

            </div>


            <div class="professional-file-content">

                <div class="professional-file-heading">

                    <h3>
                        ${escapeHTML(title)}
                    </h3>

                    <span class="professional-file-type">
                        ${escapeHTML(
                            extension.toUpperCase()
                        )}
                    </span>

                </div>


                <div class="professional-file-meta">

                    ${
                        size
                            ? `<span>📦 ${escapeHTML(size)}</span>`
                            : ""
                    }

                    ${
                        modifiedText
                            ? `<span>🕒 ${escapeHTML(modifiedText)}</span>`
                            : ""
                    }

                </div>


                <div class="professional-file-actions">

                    ${
                        key
                            ? `

                                <button
                                    class="professional-view-button"
                                    onclick="
                                        viewResourceFile(
                                            '${escapeJS(key)}',
                                            '${escapeJS(title)}'
                                        )
                                    "
                                >
                                    View
                                </button>


                                <button
                                    class="professional-download-button"
                                    onclick="
                                        downloadResourceFile(
                                            '${escapeJS(key)}'
                                        )
                                    "
                                >
                                    Download
                                </button>

                            `
                            : `

                                <span class="muted">
                                    File link unavailable
                                </span>

                            `
                    }

                </div>

            </div>

        </article>

    `;

}
function normalizeResources(response) {

    if (Array.isArray(response)) {
        return response;
    }

    if (Array.isArray(response?.data)) {
        return response.data;
    }

    if (Array.isArray(response?.resources)) {
        return response.resources;
    }

    if (Array.isArray(response?.files)) {
        return response.files;
    }

    if (Array.isArray(response?.data?.files)) {
        return response.data.files;
    }

    return [];
}


function normalizeResourcesFromResult(result) {

    if (!result) {
        return [];
    }

    if (result.status !== "fulfilled") {
        return [];
    }

    return normalizeResources(
        result.value
    );
}

/* =====================================================
   VIEW RESOURCE FILE
===================================================== */

async function viewResourceFile(
    key,
    fileName
) {

    if (!key) {

        showToast(
            "File information is missing.",
            "error"
        );

        return;

    }


    try {

        const response =
    await apiRequest(
        `${key.startsWith("practicals/") ? "/practical/url" : "/resources/url"}?key=${encodeURIComponent(key)}`
    );


        const url =
            response?.url ||
            response?.downloadUrl ||
            response?.data?.url;


        if (!url) {

            throw new Error(
                "Preview URL unavailable."
            );

        }


        const extension =
            getFileExtension(
                fileName
            ).toLowerCase();


        if (
            extension === "pdf"
        ) {

            openResourcePreview(
                fileName,
                url
            );

            return;

        }


        if (
            extension === "docx" ||
            extension === "doc"
        ) {

            const officeViewer =
                "https://view.officeapps.live.com/op/view.aspx?src=" +
                encodeURIComponent(url);


            openResourcePreview(
                fileName,
                officeViewer
            );

            return;

        }


        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

    } catch (error) {

        console.error(
            "Resource view error:",
            error
        );

        showToast(
            "Unable to preview this file.",
            "error"
        );

    }

}


/* =====================================================
   DOWNLOAD RESOURCE FILE
===================================================== */

async function downloadResourceFile(
    key
) {

    if (!key) return;

    try {

        const response =
            await apiRequest(
                `${key.startsWith("practicals/") ? "/practical/download" : "/resources/download"}?key=${encodeURIComponent(key)}`
            );


        const url =
            response?.url ||
            response?.downloadUrl ||
            response?.data?.url ||
            response?.data?.downloadUrl;


        if (!url) {

            throw new Error(
                "Download URL unavailable."
            );

        }


        const link =
            document.createElement("a");


        link.href = url;

        link.target = "_blank";

        link.rel =
            "noopener,noreferrer";

        link.click();

    } catch (error) {

        console.error(
            "Resource download error:",
            error
        );

        showToast(
            "Unable to download this file.",
            "error"
        );

    }

}


/* =====================================================
   RESOURCE PREVIEW MODAL
===================================================== */

function openResourcePreview(
    fileName,
    url
) {

    const oldModal =
        document.getElementById(
            "resourcePreviewModal"
        );

    if (oldModal) {
        oldModal.remove();
    }


    document.body.insertAdjacentHTML(
        "beforeend",
        `

            <div
                id="resourcePreviewModal"
                class="professional-preview-overlay"
                onclick="
                    if(event.target === this)
                        closeResourcePreview()
                "
            >

                <div
                    class="professional-preview-modal"
                >

                    <div
                        class="professional-preview-header"
                    >

                        <div>

                            <span
                                class="section-label"
                            >
                                FILE PREVIEW
                            </span>

                            <h2>
                                ${escapeHTML(fileName)}
                            </h2>

                        </div>


                        <button
                            class="professional-preview-close"
                            onclick="
                                closeResourcePreview()
                            "
                        >
                            ×
                        </button>

                    </div>


                    <div
                        class="professional-preview-body"
                    >

                        <iframe
                            src="${escapeHTML(url)}"
                            title="${escapeHTML(fileName)}"
                        ></iframe>

                    </div>

                </div>

            </div>

        `
    );

}


function closeResourcePreview() {

    const modal =
        document.getElementById(
            "resourcePreviewModal"
        );

    if (modal) {
        modal.remove();
    }

}/* =====================================================
   STUDY CENTER INITIALIZATION
===================================================== */

function initializeStudyCenter() {

    const form =
        document.getElementById(
            "studyTaskForm"
        );


    if (form) {

        form.addEventListener(
            "submit",
            handleStudyTaskSubmit
        );

    }


    /*
     * One single initialization.
     * No duplicate addStudyTaskBtn listeners.
     */

}


/* =====================================================
   ADD STUDY TASK
===================================================== */

async function handleStudyTaskSubmit(event) {

    event.preventDefault();

    const input =
        document.getElementById(
            "studyTaskInput"
        );

    const button =
        document.getElementById(
            "addStudyTaskBtn"
        );

    const message =
        document.getElementById(
            "studyTaskMessage"
        );

    if (!input) return;

    const title =
        input.value.trim();

    if (!title) {

        setFormMessage(
            message,
            "Please enter a study task.",
            "error"
        );

        return;
    }

    button.disabled = true;

    setFormMessage(
        message,
        "Saving task...",
        ""
    );

    try {

        /*
         * Create a personal task.
         * This task is stored only in this browser.
         */

        const now =
            new Date().toISOString();

        const newTask = {

            id: Date.now(),

            title: title,

            description: "",

            date: null,

            time: null,

            completed: 0,

            completed_at: null,

            created_at: now,

            updated_at: now

        };


        /*
         * Add task to current user's
         * personal study data.
         */

        state.tasks.push(newTask);

        savePersonalStudyData();


        input.value = "";


        setFormMessage(
            message,
            "Study task added successfully.",
            "success"
        );


        showToast(
            "Study task added.",
            "success"
        );


        /*
         * Refresh Study Center
         */

        await loadStudyCenter();


    } catch (error) {

        console.error(
            "Personal task error:",
            error
        );

        setFormMessage(
            message,
            "Failed to add study task.",
            "error"
        );

        showToast(
            "Failed to add study task.",
            "error"
        );

    } finally {

        button.disabled = false;

    }

}
/* =====================================================
   LOAD STUDY CENTER
===================================================== */

async function loadStudyCenter() {

    try {

        /*
         * My Study is personal.
         * Load tasks and exams only from this browser.
         */

        const personalData =
            getPersonalStudyData();

        state.tasks =
            personalData.tasks;

        state.exams =
            personalData.exams;


        /*
         * Progress and streak are calculated
         * from this user's personal tasks.
         */

        const completedTasks =
            state.tasks.filter(
                task => isTaskCompleted(task)
            ).length;

        const totalTasks =
            state.tasks.length;

        const progressPercentage =
            totalTasks > 0
                ? Math.round(
                    (completedTasks / totalTasks) * 100
                )
                : 0;


        state.progress = {
            success: true,
            progress: progressPercentage,
            completed: completedTasks,
            total: totalTasks
        };


        state.streak = {
            success: true,
            streak: completedTasks
        };


        renderStudyTasks();

        updateStudyCenterStats();

        renderExams();

        updateDashboardUI();

    } catch (error) {

        console.error(
            "Personal Study Center error:",
            error
        );

        showToast(
            "Failed to load Study Center.",
            "error"
        );

    }

}/* =====================================================
   STUDY TASKS RENDER
===================================================== */

function renderStudyTasks() {

    const container =
        document.getElementById(
            "studyTasksContainer"
        );

    if (!container) return;


    if (!state.tasks.length) {

        container.innerHTML =
            emptyStateHTML(
                "✓",
                "No study tasks yet.",
                "Add your first study task above."
            );

        return;

    }


    container.innerHTML =
        state.tasks.map(task => {

            const completed =
                isTaskCompleted(task);


            const id =
                Number(task.id);


            return `

                <div class="task-item ${
                    completed
                        ? "completed"
                        : ""
                }">

                    <input
                        class="task-check"
                        type="checkbox"
                        ${
                            completed
                                ? "checked"
                                : ""
                        }
                        onchange="toggleStudyTask(${id}, this.checked)"
                    >


                    <div class="task-content">

                        <strong>
                            ${escapeHTML(
                                task.title ||
                                task.task ||
                                task.name ||
                                "Study Task"
                            )}
                        </strong>

                        <span>
                            ${
                                completed
                                    ? "Completed"
                                    : "Pending"
                            }
                        </span>

                    </div>


                    <button
                        class="task-delete"
                        title="Delete task"
                        onclick="deleteStudyTask(${id})"
                    >
                        ×
                    </button>

                </div>

            `;

        }).join("");

}


/* =====================================================
   TOGGLE STUDY TASK
===================================================== */

function toggleStudyTask(
    id,
    completed
) {

    const taskIndex =
        state.tasks.findIndex(
            task =>
                Number(task.id) ===
                Number(id)
        );

    if (taskIndex === -1) {

        showToast(
            "Study task not found.",
            "error"
        );

        return;
    }


    const now =
        new Date().toISOString();


    state.tasks[taskIndex].completed =
        completed ? 1 : 0;


    state.tasks[taskIndex].completed_at =
        completed
            ? now
            : null;


    state.tasks[taskIndex].updated_at =
        now;


    savePersonalStudyData();


    showToast(
        completed
            ? "Task completed."
            : "Task marked as pending.",
        "success"
    );


    renderStudyTasks();

    updateStudyCenterStats();

    updateDashboardUI();

}
async function deleteStudyTask(id) {
    if (!Number.isInteger(Number(id))) {
        showToast("Invalid task.", "error");
        return;
    }

    try {
        await apiRequest(
            `/study/tasks/${id}`,
            { method: "DELETE" }
        );

        showToast("Study task deleted.", "success");
        await loadStudyCenter();

    } catch (error) {
        showToast("Failed to delete study task.", "error");
    }
}

/* =====================================================
   UPDATE STUDY CENTER STATS
===================================================== */

function updateStudyCenterStats() {

    const completed =
        state.tasks.filter(
            isTaskCompleted
        ).length;


    const total =
        state.tasks.length;


    const progress =
        calculateProgress(
            completed,
            total
        );


    const streak =
        getStreakValue(
            state.streak
        );


    setText(
        "studyCenterProgress",
        `${progress}%`
    );


    setText(
        "studyCenterCompleted",
        completed
    );


    setText(
        "studyCenterTotal",
        total
    );


    setText(
        "studyCenterStreak",
        `${streak} days`
    );


    setText(
        "studyProgressPercent",
        `${progress}%`
    );


    setWidth(
        "studyProgressBar",
        progress
    );


    setText(
        "studyProgressCompletedText",
        `${completed} completed`
    );


    setText(
        "studyProgressTotalText",
        `${total} total`
    );


    setText(
        "studyStreakValue",
        streak
    );

}


/* =====================================================
   EXAM CONTROLS
===================================================== */

function initializeExamControls() {

    const openButton =
        document.getElementById(
            "openExamFormBtn"
        );


    const cancelButton =
        document.getElementById(
            "cancelExamBtn"
        );


    const form =
        document.getElementById(
            "examForm"
        );


    if (openButton) {

        openButton.addEventListener(
            "click",
            openExamForm
        );

    }


    if (cancelButton) {

        cancelButton.addEventListener(
            "click",
            closeExamForm
        );

    }


    if (form) {

        form.addEventListener(
            "submit",
            handleExamSubmit
        );

    }

}


/* =====================================================
   EXAM FORM
===================================================== */

function openExamForm() {

    const container =
        document.getElementById(
            "examFormContainer"
        );

    if (!container) return;


    container.classList.remove(
        "hidden"
    );

}


function closeExamForm() {

    const container =
        document.getElementById(
            "examFormContainer"
        );

    const form =
        document.getElementById(
            "examForm"
        );


    if (container) {

        container.classList.add(
            "hidden"
        );

    }


    if (form) {

        form.reset();

        document.getElementById(
            "examId"
        ).value = "";

    }

}


/* =====================================================
   EXAM SUBMIT
===================================================== */

/* =====================================================
   SAVE EXAM
===================================================== */

function handleExamSubmit(event) {

    event.preventDefault();

    const examId =
        document.getElementById("examId").value;

    const title =
        document.getElementById("examTitle").value.trim();

    const subject =
        document.getElementById("examSubject").value.trim();

    const examDate =
        document.getElementById("examDate").value;

    const reminder =
        document.getElementById("examReminder").checked;


    if (!title || !subject || !examDate) {

        showToast(
            "Please fill all exam fields.",
            "error"
        );

        return;
    }


    const now =
        new Date().toISOString();


    /* EDIT EXISTING EXAM */

    if (examId) {

        const examIndex =
            state.exams.findIndex(
                exam =>
                    Number(exam.id) ===
                    Number(examId)
            );


        if (examIndex === -1) {

            showToast(
                "Exam not found.",
                "error"
            );

            return;
        }


        state.exams[examIndex] = {
            ...state.exams[examIndex],
            title,
            subject,
            exam_date: examDate,
            reminder_enabled: reminder ? 1 : 0,
            updated_at: now
        };


        showToast(
            "Exam updated successfully.",
            "success"
        );

    }

    /* ADD NEW EXAM */

    else {

        const newExam = {

            id: Date.now(),

            title,

            subject,

            exam_date: examDate,

            reminder_enabled:
                reminder ? 1 : 0,

            created_at: now,

            updated_at: now
        };


        state.exams.push(newExam);


        showToast(
            "Exam added successfully.",
            "success"
        );
    }


    /* SAVE PERSONAL EXAM DATA */

    savePersonalStudyData();


    /* REFRESH UI */

    renderExams();

    renderDashboardExams();

    updateStudyCenterStats();

    updateDashboardUI();


    /* CLOSE FORM */

    closeExamForm();
}
/* =====================================================
   LOAD EXAMS
===================================================== */

function renderExams() {

    const container =
        document.getElementById(
            "examsContainer"
        );

    if (!container) return;


    if (!state.exams.length) {

        container.innerHTML =
            emptyStateHTML(
                "📅",
                "No exam data available yet.",
                "Add an exam to start tracking your exam readiness."
            );

        return;

    }


    const sorted =
        [...state.exams].sort(
            (a, b) =>
                new Date(
                    a.exam_date
                ) -
                new Date(
                    b.exam_date
                )
        );


    container.innerHTML =
        sorted.map(exam => {

            const reminder =
                exam.reminder_enabled === 1 ||
                exam.reminder_enabled === true ||
                exam.reminder_enabled === "1";


            return `

                <div class="exam-item">

                    <div>

                        <h4>
                            ${escapeHTML(
                                exam.title ||
                                "Exam"
                            )}
                        </h4>

                        <p>
                            ${escapeHTML(
                                exam.subject ||
                                "Subject not specified"
                            )}
                        </p>


                        <div class="exam-actions">

                            <button
                                class="small-button"
                                onclick="editExam(${Number(exam.id)})"
                            >
                                Edit
                            </button>

                            <button
                                class="small-button"
                                onclick="deleteExam(${Number(exam.id)})"
                            >
                                Delete
                            </button>

                        </div>

                    </div>


                    <div class="exam-date">

                        <strong>
                            ${formatDate(
                                exam.exam_date
                            )}
                        </strong>

                        <span>
                            ${
                                reminder
                                    ? "Reminder enabled"
                                    : "Reminder disabled"
                            }
                        </span>

                    </div>

                </div>

            `;

        }).join("");

}


/* =====================================================
   EXAM FORM SUBMIT
===================================================== */

/* =====================================================
   DELETE EXAM
===================================================== */

function editExam(id) {
    const exam = state.exams.find(
        item => Number(item.id) === Number(id)
    );

    if (!exam) {
        showToast("Exam not found.", "error");
        return;
    }

    document.getElementById("examId").value = exam.id;
    document.getElementById("examTitle").value = exam.title || "";
    document.getElementById("examSubject").value = exam.subject || "";
    document.getElementById("examDate").value = exam.exam_date || "";

    document.getElementById("examReminder").checked =
        exam.reminder_enabled === 1 ||
        exam.reminder_enabled === true ||
        exam.reminder_enabled === "1";

    openExamForm();

    const formContainer =
        document.getElementById("examFormContainer");

    if (formContainer) {
        formContainer.scrollIntoView({
            behavior: "smooth"
        });
    }
}
/* =====================================================
   UPCOMING EXAMS
===================================================== */

function getUpcomingExams(exams) {

    const today =
        new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );


    return exams
        .filter(exam => {

            if (!exam.exam_date) {
                return false;
            }

            const date =
                new Date(
                    exam.exam_date
                );

            return date >= today;

        })
        .sort(
            (a, b) =>
                new Date(a.exam_date) -
                new Date(b.exam_date)
        );

}


/* =====================================================
   SETTINGS
===================================================== */

function initializeSettings() {

    const theme =
        document.getElementById(
            "themeSetting"
        );


    const fontSize =
        document.getElementById(
            "fontSizeSetting"
        );


    const studyNotifications =
        document.getElementById(
            "studyNotificationSetting"
        );


    const examNotifications =
        document.getElementById(
            "examNotificationSetting"
        );


    const reducedMotion =
        document.getElementById(
            "reducedMotionSetting"
        );


    if (theme) {

        theme.addEventListener(
            "change",
            () => {

                state.settings.theme =
                    theme.value;

                saveSettings();

                applySettings();

            }
        );

    }


    if (fontSize) {

        fontSize.addEventListener(
            "change",
            () => {

                state.settings.fontSize =
                    fontSize.value;

                saveSettings();

                applySettings();

            }
        );

    }


    if (studyNotifications) {

        studyNotifications.addEventListener(
            "change",
            () => {

                state.settings.studyNotifications =
                    studyNotifications.checked;

                saveSettings();

            }
        );

    }


    if (examNotifications) {

        examNotifications.addEventListener(
            "change",
            () => {

                state.settings.examNotifications =
                    examNotifications.checked;

                saveSettings();

            }
        );

    }


    if (reducedMotion) {

        reducedMotion.addEventListener(
            "change",
            () => {

                state.settings.reducedMotion =
                    reducedMotion.checked;

                saveSettings();

                applySettings();

            }
        );

    }


    const refreshButton =
        document.getElementById(
            "settingsRefreshBtn"
        );


    if (refreshButton) {

        refreshButton.addEventListener(
            "click",
            async () => {

                await loadDashboardData();

                if (
                    state.currentPage ===
                    "study"
                ) {
                    await loadStudyCenter();
                }

                showToast(
                    "Portal data refreshed.",
                    "success"
                );

            }
        );

    }

}


/* =====================================================
   SETTINGS STORAGE
===================================================== */

function loadSettings() {

    try {

        const saved =
            localStorage.getItem(
                "digitalStudentPortalSettings"
            );


        if (saved) {

            const parsed =
                JSON.parse(saved);


            state.settings = {
                ...state.settings,
                ...parsed
            };

        }

    } catch (error) {

        console.error(
            "Settings load error:",
            error
        );

    }

}


function saveSettings() {

    localStorage.setItem(
        "digitalStudentPortalSettings",
        JSON.stringify(
            state.settings
        )
    );

}


function applySettings() {

    document.body.classList.remove(
        "theme-dark",
        "theme-brown"
    );


    document.body.classList.remove(
        "font-small",
        "font-medium",
        "font-large"
    );


    document.body.classList.toggle(
        "reduced-motion",
        Boolean(
            state.settings.reducedMotion
        )
    );


    let theme =
        state.settings.theme;


    if (theme === "auto") {

        const prefersDark =
            window.matchMedia &&
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;


        theme =
            prefersDark
                ? "dark"
                : "light";

    }


    if (theme === "dark") {

        document.body.classList.add(
            "theme-dark"
        );

    }


    if (theme === "brown") {

        document.body.classList.add(
            "theme-brown"
        );

    }


    document.body.classList.add(
        `font-${state.settings.fontSize}`
    );


    loadSettingsIntoUI();

}


function loadSettingsIntoUI() {

    const theme =
        document.getElementById(
            "themeSetting"
        );


    const fontSize =
        document.getElementById(
            "fontSizeSetting"
        );


    const studyNotifications =
        document.getElementById(
            "studyNotificationSetting"
        );


    const examNotifications =
        document.getElementById(
            "examNotificationSetting"
        );


    const reducedMotion =
        document.getElementById(
            "reducedMotionSetting"
        );


    if (theme) {
        theme.value =
            state.settings.theme;
    }


    if (fontSize) {
        fontSize.value =
            state.settings.fontSize;
    }


    if (studyNotifications) {
        studyNotifications.checked =
            state.settings.studyNotifications;
    }


    if (examNotifications) {
        examNotifications.checked =
            state.settings.examNotifications;
    }


    if (reducedMotion) {
        reducedMotion.checked =
            state.settings.reducedMotion;
    }

}


/* =====================================================
   SEARCH
===================================================== */

function initializeSearch() {

    const input =
        document.getElementById(
            "globalSearchInput"
        );


    if (!input) return;


    let timeout;


    input.addEventListener(
        "input",
        () => {

            clearTimeout(timeout);


            const query =
                input.value.trim();


            if (!query) {
                return;
            }


            timeout =
                setTimeout(
                    () => performSearch(query),
                    450
                );

        }
    );


    input.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                const query =
                    input.value.trim();


                if (query) {
                    performSearch(query);
                }

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.ctrlKey &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                input.focus();

            }

        }
    );

}


async function performSearch(query) {

    try {

        const response =
            await apiRequest(
                `/search?q=${encodeURIComponent(query)}`
            );


        const results =
            normalizeSearchResults(
                response
            );


        showAppPage("search");

        renderSearchResults(
            results,
            query
        );

    } catch (error) {

        showToast(
            "Search failed.",
            "error"
        );

    }

}


function normalizeSearchResults(response) {

    if (Array.isArray(response)) {
        return response;
    }

    if (Array.isArray(response?.results)) {
        return response.results;
    }

    if (Array.isArray(response?.data)) {
        return response.data;
    }

    return [];

}


function renderSearchResults(
    results,
    query
) {

    const container =
        document.getElementById(
            "searchResultsContainer"
        );


    const title =
        document.getElementById(
            "searchPageTitle"
        );


    if (title) {

        title.textContent =
            `Search Results for "${query}"`;

    }


    if (!container) return;


    if (!results.length) {

        container.innerHTML =
            emptyStateHTML(
                "⌕",
                "No results found.",
                "Try a different search term."
            );

        return;

    }


    container.innerHTML =
        results.map(result => `

            <article class="search-result-item">

                <span class="search-result-type">
                    ${escapeHTML(
                        result.type ||
                        result.category ||
                        "Result"
                    )}
                </span>

                <h3>
                    ${escapeHTML(
                        result.title ||
                        result.name ||
                        "Search Result"
                    )}
                </h3>

                <p>
                    ${escapeHTML(
                        result.description ||
                        result.subject_name ||
                        result.course_name ||
                        ""
                    )}
                </p>

            </article>

        `).join("");

}


/* =====================================================
   REFRESH BUTTONS
===================================================== */

function initializeRefreshButtons() {

    document
        .querySelectorAll(
            "[data-refresh-page]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                async () => {

                    await showAppPage(
                        button.dataset.refreshPage
                    );

                }
            );

        });


    const refresh =
        document.getElementById(
            "headerRefreshBtn"
        );


    if (refresh) {

        refresh.addEventListener(
            "click",
            async () => {

                await showAppPage(
                    state.currentPage
                );

                showToast(
                    "Data refreshed.",
                    "success"
                );

            }
        );

    }

}


/* =====================================================
   MOBILE SIDEBAR
===================================================== */

function initializeMobileSidebar() {

    const menuButton =
        document.getElementById(
            "mobileMenuBtn"
        );


    const overlay =
        document.getElementById(
            "sidebarOverlay"
        );


    if (menuButton) {

        menuButton.addEventListener(
            "click",
            openMobileSidebar
        );

    }


    if (overlay) {

        overlay.addEventListener(
            "click",
            closeMobileSidebar
        );

    }

}


function openMobileSidebar() {

    document
        .getElementById("sidebar")
        ?.classList.add("open");


    document
        .getElementById("sidebarOverlay")
        ?.classList.add("active");

}


function closeMobileSidebar() {

    document
        .getElementById("sidebar")
        ?.classList.remove("open");


    document
        .getElementById("sidebarOverlay")
        ?.classList.remove("active");

}


/* =====================================================
   LANDING PREVIEW
===================================================== */

function updateLandingPreview() {

    setText(
        "landingCourseCount",
        state.courses.length
    );


    setText(
        "landingResourceCount",
        state.resources.length
    );


    setText(
        "landingTaskCount",
        state.tasks.length
    );


    setText(
        "landingExamCount",
        state.exams.length
    );


    const completed =
        state.tasks.filter(
            isTaskCompleted
        ).length;


    const progress =
        calculateProgress(
            completed,
            state.tasks.length
        );


    setText(
        "landingProgress",
        `${progress}%`
    );


    setWidth(
        "landingProgressBar",
        progress
    );

}


/* =====================================================
   RESOURCE COUNT
===================================================== */

function updateDashboardResourceCount() {

    setText(
        "dashboardResourcesCount",
        state.resources.length
    );

}


/* =====================================================
   HELPERS
===================================================== */

function setText(
    id,
    value
) {

    const element =
        document.getElementById(id);


    if (element) {

        element.textContent =
            value;

    }

}


function setWidth(
    id,
    percentage
) {

    const element =
        document.getElementById(id);


    if (element) {

        element.style.width =
            `${Math.max(
                0,
                Math.min(
                    100,
                    Number(percentage) || 0
                )
            )}%`;

    }

}


function loadingHTML(message) {

    return `

        <div class="loading-state">

            ${escapeHTML(message)}

        </div>

    `;

}


function emptyStateHTML(
    icon,
    title,
    message
) {

    return `

        <div class="empty-state">

            <div class="empty-icon">
                ${icon}
            </div>

            <strong>
                ${escapeHTML(title)}
            </strong>

            <p>
                ${escapeHTML(message)}
            </p>

        </div>

    `;

}


function errorStateHTML(
    title,
    message
) {

    return `

        <div class="empty-state">

            <div class="empty-icon">
                !
            </div>

            <strong>
                ${escapeHTML(title)}
            </strong>

            <p>
                ${escapeHTML(message)}
            </p>

        </div>

    `;

}


/* =====================================================
   TOAST
===================================================== */
function setFormMessage(element, message, type = "") {

    if (!element) return;

    element.textContent = message;

}

function showToast(
    message,
    type = "info"
) {

    const container =
        document.getElementById(
            "toastContainer"
        );


    if (!container) return;


    const toast =
        document.createElement("div");


    toast.className =
        `toast ${type}`;


    toast.textContent =
        message;


    container.appendChild(
        toast
    );


    setTimeout(
        () => {

            toast.remove();

        },
        3500
    );

}


/* =====================================================
   FORMAT FILE
===================================================== */

function formatFileSize(bytes) {

    const number =
        Number(bytes);


    if (!number || number <= 0) {
        return "";
    }


    const units = [
        "Bytes",
        "KB",
        "MB",
        "GB"
    ];


    const index =
        Math.floor(
            Math.log(number) /
            Math.log(1024)
        );


    const safeIndex =
        Math.min(
            index,
            units.length - 1
        );


    return (
        number /
        Math.pow(
            1024,
            safeIndex
        )
    ).toFixed(
        safeIndex === 0 ? 0 : 1
    ) +
    " " +
    units[safeIndex];

}


function getFileExtension(
    filename
) {

    if (!filename) return "";

    const parts =
        String(filename)
            .split(".");


    if (parts.length < 2) {
        return "";
    }


    return parts.pop()
        .toUpperCase();

}


function getFileIcon(type) {

    const value =
        String(type)
            .toLowerCase();


    if (
        value.includes("pdf")
    ) {
        return "📕";
    }


    if (
        value.includes("doc")
    ) {
        return "📘";
    }


    if (
        value.includes("xls")
    ) {
        return "📗";
    }


    if (
        value.includes("ppt")
    ) {
        return "📙";
    }


    if (
        value.includes("image") ||
        value.includes("png") ||
        value.includes("jpg")
    ) {
        return "🖼️";
    }


    if (
        value.includes("zip")
    ) {
        return "🗜️";
    }


    return "📄";

}


/* =====================================================
   DATE
===================================================== */

function formatDate(dateValue) {

    if (!dateValue) {
        return "No date";
    }


    const date =
        new Date(dateValue);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return String(
            dateValue
        );

    }


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* =====================================================
   SECURITY HELPERS
===================================================== */

function escapeHTML(value) {

    return String(
        value ?? ""
    )
        .replaceAll(
            "&",
            "&amp;"
        )
        .replaceAll(
            "<",
            "&lt;"
        )
        .replaceAll(
            ">",
            "&gt;"
        )
        .replaceAll(
            '"',
            "&quot;"
        )
        .replaceAll(
            "'",
            "&#039;"
        );

}


function escapeJS(value) {

    return String(
        value ?? ""
    )
        .replaceAll(
            "\\",
            "\\\\"
        )
        .replaceAll(
            "'",
            "\\'"
        )
        .replaceAll(
            "\n",
            "\\n"
        )
        .replaceAll(
            "\r",
            "\\r"
        );

}


/* =====================================================
   AUTO THEME CHANGE
===================================================== */

if (
    window.matchMedia
) {

    const media =
        window.matchMedia(
            "(prefers-color-scheme: dark)"
        );


    media.addEventListener(
        "change",
        () => {

            if (
                state.settings.theme ===
                "auto"
            ) {

                applySettings();

            }

        }
    );

}


/* =====================================================
   EXPOSE REQUIRED FUNCTIONS
===================================================== */

window.toggleStudyTask =
    toggleStudyTask;

window.deleteStudyTask =
    deleteStudyTask;

window.editExam =
    editExam;

window.deleteExam = function (id) {

    const examIndex =
        state.exams.findIndex(
            exam =>
                Number(exam.id) ===
                Number(id)
        );

    if (examIndex === -1) {

        showToast(
            "Exam not found.",
            "error"
        );

        return;
    }

    const confirmed =
        confirm(
            "Are you sure you want to delete this exam?"
        );

    if (!confirmed) {
        return;
    }

    state.exams.splice(
        examIndex,
        1
    );

    savePersonalStudyData();

    renderExams();

    renderDashboardExams();

    updateStudyCenterStats();

    updateDashboardUI();

    showToast(
        "Exam deleted successfully.",
        "success"
    );
};
/* =====================================================
   REGISTER → CREATE ACCOUNT
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const registerForm =
            document.getElementById("registerForm");

        if (!registerForm) {
            return;
        }

        registerForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();

                const usernameInput =
                    document.getElementById(
                        "registerUsername"
                    );

                const passwordInput =
                    document.getElementById(
                        "registerPassword"
                    );

                const confirmInput =
                    document.getElementById(
                        "registerPasswordConfirm"
                    );

                const message =
                    document.getElementById(
                        "registerMessage"
                    );

                const username =
                    usernameInput
                        ? usernameInput.value.trim()
                        : "";

                const password =
                    passwordInput
                        ? passwordInput.value
                        : "";

                const confirmPassword =
                    confirmInput
                        ? confirmInput.value
                        : "";

                if (!username || !password) {

                    if (message) {
                        message.textContent =
                            "Please enter username and password.";
                    }

                    return;
                }

                if (password !== confirmPassword) {

                    if (message) {
                        message.textContent =
                            "Passwords do not match.";
                    }

                    return;
                }

                try {

                    const response =
                        await fetch(
                            `${API_BASE}/auth/register`,
                            {
                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body: JSON.stringify({
                                    username,
                                    password
                                })
                            }
                        );

                    const data =
                        await response.json();

                    if (
                        !response.ok ||
                        !data.success
                    ) {

                        if (message) {
                            message.textContent =
                                data.message ||
                                "Account creation failed.";
                        }

                        return;
                    }

                    if (message) {
                        message.textContent =
                            "Account created successfully. Please login.";
                    }

                    registerForm.reset();

                    setTimeout(
                        function () {

                            showLoginForm();

                            const loginUsername =
                                document.getElementById(
                                    "loginUsername"
                                );

                            if (loginUsername) {
                                loginUsername.value =
                                    username;
                            }

                        },
                        800
                    );

                } catch (error) {

                    console.error(
                        "Register error:",
                        error
                    );

                    if (message) {
                        message.textContent =
                            "Unable to connect to the server.";
                    }

                }

            }
        );

    }
);
/* =====================================================
   USER-SPECIFIC MY STUDY STORAGE
===================================================== */

function getCurrentUserStudyKey() {

    const savedUser =
        localStorage.getItem("dsrp_auth_user");

    if (!savedUser) {
        return "dsrp_personal_my_study_guest";
    }

    try {

        const user =
            JSON.parse(savedUser);

        const userId =
            user.id || user.username;

        return `dsrp_personal_my_study_user_${userId}`;

    } catch (error) {

        console.error(
            "User data error:",
            error
        );

        return "dsrp_personal_my_study_guest";
    }
}


function getPersonalStudyData() {

    try {

        const key =
            getCurrentUserStudyKey();

        const saved =
            localStorage.getItem(key);

        if (!saved) {

            return {
                tasks: [],
                exams: []
            };

        }

        const data =
            JSON.parse(saved);

        return {

            tasks:
                Array.isArray(data.tasks)
                    ? data.tasks
                    : [],

            exams:
                Array.isArray(data.exams)
                    ? data.exams
                    : []

        };

    } catch (error) {

        console.error(
            "Personal Study data error:",
            error
        );

        return {
            tasks: [],
            exams: []
        };
    }
}


function savePersonalStudyData() {

    const key =
        getCurrentUserStudyKey();

    localStorage.setItem(
        key,
        JSON.stringify({

            tasks: state.tasks,

            exams: state.exams

        })
    );
}
