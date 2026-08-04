(() => {
  "use strict";

  const LOGIN_KEY = "icbt-sis-concept-logged-in";
  const ROUTE_KEY = "icbt-sis-concept-route";
  const MOBILE_NAV_QUERY = "(max-width: 920px)";
  const BOOT_STARTED_AT = Date.now();
  const STUDENT_NAME = "Vineth Samarasinghe";
  const SKELETON_ROUTES = new Set([
    "profile", "payment-status", "assignment-schedules", "assignment-submissions",
    "view-class-details", "library-membership", "reserve-library-books",
    "graduation-schedule", "register-for-graduation", "make-payments",
    "upload-payment-receipts"
  ]);

  const student = {
    displayName: STUDENT_NAME,
    fullName: STUDENT_NAME,
    firstName: "Vineth",
    lastName: "Samarasinghe",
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
        month: "August",
        day: "03",
        time: "09:00 - 11:30",
        module: "Academic English and Study Skills",
        lecturer: "Ms. N. Fernando",
        room: "Colombo A-204"
      },
      {
        month: "August",
        day: "05",
        time: "13:00 - 15:00",
        module: "Foundation Mathematics",
        lecturer: "Mr. R. Wijesinghe",
        room: "Online classroom"
      },
      {
        month: "August",
        day: "07",
        time: "10:30 - 12:30",
        module: "Business Environment",
        lecturer: "Dr. S. Jayawardena",
        room: "Colombo B-118"
      }
    ]
  };

  const assignmentData = [
    {
      id: "english-portfolio",
      module: "Academic English and Study Skills",
      assignment: "Portfolio",
      issueDate: "2026-08-05",
      submissionDate: "2026-08-19",
      status: "Submitted",
      submission: "Uploaded",
      fileName: "academic-english-portfolio.pdf",
      feedback: "Awaiting tutor feedback"
    },
    {
      id: "mathematics-coursework",
      module: "Foundation Mathematics",
      assignment: "Coursework-Based Assignment",
      issueDate: "2026-08-08",
      submissionDate: "2026-08-22",
      status: "Submitted",
      submission: "Uploaded",
      fileName: "foundation-mathematics-coursework.pdf",
      feedback: "Awaiting tutor feedback"
    },
    {
      id: "computing-portfolio",
      module: "Foundation Computing",
      assignment: "D/617/3716 Portfolio",
      issueDate: "2026-08-12",
      submissionDate: "2026-08-26",
      status: "Submitted",
      submission: "Uploaded",
      fileName: "d6173716-portfolio.pdf",
      feedback: "Initial review in progress"
    },
    {
      id: "computing-presentation",
      module: "Foundation Computing",
      assignment: "D/617/3716 Presentation",
      issueDate: "2026-08-15",
      submissionDate: "2026-08-29",
      status: "Awaiting Review",
      submission: "Presentation Scheduled",
      fileName: "Presentation materials recorded in the portal",
      feedback: "Feedback will appear after the presentation"
    }
  ];

  const classScheduleData = [
    { id: "class-03", date: "2026-08-03", title: "Academic English and Study Skills", time: "09:00-11:00", location: "Lecture Hall B", lecturer: "Academic Team", delivery: "On campus" },
    { id: "class-05", date: "2026-08-05", title: "Foundation Mathematics", time: "13:00-15:00", location: "Room C302", lecturer: "Academic Team", delivery: "On campus" },
    { id: "class-07", date: "2026-08-07", title: "Foundation Computing", time: "09:30-12:00", location: "Computing Lab 2", lecturer: "Academic Team", delivery: "Practical lab" },
    { id: "class-10", date: "2026-08-10", title: "Study Skills Workshop", time: "10:00-11:30", location: "Online via Student Portal", lecturer: "Student Success Team", delivery: "Online" },
    { id: "class-12", date: "2026-08-12", title: "Foundation Mathematics Tutorial", time: "13:00-14:30", location: "Room C302", lecturer: "Academic Team", delivery: "On campus" },
    { id: "class-17", date: "2026-08-17", title: "Foundation Computing Lab", time: "09:00-12:00", location: "Computing Lab 2", lecturer: "Academic Team", delivery: "Practical lab" },
    { id: "class-21", date: "2026-08-21", title: "Academic English Presentation Practice", time: "11:00-13:00", location: "Lecture Hall B", lecturer: "Academic Team", delivery: "On campus" },
    { id: "class-26", date: "2026-08-26", title: "Assignment Support Session", time: "14:00-16:00", location: "Online via Student Portal", lecturer: "Academic Support Team", delivery: "Online" },
    { id: "class-28", date: "2026-08-28", title: "Foundation Computing Revision", time: "09:30-11:30", location: "Room C302", lecturer: "Academic Team", delivery: "On campus" }
  ];

  const uploadedSchedules = [
    { id: "foundation-timetable", title: "Foundation Programme Timetable - August 2026", published: "2026-07-28", type: "PDF" },
    { id: "exam-preparation", title: "Examination Preparation Sessions - August 2026", published: "2026-08-01", type: "PDF" }
  ];

  const libraryMembership = {
    status: "Active",
    number: "LIB-2026-0148",
    startDate: "2026-01-15",
    expiryDate: "2026-12-31",
    borrowingLimit: "4 books",
    borrowed: "2",
    fines: "LKR 0.00",
    loans: [
      { id: "loan-algorithms", title: "Introduction to Algorithms", dueDate: "2026-08-12", status: "On Loan" },
      { id: "loan-writing", title: "Academic Writing for Students", dueDate: "2026-08-18", status: "On Loan" }
    ]
  };

  const librarySubjects = [
    "All Subjects", "No Subject", "Management", "Strategic Management", "Marketing",
    "Economics", "Research", "Human Resource Management", "Accounting", "Finance",
    "Statistics", "Organisational Behaviour", "Leadership", "Operations Management",
    "Project Management", "Psychology", "Nursing", "Law", "Language",
    "Quantity Surveying", "Computing", "Algorithms"
  ];

  const libraryBooks = [
    { id: "algorithms-live-by", title: "Algorithms to Live By", author: "Brian Christian and Tom Griffiths", isbn: "9780007547999", subject: "Algorithms", available: 1 },
    { id: "introduction-algorithms", title: "Introduction to Algorithms", author: "Thomas H. Cormen et al.", isbn: "9780262046305", subject: "Computing", available: 2 },
    { id: "grokking-algorithms", title: "Grokking Algorithms", author: "Aditya Bhargava", isbn: "9781617292231", subject: "Algorithms", available: 1 },
    { id: "academic-writing", title: "The Essentials of Academic Writing", author: "Derek Soles", isbn: "9781111352523", subject: "Language", available: 3 },
    { id: "marketing-principles", title: "Principles of Marketing", author: "Philip Kotler and Gary Armstrong", isbn: "9781292449364", subject: "Marketing", available: 2 },
    { id: "business-statistics", title: "Business Statistics", author: "J. K. Sharma", isbn: "9789352603831", subject: "Statistics", available: 0 }
  ];

  const graduationEvents = [
    {
      id: "partner-undergraduate",
      title: "ICBT Partner University Undergraduate Graduation 2026",
      date: "2026-11-28",
      time: "09:30 AM",
      location: "BMICH, Colombo",
      programmes: [
        "BSc (Hons) Software Engineering", "BSc (Hons) Business Information Systems",
        "BSc (Hons) Information Technology", "BSc (Hons) Business and Management",
        "BSc (Hons) Psychology", "BSc (Hons) Biomedical Science",
        "BSc (Hons) Data Science", "BSc (Hons) Digital Marketing Management"
      ]
    },
    {
      id: "diploma-awards",
      title: "ICBT Diploma and Higher Diploma Awards Ceremony 2026",
      date: "2026-12-12",
      time: "01:30 PM",
      location: "Nelum Pokuna Theatre, Colombo",
      programmes: [
        "Higher Diploma in Computing and Software Engineering", "Higher Diploma in Business Management",
        "Higher Diploma in Quantity Surveying", "Diploma in English", "Diploma in Psychology",
        "Diploma in Nursing", "Diploma in Digital Marketing"
      ]
    }
  ];

  const paymentWorkflowData = {
    plan: [
      { date: "2026-08-25", amount: "LKR 10,000.00" },
      { date: "2026-09-25", amount: "LKR 10,000.00" },
      { date: "2026-10-25", amount: "LKR 10,000.00" }
    ],
    penalties: [
      { id: "penalty-1", added: "2026-04-25", extra: "2026-05-25", amount: "LKR 2,000.00" },
      { id: "penalty-2", added: "2026-05-25", extra: "2026-06-25", amount: "LKR 2,000.00" },
      { id: "penalty-3", added: "2026-06-25", extra: "2026-07-25", amount: "LKR 2,000.00" },
      { id: "penalty-4", added: "2026-07-25", extra: "2026-08-25", amount: "LKR 2,000.00" }
    ]
  };

  const paymentReceipts = [
    { id: "RCP-2026-00481", date: "2026-06-04", amount: "LKR 15,000.00", status: "Approved", method: "Bank Transfer", reference: "BT-0604-481", notes: "Semester fee deposit" },
    { id: "RCP-2026-00632", date: "2026-07-22", amount: "LKR 10,000.00", status: "Under Review", method: "Direct Bank Deposit", reference: "DB-0722-632", notes: "Receipt submitted for finance review" }
  ];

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
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path>',
    eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"></path><circle cx="12" cy="12" r="3"></circle>',
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path>',
    trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"></path>',
    plus: '<path d="M12 5v14M5 12h14"></path>',
    arrowLeft: '<path d="m15 18-6-6 6-6"></path>',
    arrowRight: '<path d="m9 18 6-6-6-6"></path>',
    calendarPlus: '<rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M8 2v4M16 2v4M3 10h18M12 13v5M9.5 15.5h5"></path>',
    refresh: '<path d="M20 7v5h-5"></path><path d="M4 17v-5h5"></path><path d="M6.1 8.4A7 7 0 0 1 18.8 7L20 12M4 12l1.2 5A7 7 0 0 0 17.9 15.6"></path>',
    external: '<path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path>'
  };

  const state = {
    theme: "light",
    currentRoute: "home",
    openGroupId: "student-profile",
    drawerOpen: false,
    drawerLastFocused: null,
    lastFocused: null,
    toastId: 0,
    visitedRoutes: new Set(),
    routeToken: 0,
    scheduleSource: "daily",
    calendarView: "month",
    calendarDate: new Date(2026, 7, 3),
    expandedGraduationEvents: new Set(),
    bookFilters: { title: "", author: "", isbn: "", subject: "All Subjects" },
    paymentOption: "full",
    paymentMethod: "online",
    partPaymentAmount: ""
  };

  const els = {};
  let routeMap = new Map();
  let mobileNavMedia = null;
  let headerElevationFrame = 0;

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    cacheElements();
    syncStudentIdentity();
    routeMap = createRouteMap();
    bindEvents();
    initTheme();
    renderNotifications();

    if (sessionStorage.getItem(LOGIN_KEY) === "true") {
      showApp(sessionStorage.getItem(ROUTE_KEY) || "home", { initial: true });
    } else {
      showLogin();
    }
    finishInitialBoot();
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
    els.appBoot = document.getElementById("appBoot");
    els.appShell = document.getElementById("appShell");
    els.appHeader = document.querySelector(".app-header");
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
    els.studentAvatar.innerHTML = simpleUserIcon("student-profile-icon student-profile-icon--header");
    els.studentName.textContent = student.displayName;
    els.studentChip.setAttribute("aria-label", `Open ${student.displayName} student profile`);
  }

  function bindEvents() {
    els.loginForm.addEventListener("submit", handleLogin);
    els.passwordToggle.addEventListener("click", togglePasswordVisibility);
    els.payHereBtn.addEventListener("click", openPayHereModal);
    els.forgotPasswordBtn.addEventListener("click", openForgotPasswordModal);
    els.loginThemeToggle.addEventListener("click", toggleTheme);
    els.logoutBtn.addEventListener("click", logout);
    els.menuToggle.addEventListener("click", toggleMobileDrawer);
    els.closeDrawer.addEventListener("click", handleDrawerDismiss);
    els.drawerOverlay.addEventListener("click", handleDrawerDismiss);
    els.sidebarNav.addEventListener("click", handleSidebarClick);
    els.pageOutlet.addEventListener("click", handlePageClick);
    els.pageOutlet.addEventListener("submit", handlePageSubmit);
    els.pageOutlet.addEventListener("change", handlePageChange);
    els.pageOutlet.addEventListener("input", handlePageInput);
    els.notificationToggle.addEventListener("click", toggleNotifications);

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("pointerdown", handleTooltipPointerDown, true);
    document.addEventListener("pointerout", handleTooltipPointerOut);
    document.addEventListener("focusout", handleTooltipFocusOut);
    document.addEventListener("keydown", handleGlobalKeydown);
    window.addEventListener("scroll", requestHeaderElevationSync, { passive: true });

    mobileNavMedia = window.matchMedia(MOBILE_NAV_QUERY);
    if (typeof mobileNavMedia.addEventListener === "function") {
      mobileNavMedia.addEventListener("change", handleMobileNavChange);
    } else {
      mobileNavMedia.addListener(handleMobileNavChange);
    }
    syncDrawerForViewport(mobileNavMedia);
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
      title: `Welcome, ${getFirstName(student.displayName)}`,
      groupId: null,
      groupTitle: null,
      icon: "home"
    });
    return map;
  }

  function handleLogin(event) {
    event.preventDefault();
    setLoginLoading(true);
    const loginDelay = prefersReducedMotion() ? 300 : 750;
    window.setTimeout(() => {
      sessionStorage.setItem(LOGIN_KEY, "true");
      setLoginLoading(false);
      els.appShell.classList.add("is-login-reveal");
      showApp("home");
      window.setTimeout(
        () => els.appShell.classList.remove("is-login-reveal"),
        prefersReducedMotion() ? 20 : 340
      );
      showToast("Welcome back", "You are now viewing the SIS concept dashboard.", "success");
    }, loginDelay);
  }

  function setLoginLoading(isLoading) {
    els.loginButton.disabled = isLoading;
    els.loginButton.classList.toggle("is-loading", isLoading);
    els.loginButton.setAttribute("aria-busy", String(isLoading));
    els.loginButton.querySelector(".button-label").textContent = isLoading ? "Signing in\u2026" : "Login";
  }

  function initTheme() {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    state.theme = current;
    syncThemeToggleUI();
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.style.colorScheme = state.theme;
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
    if (!els.loginThemeToggle) return;
    els.loginThemeToggle.setAttribute("aria-pressed", String(isDark));
    els.loginThemeToggle.setAttribute("aria-label", label);
    els.loginThemeToggle.setAttribute("data-tooltip", label);
  }

  async function finishInitialBoot() {
    const waitForImage = (src) =>
      new Promise((resolve) => {
        const imageElement = new Image();
        const timer = window.setTimeout(resolve, 720);
        const finish = () => {
          window.clearTimeout(timer);
          resolve();
        };
        imageElement.addEventListener("load", finish, { once: true });
        imageElement.addEventListener("error", finish, { once: true });
        imageElement.src = src;
        if (imageElement.complete) finish();
      });

    const fontReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    await Promise.race([
      Promise.allSettled([
        fontReady,
        waitForImage("assets/brand/icbt-logo--80x80.png"),
        waitForImage("assets/brand/ICBT.png"),
        waitForImage("assets/brand/ICBT-No1-for-light-bg-scaled.png"),
        waitForImage("assets/images/icbt-campus-building.png")
      ]),
      new Promise((resolve) => window.setTimeout(resolve, prefersReducedMotion() ? 100 : 860))
    ]);

    const minimumDuration = prefersReducedMotion() ? 80 : 700;
    const remaining = Math.max(0, minimumDuration - (Date.now() - BOOT_STARTED_AT));
    window.setTimeout(() => {
      document.documentElement.classList.remove("is-booting");
      document.documentElement.classList.add("is-ready");
      if (els.appBoot) {
        els.appBoot.setAttribute("aria-hidden", "true");
        window.setTimeout(() => els.appBoot.remove(), prefersReducedMotion() ? 0 : 240);
      }
    }, remaining);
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
    els.appShell.classList.remove("is-login-reveal");
    els.loginScreen.hidden = false;
    els.appShell.hidden = true;
    els.skipLink.setAttribute("href", "#loginForm");
    closeMobileDrawer();
    closeNotifications();
    closeModal(false);
    syncHeaderElevation();
    window.setTimeout(() => els.username.focus(), 60);
  }

  function showApp(route, options = {}) {
    els.loginScreen.hidden = true;
    els.appShell.hidden = false;
    els.skipLink.setAttribute("href", "#mainContent");
    renderNav();
    syncHeaderElevation();
    navigate(routeMap.has(route) ? route : "home", { focus: false, initial: options.initial });
  }

  function requestHeaderElevationSync() {
    if (headerElevationFrame) {
      return;
    }
    headerElevationFrame = window.requestAnimationFrame(() => {
      headerElevationFrame = 0;
      syncHeaderElevation();
    });
  }

  function syncHeaderElevation() {
    const scrollOffset = window.scrollY || window.pageYOffset || 0;
    const shouldElevate = Boolean(els.appHeader && els.appShell && !els.appShell.hidden && scrollOffset > 8);
    if (els.appHeader) {
      els.appHeader.classList.toggle("is-scrolled", shouldElevate);
    }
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

    const assignmentView = event.target.closest("[data-assignment-view]");
    if (assignmentView) {
      openAssignmentDetails(assignmentView.dataset.assignmentView, false);
      return;
    }

    const submissionView = event.target.closest("[data-submission-view]");
    if (submissionView) {
      openAssignmentDetails(submissionView.dataset.submissionView, true);
      return;
    }

    const assignmentDownload = event.target.closest("[data-assignment-download]");
    if (assignmentDownload) {
      showToast("Demonstration download", "An assignment brief would download in the live system.", "success");
      return;
    }

    const scheduleSource = event.target.closest("[data-schedule-source]");
    if (scheduleSource) {
      state.scheduleSource = scheduleSource.dataset.scheduleSource;
      refreshCurrentPage();
      return;
    }

    const calendarView = event.target.closest("[data-calendar-view]");
    if (calendarView) {
      state.calendarView = calendarView.dataset.calendarView;
      refreshCurrentPage();
      return;
    }

    const calendarNav = event.target.closest("[data-calendar-nav]");
    if (calendarNav) {
      moveCalendar(calendarNav.dataset.calendarNav);
      return;
    }

    const calendarEvent = event.target.closest("[data-calendar-event]");
    if (calendarEvent) {
      openCalendarEvent(calendarEvent.dataset.calendarEvent);
      return;
    }

    const calendarDate = event.target.closest("[data-calendar-date]");
    if (calendarDate) {
      openCalendarDate(calendarDate.dataset.calendarDate);
      return;
    }

    const documentView = event.target.closest("[data-document-view]");
    if (documentView) {
      openScheduleDocument(documentView.dataset.documentView);
      return;
    }

    if (event.target.closest("[data-document-download]")) {
      showToast("Demonstration download", "The selected timetable would download as a PDF.", "success");
      return;
    }

    const loanView = event.target.closest("[data-loan-view]");
    if (loanView) {
      openLoanDetails(loanView.dataset.loanView);
      return;
    }

    const loanRenew = event.target.closest("[data-loan-renew]");
    if (loanRenew) {
      openLoanRenewal(loanRenew.dataset.loanRenew);
      return;
    }

    if (event.target.closest("[data-clear-book-filters]")) {
      state.bookFilters = { title: "", author: "", isbn: "", subject: "All Subjects" };
      refreshCurrentPage();
      return;
    }

    const bookReserve = event.target.closest("[data-book-reserve]");
    if (bookReserve) {
      openBookReservation(bookReserve.dataset.bookReserve);
      return;
    }

    const bookWaitlist = event.target.closest("[data-book-waitlist]");
    if (bookWaitlist) {
      const bookItem = libraryBooks.find((item) => item.id === bookWaitlist.dataset.bookWaitlist);
      showToast("Waitlist request noted", `${bookItem ? bookItem.title : "This title"} was added to the demonstration waitlist.`, "success");
      return;
    }

    const graduationToggle = event.target.closest("[data-graduation-toggle]");
    if (graduationToggle) {
      const eventId = graduationToggle.dataset.graduationToggle;
      if (state.expandedGraduationEvents.has(eventId)) state.expandedGraduationEvents.delete(eventId);
      else state.expandedGraduationEvents.add(eventId);
      refreshCurrentPage();
      return;
    }

    const graduationView = event.target.closest("[data-graduation-view]");
    if (graduationView) {
      openGraduationDetails(graduationView.dataset.graduationView);
      return;
    }

    if (event.target.closest("[data-graduation-calendar]")) {
      showToast("Calendar event prepared", "A ceremony calendar entry would be downloaded in the live system.", "success");
      return;
    }

    const paymentOption = event.target.closest("[data-payment-option]");
    if (paymentOption) {
      state.paymentOption = paymentOption.dataset.paymentOption;
      refreshCurrentPage();
      return;
    }

    const workflowPenalty = event.target.closest("[data-workflow-penalty]");
    if (workflowPenalty) {
      const penalty = paymentWorkflowData.penalties.find((item) => item.id === workflowPenalty.dataset.workflowPenalty);
      openPaymentConfirmation({ title: "Pay penalty item", description: "Late payment penalty", amount: penalty ? penalty.amount : "LKR 2,000.00" });
      return;
    }

    if (event.target.closest("[data-confirm-workflow-payment]")) {
      confirmWorkflowPayment();
      return;
    }

    if (event.target.closest("[data-add-receipt]")) {
      openAddReceiptModal();
      return;
    }

    const receiptView = event.target.closest("[data-receipt-view]");
    if (receiptView) {
      openReceiptDetails(receiptView.dataset.receiptView);
      return;
    }

    const receiptDelete = event.target.closest("[data-receipt-delete]");
    if (receiptDelete) {
      confirmReceiptDelete(receiptDelete.dataset.receiptDelete);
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

  function handlePageSubmit(event) {
    if (event.target.id !== "bookSearchForm") return;
    event.preventDefault();
    const formData = new FormData(event.target);
    state.bookFilters = {
      title: String(formData.get("title") || ""),
      author: String(formData.get("author") || ""),
      isbn: String(formData.get("isbn") || ""),
      subject: String(formData.get("subject") || "All Subjects")
    };
    const results = els.pageOutlet.querySelector(".library-results");
    if (results) results.innerHTML = renderBookResults();
  }

  function handlePageChange(event) {
    if (event.target.name !== "paymentMethod") return;
    state.paymentMethod = event.target.value;
    const method = document.getElementById("reviewMethod");
    const help = document.getElementById("paymentMethodHelp");
    if (method) method.textContent = getPaymentMethodLabel();
    if (help) help.textContent = getPaymentMethodHelp();
  }

  function handlePageInput(event) {
    if (event.target.id !== "partPaymentAmount") return;
    state.partPaymentAmount = event.target.value;
    validatePartPayment(false);
    const selected = getPaymentSelection();
    const amount = document.getElementById("reviewAmount");
    if (amount) amount.textContent = selected.amount;
  }

  function refreshCurrentPage() {
    const meta = routeMap.get(state.currentRoute);
    els.pageOutlet.innerHTML = renderPageContent(state.currentRoute, meta);
    els.pageOutlet.classList.add("is-content-ready");
    window.setTimeout(() => els.pageOutlet.classList.remove("is-content-ready"), 180);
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

    const routeToken = state.routeToken += 1;
    state.currentRoute = route;
    const meta = routeMap.get(route);
    state.openGroupId = meta.groupId || "";
    sessionStorage.setItem(ROUTE_KEY, route);
    renderNav();
    updateHeaderNav();
    closeNotifications();
    if (isMobileNav()) {
      closeMobileDrawer();
    }

    const commitRoute = () => {
      if (routeToken !== state.routeToken) return;
      renderPage(route, { initial: options.initial, routeToken });
      els.pageOutlet.classList.remove("is-leaving");
      els.pageOutlet.classList.add("is-entering");
      window.setTimeout(() => els.pageOutlet.classList.remove("is-entering"), 210);
      if (options.focus) {
        window.setTimeout(() => els.mainContent.focus(), 30);
      }
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    };

    if (options.initial || prefersReducedMotion() || !els.pageOutlet.innerHTML.trim()) {
      commitRoute();
    } else {
      els.pageOutlet.classList.add("is-leaving");
      window.setTimeout(commitRoute, 105);
    }
  }

  function renderPage(route, options = {}) {
    const meta = routeMap.get(route);
    const pageTitle = getPageTitle(route, meta);
    els.pageTitle.textContent = pageTitle;
    els.pageKicker.textContent = route === "home"
      ? "Dashboard"
      : meta.groupTitle && meta.groupTitle !== pageTitle
        ? meta.groupTitle
        : "Student services";
    renderBreadcrumb(route, meta, pageTitle);

    const shouldShowSkeleton = SKELETON_ROUTES.has(route) && !options.initial && !state.visitedRoutes.has(route);
    state.visitedRoutes.add(route);
    if (!shouldShowSkeleton) {
      els.pageOutlet.innerHTML = renderPageContent(route, meta);
      return;
    }

    els.pageOutlet.innerHTML = renderPageSkeleton(pageTitle);
    window.setTimeout(() => {
      if (options.routeToken !== state.routeToken || state.currentRoute !== route) return;
      els.pageOutlet.innerHTML = renderPageContent(route, meta);
      els.pageOutlet.classList.add("is-content-ready");
      window.setTimeout(() => els.pageOutlet.classList.remove("is-content-ready"), 200);
    }, prefersReducedMotion() ? 0 : 320);
  }

  function renderPageContent(route, meta) {
    const renderers = {
      home: renderHome,
      profile: renderProfile,
      "payment-status": renderPaymentStatus,
      "assignment-schedules": renderAssignmentSchedule,
      "assignment-submissions": renderAssignmentSubmissions,
      "view-class-details": renderClassSchedule,
      "library-membership": renderLibraryMembership,
      "reserve-library-books": renderReserveLibraryBooks,
      "graduation-schedule": renderGraduationSchedule,
      "register-for-graduation": renderGraduationRegistration,
      "make-payments": renderMakePayments,
      "upload-payment-receipts": renderPaymentReceipts
    };
    return renderers[route] ? renderers[route]() : renderPlaceholder(route, meta);
  }

  function renderPageSkeleton(pageTitle) {
    return `
      <div class="page-skeleton" aria-label="Loading ${escapeHtml(pageTitle)}" aria-busy="true">
        <span class="skeleton-line skeleton-line--wide"></span>
        <div class="skeleton-grid">
          <span class="skeleton-card"></span>
          <span class="skeleton-card"></span>
          <span class="skeleton-card"></span>
        </div>
        <span class="skeleton-block"></span>
      </div>
    `;
  }

  function getPageTitle(route, meta) {
    if (route === "profile") {
      return "Student Profile";
    }
    if (route === "payment-status") {
      return "Payment Status";
    }
    const titleOverrides = {
      "assignment-schedules": "Assignment Schedule",
      "view-class-details": "Class Schedule",
      "register-for-graduation": "Graduation Registration",
      "make-payments": "Make Payments",
      "upload-payment-receipts": "Upload Payment Receipts"
    };
    if (titleOverrides[route]) {
      return titleOverrides[route];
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

    const parent = meta.groupTitle && meta.groupTitle !== pageTitle
      ? `<li>${escapeHtml(meta.groupTitle)}</li>`
      : "";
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
        <div class="date-tile schedule-date" aria-hidden="true">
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
      ["Name with initials", student.displayName],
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
              class="profile-avatar profile-photo-frame profile-photo-placeholder"
              role="img"
              aria-label="Generic profile illustration for ${escapeHtml(student.displayName)}"
            >${simpleUserIcon("student-profile-icon student-profile-icon--portrait")}</div>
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
                <img src="assets/brand/ICBT.png" alt="ICBT Campus emblem">
              </div>
            </div>
            <div class="profile-status-row">
              <span class="status-pill is-status status-success">Active Student</span>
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
      <div class="table-scroll" role="region" tabindex="0" aria-label="Scrollable data table">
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

  function renderAssignmentSchedule() {
    const headers = ["Module", "Assignment", "Issue Date", "Submission Date", "View", "Download"];
    const rows = assignmentData.map((assignment) => [
      `<strong class="table-primary">${escapeHtml(assignment.module)}</strong>`,
      escapeHtml(assignment.assignment),
      escapeHtml(assignment.issueDate),
      escapeHtml(assignment.submissionDate),
      compactAction("eye", "View", `data-assignment-view="${escapeHtml(assignment.id)}"`),
      compactAction("download", "Download", `data-assignment-download="${escapeHtml(assignment.id)}"`)
    ]);

    return `
      <div class="service-page assignment-page">
        <section class="data-section" aria-labelledby="assignmentTableTitle">
          <div class="section-title">
            <div>
              <h2 id="assignmentTableTitle">Current Assignments</h2>
              <p>Issue and submission dates for your active Foundation programme coursework.</p>
            </div>
            <span class="result-count">${icon("fileCheck")} 4 assignments found</span>
          </div>
          ${renderTable(headers, rows)}
        </section>
      </div>
    `;
  }

  function renderAssignmentSubmissions() {
    const headers = ["Module", "Assignment", "Issue Date", "Submission Date", "Status", "Submission", "View"];
    const rows = assignmentData.map((assignment) => [
      `<strong class="table-primary">${escapeHtml(assignment.module)}</strong>`,
      escapeHtml(assignment.assignment),
      escapeHtml(assignment.issueDate),
      escapeHtml(assignment.submissionDate),
      statusPill(assignment.status, assignment.status === "Awaiting Review" ? "warning" : "success"),
      escapeHtml(assignment.submission),
      compactAction("eye", "View", `data-submission-view="${escapeHtml(assignment.id)}"`)
    ]);

    return `
      <div class="service-page assignment-page">
        <section class="data-section" aria-labelledby="submissionTableTitle">
          <div class="section-title">
            <div>
              <h2 id="submissionTableTitle">Submission Records</h2>
              <p>Review upload and presentation status for your current assignments.</p>
            </div>
            <span class="result-count">${icon("check")} 4 records</span>
          </div>
          ${renderTable(headers, rows)}
        </section>
      </div>
    `;
  }

  function compactAction(iconName, label, attributes, options = {}) {
    return `
      <button type="button" class="compact-action${options.danger ? " compact-action--danger" : ""}" ${attributes} ${options.disabled ? "disabled" : ""}>
        ${icon(iconName)}<span>${escapeHtml(label)}</span>
      </button>
    `;
  }

  function statusPill(label, variant = "info") {
    const className = variant === "success"
      ? "status-success"
      : variant === "warning"
        ? "status-warning"
        : variant === "error"
          ? "status-error"
          : "status-info";
    return `<span class="status-pill is-status ${className}">${escapeHtml(label)}</span>`;
  }

  function renderClassSchedule() {
    return `
      <div class="service-page schedule-page">
        <section class="schedule-source" aria-label="Schedule source">
          <div class="segmented-control" role="group" aria-label="Choose schedule source">
            <button type="button" data-schedule-source="daily" aria-pressed="${state.scheduleSource === "daily"}">Daily Schedule</button>
            <button type="button" data-schedule-source="uploaded" aria-pressed="${state.scheduleSource === "uploaded"}">Uploaded Schedule</button>
          </div>
        </section>
        ${state.scheduleSource === "daily" ? renderDailyCalendar() : renderUploadedSchedules()}
      </div>
    `;
  }

  function renderDailyCalendar() {
    return `
      <section class="calendar-panel" aria-labelledby="calendarHeading">
        <div class="calendar-toolbar">
          <div class="calendar-navigation">
            <button type="button" class="icon-button" data-calendar-nav="previous" data-tooltip="Previous" aria-label="Previous ${escapeHtml(state.calendarView)}">
              ${icon("arrowLeft")}
            </button>
            <button type="button" class="soft-button calendar-today" data-calendar-nav="today">Today</button>
            <button type="button" class="icon-button" data-calendar-nav="next" data-tooltip="Next" aria-label="Next ${escapeHtml(state.calendarView)}">
              ${icon("arrowRight")}
            </button>
          </div>
          <h2 id="calendarHeading">${escapeHtml(getCalendarHeading())}</h2>
          <div class="segmented-control segmented-control--compact" role="group" aria-label="Calendar view">
            ${["month", "week", "day"].map((view) => `
              <button type="button" data-calendar-view="${view}" aria-pressed="${state.calendarView === view}">${capitalize(view)}</button>
            `).join("")}
          </div>
        </div>
        <div class="calendar-content" role="region" tabindex="0" aria-label="Class schedule calendar">
          ${state.calendarView === "month" ? renderMonthView() : state.calendarView === "week" ? renderWeekView() : renderDayView()}
        </div>
      </section>
    `;
  }

  function renderUploadedSchedules() {
    return `
      <section class="uploaded-schedule-panel" aria-labelledby="uploadedScheduleTitle">
        <div class="section-title">
          <div>
            <h2 id="uploadedScheduleTitle">Published Timetables</h2>
            <p>Official programme documents shared by the academic office.</p>
          </div>
        </div>
        <div class="document-grid">
          ${uploadedSchedules.map((documentItem) => `
            <article class="document-card">
              <span class="document-icon">${icon("file")}</span>
              <div>
                <h3>${escapeHtml(documentItem.title)}</h3>
                <p>Published ${escapeHtml(documentItem.published)} <span aria-hidden="true">&middot;</span> ${escapeHtml(documentItem.type)}</p>
              </div>
              <div class="card-actions">
                ${compactAction("eye", "View", `data-document-view="${escapeHtml(documentItem.id)}"`)}
                ${compactAction("download", "Download", `data-document-download="${escapeHtml(documentItem.id)}"`)}
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderMonthView() {
    const year = state.calendarDate.getFullYear();
    const month = state.calendarDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const gridStart = new Date(year, month, 1 - firstDay.getDay());
    const cells = Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const monthEvents = classScheduleData.filter((eventItem) => {
      const eventDate = parseLocalDate(eventItem.date);
      return eventDate.getFullYear() === year && eventDate.getMonth() === month;
    });

    return `
      <div class="month-calendar" aria-label="Month calendar for ${escapeHtml(getCalendarHeading())}">
        <div class="month-calendar__weekdays" aria-hidden="true">
          ${weekdays.map((day) => `<span>${escapeHtml(day.slice(0, 3))}</span>`).join("")}
        </div>
        <div class="month-calendar__grid">
          ${cells.map((date) => renderMonthCell(date, month)).join("")}
        </div>
      </div>
      <div class="month-agenda" aria-label="Schedule agenda">
        ${monthEvents.length ? groupEventsByDate(monthEvents).map(([date, events]) => renderAgendaDay(date, events)).join("") : renderCalendarEmpty()}
      </div>
    `;
  }

  function renderMonthCell(date, activeMonth) {
    const dateKey = toIsoDate(date);
    const events = eventsForDate(dateKey);
    const classes = ["month-cell"];
    if (date.getMonth() !== activeMonth) classes.push("is-outside");
    if (dateKey === toIsoDate(new Date())) classes.push("is-today");
    return `
      <div class="${classes.join(" ")}">
        <time datetime="${dateKey}">${date.getDate()}</time>
        <div class="month-cell__events">
          ${events.slice(0, 2).map(renderCalendarEventButton).join("")}
          ${events.length > 2 ? `<button type="button" class="more-events" data-calendar-date="${dateKey}">+${events.length - 2} more</button>` : ""}
        </div>
      </div>
    `;
  }

  function renderWeekView() {
    const start = startOfWeek(state.calendarDate);
    const days = Array.from({ length: 7 }, (_, index) => addDays(start, index));
    return `
      <div class="week-calendar" aria-label="Week schedule">
        ${days.map((date) => {
          const dateKey = toIsoDate(date);
          const events = eventsForDate(dateKey);
          return `
            <section class="week-day${dateKey === toIsoDate(new Date()) ? " is-today" : ""}">
              <header><span>${formatDate(date, { weekday: "short" })}</span><strong>${date.getDate()}</strong></header>
              <div>${events.length ? events.map(renderWeekEvent).join("") : '<p class="calendar-no-events">No sessions</p>'}</div>
            </section>
          `;
        }).join("")}
      </div>
      <div class="week-agenda">
        ${days.filter((date) => eventsForDate(toIsoDate(date)).length).map((date) => renderAgendaDay(toIsoDate(date), eventsForDate(toIsoDate(date)))).join("") || renderCalendarEmpty()}
      </div>
    `;
  }

  function renderDayView() {
    const sessions = [
      { id: "day-english", time: "09:00", title: "Academic English and Study Skills", location: "Lecture Hall B", lecturer: "Academic Team", delivery: "On campus" },
      { id: "day-computing", time: "11:30", title: "Foundation Computing Lab", location: "Computing Lab 2", lecturer: "Academic Team", delivery: "Practical lab" },
      { id: "day-mathematics", time: "14:00", title: "Mathematics Tutorial", location: "Room C302", lecturer: "Academic Team", delivery: "On campus" }
    ];
    return `
      <div class="day-schedule">
        <div class="day-schedule__date">
          <span>${formatDate(state.calendarDate, { weekday: "long" })}</span>
          <strong>${formatDate(state.calendarDate, { day: "numeric", month: "long", year: "numeric" })}</strong>
        </div>
        <ol class="day-session-list">
          ${sessions.map((session) => `
            <li>
              <time>${escapeHtml(session.time)}</time>
              <div>
                <h3>${escapeHtml(session.title)}</h3>
                <p>${icon("mapPin")} ${escapeHtml(session.location)}</p>
                <p>${escapeHtml(session.lecturer)} <span aria-hidden="true">&middot;</span> ${escapeHtml(session.delivery)}</p>
              </div>
            </li>
          `).join("")}
        </ol>
      </div>
    `;
  }

  function renderCalendarEventButton(eventItem) {
    return `<button type="button" class="calendar-event" data-calendar-event="${escapeHtml(eventItem.id)}"><span>${escapeHtml(eventItem.time.split("-")[0])}</span>${escapeHtml(eventItem.title)}</button>`;
  }

  function renderWeekEvent(eventItem) {
    return `<button type="button" class="week-event" data-calendar-event="${escapeHtml(eventItem.id)}"><time>${escapeHtml(eventItem.time)}</time><span>${escapeHtml(eventItem.title)}</span><small>${escapeHtml(eventItem.location)}</small></button>`;
  }

  function renderAgendaDay(date, events) {
    const localDate = parseLocalDate(date);
    return `
      <section class="agenda-day">
        <header><span>${formatDate(localDate, { weekday: "long" })}</span><strong>${formatDate(localDate, { day: "numeric", month: "long" })}</strong></header>
        <div>${events.map((eventItem) => `
          <button type="button" class="agenda-event" data-calendar-event="${escapeHtml(eventItem.id)}">
            <time>${escapeHtml(eventItem.time)}</time>
            <span><strong>${escapeHtml(eventItem.title)}</strong><small>${escapeHtml(eventItem.location)}</small></span>
            ${icon("arrowRight")}
          </button>
        `).join("")}</div>
      </section>
    `;
  }

  function renderCalendarEmpty() {
    return `<div class="calendar-empty">${icon("calendar")}<p>No classes are scheduled for this period.</p></div>`;
  }

  function eventsForDate(date) {
    return classScheduleData.filter((eventItem) => eventItem.date === date);
  }

  function groupEventsByDate(events) {
    const groups = new Map();
    events.forEach((eventItem) => {
      if (!groups.has(eventItem.date)) groups.set(eventItem.date, []);
      groups.get(eventItem.date).push(eventItem);
    });
    return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b));
  }

  function getCalendarHeading() {
    if (state.calendarView === "month") {
      return formatDate(state.calendarDate, { month: "long", year: "numeric" });
    }
    if (state.calendarView === "week") {
      const start = startOfWeek(state.calendarDate);
      const end = addDays(start, 6);
      return `${formatDate(start, { day: "numeric", month: "short" })} - ${formatDate(end, { day: "numeric", month: "short", year: "numeric" })}`;
    }
    return formatDate(state.calendarDate, { day: "numeric", month: "long", year: "numeric" });
  }

  function parseLocalDate(value) {
    const [year, month, day] = String(value).split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function toIsoDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function addDays(date, amount) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
  }

  function startOfWeek(date) {
    return addDays(date, -date.getDay());
  }

  function formatDate(date, options) {
    return new Intl.DateTimeFormat("en-GB", options).format(date);
  }

  function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function renderLibraryMembership() {
    const summary = [
      ["Membership Status", statusPill(libraryMembership.status, "success")],
      ["Membership Number", escapeHtml(libraryMembership.number)],
      ["Start Date", escapeHtml(libraryMembership.startDate)],
      ["Expiry Date", escapeHtml(libraryMembership.expiryDate)],
      ["Borrowing Limit", escapeHtml(libraryMembership.borrowingLimit)],
      ["Books Currently Borrowed", escapeHtml(libraryMembership.borrowed)],
      ["Outstanding Library Fines", `<strong class="success-text">${escapeHtml(libraryMembership.fines)}</strong>`]
    ];

    const headers = ["Book", "Due Date", "Status", "Actions"];
    const rows = libraryMembership.loans.map((loan) => [
      `<strong class="table-primary">${escapeHtml(loan.title)}</strong>`,
      escapeHtml(loan.dueDate),
      statusPill(loan.status),
      `<div class="table-actions">${compactAction("eye", "Details", `data-loan-view="${escapeHtml(loan.id)}"`)}${compactAction("refresh", "Renew", `data-loan-renew="${escapeHtml(loan.id)}"`)}</div>`
    ]);

    return `
      <div class="service-page membership-page">
        <section class="membership-overview" aria-labelledby="membershipOverviewTitle">
          <div class="section-title">
            <div>
              <h2 id="membershipOverviewTitle">Membership Overview</h2>
              <p>Your current ICBT library borrowing access.</p>
            </div>
            <span class="membership-mark">${icon("book")}</span>
          </div>
          <dl class="metric-list">
            ${summary.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}
          </dl>
        </section>

        <section class="data-section" aria-labelledby="currentLoansTitle">
          <div class="section-title">
            <div>
              <h2 id="currentLoansTitle">Current Loans</h2>
              <p>Books currently issued against your membership.</p>
            </div>
          </div>
          ${renderTable(headers, rows)}
        </section>

        <aside class="guidance-panel" aria-labelledby="libraryGuidanceTitle">
          <span>${icon("info")}</span>
          <div>
            <h2 id="libraryGuidanceTitle">Borrowing guidance</h2>
            <p>Standard loans are issued for 14 days. Eligible books may be renewed once before the due date when no hold exists. Return books to the Colombo campus library desk or the signed return point during library hours.</p>
          </div>
        </aside>
      </div>
    `;
  }

  function renderReserveLibraryBooks() {
    return `
      <div class="service-page library-search-page">
        <section class="filter-panel" aria-labelledby="bookSearchTitle">
          <div class="section-title">
            <div>
              <h2 id="bookSearchTitle">Search the Catalogue</h2>
              <p>Find reservable books using one or more catalogue fields.</p>
            </div>
          </div>
          <form id="bookSearchForm" class="filter-grid">
            <div class="field-group">
              <label for="bookTitleFilter">Title</label>
              <input id="bookTitleFilter" name="title" type="search" value="${escapeHtml(state.bookFilters.title)}" placeholder="Book title">
            </div>
            <div class="field-group">
              <label for="bookAuthorFilter">Author</label>
              <input id="bookAuthorFilter" name="author" type="search" value="${escapeHtml(state.bookFilters.author)}" placeholder="Author name">
            </div>
            <div class="field-group">
              <label for="bookIsbnFilter">ISBN</label>
              <input id="bookIsbnFilter" name="isbn" type="search" inputmode="numeric" value="${escapeHtml(state.bookFilters.isbn)}" placeholder="13-digit ISBN">
            </div>
            <div class="field-group">
              <label for="bookSubjectFilter">Subject</label>
              <select id="bookSubjectFilter" name="subject">
                ${librarySubjects.map((subject) => `<option value="${escapeHtml(subject)}" ${state.bookFilters.subject === subject ? "selected" : ""}>${escapeHtml(subject)}</option>`).join("")}
              </select>
            </div>
            <div class="filter-actions">
              <button type="submit" class="primary-button">${icon("search")} Search</button>
              <button type="button" class="secondary-button" data-clear-book-filters>Clear filters</button>
            </div>
          </form>
        </section>
        <section class="library-results" aria-labelledby="libraryResultsTitle">
          ${renderBookResults()}
        </section>
      </div>
    `;
  }

  function renderBookResults() {
    const filtered = getFilteredBooks();
    return `
      <div class="section-title">
        <div>
          <h2 id="libraryResultsTitle">Available Titles</h2>
          <p>${filtered.length} ${filtered.length === 1 ? "book" : "books"} match the current filters.</p>
        </div>
      </div>
      ${filtered.length ? `
        <div class="book-grid">
          ${filtered.map(renderBookCard).join("")}
        </div>
      ` : `
        <div class="compact-empty">${icon("search")}<h3>No matching books</h3><p>Adjust or clear the catalogue filters to see more titles.</p></div>
      `}
    `;
  }

  function renderBookCard(bookItem) {
    return `
      <article class="book-card">
        <div class="book-cover" aria-hidden="true"><span>${escapeHtml(getBookInitials(bookItem.title))}</span><small>ICBT Library</small></div>
        <div class="book-card__body">
          <div>
            <span class="subject-label">${escapeHtml(bookItem.subject)}</span>
            <h3>${escapeHtml(bookItem.title)}</h3>
            <p>${escapeHtml(bookItem.author)}</p>
          </div>
          <dl>
            <div><dt>ISBN</dt><dd>${escapeHtml(bookItem.isbn)}</dd></div>
            <div><dt>Available</dt><dd>${bookItem.available ? `${bookItem.available} ${bookItem.available === 1 ? "copy" : "copies"}` : "No copies"}</dd></div>
          </dl>
          <div class="book-card__actions">
            ${bookItem.available
              ? `<button type="button" class="primary-button" data-book-reserve="${escapeHtml(bookItem.id)}">${icon("bookmark")} Reserve</button>`
              : `<button type="button" class="secondary-button" disabled>Unavailable</button><button type="button" class="text-button" data-book-waitlist="${escapeHtml(bookItem.id)}">Join waitlist</button>`}
          </div>
        </div>
      </article>
    `;
  }

  function getFilteredBooks() {
    const title = state.bookFilters.title.trim().toLowerCase();
    const author = state.bookFilters.author.trim().toLowerCase();
    const isbn = state.bookFilters.isbn.trim().toLowerCase();
    return libraryBooks.filter((bookItem) => {
      const subjectMatches = state.bookFilters.subject === "All Subjects" || bookItem.subject === state.bookFilters.subject;
      return bookItem.title.toLowerCase().includes(title)
        && bookItem.author.toLowerCase().includes(author)
        && bookItem.isbn.toLowerCase().includes(isbn)
        && subjectMatches;
    });
  }

  function getBookInitials(title) {
    return title.split(/\s+/).filter((word) => word.length > 2).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  }

  function renderGraduationSchedule() {
    return `
      <div class="service-page graduation-page">
        <div class="graduation-event-list">
          ${graduationEvents.map(renderGraduationEvent).join("")}
        </div>
      </div>
    `;
  }

  function renderGraduationEvent(eventItem) {
    const isExpanded = state.expandedGraduationEvents.has(eventItem.id);
    return `
      <article class="graduation-event">
        <div class="graduation-date" aria-hidden="true">
          <span>${formatDate(parseLocalDate(eventItem.date), { month: "short" })}</span>
          <strong>${formatDate(parseLocalDate(eventItem.date), { day: "2-digit" })}</strong>
          <small>2026</small>
        </div>
        <div class="graduation-event__content">
          <h2>${escapeHtml(eventItem.title)}</h2>
          <div class="event-metadata">
            <span>${icon("calendar")} ${escapeHtml(eventItem.date)}</span>
            <span>${icon("clock")} ${escapeHtml(eventItem.time)}</span>
            <span>${icon("mapPin")} ${escapeHtml(eventItem.location)}</span>
            <span>${icon("graduation")} ${eventItem.programmes.length} programmes</span>
          </div>
          <button type="button" class="programme-toggle" data-graduation-toggle="${escapeHtml(eventItem.id)}" aria-expanded="${isExpanded}">
            ${isExpanded ? "Hide" : "View"} eligible programmes ${icon("chevronDown")}
          </button>
          <div class="programme-list${isExpanded ? " is-open" : ""}" ${isExpanded ? "" : "hidden"}>
            <ul>${eventItem.programmes.map((programme) => `<li>${icon("check")}<span>${escapeHtml(programme)}</span></li>`).join("")}</ul>
          </div>
          <div class="card-actions graduation-actions">
            <button type="button" class="secondary-button" data-graduation-calendar="${escapeHtml(eventItem.id)}">${icon("calendarPlus")} Add to Calendar</button>
            <button type="button" class="primary-button" data-graduation-view="${escapeHtml(eventItem.id)}">${icon("eye")} View Details</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderGraduationRegistration() {
    const eligibility = [
      ["Student ID", student.registrationNumber, "info"],
      ["Name", student.displayName, "info"],
      ["Student Status", "Active", "success"],
      ["Course Completion", "In Progress", "warning"],
      ["Graduation Eligibility", "Not Yet Eligible", "warning"],
      ["Payments", "Clear", "success"],
      ["Penalties", "No Active Penalties", "success"],
      ["Library Books", "Returned", "success"]
    ];
    const requirements = [
      ["Complete programme requirements", false],
      ["Settle outstanding payments", true],
      ["Return library resources", true],
      ["Confirm personal details", true]
    ];

    return `
      <div class="service-page graduation-registration-page">
        <section class="eligibility-card" aria-labelledby="eligibilityTitle">
          <div class="section-title"><div><h2 id="eligibilityTitle">Eligibility Summary</h2><p>Your current graduation-readiness record.</p></div></div>
          <dl class="eligibility-grid">
            ${eligibility.map(([label, value, variant]) => `<div><dt>${escapeHtml(label)}</dt><dd>${variant === "info" ? escapeHtml(value) : statusPill(value, variant)}</dd></div>`).join("")}
          </dl>
        </section>
        <aside class="status-message status-message--warning" aria-labelledby="registrationStatusTitle">
          <span>${icon("info")}</span>
          <div><h2 id="registrationStatusTitle">Registration is not currently available</h2><p>Graduation registration will become available once your programme completion status has been confirmed.</p></div>
        </aside>
        <section class="requirements-card" aria-labelledby="requirementsTitle">
          <div class="section-title"><div><h2 id="requirementsTitle">Registration Requirements</h2><p>Complete all requirements before registration opens.</p></div></div>
          <ul class="requirements-list">
            ${requirements.map(([label, complete]) => `<li class="${complete ? "is-complete" : "is-pending"}"><span>${icon(complete ? "check" : "clock")}</span><strong>${escapeHtml(label)}</strong><small>${complete ? "Completed" : "Pending"}</small></li>`).join("")}
          </ul>
          <div class="requirements-actions">
            <button type="button" class="secondary-button" data-route="profile">${icon("user")} Review Profile Details</button>
            <button type="button" class="primary-button" disabled>${icon("lock")} Registration Unavailable</button>
          </div>
        </section>
      </div>
    `;
  }

  function renderMakePayments() {
    const selected = getPaymentSelection();
    const penaltyHeaders = ["Added Date", "Extra Penalty Date", "Amount", "Action"];
    const penaltyRows = paymentWorkflowData.penalties.map((penalty) => [
      escapeHtml(penalty.added),
      escapeHtml(penalty.extra),
      `<span class="penalty-amount">${escapeHtml(penalty.amount)}</span>`,
      compactAction("creditCard", "Pay", `data-workflow-penalty="${escapeHtml(penalty.id)}"`)
    ]);

    return `
      <div class="service-page make-payment-page">
        <section class="payment-summary-grid" aria-label="Payment summary">
          ${renderPaymentCard("Course Fee", paymentData.courseFee, "Total programme fee")}
          ${renderPaymentCard("Amount Paid", paymentData.amountPaid, "Received by ICBT")}
          ${renderPaymentCard("Outstanding", paymentData.outstanding, "Current balance")}
          ${renderPaymentCard("University Fee", paymentData.universityFee, "Awarding body fee")}
          ${renderPaymentCard("University Fee Paid", paymentData.paidUniversityFee, "Settled in full")}
          ${renderPaymentCard("University Fee Outstanding", paymentData.universityOutstanding, "No pending balance")}
        </section>

        <section class="due-payment-card" aria-labelledby="currentDueTitle">
          <div><span class="due-payment-icon">${icon("calendar")}</span><div><p>Current due payment</p><h2 id="currentDueTitle">Course Fee Instalment</h2></div></div>
          <dl><div><dt>Due Date</dt><dd>2026-08-25</dd></div><div><dt>Amount</dt><dd>LKR 30,000.00</dd></div><div><dt>Status</dt><dd>${statusPill("Due", "warning")}</dd></div></dl>
        </section>

        <div class="payment-workflow-grid">
          <section class="payment-workflow" aria-labelledby="paymentOptionsTitle">
            <div class="section-title"><div><h2 id="paymentOptionsTitle">Payment Options</h2><p>Choose how you would like to handle the outstanding balance.</p></div></div>
            <div class="choice-grid" role="group" aria-label="Payment option">
              ${renderPaymentChoice("full", "Pay Full Outstanding Amount", "LKR 30,000.00", "creditCard")}
              ${renderPaymentChoice("part", "Make a Part Payment", "LKR 1,000.00 minimum", "wallet")}
              ${renderPaymentChoice("plan", "View Payment Plan", "Three monthly instalments", "calendar")}
            </div>
            <div id="paymentOptionDetails" class="payment-option-details">${renderPaymentOptionDetails()}</div>

            <fieldset class="payment-methods">
              <legend>Payment Method</legend>
              <div class="method-grid">
                ${renderPaymentMethod("online", "Online Payment Gateway")}
                ${renderPaymentMethod("bank", "Bank Transfer")}
                ${renderPaymentMethod("counter", "Pay at ICBT Counter")}
              </div>
              <p id="paymentMethodHelp" class="method-help">${escapeHtml(getPaymentMethodHelp())}</p>
            </fieldset>
          </section>

          <aside class="payment-review" aria-labelledby="paymentReviewTitle">
            <div class="section-title"><div><h2 id="paymentReviewTitle">Review Payment</h2><p>Confirm this demonstration request.</p></div></div>
            <dl class="review-summary">
              <div><dt>Selected item</dt><dd id="reviewSelectedItem">${escapeHtml(selected.item)}</dd></div>
              <div><dt>Amount</dt><dd id="reviewAmount">${escapeHtml(selected.amount)}</dd></div>
              <div><dt>Method</dt><dd id="reviewMethod">${escapeHtml(getPaymentMethodLabel())}</dd></div>
            </dl>
            <label class="terms-row" for="paymentTerms"><input id="paymentTerms" type="checkbox"><span>I understand this is a front-end demonstration and no real payment will be processed.</span></label>
            <p id="paymentReviewError" class="field-error" role="alert" hidden></p>
            <button type="button" class="primary-button payment-confirm" data-confirm-workflow-payment>${icon("lock")} Confirm Payment</button>
          </aside>
        </div>

        <section class="data-section penalty-section" aria-labelledby="workflowPenaltiesTitle">
          <div class="section-title"><div><h2 id="workflowPenaltiesTitle">Penalty Items</h2><p>Fictional late-payment items available for separate mock payment.</p></div><span class="status-pill status-warning">4 items</span></div>
          ${renderTable(penaltyHeaders, penaltyRows)}
        </section>
      </div>
    `;
  }

  function renderPaymentChoice(value, title, detail, iconName) {
    const selected = state.paymentOption === value;
    return `
      <button type="button" class="choice-card" data-payment-option="${value}" aria-pressed="${selected}">
        <span>${icon(iconName)}</span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(detail)}</small>
      </button>
    `;
  }

  function renderPaymentOptionDetails() {
    if (state.paymentOption === "part") {
      return `
        <div class="part-payment-field field-group">
          <label for="partPaymentAmount">Part-payment amount (LKR)</label>
          <input id="partPaymentAmount" type="number" min="1000" max="30000" step="100" inputmode="decimal" value="${escapeHtml(state.partPaymentAmount)}" placeholder="Enter 1,000 to 30,000" aria-describedby="partPaymentHelp partPaymentError">
          <p id="partPaymentHelp" class="field-help">Enter an amount from LKR 1,000.00 to LKR 30,000.00.</p>
          <p id="partPaymentError" class="field-error" role="alert" hidden></p>
        </div>
      `;
    }
    if (state.paymentOption === "plan") {
      return `
        <div class="instalment-list" aria-label="Three-part payment plan">
          ${paymentWorkflowData.plan.map((instalment, index) => `<div><span>${index + 1}</span><div><strong>${escapeHtml(instalment.date)}</strong><small>Planned instalment</small></div><b>${escapeHtml(instalment.amount)}</b></div>`).join("")}
        </div>
      `;
    }
    return `<div class="option-note">${icon("info")}<p>The full outstanding course-fee balance will be selected for this mock payment.</p><strong>LKR 30,000.00</strong></div>`;
  }

  function renderPaymentMethod(value, label) {
    return `<label class="method-option"><input type="radio" name="paymentMethod" value="${value}" ${state.paymentMethod === value ? "checked" : ""}><span>${escapeHtml(label)}</span></label>`;
  }

  function getPaymentMethodLabel() {
    return { online: "Online Payment Gateway", bank: "Bank Transfer", counter: "Pay at ICBT Counter" }[state.paymentMethod];
  }

  function getPaymentMethodHelp() {
    if (state.paymentMethod === "online") return "You will be redirected to the secure payment provider in the live system.";
    if (state.paymentMethod === "bank") return "The live system would provide verified bank-transfer instructions and a receipt-upload step.";
    return "The live system would issue a counter-payment reference for use at ICBT Campus.";
  }

  function getPaymentSelection() {
    if (state.paymentOption === "part") {
      const amount = Number(state.partPaymentAmount);
      return { item: "Part payment", amount: amount ? formatLkr(amount) : "Enter an amount" };
    }
    if (state.paymentOption === "plan") return { item: "Payment plan - first instalment", amount: "LKR 10,000.00" };
    return { item: "Full outstanding amount", amount: "LKR 30,000.00" };
  }

  function formatLkr(value) {
    return `LKR ${Number(value).toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function renderPaymentReceipts() {
    const headers = ["Receipt Number", "Payment Date", "Amount", "Status", "View", "Delete"];
    const rows = paymentReceipts.map((receipt) => [
      `<strong class="table-primary">${escapeHtml(receipt.id)}</strong>`,
      escapeHtml(receipt.date),
      escapeHtml(receipt.amount),
      statusPill(receipt.status, receipt.status === "Approved" ? "success" : "warning"),
      compactAction("eye", "View", `data-receipt-view="${escapeHtml(receipt.id)}"`),
      compactAction("trash", "Delete", `data-receipt-delete="${escapeHtml(receipt.id)}"`, { danger: true })
    ]);

    return `
      <div class="service-page receipt-page">
        <aside class="guidance-panel receipt-notice" aria-labelledby="receiptNoticeTitle">
          <span>${icon("info")}</span><div><h2 id="receiptNoticeTitle">Before you upload</h2><p>Upload receipts only for direct bank deposits, bank transfers, or draft payments. Receipts for payments completed through the ICBT payment counter or online student portal do not need to be uploaded.</p></div>
        </aside>
        <section class="data-section" aria-labelledby="receiptRecordsTitle">
          <div class="section-title">
            <div><h2 id="receiptRecordsTitle">Receipt Records</h2><p>Direct-payment receipts submitted for finance review.</p></div>
            <button type="button" class="primary-button" data-add-receipt>${icon("plus")} Add New Receipt</button>
          </div>
          ${renderTable(headers, rows)}
        </section>
      </div>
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

  function openAssignmentDetails(assignmentId, includeSubmission) {
    const assignment = assignmentData.find((item) => item.id === assignmentId);
    if (!assignment) return;
    openModal({
      title: includeSubmission ? "Submission details" : "Assignment details",
      content: `
        <div class="modal-summary">
          <div><span>Module</span><strong>${escapeHtml(assignment.module)}</strong></div>
          <div><span>Assignment</span><strong>${escapeHtml(assignment.assignment)}</strong></div>
          <div><span>Issue date</span><strong>${escapeHtml(assignment.issueDate)}</strong></div>
          <div><span>Submission date</span><strong>${escapeHtml(assignment.submissionDate)}</strong></div>
          ${includeSubmission ? `
            <div><span>Status</span><strong>${escapeHtml(assignment.status)}</strong></div>
            <div><span>Submission</span><strong>${escapeHtml(assignment.submission)}</strong></div>
            <div><span>File</span><strong>${escapeHtml(assignment.fileName)}</strong></div>
            <div><span>Feedback</span><strong>${escapeHtml(assignment.feedback)}</strong></div>
          ` : ""}
        </div>
        <p>This record contains fictional demonstration information only.</p>
      `,
      actions: [{ label: "Close", className: "primary-button", onClick: closeModal }]
    });
  }

  function moveCalendar(direction) {
    if (direction === "today") {
      state.calendarDate = new Date();
    } else {
      const amount = direction === "previous" ? -1 : 1;
      if (state.calendarView === "month") {
        state.calendarDate = new Date(state.calendarDate.getFullYear(), state.calendarDate.getMonth() + amount, 1);
      } else if (state.calendarView === "week") {
        state.calendarDate = addDays(state.calendarDate, amount * 7);
      } else {
        state.calendarDate = addDays(state.calendarDate, amount);
      }
    }
    refreshCurrentPage();
  }

  function openCalendarEvent(eventId) {
    const eventItem = classScheduleData.find((item) => item.id === eventId);
    if (!eventItem) return;
    openModal({
      title: eventItem.title,
      content: `
        <div class="modal-summary">
          <div><span>Date</span><strong>${escapeHtml(eventItem.date)}</strong></div>
          <div><span>Time</span><strong>${escapeHtml(eventItem.time)}</strong></div>
          <div><span>Location</span><strong>${escapeHtml(eventItem.location)}</strong></div>
          <div><span>Lecturer</span><strong>${escapeHtml(eventItem.lecturer)}</strong></div>
          <div><span>Delivery</span><strong>${escapeHtml(eventItem.delivery)}</strong></div>
        </div>
      `,
      actions: [{ label: "Close", className: "primary-button", onClick: closeModal }]
    });
  }

  function openCalendarDate(date) {
    const events = eventsForDate(date);
    openModal({
      title: `Schedule for ${formatDate(parseLocalDate(date), { day: "numeric", month: "long", year: "numeric" })}`,
      content: events.length
        ? `<div class="modal-event-list">${events.map((item) => `<button type="button" data-close-modal><strong>${escapeHtml(item.time)}</strong><span>${escapeHtml(item.title)}</span><small>${escapeHtml(item.location)}</small></button>`).join("")}</div>`
        : "<p>No classes are scheduled for this date.</p>",
      actions: [{ label: "Close", className: "primary-button", onClick: closeModal }]
    });
  }

  function openScheduleDocument(documentId) {
    const documentItem = uploadedSchedules.find((item) => item.id === documentId);
    if (!documentItem) return;
    openModal({
      title: documentItem.title,
      content: `<p>A read-only preview of this ${escapeHtml(documentItem.type)} timetable would appear here in the live system.</p><div class="modal-summary"><div><span>Published</span><strong>${escapeHtml(documentItem.published)}</strong></div><div><span>File type</span><strong>${escapeHtml(documentItem.type)}</strong></div></div>`,
      actions: [
        { label: "Close", className: "secondary-button", onClick: closeModal },
        { label: "Mock download", iconName: "download", className: "primary-button", onClick: () => { closeModal(); showToast("Demonstration download", "The timetable would download in the live system.", "success"); } }
      ]
    });
  }

  function openLoanDetails(loanId) {
    const loan = libraryMembership.loans.find((item) => item.id === loanId);
    if (!loan) return;
    openModal({
      title: "Loan details",
      content: `<div class="modal-summary"><div><span>Book</span><strong>${escapeHtml(loan.title)}</strong></div><div><span>Due date</span><strong>${escapeHtml(loan.dueDate)}</strong></div><div><span>Status</span><strong>${escapeHtml(loan.status)}</strong></div><div><span>Renewals used</span><strong>0 of 1</strong></div></div>`,
      actions: [{ label: "Close", className: "primary-button", onClick: closeModal }]
    });
  }

  function openLoanRenewal(loanId) {
    const loan = libraryMembership.loans.find((item) => item.id === loanId);
    if (!loan) return;
    openModal({
      title: "Renew library loan",
      content: `<p>Renew <strong>${escapeHtml(loan.title)}</strong> for one additional borrowing period?</p><p>Renewal remains subject to availability and any active reservation.</p>`,
      actions: [
        { label: "Cancel", className: "secondary-button", onClick: closeModal },
        { label: "Confirm renewal", iconName: "refresh", className: "primary-button", onClick: (button) => runMockAction(button, { loadingLabel: "Renewing", onComplete: () => { closeModal(); showToast("Loan renewed", `${loan.title} received a mock renewal.`, "success"); } }) }
      ]
    });
  }

  function openBookReservation(bookId) {
    const bookItem = libraryBooks.find((item) => item.id === bookId);
    if (!bookItem || !bookItem.available) return;
    openModal({
      title: "Reserve library book",
      content: `<p>Reserve <strong>${escapeHtml(bookItem.title)}</strong> for collection at ICBT Campus Colombo?</p><div class="modal-summary"><div><span>Author</span><strong>${escapeHtml(bookItem.author)}</strong></div><div><span>Available copies</span><strong>${bookItem.available}</strong></div><div><span>Collection window</span><strong>2 working days</strong></div></div>`,
      actions: [
        { label: "Cancel", className: "secondary-button", onClick: closeModal },
        { label: "Confirm reservation", iconName: "bookmark", className: "primary-button", onClick: (button) => runMockAction(button, { loadingLabel: "Reserving", onComplete: () => { closeModal(); showToast("Book reserved", "A mock reservation confirmation has been created.", "success"); } }) }
      ]
    });
  }

  function openGraduationDetails(eventId) {
    const eventItem = graduationEvents.find((item) => item.id === eventId);
    if (!eventItem) return;
    openModal({
      title: eventItem.title,
      content: `<div class="modal-summary"><div><span>Date</span><strong>${escapeHtml(eventItem.date)}</strong></div><div><span>Time</span><strong>${escapeHtml(eventItem.time)}</strong></div><div><span>Venue</span><strong>${escapeHtml(eventItem.location)}</strong></div><div><span>Programmes</span><strong>${eventItem.programmes.length}</strong></div></div><p>Arrival instructions, gown collection details, and guest information would be published after registration opens.</p>`,
      actions: [
        { label: "Close", className: "secondary-button", onClick: closeModal },
        { label: "Add to Calendar", iconName: "calendarPlus", className: "primary-button", onClick: () => { closeModal(); showToast("Calendar event prepared", "A mock ceremony calendar entry has been prepared.", "success"); } }
      ]
    });
  }

  function validatePartPayment(showEmptyError = true) {
    if (state.paymentOption !== "part") return true;
    const input = document.getElementById("partPaymentAmount");
    const error = document.getElementById("partPaymentError");
    const amount = Number(state.partPaymentAmount);
    let message = "";
    if (!state.partPaymentAmount && showEmptyError) message = "Enter a part-payment amount.";
    else if (state.partPaymentAmount && (!Number.isFinite(amount) || amount <= 0)) message = "Enter a positive payment amount.";
    else if (state.partPaymentAmount && amount < 1000) message = "The minimum part payment is LKR 1,000.00.";
    else if (amount > 30000) message = "The amount cannot exceed the LKR 30,000.00 outstanding balance.";
    if (input) input.setAttribute("aria-invalid", String(Boolean(message)));
    if (error) {
      error.textContent = message;
      error.hidden = !message;
    }
    return !message && Boolean(state.partPaymentAmount);
  }

  function confirmWorkflowPayment() {
    const reviewError = document.getElementById("paymentReviewError");
    if (!validatePartPayment(true)) {
      const input = document.getElementById("partPaymentAmount");
      if (input) input.focus();
      return;
    }
    const terms = document.getElementById("paymentTerms");
    if (!terms || !terms.checked) {
      reviewError.textContent = "Acknowledge the demonstration terms before continuing.";
      reviewError.hidden = false;
      terms?.focus();
      return;
    }
    reviewError.hidden = true;
    const selected = getPaymentSelection();
    openModal({
      title: "Confirm demonstration payment",
      content: `<p>No money will be transferred. Review the selected mock payment before confirming.</p><div class="modal-summary"><div><span>Item</span><strong>${escapeHtml(selected.item)}</strong></div><div><span>Amount</span><strong>${escapeHtml(selected.amount)}</strong></div><div><span>Method</span><strong>${escapeHtml(getPaymentMethodLabel())}</strong></div></div>`,
      actions: [
        { label: "Cancel", className: "secondary-button", onClick: closeModal },
        { label: "Confirm Payment", iconName: "check", className: "primary-button", onClick: (button) => runMockAction(button, { loadingLabel: "Confirming", delay: 650, onComplete: () => showPaymentSuccess(selected) }) }
      ]
    });
  }

  function showPaymentSuccess(selected) {
    closeModal(false);
    const reference = `SIS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    openModal({
      title: "Mock payment confirmed",
      content: `<div class="success-state">${icon("check")}<h3>Demonstration complete</h3><p>No real payment was processed.</p></div><div class="modal-summary"><div><span>Reference</span><strong>${escapeHtml(reference)}</strong></div><div><span>Item</span><strong>${escapeHtml(selected.item)}</strong></div><div><span>Amount</span><strong>${escapeHtml(selected.amount)}</strong></div></div>`,
      actions: [
        { label: "Close", className: "secondary-button", onClick: closeModal },
        { label: "Download mock receipt", iconName: "download", className: "primary-button", onClick: () => showToast("Mock receipt ready", `Receipt ${reference} would download in the live system.`, "success") }
      ]
    });
  }

  function openAddReceiptModal() {
    openModal({
      title: "Add New Receipt",
      content: `
        <form id="receiptUploadForm" class="modal-form" novalidate>
          <div class="modal-field"><label for="receiptDate">Payment Date</label><input id="receiptDate" name="date" type="date" max="2026-12-31" required></div>
          <div class="modal-field"><label for="receiptAmount">Amount (LKR)</label><input id="receiptAmount" name="amount" type="number" min="1" step="0.01" inputmode="decimal" required></div>
          <div class="modal-field"><label for="receiptMethod">Payment Method</label><select id="receiptMethod" name="method" required><option value="">Select a method</option><option>Direct Bank Deposit</option><option>Bank Transfer</option><option>Bank Draft</option></select></div>
          <div class="modal-field"><label for="receiptReference">Reference Number</label><input id="receiptReference" name="reference" type="text" maxlength="40" required></div>
          <div class="modal-field"><label for="receiptFile">Receipt File</label><input id="receiptFile" name="file" type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" required><p class="field-help">PDF, JPG, JPEG, or PNG. Maximum file size 5 MB.</p></div>
          <div class="modal-field"><label for="receiptNotes">Notes</label><textarea id="receiptNotes" name="notes" maxlength="300" placeholder="Optional note for the finance team"></textarea></div>
          <p id="receiptFormError" class="field-error" role="alert" hidden></p>
        </form>
      `,
      actions: [
        { label: "Cancel", className: "secondary-button", onClick: closeModal },
        { label: "Submit Receipt", iconName: "upload", className: "primary-button", onClick: submitReceipt }
      ],
      onOpen: () => document.getElementById("receiptDate").focus()
    });
  }

  function submitReceipt(button) {
    const form = document.getElementById("receiptUploadForm");
    const error = document.getElementById("receiptFormError");
    const file = form.elements.file.files[0];
    if (!form.checkValidity()) {
      error.textContent = "Complete all required receipt fields and select a demonstration file.";
      error.hidden = false;
      form.reportValidity();
      return;
    }
    if (file && file.size > 5 * 1024 * 1024) {
      error.textContent = "The selected file exceeds the 5 MB demonstration limit.";
      error.hidden = false;
      form.elements.file.focus();
      return;
    }
    const allowed = ["application/pdf", "image/jpeg", "image/png"];
    if (file && file.type && !allowed.includes(file.type)) {
      error.textContent = "Choose a PDF, JPG, JPEG, or PNG file.";
      error.hidden = false;
      return;
    }
    const data = new FormData(form);
    runMockAction(button, {
      loadingLabel: "Submitting",
      delay: 620,
      onComplete: () => {
        paymentReceipts.unshift({
          id: `RCP-2026-${String(Math.floor(700 + Math.random() * 299)).padStart(5, "0")}`,
          date: String(data.get("date")),
          amount: formatLkr(Number(data.get("amount"))),
          status: "Under Review",
          method: String(data.get("method")),
          reference: String(data.get("reference")),
          notes: String(data.get("notes") || "No notes provided")
        });
        closeModal();
        refreshCurrentPage();
        showToast("Receipt submitted", "The demonstration receipt is now under review.", "success");
      }
    });
  }

  function openReceiptDetails(receiptId) {
    const receipt = paymentReceipts.find((item) => item.id === receiptId);
    if (!receipt) return;
    openModal({
      title: "Receipt details",
      content: `<div class="modal-summary"><div><span>Receipt Number</span><strong>${escapeHtml(receipt.id)}</strong></div><div><span>Payment Date</span><strong>${escapeHtml(receipt.date)}</strong></div><div><span>Amount</span><strong>${escapeHtml(receipt.amount)}</strong></div><div><span>Status</span><strong>${escapeHtml(receipt.status)}</strong></div><div><span>Method</span><strong>${escapeHtml(receipt.method)}</strong></div><div><span>Reference</span><strong>${escapeHtml(receipt.reference)}</strong></div><div><span>Notes</span><strong>${escapeHtml(receipt.notes)}</strong></div></div>`,
      actions: [{ label: "Close", className: "primary-button", onClick: closeModal }]
    });
  }

  function confirmReceiptDelete(receiptId) {
    const receipt = paymentReceipts.find((item) => item.id === receiptId);
    if (!receipt) return;
    openModal({
      title: "Delete receipt record",
      content: `<p>Remove <strong>${escapeHtml(receipt.id)}</strong> from this front-end demonstration?</p><p>This action only changes the temporary mock data in the current page session.</p>`,
      actions: [
        { label: "Cancel", className: "secondary-button", onClick: closeModal },
        { label: "Delete Receipt", iconName: "trash", className: "danger-button", onClick: () => { const index = paymentReceipts.findIndex((item) => item.id === receiptId); if (index >= 0) paymentReceipts.splice(index, 1); closeModal(); refreshCurrentPage(); showToast("Receipt deleted", "The demonstration record was removed.", "success"); } }
      ]
    });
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
    dismissVisibleTooltips();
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
    updateTooltipLayerSuppression();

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
    updateTooltipLayerSuppression();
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
    if (willOpen) {
      dismissVisibleTooltips();
    }
    els.notificationDropdown.hidden = !willOpen;
    els.notificationToggle.setAttribute("aria-expanded", String(willOpen));
    updateTooltipLayerSuppression();
  }

  function closeNotifications() {
    if (!els.notificationDropdown.hidden) {
      els.notificationDropdown.hidden = true;
      els.notificationToggle.setAttribute("aria-expanded", "false");
    }
    updateTooltipLayerSuppression();
  }

  function openMobileDrawer() {
    if (!isMobileNav() || state.drawerOpen) {
      return;
    }

    dismissVisibleTooltips();
    closeNotifications();
    state.drawerLastFocused = document.activeElement;
    state.drawerOpen = true;
    document.body.classList.add("drawer-open");
    els.appShell.classList.add("drawer-open");
    els.sidebar.classList.add("is-open");
    els.sidebar.setAttribute("aria-hidden", "false");
    els.drawerOverlay.hidden = false;
    els.drawerOverlay.classList.add("is-open");
    els.drawerOverlay.setAttribute("aria-hidden", "false");
    els.menuToggle.setAttribute("aria-expanded", "true");
    els.menuToggle.setAttribute("aria-label", "Close navigation");
    els.menuToggle.setAttribute("data-tooltip", "Close navigation");
    updateScrollLock();
    updateTooltipLayerSuppression();
    window.setTimeout(() => {
      if (state.drawerOpen) {
        els.closeDrawer.focus();
      }
    }, 30);
  }

  function closeMobileDrawer({ restoreFocus = false } = {}) {
    const wasOpen = state.drawerOpen;
    const focusTarget = state.drawerLastFocused || els.menuToggle;

    state.drawerOpen = false;
    document.body.classList.remove("drawer-open");
    if (els.appShell) {
      els.appShell.classList.remove("drawer-open");
    }
    if (els.sidebar) {
      els.sidebar.classList.remove("is-open");
    }
    if (els.drawerOverlay) {
      els.drawerOverlay.classList.remove("is-open");
      els.drawerOverlay.hidden = true;
      els.drawerOverlay.setAttribute("aria-hidden", "true");
    }
    if (els.menuToggle) {
      els.menuToggle.setAttribute("aria-expanded", "false");
      els.menuToggle.setAttribute("aria-label", "Open navigation");
      els.menuToggle.setAttribute("data-tooltip", "Menu");
    }
    if (els.sidebar) {
      if (isMobileNav()) {
        els.sidebar.setAttribute("aria-hidden", "true");
      } else {
        els.sidebar.removeAttribute("aria-hidden");
      }
    }
    updateScrollLock();
    updateTooltipLayerSuppression();
    state.drawerLastFocused = null;

    if (restoreFocus && wasOpen && focusTarget && document.contains(focusTarget)) {
      window.setTimeout(() => focusTarget.focus(), 0);
    }
  }

  function toggleMobileDrawer(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (state.drawerOpen) {
      closeMobileDrawer({ restoreFocus: true });
    } else {
      openMobileDrawer();
    }
  }

  function handleDrawerDismiss(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    closeMobileDrawer({ restoreFocus: true });
  }

  function handleMobileNavChange(event) {
    syncDrawerForViewport(event);
  }

  function syncDrawerForViewport(mediaQuery) {
    if (!mediaQuery.matches) {
      const wasOpen = state.drawerOpen;
      closeMobileDrawer();
      if (wasOpen && els.mainContent) {
        window.setTimeout(() => els.mainContent.focus(), 0);
      }
      return;
    }

    if (!state.drawerOpen && els.sidebar) {
      els.sidebar.setAttribute("aria-hidden", "true");
    }
  }

  function handleTooltipPointerDown(event) {
    const trigger = event.target.closest && event.target.closest("[data-tooltip]");
    if (trigger) {
      dismissTooltip(trigger, "pointer");
    }
  }

  function handleTooltipPointerOut(event) {
    const trigger = event.target.closest && event.target.closest("[data-tooltip]");
    if (!trigger || (event.relatedTarget && trigger.contains(event.relatedTarget))) {
      return;
    }
    if (trigger.dataset.tooltipDismissedBy === "keyboard" && trigger.contains(document.activeElement)) {
      return;
    }
    releaseTooltip(trigger);
  }

  function handleTooltipFocusOut(event) {
    const trigger = event.target.closest && event.target.closest("[data-tooltip]");
    if (!trigger || (event.relatedTarget && trigger.contains(event.relatedTarget))) {
      return;
    }
    window.setTimeout(() => {
      if (!trigger.matches(":hover") && !trigger.contains(document.activeElement)) {
        releaseTooltip(trigger);
      }
    }, 0);
  }

  function dismissTooltip(trigger, source) {
    trigger.classList.add("tooltip-dismissed");
    trigger.dataset.tooltipDismissedBy = source;
  }

  function releaseTooltip(trigger) {
    trigger.classList.remove("tooltip-dismissed");
    delete trigger.dataset.tooltipDismissedBy;
  }

  function dismissVisibleTooltips() {
    document.querySelectorAll("[data-tooltip]").forEach((trigger) => {
      if (trigger.matches(":hover") || trigger.contains(document.activeElement)) {
        dismissTooltip(trigger, trigger.dataset.tooltipDismissedBy || "layer");
      }
    });
  }

  function updateTooltipLayerSuppression() {
    const modalOpen = Boolean(els.modalRoot && els.modalRoot.children.length);
    const notificationsOpen = Boolean(els.notificationDropdown && !els.notificationDropdown.hidden);
    const shouldSuppress = state.drawerOpen || modalOpen || notificationsOpen;

    if (!shouldSuppress) {
      document.querySelectorAll("[data-tooltip].tooltip-dismissed").forEach((trigger) => {
        if (!trigger.matches(":hover") && !trigger.contains(document.activeElement)) {
          releaseTooltip(trigger);
        }
      });
    }
  }

  function handleGlobalKeydown(event) {
    if ((event.key === "Enter" || event.key === " ") && event.target.closest) {
      const tooltipTrigger = event.target.closest("[data-tooltip]");
      if (tooltipTrigger) {
        dismissTooltip(tooltipTrigger, "keyboard");
      }
    }

    if (event.key !== "Escape") {
      return;
    }

    if (els.modalRoot.children.length) {
      closeModal();
      return;
    }

    if (state.drawerOpen) {
      closeMobileDrawer({ restoreFocus: true });
      return;
    }

    closeNotifications();
  }

  function updateScrollLock() {
    const modalOpen = Boolean(els.modalRoot && els.modalRoot.children.length);
    const shouldLock = state.drawerOpen || modalOpen;
    document.documentElement.classList.toggle("no-scroll", shouldLock);
    document.body.classList.toggle("no-scroll", shouldLock);
  }

  function isMobileNav() {
    return mobileNavMedia ? mobileNavMedia.matches : window.matchMedia(MOBILE_NAV_QUERY).matches;
  }

  function getFirstName(fullName) {
    return String(fullName || "").trim().split(/\s+/)[0] || "Student";
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function icon(name, className = "icon") {
    const path = iconPaths[name] || iconPaths.file;
    return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  }

  function simpleUserIcon(className = "student-profile-icon") {
    return `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4"></circle>
        <path d="M4.5 21c.8-4.5 3.3-7 7.5-7s6.7 2.5 7.5 7"></path>
      </svg>`;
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
