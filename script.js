(() => {
  "use strict";

  const LOGIN_KEY = "icbt-sis-concept-logged-in";
  const ROUTE_KEY = "icbt-sis-concept-route";
  const MOBILE_NAV_QUERY = "(max-width: 920px)";
  const STUDENT_NAME = "Vineth Samarasinghe";
  const STUDENT_INITIALS = "VS";

  const student = {
    preferredName: "Vineth",
    displayName: STUDENT_NAME,
    initials: STUDENT_INITIALS,
    fullName: STUDENT_NAME,
    firstName: "Vineth",
    lastName: "Samarasinghe",
    initialsName: "V. Samarasinghe",
    certificateName: STUDENT_NAME,
    registrationNumber: "CL/OTHMFL3/24/001",
    awardingBody: "OTHM",
    centre: "ICBT Campus Colombo",
    programme: "OTHM Level 3 Foundation Diploma for Higher Education Studies",
    batch: "24",
    title: "Mr",
    gender: "Male",
    dateOfBirth: "2004-01-15",
    nicOrPassport: "200400000000",
    mobileNumber: "(+94) 070 000 0000",
    homeNumber: "(+94) 011 000 0000",
    email: "vineth.samarasinghe@example.com",
    universityNumber: "Pending allocation"
  };

  const paymentData = {
    courseFee: "LKR 180,000.00",
    amountPaid: "LKR 150,000.00",
    outstanding: "LKR 30,000.00",
    universityFee: "GBP 180.00",
    paidUniversityFee: "GBP 180.00",
    universityOutstanding: "GBP 0.00",
    progress: 83,
    duePayments: [
      {
        dueDate: "2026-08-25",
        description: "Course fee instalment",
        amount: "LKR 30,000.00"
      }
    ],
    penalties: [
      {
        name: "Late payment penalty",
        addedDate: "2026-03-25",
        extraPenaltyDate: "2026-04-25",
        amount: "LKR 2,000.00"
      },
      {
        name: "Late payment penalty",
        addedDate: "2026-04-25",
        extraPenaltyDate: "2026-05-25",
        amount: "LKR 2,000.00"
      },
      {
        name: "Late payment penalty",
        addedDate: "2026-05-25",
        extraPenaltyDate: "2026-06-25",
        amount: "LKR 2,000.00"
      }
    ],
    history: [
      {
        date: "2026-07-18",
        title: "Course fee payment received",
        detail: "Receipt confirmed by finance office",
        amount: "LKR 50,000.00"
      },
      {
        date: "2026-06-12",
        title: "University fee settled",
        detail: "International awarding body payment recorded",
        amount: "GBP 180.00"
      },
      {
        date: "2026-05-08",
        title: "Part payment accepted",
        detail: "Instalment added to student ledger",
        amount: "LKR 45,000.00"
      }
    ]
  };

  const dashboardData = {
    summary: [
      {
        title: "Next class",
        value: "Mon, 09:00",
        meta: "Academic English - Room 4B",
        icon: "calendar"
      },
      {
        title: "Outstanding payment",
        value: paymentData.outstanding,
        meta: "Due by 25 Aug 2026",
        icon: "creditCard"
      }
    ],
    attendance: {
      attended: 18,
      total: 25
    },
    schedule: [
      {
        month: "Aug",
        day: "03",
        time: "09:00 - 11:30",
        module: "Academic English and Study Skills",
        lecturer: "Ms. N. Fernando",
        room: "Colombo A-204"
      },
      {
        month: "Aug",
        day: "05",
        time: "13:00 - 15:00",
        module: "Foundation Mathematics",
        lecturer: "Mr. R. Wijesinghe",
        room: "Online classroom"
      },
      {
        month: "Aug",
        day: "07",
        time: "10:30 - 12:30",
        module: "Business Environment",
        lecturer: "Dr. S. Jayawardena",
        room: "Colombo B-118"
      }
    ]
  };

  const notifications = [
    {
      title: "Class schedule updated",
      detail: "Foundation Mathematics moved to online delivery.",
      time: "15 min ago"
    },
    {
      title: "Payment reminder",
      detail: "Next course fee instalment is due on 25 Aug 2026.",
      time: "2 hours ago"
    },
    {
      title: "New material",
      detail: "Business Environment week 4 slides are available.",
      time: "Yesterday"
    }
  ];

  const navGroups = [
    {
      id: "student-profile",
      title: "Student Profile",
      icon: "user",
      children: [{ id: "profile", title: "View Profile Details" }]
    },
    {
      id: "student-payment",
      title: "Student Payment",
      icon: "creditCard",
      children: [
        { id: "make-payments", title: "Make Payments" },
        { id: "payment-status", title: "View Payment Status" },
        { id: "upload-payment-receipts", title: "Upload Payment Receipts" }
      ]
    },
    {
      id: "library-books",
      title: "Library Books",
      icon: "book",
      children: [
        { id: "reserve-library-books", title: "Reserve Library Books" },
        { id: "manage-reserved-book", title: "Manage Reserved Book" }
      ]
    },
    {
      id: "graduation",
      title: "Graduation",
      icon: "graduation",
      children: [
        { id: "graduation-schedule", title: "Graduation Schedule" },
        { id: "register-for-graduation", title: "Register for Graduation" },
        { id: "graduation-photos", title: "Graduation Photos" },
        { id: "registration-summary", title: "Registration Summary" }
      ]
    },
    {
      id: "memberships",
      title: "Memberships",
      icon: "idCard",
      children: [
        { id: "library-membership", title: "Library Membership" },
        { id: "recreation-membership", title: "Recreation Membership" }
      ]
    },
    {
      id: "exams",
      title: "Exams",
      icon: "clipboard",
      children: [
        { id: "exam-schedules", title: "Exam Schedules" },
        { id: "exam-submissions", title: "Exam Submissions" },
        { id: "exam-admission", title: "Exam Admission" }
      ]
    },
    {
      id: "assignments",
      title: "Assignments",
      icon: "fileCheck",
      children: [
        { id: "assignment-schedules", title: "Assignment Schedules" },
        { id: "assignment-submissions", title: "Assignment Submissions" },
        { id: "assignment-feedback", title: "Assignment Feedback" },
        { id: "add-mitigation-request", title: "Add Mitigation Request" },
        { id: "view-mitigation-request", title: "View Mitigation Request" }
      ]
    },
    {
      id: "class-schedules",
      title: "Class Schedules",
      icon: "calendar",
      badge: "New",
      children: [{ id: "view-class-details", title: "View Class Details" }]
    },
    {
      id: "results",
      title: "Results",
      icon: "results",
      children: [
        { id: "assignment-results", title: "Assignment Results" },
        { id: "exam-results", title: "Exam Results" },
        { id: "final-results", title: "Final Results" }
      ]
    },
    { id: "course-modules", title: "Course Modules", icon: "layers" },
    { id: "course-materials", title: "Course Materials", icon: "folder" },
    { id: "penalty-other-payment", title: "Penalty / Other Payment", icon: "alert" },
    { id: "course-guidelines", title: "Course Guidelines", icon: "bookmark" },
    { id: "letters", title: "Letters", icon: "mail" },
    { id: "notice-board", title: "Notice Board", icon: "megaphone" },
    { id: "message", title: "Message", icon: "message" },
    { id: "call-center", title: "Call Center", icon: "phone" },
    { id: "lecture-evaluation", title: "Lecture Evaluation", icon: "star" },
    { id: "vacancies", title: "Vacancies", icon: "briefcase" }
  ];

  const placeholderMessages = {
    "make-payments": {
      message: "Available payment options will appear here when a live payment gateway is connected.",
      cardTitle: "Payment overview",
      cardText: "This concept keeps payments in demonstration mode. Use Payment Status to review balances and mock actions.",
      actionRoute: "payment-status",
      actionLabel: "View payment status"
    },
    "upload-payment-receipts": {
      message: "No payment receipt uploads are waiting for review.",
      cardTitle: "Receipt upload",
      cardText: "In a production SIS, students would upload receipt images or PDFs here for finance-office verification."
    },
    "reserve-library-books": {
      message: "No library book reservations are currently available.",
      cardTitle: "Library access",
      cardText: "Search and reservation tools can be connected to the campus library catalogue."
    },
    "manage-reserved-book": {
      message: "You do not have reserved books to manage at this time.",
      cardTitle: "Reservation status",
      cardText: "Reserved titles, due dates and cancellation actions would be listed here."
    },
    "graduation-schedule": {
      message: "Graduation schedules have not been published for your programme yet.",
      cardTitle: "Graduation readiness",
      cardText: "Schedule information will include ceremony dates, venue details and required arrival times."
    },
    "register-for-graduation": {
      message: "Graduation registration is not currently open.",
      cardTitle: "Registration window",
      cardText: "Eligible students will see registration steps once the graduation office opens applications."
    },
    "graduation-photos": {
      message: "Graduation photo galleries are not available yet.",
      cardTitle: "Photo access",
      cardText: "Official ceremony photo links and download options can be shown here after the event."
    },
    "registration-summary": {
      message: "There is no graduation registration summary to display.",
      cardTitle: "Summary",
      cardText: "Submitted graduation registration details would be confirmed here."
    },
    "library-membership": {
      message: "Your library membership record is ready for campus verification.",
      cardTitle: "Membership detail",
      cardText: "Membership status, renewal dates and barcode information can appear in this section."
    },
    "recreation-membership": {
      message: "No recreation membership request is active.",
      cardTitle: "Campus recreation",
      cardText: "Facilities access, membership requests and approval status can be managed here."
    },
    "exam-schedules": {
      message: "Exam schedules for the current term are not published yet.",
      cardTitle: "Exam planning",
      cardText: "Confirmed dates, times, venues and instructions would be listed here."
    },
    "exam-submissions": {
      message: "No exam submissions are currently open.",
      cardTitle: "Submission status",
      cardText: "Open online exam submissions and closing times can be tracked here."
    },
    "exam-admission": {
      message: "Your exam admission card is not available yet.",
      cardTitle: "Admission card",
      cardText: "Admission status, exam rules and printable cards can be surfaced here."
    },
    "assignment-schedules": {
      message: "No assignment schedule changes have been posted.",
      cardTitle: "Upcoming coursework",
      cardText: "Assignment opening dates, due dates and module ownership can be displayed here."
    },
    "assignment-submissions": {
      message: "There are no open assignment submissions right now.",
      cardTitle: "Submission workspace",
      cardText: "When submissions are open, upload status and due times can be managed in this area."
    },
    "assignment-feedback": {
      message: "No new assignment feedback is available.",
      cardTitle: "Feedback timeline",
      cardText: "Marked scripts, tutor comments and improvement notes can be presented here."
    },
    "add-mitigation-request": {
      message: "Mitigation requests are not open for this module period.",
      cardTitle: "Request support",
      cardText: "A production form would collect the reason, module, evidence and preferred contact method."
    },
    "view-mitigation-request": {
      message: "You do not have active mitigation requests.",
      cardTitle: "Request history",
      cardText: "Submitted requests, supporting evidence and decision status can be reviewed here."
    },
    "view-class-details": {
      message: "Your next class details are included on the dashboard schedule.",
      cardTitle: "Class schedule",
      cardText: "A full timetable view can show module, lecturer, room and delivery mode filters.",
      actionRoute: "home",
      actionLabel: "Back to dashboard"
    },
    "assignment-results": {
      message: "No new assignment results have been released.",
      cardTitle: "Assessment record",
      cardText: "Published marks, grades and assessor feedback can be listed by module."
    },
    "exam-results": {
      message: "No exam results are available for release.",
      cardTitle: "Exam record",
      cardText: "Exam marks will appear after approval by the academic board."
    },
    "final-results": {
      message: "Final results are not ready for this programme cycle.",
      cardTitle: "Final award",
      cardText: "Overall grades and award status can be published here once confirmed."
    },
    "course-modules": {
      message: "Your active course modules will appear here.",
      cardTitle: "Current pathway",
      cardText: "Module credits, tutors and completion status can be presented as a structured study plan."
    },
    "course-materials": {
      message: "Your course materials will appear here.",
      cardTitle: "Learning resources",
      cardText: "Lecture slides, reading lists and downloads can be grouped by module and week."
    },
    "penalty-other-payment": {
      message: "No additional payments are required at this time.",
      cardTitle: "Other payments",
      cardText: "Penalties, library fines and special service payments can be handled in this section."
    },
    "course-guidelines": {
      message: "Course guidelines for your programme are being prepared.",
      cardTitle: "Student guidance",
      cardText: "Academic policies, handbooks and programme rules can be linked here."
    },
    "letters": {
      message: "No new letters are available.",
      cardTitle: "Official letters",
      cardText: "Student confirmation letters and request status can be managed here."
    },
    "notice-board": {
      message: "There are no new notices for your programme.",
      cardTitle: "Campus notices",
      cardText: "Programme notices, deadlines and campus updates can be displayed here."
    },
    "message": {
      message: "Your inbox has no unread messages.",
      cardTitle: "Student messages",
      cardText: "Administrative and academic messages can be organised by sender and category."
    },
    "call-center": {
      message: "No open support tickets are assigned to your profile.",
      cardTitle: "Support request",
      cardText: "Call center conversations, ticket references and service updates can be tracked here."
    },
    "lecture-evaluation": {
      message: "There are no lecture evaluations open right now.",
      cardTitle: "Evaluation window",
      cardText: "Module and lecturer feedback forms can be shown here during evaluation periods."
    },
    "vacancies": {
      message: "There are no active vacancies at this time.",
      cardTitle: "Career opportunities",
      cardText: "Internships, graduate roles and partner vacancies can be curated here for students."
    }
  };

  const iconPaths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z"></path>',
    user: '<path d="M20 21a8 8 0 0 0-16 0"></path><circle cx="12" cy="8" r="4"></circle>',
    creditCard: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 10h18"></path><path d="M7 15h4"></path>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5Z"></path>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5Z"></path><path d="M6 12v5c3.6 2 8.4 2 12 0v-5"></path>',
    idCard: '<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M7 16c.7-1.3 3.3-1.3 4 0"></path><path d="M14 9h4M14 13h4M14 17h3"></path>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"></rect><path d="M9 4a3 3 0 0 1 6 0"></path><path d="M9 9h6M9 13h6M9 17h4"></path>',
    fileCheck: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path><path d="M14 2v6h6"></path><path d="m9 15 2 2 4-5"></path>',
    calendar: '<rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M8 2v4M16 2v4M3 10h18"></path>',
    results: '<path d="M4 19V5"></path><path d="M4 19h17"></path><path d="m7 15 4-4 3 3 5-7"></path>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"></path><path d="m3 12 9 5 9-5"></path><path d="m3 17 9 5 9-5"></path>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"></path>',
    alert: '<path d="m12 3 10 18H2L12 3Z"></path><path d="M12 9v5M12 18h.01"></path>',
    bookmark: '<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"></path>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path>',
    megaphone: '<path d="m3 11 18-7v16L3 13v-2Z"></path><path d="M7 14v4a2 2 0 0 0 2 2h1"></path>',
    message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"></path>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z"></path>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z"></path>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"></path><path d="M3 12h18"></path>',
    chevronDown: '<path d="m6 9 6 6 6-6"></path>',
    close: '<path d="M18 6 6 18M6 6l12 12"></path>',
    check: '<path d="m20 6-11 11-5-5"></path>',
    info: '<circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4M12 8h.01"></path>',
    upload: '<path d="M12 16V4"></path><path d="m7 9 5-5 5 5"></path><path d="M20 16v4H4v-4"></path>',
    edit: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"></path>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="8.5" cy="9" r="1.5"></circle><path d="m21 15-5-5L5 20"></path>',
    download: '<path d="M12 4v12"></path><path d="m7 11 5 5 5-5"></path><path d="M20 20H4"></path>',
    clock: '<circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path>',
    mapPin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle>',
    printer: '<path d="M6 9V3h12v6"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 14h12v8H6z"></path>',
    wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2"></path><path d="M16 12h6v5h-6a2.5 2.5 0 0 1 0-5Z"></path>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path><path d="M14 2v6h6"></path>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>'
  };

  const state = {
    theme: "light",
    currentRoute: "home",
    openGroupId: "student-profile",
    drawerOpen: false,
    lastFocused: null,
    toastId: 0
  };

  const els = {};
  let routeMap = new Map();

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    cacheElements();
    syncStudentIdentity();
    routeMap = createRouteMap();
    bindEvents();
    initTheme();
    renderNotifications();

    if (sessionStorage.getItem(LOGIN_KEY) === "true") {
      showApp(sessionStorage.getItem(ROUTE_KEY) || "home");
    } else {
      showLogin();
    }
  }

  function cacheElements() {
    els.skipLink = document.querySelector(".skip-link");
    els.loginScreen = document.getElementById("loginScreen");
    els.loginForm = document.getElementById("loginForm");
    els.username = document.getElementById("username");
    els.password = document.getElementById("password");
    els.passwordToggle = document.getElementById("passwordToggle");
    els.loginButton = document.getElementById("loginButton");
    els.payHereBtn = document.getElementById("payHereBtn");
    els.forgotPasswordBtn = document.getElementById("forgotPasswordBtn");
    els.loginThemeToggle = document.getElementById("loginThemeToggle");
    els.headerThemeToggle = document.getElementById("headerThemeToggle");
    els.appShell = document.getElementById("appShell");
    els.menuToggle = document.getElementById("menuToggle");
    els.closeDrawer = document.getElementById("closeDrawer");
    els.drawerOverlay = document.getElementById("drawerOverlay");
    els.sidebar = document.getElementById("sidebar");
    els.sidebarNav = document.getElementById("sidebarNav");
    els.mainContent = document.getElementById("mainContent");
    els.breadcrumb = document.getElementById("breadcrumb");
    els.pageTitle = document.getElementById("pageTitle");
    els.pageKicker = document.getElementById("pageKicker");
    els.pageOutlet = document.getElementById("pageOutlet");
    els.logoutBtn = document.getElementById("logoutBtn");
    els.notificationToggle = document.getElementById("notificationToggle");
    els.notificationDropdown = document.getElementById("notificationDropdown");
    els.studentChip = document.getElementById("studentChip");
    els.studentAvatar = document.getElementById("studentAvatar");
    els.studentName = document.getElementById("studentName");
    els.modalRoot = document.getElementById("modalRoot");
    els.toastContainer = document.getElementById("toastContainer");
  }

  function syncStudentIdentity() {
    els.studentAvatar.textContent = student.initials;
    els.studentName.textContent = student.displayName;
    els.studentChip.setAttribute("aria-label", `Open ${student.displayName} student profile`);
  }

  function bindEvents() {
    els.loginForm.addEventListener("submit", handleLogin);
    els.passwordToggle.addEventListener("click", togglePasswordVisibility);
    els.payHereBtn.addEventListener("click", openPayHereModal);
    els.forgotPasswordBtn.addEventListener("click", openForgotPasswordModal);
    els.loginThemeToggle.addEventListener("click", toggleTheme);
    els.headerThemeToggle.addEventListener("click", toggleTheme);
    els.logoutBtn.addEventListener("click", logout);
    els.menuToggle.addEventListener("click", openDrawer);
    els.closeDrawer.addEventListener("click", closeDrawer);
    els.drawerOverlay.addEventListener("click", closeDrawer);
    els.sidebarNav.addEventListener("click", handleSidebarClick);
    els.pageOutlet.addEventListener("click", handlePageClick);
    els.notificationToggle.addEventListener("click", toggleNotifications);

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleGlobalKeydown);
    window.addEventListener("resize", handleResize);
  }

  function createRouteMap() {
    const map = new Map();
    navGroups.forEach((group) => {
      if (group.children) {
        group.children.forEach((child) => {
          map.set(child.id, {
            route: child.id,
            title: child.title,
            groupId: group.id,
            groupTitle: group.title,
            icon: group.icon
          });
        });
      } else {
        map.set(group.id, {
          route: group.id,
          title: group.title,
          groupId: null,
          groupTitle: null,
          icon: group.icon
        });
      }
    });
    map.set("home", {
      route: "home",
      title: "Welcome",
      groupId: null,
      groupTitle: null,
      icon: "home"
    });
    return map;
  }

  function handleLogin(event) {
    event.preventDefault();
    setLoginLoading(true);
    window.setTimeout(() => {
      sessionStorage.setItem(LOGIN_KEY, "true");
      setLoginLoading(false);
      showApp("home");
      showToast("Welcome back", "You are now viewing the SIS concept dashboard.", "success");
    }, 560);
  }

  function setLoginLoading(isLoading) {
    els.loginButton.disabled = isLoading;
    els.loginButton.classList.toggle("is-loading", isLoading);
    els.loginButton.setAttribute("aria-busy", String(isLoading));
    els.loginButton.querySelector(".button-label").textContent = isLoading ? "Signing in" : "Login";
  }

  function initTheme() {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    state.theme = current;
    syncThemeToggleUI();
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      localStorage.setItem("icbtSisTheme", state.theme);
    } catch (err) {
      /* localStorage unavailable; theme still applies for this session */
    }
    syncThemeToggleUI();
  }

  function syncThemeToggleUI() {
    const isDark = state.theme === "dark";
    const label = isDark ? "Switch to light mode" : "Switch to dark mode";
    [els.loginThemeToggle, els.headerThemeToggle].forEach((button) => {
      if (!button) return;
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", label);
      button.setAttribute("data-tooltip", isDark ? "Light mode" : "Dark mode");
    });
  }

  function togglePasswordVisibility() {
    const isPassword = els.password.type === "password";
    const label = isPassword ? "Hide password" : "Show password";
    els.password.type = isPassword ? "text" : "password";
    els.passwordToggle.setAttribute("aria-label", label);
    els.passwordToggle.setAttribute("data-tooltip", label);
    els.password.focus();
  }

  function showLogin() {
    els.loginScreen.hidden = false;
    els.appShell.hidden = true;
    els.skipLink.setAttribute("href", "#loginForm");
    closeDrawer();
    closeNotifications();
    closeModal(false);
    window.setTimeout(() => els.username.focus(), 60);
  }

  function showApp(route) {
    els.loginScreen.hidden = true;
    els.appShell.hidden = false;
    els.skipLink.setAttribute("href", "#mainContent");
    renderNav();
    navigate(routeMap.has(route) ? route : "home", { focus: false });
  }

  function logout() {
    sessionStorage.removeItem(LOGIN_KEY);
    sessionStorage.removeItem(ROUTE_KEY);
    els.loginForm.reset();
    showLogin();
    showToast("Signed out", "Your mock SIS session has ended.", "success");
  }

  function renderNav() {
    els.sidebarNav.innerHTML = navGroups.map(renderNavGroup).join("");
  }

  function renderNavGroup(group) {
    if (!group.children) {
      const isActive = state.currentRoute === group.id;
      return `
        <div class="nav-section">
          <button
            type="button"
            class="nav-direct-button"
            data-route="${escapeHtml(group.id)}"
            ${isActive ? 'aria-current="page"' : ""}
          >
            <span class="nav-icon">${icon(group.icon)}</span>
            <span class="nav-label">${escapeHtml(group.title)}</span>
          </button>
        </div>
      `;
    }

    const isOpen = state.openGroupId === group.id;
    const childHtml = group.children
      .map((child) => {
        const isActive = state.currentRoute === child.id;
        return `
          <button
            type="button"
            class="nav-link"
            data-route="${escapeHtml(child.id)}"
            ${isActive ? 'aria-current="page"' : ""}
          >
            <span class="nav-label">${escapeHtml(child.title)}</span>
          </button>
        `;
      })
      .join("");

    return `
      <section class="nav-section">
        <button
          type="button"
          class="nav-group-button"
          data-group="${escapeHtml(group.id)}"
          aria-expanded="${isOpen ? "true" : "false"}"
          aria-controls="nav-panel-${escapeHtml(group.id)}"
        >
          <span class="nav-icon">${icon(group.icon)}</span>
          <span class="nav-label">${escapeHtml(group.title)}</span>
          ${group.badge ? `<span class="nav-badge badge">${escapeHtml(group.badge)}</span>` : ""}
          ${icon("chevronDown", "nav-chevron")}
        </button>
        <div
          id="nav-panel-${escapeHtml(group.id)}"
          class="nav-children${isOpen ? " is-open" : ""}"
          aria-hidden="${isOpen ? "false" : "true"}"
          ${isOpen ? "" : "inert"}
        >
          <div class="nav-children-inner">${childHtml}</div>
        </div>
      </section>
    `;
  }

  function handleSidebarClick(event) {
    const groupButton = event.target.closest("[data-group]");
    if (groupButton) {
      const groupId = groupButton.dataset.group;
      state.openGroupId = state.openGroupId === groupId ? "" : groupId;
      updateAccordionState();
      return;
    }

    const routeButton = event.target.closest("[data-route]");
    if (routeButton) {
      navigate(routeButton.dataset.route, { focus: true });
    }
  }

  function updateAccordionState() {
    els.sidebarNav.querySelectorAll("[data-group]").forEach((button) => {
      const isOpen = button.dataset.group === state.openGroupId;
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      button.setAttribute("aria-expanded", String(isOpen));

      if (panel) {
        panel.classList.toggle("is-open", isOpen);
        panel.setAttribute("aria-hidden", String(!isOpen));
        panel.toggleAttribute("inert", !isOpen);
      }
    });
  }

  function handlePageClick(event) {
    const routeButton = event.target.closest("[data-route]");
    if (routeButton) {
      navigate(routeButton.dataset.route, { focus: true });
      return;
    }

    const paymentButton = event.target.closest("[data-payment-action]");
    if (paymentButton) {
      handlePaymentAction(paymentButton);
      return;
    }

    if (event.target.closest("#editProfileBtn")) {
      openEditProfileModal();
      return;
    }

    if (event.target.closest("#uploadPhotoBtn")) {
      showToast("Photo upload", "This front-end demonstration does not upload files.", "info");
    }
  }

  function handleDocumentClick(event) {
    const routeButton = event.target.closest("[data-route]");
    if (routeButton && !routeButton.closest("#sidebarNav") && !routeButton.closest("#pageOutlet")) {
      navigate(routeButton.dataset.route, { focus: true });
    }

    const footerButton = event.target.closest("[data-footer-action]");
    if (footerButton) {
      openFooterModal(footerButton.dataset.footerAction);
    }

    if (!event.target.closest(".notification-wrap")) {
      closeNotifications();
    }
  }

  function navigate(route, options = {}) {
    if (!routeMap.has(route)) {
      route = "home";
    }

    state.currentRoute = route;
    const meta = routeMap.get(route);
    state.openGroupId = meta.groupId || "";
    sessionStorage.setItem(ROUTE_KEY, route);
    renderNav();
    renderPage(route);
    updateHeaderNav();
    closeNotifications();
    if (isMobileNav()) {
      closeDrawer();
    }
    if (options.focus) {
      window.setTimeout(() => els.mainContent.focus(), 30);
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function renderPage(route) {
    const meta = routeMap.get(route);
    const pageTitle = getPageTitle(route, meta);
    els.pageTitle.textContent = pageTitle;
    els.pageKicker.textContent = route === "home" ? "Dashboard" : meta.groupTitle || "Student portal";
    renderBreadcrumb(route, meta, pageTitle);

    if (route === "home") {
      els.pageOutlet.innerHTML = renderHome();
      return;
    }

    if (route === "profile") {
      els.pageOutlet.innerHTML = renderProfile();
      return;
    }

    if (route === "payment-status") {
      els.pageOutlet.innerHTML = renderPaymentStatus();
      return;
    }

    els.pageOutlet.innerHTML = renderPlaceholder(route, meta);
  }

  function getPageTitle(route, meta) {
    if (route === "profile") {
      return "Student Profile";
    }
    if (route === "payment-status") {
      return "Payment Status";
    }
    return meta.title;
  }

  function renderBreadcrumb(route, meta, pageTitle) {
    if (route === "home") {
      els.breadcrumb.innerHTML = `
        <ol>
          <li aria-current="page">Home</li>
        </ol>
      `;
      return;
    }

    const parent = meta.groupTitle ? `<li>${escapeHtml(meta.groupTitle)}</li>` : "";
    els.breadcrumb.innerHTML = `
      <ol>
        <li><button type="button" data-route="home">Home</button></li>
        ${parent}
        <li aria-current="page">${escapeHtml(pageTitle)}</li>
      </ol>
    `;
  }

  function updateHeaderNav() {
    document.querySelectorAll('.header-actions [data-route="home"]').forEach((button) => {
      const route = button.dataset.route;
      const active = state.currentRoute === route;
      if (active) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }

  function renderHome() {
    const attendancePercent = Math.round(
      (dashboardData.attendance.attended / dashboardData.attendance.total) * 100
    );
    const remainingClasses = dashboardData.attendance.total - dashboardData.attendance.attended;

    return `
      <div class="dashboard-grid">
        <section class="welcome-panel academic-workspace" aria-labelledby="dashboardWelcome">
          <p class="eyebrow">Welcome back, ${escapeHtml(student.preferredName)}</p>
          <h2 id="dashboardWelcome">Academic Workspace</h2>
          <div class="welcome-meta">
            <span class="status-pill">Batch ${escapeHtml(student.batch)}</span>
            <span class="status-pill">${escapeHtml(student.registrationNumber)}</span>
          </div>
        </section>

        <section class="summary-grid" aria-label="Student summary">
          ${dashboardData.summary.map(renderSummaryCard).join("")}
        </section>

        <div class="dashboard-columns">
          <section class="panel" aria-labelledby="scheduleTitle">
            <div class="section-title">
              <div>
                <h2 id="scheduleTitle">Upcoming Schedule</h2>
                <p>Your next academic sessions for the coming week.</p>
              </div>
              <button type="button" class="soft-button" data-route="view-class-details">
                ${icon("calendar")} View all
              </button>
            </div>
            <ul class="schedule-list">
              ${dashboardData.schedule.map(renderScheduleItem).join("")}
            </ul>
          </section>

          <section class="panel progress-panel" aria-labelledby="progressTitle">
            <div class="section-title">
              <div>
                <h2 id="progressTitle">Semester Progress</h2>
                <p>Class attendance for the current semester.</p>
              </div>
            </div>
            <div class="progress-meter">
              <div
                class="progress-ring progress-${attendancePercent}"
                role="img"
                aria-label="${attendancePercent} percent of classes attended"
              >
                ${attendancePercent}%
              </div>
              <p>
                ${dashboardData.attendance.attended} of ${dashboardData.attendance.total} classes attended.
                ${remainingClasses} classes remaining this semester.
              </p>
            </div>
            <div>
              <div class="progress-track" aria-hidden="true">
                <div class="progress-fill progress-${attendancePercent}"></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function renderSummaryCard(item) {
    return `
      <article class="summary-card card">
        <div class="summary-card-head">
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <strong>${escapeHtml(item.value)}</strong>
          </div>
          <span class="summary-icon">${icon(item.icon)}</span>
        </div>
        <p>${escapeHtml(item.meta)}</p>
      </article>
    `;
  }

  function renderScheduleItem(item) {
    return `
      <li class="schedule-item">
        <div class="date-tile" aria-hidden="true">
          <span>${escapeHtml(item.month)}</span>
          <strong>${escapeHtml(item.day)}</strong>
        </div>
        <div>
          <h3>${escapeHtml(item.module)}</h3>
          <p>${escapeHtml(item.lecturer)}</p>
          <div class="meta-row">
            <span class="inline-meta">${icon("clock")} ${escapeHtml(item.time)}</span>
            <span class="inline-meta">${icon("mapPin")} ${escapeHtml(item.room)}</span>
          </div>
        </div>
      </li>
    `;
  }

  function renderProfile() {
    const universityDetails = [
      ["Awarding Body", student.awardingBody],
      ["Awarding Body Logo", student.awardingBody],
      ["Registration Number", student.registrationNumber],
      ["University Number", student.universityNumber],
      ["Centre", student.centre],
      ["Programme", student.programme],
      ["Batch", student.batch]
    ];

    const personalDetails = [
      ["Title", student.title],
      ["First name", student.firstName],
      ["Last name", student.lastName],
      ["Full name", student.fullName],
      ["Name with initials", student.initialsName],
      ["Certificate name", student.certificateName],
      ["Gender", student.gender],
      ["Date of birth", student.dateOfBirth],
      ["NIC or passport", student.nicOrPassport],
      ["Mobile number", student.mobileNumber],
      ["Home number", student.homeNumber],
      ["Email", student.email]
    ];

    return `
      <div class="profile-layout">
        <section class="profile-summary" aria-labelledby="profileSummaryTitle">
          <div class="profile-portrait">
            <div
              class="profile-avatar"
              role="img"
              aria-label="${escapeHtml(student.displayName)} monogram avatar"
            >${escapeHtml(student.initials)}</div>
            <div class="profile-actions" aria-label="Profile actions">
              <button
                id="editProfileBtn"
                type="button"
                class="icon-button"
                data-tooltip="Edit profile"
                aria-label="Edit profile"
              >
                ${icon("edit")}
              </button>
              <button
                id="uploadPhotoBtn"
                type="button"
                class="icon-button tooltip-end"
                data-tooltip="Change photo"
                aria-label="Change photo"
              >
                ${icon("image")}
              </button>
            </div>
          </div>

          <div class="profile-main">
            <div class="profile-name-row">
              <div>
                <p class="eyebrow" id="profileSummaryTitle">Student record</p>
                <h2>${escapeHtml(student.displayName)}</h2>
                <p>${escapeHtml(student.registrationNumber)}</p>
              </div>
              <div class="profile-emblem">
                <img src="ICBT.png" alt="ICBT Campus emblem">
              </div>
            </div>
            <div class="profile-status-row">
              <span class="status-pill status-success">Active Student</span>
            </div>
            <div class="student-summary-grid">
              <div class="student-summary-item">
                <span>Programme</span>
                <strong>${escapeHtml(student.programme)}</strong>
              </div>
              <div class="student-summary-item">
                <span>Centre</span>
                <strong>${escapeHtml(student.centre)}</strong>
              </div>
            </div>
          </div>
        </section>

        <div class="detail-sections">
          <section class="details-panel" aria-labelledby="universityDetailsTitle">
            <h2 id="universityDetailsTitle">University Details</h2>
            ${renderDefinitionList(universityDetails)}
          </section>
          <section class="details-panel" aria-labelledby="personalDetailsTitle">
            <h2 id="personalDetailsTitle">Personal Details</h2>
            ${renderDefinitionList(personalDetails)}
          </section>
        </div>
      </div>
    `;
  }

  function renderDefinitionList(items) {
    return `
      <dl class="detail-grid">
        ${items
          .map(([term, value]) => `<dt>${escapeHtml(term)}</dt><dd>${escapeHtml(value)}</dd>`)
          .join("")}
      </dl>
    `;
  }

  function renderPaymentStatus() {
    const dueHeaders = ["Due Date", "Description", "Amount", "Action"];
    const dueRows = paymentData.duePayments.map((payment) => [
      escapeHtml(payment.dueDate),
      escapeHtml(payment.description),
      escapeHtml(payment.amount),
      paymentActionButton("Pay", payment.description, payment.amount)
    ]);

    const penaltyHeaders = ["Name", "Added Date", "Extra Penalty Date", "Amount", "Action"];
    const penaltyRows = paymentData.penalties.map((penalty) => [
      escapeHtml(penalty.name),
      escapeHtml(penalty.addedDate),
      escapeHtml(penalty.extraPenaltyDate),
      `<span class="penalty-amount">${escapeHtml(penalty.amount)}</span>`,
      paymentActionButton("Pay", penalty.name, penalty.amount)
    ]);

    return `
      <div class="payment-layout">
        <section class="payment-hero" aria-labelledby="paymentDetailsTitle">
          <div>
            <p class="eyebrow">Finance</p>
            <h2 id="paymentDetailsTitle">Payment Details</h2>
            <p>
              Review course fees, university fee status, due payments and penalty
              items using fictional demonstration values.
            </p>
          </div>
          <div class="payment-actions">
            <button type="button" class="secondary-button" data-payment-action="plan">
              ${icon("calendar")} Payment plan
            </button>
            <button type="button" class="secondary-button" data-payment-action="part">
              ${icon("wallet")} Part payment
            </button>
            <button type="button" class="primary-button" data-payment-action="statement">
              ${icon("download")} Download statement
            </button>
          </div>
        </section>

        <section class="payment-summary-grid" aria-label="Payment summary">
          ${renderPaymentCard("Course fee", paymentData.courseFee, "Total programme fee")}
          ${renderPaymentCard("Amount paid", paymentData.amountPaid, "Received by ICBT")}
          ${renderPaymentCard("Outstanding", paymentData.outstanding, "Next due payment")}
          ${renderPaymentCard("University fee", paymentData.universityFee, "Awarding body fee")}
          ${renderPaymentCard("Paid university fee", paymentData.paidUniversityFee, "Settled in full")}
          ${renderPaymentCard("University fee outstanding", paymentData.universityOutstanding, "No pending balance")}
        </section>

        <section class="payment-progress card" aria-labelledby="paymentProgressTitle">
          <div class="payment-progress-head">
            <span id="paymentProgressTitle">Course fee payment progress</span>
            <strong>${paymentData.progress}%</strong>
          </div>
          <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${paymentData.progress}" aria-label="Course fee paid">
            <div class="progress-fill progress-${paymentData.progress}"></div>
          </div>
        </section>

        <section class="data-section" aria-labelledby="duePaymentsTitle">
          <div class="section-title">
            <div>
              <h2 id="duePaymentsTitle">Due Payments</h2>
              <p>Outstanding course fee items requiring student action.</p>
            </div>
          </div>
          ${renderTable(dueHeaders, dueRows)}
        </section>

        <section class="data-section" aria-labelledby="penaltiesTitle">
          <div class="section-title">
            <div>
              <h2 id="penaltiesTitle">Course Penalties</h2>
              <p>Penalty items shown with added and extra penalty dates.</p>
            </div>
          </div>
          ${renderTable(penaltyHeaders, penaltyRows)}
        </section>

        <section class="data-section" aria-labelledby="paymentHistoryTitle">
          <div class="section-title">
            <div>
              <h2 id="paymentHistoryTitle">Payment History</h2>
              <p>Recent fictional transactions recorded against this student.</p>
            </div>
          </div>
          <ul class="history-list">
            ${paymentData.history.map(renderHistoryItem).join("")}
          </ul>
        </section>
      </div>
    `;
  }

  function renderPaymentCard(title, value, note) {
    const statusClass = value.includes("0.00") ? "status-success" : "";
    return `
      <article class="payment-card card">
        <span>${escapeHtml(title)}</span>
        <strong>${escapeHtml(value)}</strong>
        <small class="${statusClass}">${escapeHtml(note)}</small>
      </article>
    `;
  }

  function paymentActionButton(label, description, amount) {
    return `
      <button
        type="button"
        class="table-action"
        data-payment-action="pay"
        data-description="${escapeHtml(description)}"
        data-amount="${escapeHtml(amount)}"
      >
        ${escapeHtml(label)}
      </button>
    `;
  }

  function renderTable(headers, rows) {
    return `
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>${headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (row) => `
                  <tr>
                    ${row
                      .map(
                        (cell, index) =>
                          `<td data-label="${escapeHtml(headers[index])}">${cell}</td>`
                      )
                      .join("")}
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderHistoryItem(item) {
    return `
      <li class="history-item">
        <span class="history-marker">${icon("check")}</span>
        <div>
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.date)} - ${escapeHtml(item.detail)}</span>
        </div>
        <span class="status-pill status-success">${escapeHtml(item.amount)}</span>
      </li>
    `;
  }

  function renderPlaceholder(route, meta) {
    const content = placeholderMessages[route] || {
      message: `${meta.title} information will appear here when it is available.`,
      cardTitle: "Current status",
      cardText: "There are no active records in this section for the demonstration student."
    };
    const action = content.actionRoute
      ? `<button type="button" class="soft-button" data-route="${escapeHtml(content.actionRoute)}">${icon("home")} ${escapeHtml(content.actionLabel)}</button>`
      : `<button type="button" class="soft-button" data-route="home">${icon("home")} Back to dashboard</button>`;

    return `
      <div class="placeholder-layout">
        <section class="empty-state" aria-labelledby="emptyTitle">
          <div>
            <span class="empty-icon">${icon(meta.icon)}</span>
            <h2 id="emptyTitle">${escapeHtml(content.message)}</h2>
            <p>
              Records for this section will appear here once they are available
              for your programme.
            </p>
          </div>
        </section>
        <aside class="info-card" aria-labelledby="placeholderInfoTitle">
          <h3 id="placeholderInfoTitle">${escapeHtml(content.cardTitle)}</h3>
          <p>${escapeHtml(content.cardText)}</p>
          <ul class="info-list">
            <li>${icon("check")} <span>Programme records are managed by the relevant campus team.</span></li>
            <li>${icon("check")} <span>Status, dates and actions will be shown when items are available.</span></li>
            <li>${icon("check")} <span>For urgent support, contact student services through official campus channels.</span></li>
          </ul>
          <div class="placeholder-action">${action}</div>
        </aside>
      </div>
    `;
  }

  function handlePaymentAction(button) {
    const action = button.dataset.paymentAction;
    if (action === "pay") {
      openPaymentConfirmation({
        title: "Confirm mock payment",
        description: button.dataset.description,
        amount: button.dataset.amount
      });
      return;
    }

    if (action === "plan") {
      openPaymentConfirmation({
        title: "Payment plan request",
        description: "Course fee payment plan",
        amount: paymentData.outstanding,
        note: "A production system would route this request to the finance office."
      });
      return;
    }

    if (action === "part") {
      openPaymentConfirmation({
        title: "Part payment",
        description: "Partial course fee payment",
        amount: "Student-selected amount",
        note: "This front-end mockup does not collect payment details."
      });
      return;
    }

    if (action === "statement") {
      openModal({
        title: "Download statement",
        content: `
          <p>
            A payment statement would be generated from the live finance system.
            This mockup can show the payment view in a print-friendly layout.
          </p>
          <div class="modal-summary">
            <div><span>Student</span><strong>${escapeHtml(student.displayName)}</strong></div>
            <div><span>Outstanding</span><strong>${escapeHtml(paymentData.outstanding)}</strong></div>
            <div><span>Generated</span><strong>${escapeHtml(new Date().toLocaleDateString("en-GB"))}</strong></div>
          </div>
        `,
        actions: [
          { label: "Close", className: "secondary-button", onClick: closeModal },
          {
            label: "Print view",
            iconName: "printer",
            className: "primary-button",
            onClick: () => {
              closeModal();
              showToast("Statement view ready", "Use the browser print dialog to save a PDF.", "success");
              window.print();
            }
          }
        ]
      });
    }
  }

  function openPaymentConfirmation({ title, description, amount, note }) {
    openModal({
      title,
      content: `
        <p>
          This is a front-end demonstration. No payment will be processed and no
          card or bank information is requested.
        </p>
        <div class="modal-summary">
          <div><span>Description</span><strong>${escapeHtml(description)}</strong></div>
          <div><span>Amount</span><strong>${escapeHtml(amount)}</strong></div>
          <div><span>Status</span><strong>Mock confirmation only</strong></div>
        </div>
        ${note ? `<p>${escapeHtml(note)}</p>` : ""}
      `,
      actions: [
        { label: "Cancel", className: "secondary-button", onClick: closeModal },
        {
          label: "Confirm mock action",
          iconName: "check",
          className: "primary-button",
          onClick: (button) =>
            runMockAction(button, {
              loadingLabel: "Processing",
              onComplete: () => {
                closeModal();
                showToast("Mock action confirmed", "No real payment was processed.", "success");
              }
            })
        }
      ]
    });
  }

  function openPayHereModal() {
    openModal({
      title: "Online payment unavailable",
      content: `
        <p>
          The Pay Here entry point is included to mirror the SIS workflow, but
          this front-end concept is not connected to a payment provider.
        </p>
        <p>No live payment can be started from this prototype.</p>
      `,
      actions: [{ label: "Close", className: "primary-button", onClick: closeModal }]
    });
  }

  function openForgotPasswordModal() {
    openModal({
      title: "Password assistance",
      content: `
        <form id="forgotPasswordForm" class="modal-form" novalidate>
          <p>
            Enter your student email or registration number. This mockup will show
            a confirmation without sending any message.
          </p>
          <div class="modal-field">
            <label for="forgotIdentity">Email or registration number</label>
            <input id="forgotIdentity" name="forgotIdentity" type="text" autocomplete="email">
            <p id="forgotIdentityError" class="field-error" hidden></p>
          </div>
        </form>
      `,
      actions: [
        { label: "Cancel", className: "secondary-button", onClick: closeModal },
        {
          label: "Submit request",
          iconName: "mail",
          className: "primary-button",
          onClick: submitForgotPassword
        }
      ],
      onOpen: () => {
        document.getElementById("forgotIdentity").focus();
      }
    });
  }

  function submitForgotPassword(button) {
    const input = document.getElementById("forgotIdentity");
    const error = document.getElementById("forgotIdentityError");
    if (!input.value.trim()) {
      input.setAttribute("aria-invalid", "true");
      error.textContent = "Please enter an email address or registration number.";
      error.hidden = false;
      input.focus();
      return;
    }
    runMockAction(button, {
      loadingLabel: "Submitting",
      onComplete: () => {
        closeModal();
        showToast("Request received", "A mock password assistance confirmation has been created.", "success");
      }
    });
  }

  function openEditProfileModal() {
    openModal({
      title: "Edit profile request",
      content: `
        <form id="editProfileForm" class="modal-form">
          <p>
            Student profile edits normally require administrative review. This
            concept shows the request pattern without changing saved records.
          </p>
          <div class="modal-field">
            <label for="editMobile">Mobile number</label>
            <input id="editMobile" name="editMobile" type="tel" value="${escapeHtml(student.mobileNumber)}">
          </div>
          <div class="modal-field">
            <label for="editEmail">Email address</label>
            <input id="editEmail" name="editEmail" type="email" value="${escapeHtml(student.email)}">
          </div>
          <div class="modal-field">
            <label for="editNote">Change note</label>
            <textarea id="editNote" name="editNote" placeholder="Add a short note for student services"></textarea>
          </div>
        </form>
      `,
      actions: [
        { label: "Cancel", className: "secondary-button", onClick: closeModal },
        {
          label: "Submit mock request",
          iconName: "check",
          className: "primary-button",
          onClick: (button) =>
            runMockAction(button, {
              loadingLabel: "Saving",
              onComplete: () => {
                closeModal();
                showToast("Profile request submitted", "No student record was changed in this mockup.", "success");
              }
            })
        }
      ],
      onOpen: () => {
        document.getElementById("editMobile").focus();
      }
    });
  }

  function openFooterModal(action) {
    const content = {
      privacy: {
        title: "Privacy",
        body: "This concept uses fictional demonstration data only. It does not collect, transmit or store real student information."
      },
      support: {
        title: "Help and Support",
        body: "Student support workflows are represented as front-end mockups. A production SIS would connect requests to official campus support channels."
      },
      contact: {
        title: "Contact",
        body: "Contact information can be managed by ICBT in the production system. This prototype does not connect to live phone, email or messaging services."
      }
    }[action];

    if (!content) {
      return;
    }

    openModal({
      title: content.title,
      content: `<p>${escapeHtml(content.body)}</p>`,
      actions: [{ label: "Close", className: "primary-button", onClick: closeModal }]
    });
  }

  function openModal({ title, content, actions = [], onOpen }) {
    closeModal(false);
    state.lastFocused = document.activeElement;

    const titleId = `modal-title-${Date.now()}`;
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";

    const modal = document.createElement("section");
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", titleId);
    modal.tabIndex = -1;

    const header = document.createElement("div");
    header.className = "modal-header";
    header.innerHTML = `
      <h2 id="${titleId}">${escapeHtml(title)}</h2>
      <button type="button" class="icon-button tooltip-end" data-close-modal data-tooltip="Close" aria-label="Close dialog">
        ${icon("close")}
      </button>
    `;

    const body = document.createElement("div");
    body.className = "modal-body";
    body.innerHTML = content;

    const footer = document.createElement("div");
    footer.className = "modal-footer";

    actions.forEach((action) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = action.className || "secondary-button";
      button.innerHTML = `${action.iconName ? icon(action.iconName) : ""}${escapeHtml(action.label)}`;
      button.addEventListener("click", (event) => {
        (action.onClick || closeModal)(event.currentTarget);
      });
      footer.append(button);
    });

    modal.append(header, body, footer);
    backdrop.append(modal);
    els.modalRoot.append(backdrop);
    updateScrollLock();

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop || event.target.closest("[data-close-modal]")) {
        closeModal();
      }
    });
    backdrop.addEventListener("keydown", trapModalFocus);

    window.setTimeout(() => {
      if (typeof onOpen === "function") {
        onOpen();
      } else {
        const firstFocusable = getFocusableElements(backdrop)[0];
        (firstFocusable || modal).focus();
      }
    }, 30);
  }

  function closeModal(restoreFocus = true) {
    if (!els.modalRoot) {
      return;
    }
    els.modalRoot.innerHTML = "";
    updateScrollLock();
    if (restoreFocus && state.lastFocused && document.contains(state.lastFocused)) {
      state.lastFocused.focus();
    }
    state.lastFocused = null;
  }

  function runMockAction(button, { loadingLabel, onComplete, delay = 520 }) {
    if (!button || button.disabled) {
      return;
    }

    const originalContent = button.innerHTML;
    button.disabled = true;
    button.classList.add("is-loading");
    button.setAttribute("aria-busy", "true");
    button.innerHTML = `
      <span class="inline-spinner" aria-hidden="true"></span>
      <span>${escapeHtml(loadingLabel)}</span>
    `;

    window.setTimeout(() => {
      if (!document.contains(button)) {
        return;
      }
      button.disabled = false;
      button.classList.remove("is-loading");
      button.setAttribute("aria-busy", "false");
      button.innerHTML = originalContent;
      onComplete();
    }, delay);
  }

  function trapModalFocus(event) {
    if (event.key !== "Tab") {
      return;
    }
    const focusable = getFocusableElements(els.modalRoot);
    if (!focusable.length) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function getFocusableElements(root) {
    return Array.from(
      root.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((element) => element.offsetParent !== null || element === document.activeElement);
  }

  function showToast(title, message, variant = "info") {
    const toast = document.createElement("div");
    const toastId = `toast-${state.toastId += 1}`;
    toast.className = `toast ${variant}`;
    toast.id = toastId;
    toast.setAttribute("role", "status");
    toast.innerHTML = `
      ${icon(variant === "success" ? "check" : variant === "error" ? "alert" : "info")}
      <div>
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(message)}</span>
      </div>
      <button
        type="button"
        class="icon-button tooltip-end"
        data-tooltip="Dismiss"
        aria-label="Dismiss notification"
      >
        ${icon("close")}
      </button>
    `;

    const remove = () => {
      if (toast.parentNode) {
        toast.remove();
      }
    };

    toast.querySelector("button").addEventListener("click", remove);
    els.toastContainer.append(toast);
    window.setTimeout(remove, 4400);
  }

  function renderNotifications() {
    els.notificationDropdown.innerHTML = `
      <h2>Notifications</h2>
      ${notifications
        .map(
          (item) => `
            <article class="notification-item">
              <strong>${escapeHtml(item.title)}</strong>
              <span>${escapeHtml(item.detail)}</span>
              <span>${escapeHtml(item.time)}</span>
            </article>
          `
        )
        .join("")}
    `;
  }

  function toggleNotifications(event) {
    event.stopPropagation();
    const willOpen = els.notificationDropdown.hidden;
    els.notificationDropdown.hidden = !willOpen;
    els.notificationToggle.setAttribute("aria-expanded", String(willOpen));
  }

  function closeNotifications() {
    if (!els.notificationDropdown.hidden) {
      els.notificationDropdown.hidden = true;
      els.notificationToggle.setAttribute("aria-expanded", "false");
    }
  }

  function openDrawer() {
    state.drawerOpen = true;
    document.body.classList.add("drawer-open");
    els.drawerOverlay.hidden = false;
    els.menuToggle.setAttribute("aria-expanded", "true");
    updateScrollLock();
    window.setTimeout(() => {
      const active = els.sidebar.querySelector('[aria-current="page"]');
      const first = els.sidebar.querySelector("button");
      (active || first || els.sidebar).focus();
    }, 30);
  }

  function closeDrawer() {
    state.drawerOpen = false;
    document.body.classList.remove("drawer-open");
    if (els.drawerOverlay) {
      els.drawerOverlay.hidden = true;
    }
    if (els.menuToggle) {
      els.menuToggle.setAttribute("aria-expanded", "false");
    }
    updateScrollLock();
  }

  function handleResize() {
    if (!isMobileNav() && state.drawerOpen) {
      closeDrawer();
    }
  }

  function handleGlobalKeydown(event) {
    if (event.key !== "Escape") {
      return;
    }

    if (els.modalRoot.children.length) {
      closeModal();
      return;
    }

    if (state.drawerOpen) {
      closeDrawer();
      els.menuToggle.focus();
      return;
    }

    closeNotifications();
  }

  function updateScrollLock() {
    const modalOpen = Boolean(els.modalRoot && els.modalRoot.children.length);
    document.body.classList.toggle("no-scroll", state.drawerOpen || modalOpen);
  }

  function isMobileNav() {
    return window.matchMedia(MOBILE_NAV_QUERY).matches;
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function icon(name, className = "icon") {
    const path = iconPaths[name] || iconPaths.file;
    return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return entities[char];
    });
  }
})();
