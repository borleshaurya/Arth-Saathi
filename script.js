/* =========================================================
   ARTHSAATHI AI
   Plain JavaScript
   No framework required
   No Prettier required
   ========================================================= */

/* =========================================================
   GLOBAL VARIABLES
   ========================================================= */

var modalOverlay = document.getElementById("modalOverlay");
var modalBody = document.getElementById("modalBody");
var toast = document.getElementById("toast");
var toastMessage = document.getElementById("toastMessage");
var offlineBanner = document.getElementById("offlineBanner");
var mainNav = document.getElementById("mainNav");

/* =========================================================
   PAGE LOAD
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  updateOnlineStatus();

  loadExpenses();

  updateDailyTip();

  setupNavigation();
});

/* =========================================================
   MOBILE MENU
   ========================================================= */

function toggleMenu() {
  if (!mainNav) {
    return;
  }

  mainNav.classList.toggle("open");
}

/* =========================================================
   NAVIGATION
   ========================================================= */

function setupNavigation() {
  var links = document.querySelectorAll(".nav-link");

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      links.forEach(function (item) {
        item.classList.remove("active");
      });

      link.classList.add("active");

      if (mainNav) {
        mainNav.classList.remove("open");
      }
    });
  });
}

/* =========================================================
   MODAL
   ========================================================= */

function openModal(title, subtitle, content) {
  if (!modalOverlay || !modalBody) {
    return;
  }

  modalBody.innerHTML =
    '<h2 class="modal-title">' +
    title +
    "</h2>" +
    '<p class="modal-subtitle">' +
    subtitle +
    "</p>" +
    content;

  modalOverlay.classList.add("active");
}

function closeModal() {
  if (!modalOverlay) {
    return;
  }

  modalOverlay.classList.remove("active");
}

if (modalOverlay) {
  modalOverlay.addEventListener("click", function (event) {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});

/* =========================================================
   TOAST
   ========================================================= */

function showToast(message) {
  if (!toast || !toastMessage) {
    return;
  }

  toastMessage.textContent = message;

  toast.classList.add("show");

  setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

/* =========================================================
   OFFLINE MODE
   ========================================================= */

function updateOnlineStatus() {
  if (!offlineBanner) {
    return;
  }

  if (navigator.onLine) {
    offlineBanner.classList.remove("show");
  } else {
    offlineBanner.classList.add("show");

    showToast("Offline Mode is active. Basic tools are still available.");
  }
}

window.addEventListener("online", function () {
  if (offlineBanner) {
    offlineBanner.classList.remove("show");
  }

  showToast("Internet connection restored.");
});

window.addEventListener("offline", function () {
  if (offlineBanner) {
    offlineBanner.classList.add("show");
  }

  showToast("You are offline. ArthSaathi is using offline features.");
});

function checkOfflineMode() {
  if (navigator.onLine) {
    openModal(
      "Online Mode",
      "Internet connection detected",
      '<div class="result-box success">' +
        "<h4>Connection Available</h4>" +
        "<p>" +
        "You are currently connected to the internet. " +
        "Online features can be used." +
        "</p>" +
        "</div>",
    );
  } else {
    openModal(
      "Offline Mode",
      "No internet connection detected",
      '<div class="result-box warning">' +
        "<h4>Offline Mode Active</h4>" +
        "<p>" +
        "You can continue using saved financial tools, " +
        "budget planning and expense tracking." +
        "</p>" +
        "</div>",
    );
  }
}

/* =========================================================
   VOICE AI ASSISTANT
   ========================================================= */

function openVoiceAssistant() {
  openModal(
    "Voice AI Assistant",
    "Talk to ArthSaathi using your voice",
    '<button class="primary-btn" id="startVoiceButton">' +
      '<i class="fa-solid fa-microphone"></i> Start Listening' +
      "</button>" +
      '<div id="voiceResult" class="result-box">' +
      "<h4>Voice Response</h4>" +
      "<p>Press the button and ask a financial question.</p>" +
      "</div>",
  );

  var button = document.getElementById("startVoiceButton");

  if (button) {
    button.addEventListener("click", startVoiceRecognition);
  }
}

function startVoiceRecognition() {
  var SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  var result = document.getElementById("voiceResult");

  if (!SpeechRecognition) {
    if (result) {
      result.innerHTML =
        "<h4>Voice Recognition Unavailable</h4>" +
        "<p>" +
        "Your browser does not support voice recognition. " +
        "Try using Google Chrome." +
        "</p>";
    }

    return;
  }

  var recognition = new SpeechRecognition();

  recognition.lang = "en-IN";

  recognition.interimResults = false;

  recognition.maxAlternatives = 1;

  if (result) {
    result.innerHTML =
      "<h4>Listening...</h4>" + "<p>Please speak your question.</p>";
  }

  recognition.start();

  recognition.onresult = function (event) {
    var text = event.results[0][0].transcript;

    if (result) {
      result.innerHTML =
        "<h4>You said</h4>" +
        "<p>" +
        text +
        "</p>" +
        '<div class="result-box success">' +
        "<h4>Saathi</h4>" +
        "<p>" +
        getFinancialResponse(text) +
        "</p>" +
        "</div>";
    }

    speakText(getFinancialResponse(text));
  };

  recognition.onerror = function () {
    if (result) {
      result.innerHTML =
        "<h4>Could not understand</h4>" + "<p>Please try speaking again.</p>";
    }
  };
}

function getFinancialResponse(question) {
  var text = question.toLowerCase();

  if (text.includes("budget") || text.includes("saving")) {
    return (
      "Start by listing your monthly income and essential " +
      "expenses. Then set aside a small amount for savings."
    );
  }

  if (text.includes("loan") || text.includes("credit")) {
    return (
      "Before taking a loan, compare the interest rate, " +
      "repayment period and total amount you will repay."
    );
  }

  if (text.includes("scam") || text.includes("fraud")) {
    return (
      "Never share your OTP, PIN or password. Verify the " +
      "sender before making a payment."
    );
  }

  if (text.includes("business") || text.includes("shop")) {
    return (
      "Start by calculating your initial cost, monthly " +
      "expenses, expected sales and possible profit."
    );
  }

  return (
    "I can help with budgeting, savings, scams, loans and " +
    "small business planning."
  );
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    return;
  }

  var speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-IN";

  window.speechSynthesis.cancel();

  window.speechSynthesis.speak(speech);
}

/* =========================================================
   SCAM DETECTOR
   ========================================================= */

function openScamDetector() {
  openModal(
    "AI Scam Detector",
    "Check a suspicious message or payment request",
    '<label class="modal-label">Paste Message</label>' +
      "<textarea " +
      'id="scamText" ' +
      'class="modal-textarea" ' +
      'placeholder="Paste the suspicious message here...">' +
      "</textarea>" +
      '<button class="modal-submit" onclick="detectScam()">' +
      '<i class="fa-solid fa-shield-halved"></i> Check Message' +
      "</button>" +
      '<div id="scamResult"></div>',
  );
}

function detectScam() {
  var input = document.getElementById("scamText");
  var result = document.getElementById("scamResult");

  if (!input || !result) {
    return;
  }

  var text = input.value.toLowerCase().trim();

  if (text === "") {
    result.innerHTML =
      '<div class="result-box warning">' +
      "<h4>Enter a message</h4>" +
      "<p>Please paste the suspicious message first.</p>" +
      "</div>";

    return;
  }

  var warningWords = [
    "otp",
    "urgent",
    "click this link",
    "verify your account",
    "lottery",
    "prize",
    "password",
    "pin",
    "send money",
    "claim now",
    "bank account",
    "kyc expired",
    "free money",
  ];

  var foundWords = [];

  warningWords.forEach(function (word) {
    if (text.includes(word)) {
      foundWords.push(word);
    }
  });

  if (foundWords.length >= 2) {
    result.innerHTML =
      '<div class="result-box danger">' +
      "<h4>" +
      '<i class="fa-solid fa-triangle-exclamation"></i> ' +
      "High Risk Message" +
      "</h4>" +
      "<p>" +
      "This message contains multiple common scam warning signs." +
      "</p>" +
      "<p><strong>Warning signs:</strong> " +
      foundWords.join(", ") +
      "</p>" +
      "<br>" +
      "<p>" +
      "Do not share OTPs, PINs or passwords and do not " +
      "make payments based only on this message." +
      "</p>" +
      "</div>";
  } else if (foundWords.length === 1) {
    result.innerHTML =
      '<div class="result-box warning">' +
      "<h4>Be Careful</h4>" +
      "<p>" +
      "One potential warning sign was detected: " +
      foundWords[0] +
      "</p>" +
      "<p>" +
      "Verify the message using an official source before " +
      "taking any action." +
      "</p>" +
      "</div>";
  } else {
    result.innerHTML =
      '<div class="result-box success">' +
      "<h4>No obvious warning signs detected</h4>" +
      "<p>" +
      "Our basic checker did not find common scam keywords. " +
      "Still verify important financial requests independently." +
      "</p>" +
      "</div>";
  }
}

/* =========================================================
   LANGUAGE TRANSLATOR
   ========================================================= */

function openTranslator() {
  openModal(
    "Language Translator",
    "Understand financial information in another language",
    '<label class="modal-label">Enter Text</label>' +
      "<textarea " +
      'id="translateText" ' +
      'class="modal-textarea" ' +
      'placeholder="Type your financial question...">' +
      "</textarea>" +
      '<label class="modal-label">Choose Language</label>' +
      '<select id="translateLanguage" class="modal-select">' +
      '<option value="hindi">Hindi</option>' +
      '<option value="marathi">Marathi</option>' +
      '<option value="bengali">Bengali</option>' +
      '<option value="tamil">Tamil</option>' +
      '<option value="telugu">Telugu</option>' +
      "</select>" +
      '<button class="modal-submit" onclick="translateText()">' +
      '<i class="fa-solid fa-language"></i> Translate' +
      "</button>" +
      '<div id="translationResult"></div>',
  );
}

function translateText() {
  var input = document.getElementById("translateText");
  var language = document.getElementById("translateLanguage");
  var result = document.getElementById("translationResult");

  if (!input || !language || !result) {
    return;
  }

  var text = input.value.trim();

  if (text === "") {
    result.innerHTML =
      '<div class="result-box warning">' +
      "<h4>Enter some text</h4>" +
      "<p>Please enter text to translate.</p>" +
      "</div>";

    return;
  }

  var languageName = language.options[language.selectedIndex].text;

  result.innerHTML =
    '<div class="result-box success">' +
    "<h4>" +
    languageName +
    " Translation</h4>" +
    "<p>" +
    "Demo translation prepared for: " +
    "<strong>" +
    text +
    "</strong>" +
    "</p>" +
    "<p>" +
    "For the hackathon's full version, this module can " +
    "connect to a translation API or local language model." +
    "</p>" +
    "</div>";
}

/* =========================================================
   CUSTOMER CARE
   ========================================================= */

function openCustomerCare() {
  openModal(
    "Customer Care",
    "How can ArthSaathi help you?",
    '<div class="business-list">' +
      '<button class="tool-button" onclick="showSupportMessage(\'Banking Help\')">' +
      '<i class="fa-solid fa-building-columns"></i> Banking Help' +
      "</button>" +
      '<button class="tool-button" onclick="showSupportMessage(\'UPI Help\')">' +
      '<i class="fa-solid fa-mobile-screen"></i> UPI Help' +
      "</button>" +
      '<button class="tool-button" onclick="showSupportMessage(\'Scam Help\')">' +
      '<i class="fa-solid fa-shield-halved"></i> Scam Help' +
      "</button>" +
      '<button class="tool-button" onclick="showSupportMessage(\'Government Scheme Help\')">' +
      '<i class="fa-solid fa-landmark"></i> Scheme Help' +
      "</button>" +
      "</div>" +
      '<div id="supportResult"></div>',
  );
}

function showSupportMessage(topic) {
  var result = document.getElementById("supportResult");

  if (!result) {
    return;
  }

  result.innerHTML =
    '<div class="result-box success">' +
    "<h4>" +
    topic +
    "</h4>" +
    "<p>" +
    "Please describe your issue clearly. " +
    "For sensitive financial matters, use the official " +
    "bank or government support channel." +
    "</p>" +
    "</div>";
}

/* =========================================================
   GOVERNMENT SCHEME RECOMMENDER
   ========================================================= */

function openSchemeRecommender() {
  openModal(
    "Government Scheme Recommender",
    "Tell us what you need help with",
    '<label class="modal-label">Your Category</label>' +
      '<select id="schemeCategory" class="modal-select">' +
      '<option value="farmer">Farmer</option>' +
      '<option value="woman">Woman Entrepreneur</option>' +
      '<option value="business">Small Business</option>' +
      '<option value="student">Student</option>' +
      '<option value="savings">Savings & Banking</option>' +
      "</select>" +
      '<label class="modal-label">Main Need</label>' +
      '<select id="schemeNeed" class="modal-select">' +
      '<option value="loan">Loan / Credit</option>' +
      '<option value="saving">Savings</option>' +
      '<option value="business">Business Support</option>' +
      '<option value="insurance">Insurance</option>' +
      '<option value="education">Education</option>' +
      "</select>" +
      '<button class="modal-submit" onclick="recommendScheme()">' +
      '<i class="fa-solid fa-magnifying-glass"></i> Find Recommendations' +
      "</button>" +
      '<div id="schemeResult"></div>',
  );
}

function recommendScheme() {
  var category = document.getElementById("schemeCategory");

  var need = document.getElementById("schemeNeed");

  var result = document.getElementById("schemeResult");

  if (!category || !need || !result) {
    return;
  }

  var categoryText = category.options[category.selectedIndex].text;

  var needText = need.options[need.selectedIndex].text;

  result.innerHTML =
    '<div class="result-box success">' +
    "<h4>Personalized Search</h4>" +
    "<p>" +
    "Category: <strong>" +
    categoryText +
    "</strong>" +
    "</p>" +
    "<p>" +
    "Need: <strong>" +
    needText +
    "</strong>" +
    "</p>" +
    "<br>" +
    "<p>" +
    "In the full version, ArthSaathi can connect " +
    "this profile to verified government scheme databases " +
    "to provide current eligibility information." +
    "</p>" +
    "</div>";
}

/* =========================================================
   BUDGET PLANNER
   ========================================================= */

function openBudgetPlanner() {
  openModal(
    "AI Budget Planner",
    "Create your simple monthly financial plan",
    '<label class="modal-label">Monthly Income</label>' +
      "<input " +
      'type="number" ' +
      'id="monthlyIncome" ' +
      'class="modal-input" ' +
      'placeholder="Example: 25000">' +
      '<label class="modal-label">Monthly Expenses</label>' +
      "<input " +
      'type="number" ' +
      'id="monthlyExpenses" ' +
      'class="modal-input" ' +
      'placeholder="Example: 18000">' +
      '<button class="modal-submit" onclick="calculateBudget()">' +
      '<i class="fa-solid fa-calculator"></i> Create Budget' +
      "</button>" +
      '<div id="budgetResult"></div>',
  );
}

function calculateBudget() {
  var income = parseFloat(document.getElementById("monthlyIncome").value);

  var expenses = parseFloat(document.getElementById("monthlyExpenses").value);

  var result = document.getElementById("budgetResult");

  if (!result) {
    return;
  }

  if (isNaN(income) || isNaN(expenses) || income <= 0 || expenses < 0) {
    result.innerHTML =
      '<div class="result-box warning">' +
      "<h4>Enter valid amounts</h4>" +
      "<p>Please enter your monthly income and expenses.</p>" +
      "</div>";

    return;
  }

  var savings = income - expenses;

  var recommendedSavings = income * 0.2;

  var statusClass = savings >= recommendedSavings ? "success" : "warning";

  result.innerHTML =
    '<div class="result-box ' +
    statusClass +
    '">' +
    "<h4>Budget Summary</h4>" +
    "<p>" +
    "Income: ₹" +
    income.toFixed(2) +
    "</p>" +
    "<p>" +
    "Expenses: ₹" +
    expenses.toFixed(2) +
    "</p>" +
    "<p>" +
    "Available Savings: ₹" +
    savings.toFixed(2) +
    "</p>" +
    "<p>" +
    "Suggested 20% Savings: ₹" +
    recommendedSavings.toFixed(2) +
    "</p>" +
    "<br>" +
    "<p>" +
    getBudgetAdvice(savings, recommendedSavings) +
    "</p>" +
    "</div>";
}

function getBudgetAdvice(savings, target) {
  if (savings >= target) {
    return "Great! You are meeting the suggested savings target.";
  }

  if (savings > 0) {
    return (
      "You are saving something. Consider reducing " +
      "non-essential expenses gradually."
    );
  }

  return (
    "Your current expenses are equal to or higher than " +
    "your income. Review essential and non-essential spending."
  );
}

/* =========================================================
   EXPENSE TRACKER
   ========================================================= */

function openExpenseTracker() {
  openModal(
    "Expense Tracker",
    "Record and review your daily expenses",
    '<label class="modal-label">Expense Name</label>' +
      "<input " +
      'type="text" ' +
      'id="expenseName" ' +
      'class="modal-input" ' +
      'placeholder="Example: Groceries">' +
      '<label class="modal-label">Amount</label>' +
      "<input " +
      'type="number" ' +
      'id="expenseAmount" ' +
      'class="modal-input" ' +
      'placeholder="Example: 500">' +
      '<label class="modal-label">Category</label>' +
      '<select id="expenseCategory" class="modal-select">' +
      "<option>Food</option>" +
      "<option>Transport</option>" +
      "<option>Education</option>" +
      "<option>Health</option>" +
      "<option>Business</option>" +
      "<option>Shopping</option>" +
      "<option>Other</option>" +
      "</select>" +
      '<button class="modal-submit" onclick="addExpense()">' +
      '<i class="fa-solid fa-plus"></i> Add Expense' +
      "</button>" +
      '<div id="expenseResult"></div>' +
      '<div id="expenseList"></div>',
  );

  displayExpenses();
}

function getExpenses() {
  var expenses = localStorage.getItem("arthsaathiExpenses");

  if (!expenses) {
    return [];
  }

  try {
    return JSON.parse(expenses);
  } catch (error) {
    return [];
  }
}

function saveExpenses(expenses) {
  localStorage.setItem("arthsaathiExpenses", JSON.stringify(expenses));
}

function addExpense() {
  var name = document.getElementById("expenseName").value.trim();

  var amount = parseFloat(document.getElementById("expenseAmount").value);

  var category = document.getElementById("expenseCategory").value;

  var result = document.getElementById("expenseResult");

  if (!name || isNaN(amount) || amount <= 0) {
    result.innerHTML =
      '<div class="result-box warning">' +
      "<h4>Invalid expense</h4>" +
      "<p>Please enter a name and valid amount.</p>" +
      "</div>";

    return;
  }

  var expenses = getExpenses();

  expenses.push({
    id: Date.now(),

    name: name,

    amount: amount,

    category: category,

    date: new Date().toLocaleDateString(),
  });

  saveExpenses(expenses);

  document.getElementById("expenseName").value = "";

  document.getElementById("expenseAmount").value = "";

  result.innerHTML =
    '<div class="result-box success">' +
    "<h4>Expense Added</h4>" +
    "<p>" +
    name +
    " - ₹" +
    amount.toFixed(2) +
    "</p>" +
    "</div>";

  displayExpenses();

  showToast("Expense added successfully.");
}

function displayExpenses() {
  var list = document.getElementById("expenseList");

  if (!list) {
    return;
  }

  var expenses = getExpenses();

  if (expenses.length === 0) {
    list.innerHTML =
      '<div class="result-box">' +
      "<p>No expenses recorded yet.</p>" +
      "</div>";

    return;
  }

  var total = 0;

  var html = '<div class="result-box">' + "<h4>Recent Expenses</h4>";

  expenses
    .slice(-8)
    .reverse()
    .forEach(function (expense) {
      total += Number(expense.amount);

      html +=
        '<div style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);">' +
        "<strong>" +
        escapeHtml(expense.name) +
        "</strong>" +
        "<br>" +
        '<span style="color:#829a91;">' +
        escapeHtml(expense.category) +
        " • " +
        escapeHtml(expense.date) +
        "</span>" +
        '<span style="float:right;color:#4ade80;">₹' +
        Number(expense.amount).toFixed(2) +
        "</span>" +
        "</div>";
    });

  html +=
    "<br>" +
    "<strong>Total shown: ₹" +
    total.toFixed(2) +
    "</strong>" +
    "</div>";

  list.innerHTML = html;
}

function loadExpenses() {
  getExpenses();
}

/* =========================================================
   MICRO BUSINESS ASSISTANT
   ========================================================= */

function openBusinessAssistant() {
  openModal(
    "Micro Business Assistant",
    "Build a simple business plan",
    '<label class="modal-label">Business Idea</label>' +
      "<input " +
      'type="text" ' +
      'id="businessIdea" ' +
      'class="modal-input" ' +
      'placeholder="Example: Homemade snacks">' +
      '<label class="modal-label">Starting Capital</label>' +
      "<input " +
      'type="number" ' +
      'id="businessCapital" ' +
      'class="modal-input" ' +
      'placeholder="Example: 50000">' +
      '<button class="modal-submit" onclick="createBusinessPlan()">' +
      '<i class="fa-solid fa-chart-line"></i> Create Plan' +
      "</button>" +
      '<div id="businessResult"></div>',
  );
}

function createBusinessPlan() {
  var idea = document.getElementById("businessIdea").value.trim();

  var capital = parseFloat(document.getElementById("businessCapital").value);

  var result = document.getElementById("businessResult");

  if (idea === "" || isNaN(capital) || capital <= 0) {
    result.innerHTML =
      '<div class="result-box warning">' +
      "<h4>Enter valid information</h4>" +
      "<p>Please enter your business idea and starting capital.</p>" +
      "</div>";

    return;
  }

  var setupAmount = capital * 0.5;

  var workingCapital = capital * 0.3;

  var emergencyAmount = capital * 0.2;

  result.innerHTML =
    '<div class="result-box success">' +
    "<h4>Starter Plan</h4>" +
    "<p>" +
    "Business: <strong>" +
    escapeHtml(idea) +
    "</strong>" +
    "</p>" +
    "<p>" +
    "Initial Setup: ₹" +
    setupAmount.toFixed(2) +
    "</p>" +
    "<p>" +
    "Working Capital: ₹" +
    workingCapital.toFixed(2) +
    "</p>" +
    "<p>" +
    "Emergency Reserve: ₹" +
    emergencyAmount.toFixed(2) +
    "</p>" +
    "<br>" +
    "<p>" +
    "Keep basic records of sales, expenses and cash flow " +
    "from the beginning." +
    "</p>" +
    "</div>";
}

/* =========================================================
   BACHAT GAT
   ========================================================= */

function openBachatGat() {
  openModal(
    "Bachat Gat Support",
    "Learn about group savings and community finance",
    '<div class="result-box success">' +
      "<h4>What is a Bachat Gat?</h4>" +
      "<p>" +
      "A Bachat Gat is a savings-oriented community group " +
      "where members work together toward financial goals." +
      "</p>" +
      "</div>" +
      '<div class="business-list">' +
      "<div>" +
      '<i class="fa-solid fa-piggy-bank"></i> ' +
      "Regular group savings" +
      "</div>" +
      "<div>" +
      '<i class="fa-solid fa-users"></i> ' +
      "Community cooperation" +
      "</div>" +
      "<div>" +
      '<i class="fa-solid fa-chart-line"></i> ' +
      "Financial planning" +
      "</div>" +
      "<div>" +
      '<i class="fa-solid fa-handshake"></i> ' +
      "Collective support" +
      "</div>" +
      "</div>",
  );
}

/* =========================================================
   DAILY FINANCIAL TIPS
   ========================================================= */

var financialTips = [
  "Track your daily expenses so you know where your money goes.",

  "Keep an emergency savings amount for unexpected needs.",

  "Never share your OTP, PIN or banking password with anyone.",

  "Compare loan terms carefully before borrowing money.",

  "Set a small savings goal and contribute regularly.",

  "Separate personal money from business money.",

  "Verify financial messages through official channels.",

  "Write down your monthly income and essential expenses.",
];

function updateDailyTip() {
  var tipElement = document.getElementById("dailyTip");

  if (!tipElement) {
    return;
  }

  var day = new Date().getDate();

  var index = day % financialTips.length;

  tipElement.textContent = financialTips[index];
}

function showDailyTip() {
  var index = Math.floor(Math.random() * financialTips.length);

  var tip = financialTips[index];

  var tipElement = document.getElementById("dailyTip");

  if (tipElement) {
    tipElement.textContent = tip;
  }

  openModal(
    "Today's Financial Tip",
    "One small step can improve your financial habits",
    '<div class="result-box success">' +
      '<i class="fa-solid fa-lightbulb"></i>' +
      "<p>" +
      tip +
      "</p>" +
      "</div>",
  );
}

/* =========================================================
   MENTOR CONNECTIVITY
   ========================================================= */

function openMentors() {
  openModal(
    "Mentor Connectivity",
    "Choose the type of mentor you need",
    '<div class="business-list">' +
      '<button class="tool-button" onclick="connectMentor(\'Financial Mentor\')">' +
      '<i class="fa-solid fa-coins"></i> Financial Mentor' +
      "</button>" +
      '<button class="tool-button" onclick="connectMentor(\'Business Mentor\')">' +
      '<i class="fa-solid fa-store"></i> Business Mentor' +
      "</button>" +
      '<button class="tool-button" onclick="connectMentor(\'Community Mentor\')">' +
      '<i class="fa-solid fa-people-group"></i> Community Mentor' +
      "</button>" +
      '<button class="tool-button" onclick="connectMentor(\'Women Entrepreneurship Mentor\')">' +
      '<i class="fa-solid fa-person-dress"></i> Women Entrepreneurship' +
      "</button>" +
      "</div>" +
      '<div id="mentorResult"></div>',
  );
}

function connectMentor(mentorType) {
  var result = document.getElementById("mentorResult");

  if (result) {
    result.innerHTML =
      '<div class="result-box success">' +
      "<h4>" +
      escapeHtml(mentorType) +
      "</h4>" +
      "<p>" +
      "Mentor connectivity is available in this " +
      "prototype. In the full hackathon system, this " +
      "can connect users with verified mentors through " +
      "a backend service." +
      "</p>" +
      "</div>";
  } else {
    showToast(mentorType + " connection selected.");
  }
}

/* =========================================================
   HTML SAFETY HELPER
   ========================================================= */

function escapeHtml(text) {
  var div = document.createElement("div");

  div.textContent = text;

  return div.innerHTML;
}

/* =========================================================
   CLOSE MODAL WHEN CLICKING CLOSE BUTTON
   ========================================================= */

document.addEventListener("click", function (event) {
  if (event.target.closest && event.target.closest(".modal-close")) {
    closeModal();
  }
});

/* =========================================================
   SMOOTH SCROLL
   ========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    var targetId = link.getAttribute("href");

    if (targetId && targetId !== "#") {
      var target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  });
});

/* =========================================================
   SIMPLE SCROLL NAVIGATION
   ========================================================= */

window.addEventListener("scroll", function () {
  var sections = document.querySelectorAll("section[id]");

  var links = document.querySelectorAll(".nav-link");

  var currentSection = "";

  sections.forEach(function (section) {
    var sectionTop = section.offsetTop - 150;

    var sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  links.forEach(function (link) {
    link.classList.remove("active");

    var href = link.getAttribute("href");

    if (href === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

/* =========================================================
   WELCOME MESSAGE
   ========================================================= */

setTimeout(function () {
  showToast("Welcome to ArthSaathi AI!");
}, 1200);

/* =========================================================
   END OF SCRIPT
   ========================================================= */
