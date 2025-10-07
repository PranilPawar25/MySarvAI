// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Check if user is authenticated
    checkAuthentication();

    // Initialize currency
    initializeCurrency();

    // Initialize dashboard
    initializeDashboard();

    // Initialize charts
    initializeCharts();

    // Initialize transactions
    initializeTransactions();

    // Setup event listeners
    setupEventListeners();
});

// Check if user is authenticated
function checkAuthentication() {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('user');

    if (token && user) {
        // Update user info in the dashboard if authenticated
        const userData = JSON.parse(user);
        updateUserInfo(userData);
    } else {
        // Show default user info for demo purposes
        updateUserInfo({
            name: 'Pranu',
            email: 'demo@mysavrai.com',
            picture: 'https://via.placeholder.com/40'
        });
    }
}

// Update user information in the dashboard
function updateUserInfo(user) {
    const userName = user.firstName || user.name || user.email.split('@')[0];
    const userEmail = user.email;
    const userPicture = user.picture || 'https://via.placeholder.com/40';

    // Update welcome message
    const welcomeUserName = document.getElementById('welcomeUserName');
    if (welcomeUserName) {
        welcomeUserName.textContent = userName + '!';
    }

    // Update user dropdown
    const userNameElement = document.getElementById('userName');
    const userEmailElement = document.getElementById('userEmail');
    const userAvatar = document.getElementById('userAvatar');

    if (userNameElement) userNameElement.textContent = userName;
    if (userEmailElement) userEmailElement.textContent = userEmail;
    if (userAvatar) userAvatar.src = userPicture;
}

// Initialize dashboard
function initializeDashboard() {
    console.log('Initializing dashboard with currency:', currentCurrency);

    // Load user's financial data
    loadFinancialData();

    // Update stats cards with real data
    updateStatsCards();
}

// Currency configuration
const currencies = {
    USD: { symbol: '$', rate: 1, name: 'US Dollar' },
    EUR: { symbol: '€', rate: 0.85, name: 'Euro' },
    INR: { symbol: '₹', rate: 83.12, name: 'Indian Rupee' },
    AED: { symbol: 'د.إ', rate: 3.67, name: 'UAE Dirham' }
};

// Current currency state
let currentCurrency = 'USD';

// Initialize currency
function initializeCurrency() {
    console.log('Initializing currency system');

    // Load saved currency from localStorage
    const savedCurrency = localStorage.getItem('selectedCurrency');
    console.log('Saved currency from localStorage:', savedCurrency);

    if (savedCurrency && currencies[savedCurrency]) {
        currentCurrency = savedCurrency;
        console.log('Using saved currency:', currentCurrency);
    } else {
        console.log('Using default currency:', currentCurrency);
    }

    // Set dropdown value
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
        currencySelect.value = currentCurrency;
        console.log('Set dropdown to:', currentCurrency);
    } else {
        console.error('Currency dropdown not found during initialization');
    }
}

// Convert amount to selected currency (just return same amount, no conversion)
function convertCurrency(amount, fromCurrency = 'USD', toCurrency = currentCurrency) {
    // Just return the same amount, only change the symbol
    return amount;
}

// Format currency with proper symbol
function formatCurrencyValue(amount, currency = currentCurrency) {
    if (!currencies[currency]) {
        console.error('Invalid currency in formatting:', currency);
        return `$${amount.toFixed(2)}`;
    }

    // Just use the same amount with different symbol
    const symbol = currencies[currency].symbol;

    const formatted = `${symbol}${amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;

    console.log(`Formatted ${amount} with ${currency} symbol: ${formatted}`);
    return formatted;
}

// Load financial data (mock data for now)
function loadFinancialData() {
    // In production, this would fetch real data from the backend
    const mockData = {
        currentBalance: 0.00,
        totalIncome: 0.00,
        totalExpenses: 0.00,
        savingsThisMonth: 0.00,
        expenseBreakdown: {
            groceries: 0,
            dining: 0,
            transport: 0,
            shopping: 0
        },
        savingsTrend: [0, 0, 0, 0, 0, 0],
        recentTransactions: []
    };

    // Store data globally for charts
    window.dashboardData = mockData;

    return mockData;
}

// Update stats cards
function updateStatsCards() {
    const data = window.dashboardData;
    console.log('Updating stats cards with currency:', currentCurrency);

    // Update stat values with current currency
    const statValues = document.querySelectorAll('.stat-value');
    console.log('Found', statValues.length, 'stat value elements');

    if (statValues.length >= 4) {
        const formattedValues = [
            formatCurrencyValue(data.currentBalance),
            formatCurrencyValue(data.totalIncome),
            formatCurrencyValue(data.totalExpenses),
            formatCurrencyValue(data.savingsThisMonth)
        ];

        console.log('Formatted values:', formattedValues);

        statValues[0].textContent = formattedValues[0];
        statValues[1].textContent = formattedValues[1];
        statValues[2].textContent = formattedValues[2];
        statValues[3].textContent = formattedValues[3];
    }
}

// Initialize charts
function initializeCharts() {
    initializeExpenseChart();
    initializeSavingsChart();
}

// Initialize expense breakdown chart
function initializeExpenseChart() {
    const ctx = document.getElementById('expenseChart');
    if (!ctx) return;

    const data = window.dashboardData.expenseBreakdown;

    // Store chart instance for updates
    window.expenseChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Groceries', 'Dining', 'Transport', 'Shopping'],
            datasets: [{
                data: [data.groceries, data.dining, data.transport, data.shopping],
                backgroundColor: [
                    '#3b82f6',
                    '#06b6d4',
                    '#10b981',
                    '#ef4444'
                ],
                borderWidth: 0,
                cutout: '60%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// Initialize savings trend chart
function initializeSavingsChart() {
    const ctx = document.getElementById('savingsChart');
    if (!ctx) return;

    const data = window.dashboardData.savingsTrend;
    // Use original data without conversion

    // Store chart instance for updates
    window.savingsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['May 2023', 'Jun 2023', 'Jul 2023', 'Aug 2023', 'Sep 2023', 'Oct 2023'],
            datasets: [{
                label: 'Savings',
                data: data,
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#2563eb',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    min: 0,
                    grid: {
                        color: '#f1f5f9'
                    },
                    ticks: {
                        callback: function (value) {
                            return currencies[currentCurrency].symbol + value.toLocaleString();
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // User dropdown toggle
    const userAvatar = document.getElementById('userAvatar');
    const userDropdown = document.getElementById('userDropdown');

    if (userAvatar && userDropdown) {
        userAvatar.addEventListener('click', function (e) {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function () {
            userDropdown.classList.remove('active');
        });

        userDropdown.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    }

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            logout();
        });
    }

    // Add transaction button
    const addTransactionBtn = document.getElementById('addTransactionBtn');
    if (addTransactionBtn) {
        addTransactionBtn.addEventListener('click', function () {
            openTransactionModal();
        });
    }

    // Currency selector
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
        console.log('Currency selector found, adding event listener');
        currencySelect.addEventListener('change', function () {
            const newCurrency = this.value;
            console.log('Currency selector changed to:', newCurrency);
            changeCurrency(newCurrency);
        });
    } else {
        console.error('Currency selector not found');
    }

    // Sidebar logout button
    const sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');
    if (sidebarLogoutBtn) {
        sidebarLogoutBtn.addEventListener('click', function () {
            logout();
        });
    }

    // Chatbot float button
    const chatbotFloat = document.getElementById('chatbotFloat');
    if (chatbotFloat) {
        chatbotFloat.addEventListener('click', function () {
            openChatbot();
        });
    }

    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();

            const section = this.dataset.section;

            // Handle navigation
            if (section === 'home') {
                // Navigate to home page
                window.location.href = '/';
            } else {
                // Remove active class from all items
                navItems.forEach(nav => nav.classList.remove('active'));

                // Add active class to clicked item
                this.classList.add('active');

                console.log('Navigating to:', section);
            }
        });
    });
}

// Change currency function
function changeCurrency(newCurrency) {
    if (!currencies[newCurrency]) {
        console.error('Invalid currency:', newCurrency);
        return;
    }

    console.log('Changing currency from', currentCurrency, 'to', newCurrency);
    currentCurrency = newCurrency;

    // Save to localStorage
    localStorage.setItem('selectedCurrency', newCurrency);

    // Update all currency displays
    updateStatsCards();
    updateCharts();
    updateCurrencySymbol(); // Update modal currency symbol

    // Show currency change notification
    showCurrencyChangeNotification(newCurrency);
}

// Update charts with new currency
function updateCharts() {
    // Update savings chart (just change symbol, keep same data)
    if (window.savingsChart) {
        // Data stays the same, just update the symbol
        window.savingsChart.options.scales.y.ticks.callback = function (value) {
            return currencies[currentCurrency].symbol + value.toLocaleString();
        };
        window.savingsChart.update();
    }

    // Update transactions display
    renderTransactions();
}

// Update expense breakdown for pie chart
function updateExpenseBreakdown(category, amount) {
    if (!window.dashboardData.expenseBreakdown) {
        window.dashboardData.expenseBreakdown = {
            groceries: 0,
            dining: 0,
            transport: 0,
            shopping: 0
        };
    }
    
    // Map category names to chart categories
    const categoryMap = {
        'grocery': 'groceries',
        'groceries': 'groceries',
        'eating out': 'dining',
        'dining': 'dining',
        'food': 'dining',
        'transport': 'transport',
        'taxi': 'transport',
        'car': 'transport',
        'shopping': 'shopping',
        'clothes': 'shopping',
        'bills': 'shopping',
        'communication': 'shopping',
        'health': 'groceries',
        'home': 'groceries',
        'entertainment': 'dining',
        'sports': 'transport',
        'pets': 'groceries',
        'toiletry': 'groceries',
        'other': 'shopping'
    };
    
    const mappedCategory = categoryMap[category.toLowerCase()] || 'shopping';
    window.dashboardData.expenseBreakdown[mappedCategory] += amount;
}

// Update savings trend for line chart
function updateSavingsTrend() {
    if (!window.dashboardData.savingsTrend) {
        window.dashboardData.savingsTrend = [0, 0, 0, 0, 0, 0];
    }
    
    // Add current savings to the end of the trend
    const currentSavings = window.dashboardData.savingsThisMonth;
    window.dashboardData.savingsTrend.push(currentSavings);
    
    // Keep only last 6 months
    if (window.dashboardData.savingsTrend.length > 6) {
        window.dashboardData.savingsTrend.shift();
    }
}

// Update charts with new data
function updateChartsWithNewData() {
    // Update expense pie chart
    if (window.expenseChart) {
        const breakdown = window.dashboardData.expenseBreakdown;
        window.expenseChart.data.datasets[0].data = [
            breakdown.groceries || 0,
            breakdown.dining || 0,
            breakdown.transport || 0,
            breakdown.shopping || 0
        ];
        window.expenseChart.update();
    }
    
    // Update savings line chart
    if (window.savingsChart) {
        window.savingsChart.data.datasets[0].data = window.dashboardData.savingsTrend;
        window.savingsChart.update();
    }
}

// Show currency change notification
function showCurrencyChangeNotification(currency) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'currency-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${currencies[currency].symbol}</span>
            <span class="notification-text">Currency changed to ${currencies[currency].name}</span>
        </div>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Hide and remove notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Initialize transactions
function initializeTransactions() {
    renderTransactions();
}

// Render transactions list
function renderTransactions() {
    const transactionsList = document.getElementById('transactionsList');
    if (!transactionsList) return;

    const transactions = window.dashboardData.recentTransactions;

    transactionsList.innerHTML = transactions.map(transaction => {
        const formattedAmount = formatCurrencyValue(Math.abs(transaction.amount));
        const amountDisplay = transaction.type === 'expense' ? `-${formattedAmount}` : `+${formattedAmount}`;

        return `
            <div class="transaction-item" data-id="${transaction.id}">
                <div class="transaction-icon ${transaction.type}">
                    ${transaction.type === 'expense' ? '⊖' : '⊕'}
                </div>
                <div class="transaction-details">
                    <div class="transaction-name">${transaction.name}</div>
                    <div class="transaction-meta">
                        <span class="transaction-date">${transaction.date}</span>
                        <span class="transaction-category category-${transaction.category}">${transaction.category}</span>
                    </div>
                </div>
                <div class="transaction-amount ${transaction.type}">${amountDisplay}</div>
                <button class="transaction-delete" onclick="deleteTransaction(${transaction.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
        `;
    }).join('');
}

// Delete transaction function
function deleteTransaction(transactionId) {
    // Show confirmation dialog
    if (confirm('Are you sure you want to delete this transaction?')) {
        // Remove transaction from data
        window.dashboardData.recentTransactions = window.dashboardData.recentTransactions.filter(
            transaction => transaction.id !== transactionId
        );

        // Re-render transactions
        renderTransactions();

        // Show success message
        showTransactionDeletedNotification();
    }
}

// Show transaction deleted notification
function showTransactionDeletedNotification() {
    const notification = document.createElement('div');
    notification.className = 'currency-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">🗑️</span>
            <span class="notification-text">Transaction deleted successfully</span>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Logout function
function logout() {
    // Clear authentication data
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');

    // Redirect to home page
    window.location.href = '/';
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Utility function to format percentage
function formatPercentage(value) {
    return (value > 0 ? '+' : '') + value.toFixed(1) + '%';
}

// Transaction Modal State
let currentTransactionType = 'expense';
let lastUsedTransactionType = localStorage.getItem('lastTransactionType') || 'expense';

// Categories for different transaction types
const transactionCategories = {
    expense: [
        'Food & Dining',
        'Groceries',
        'Transportation',
        'Shopping',
        'Entertainment',
        'Bills & Utilities',
        'Healthcare',
        'Education',
        'Travel',
        'Other'
    ],
    income: [
        'Salary',
        'Freelance',
        'Investment',
        'Business',
        'Rental',
        'Gift',
        'Bonus',
        'Other'
    ]
};

// Open transaction modal
function openTransactionModal() {
    const modal = document.getElementById('transactionModal');
    const modalElement = modal.querySelector('.transaction-modal');

    // Set initial state
    currentTransactionType = lastUsedTransactionType;

    // Update UI for the saved transaction type
    updateTransactionType(currentTransactionType);

    // Set current date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('transactionDate').value = today;

    // Update currency symbol
    updateCurrencySymbol();

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus on amount input
    setTimeout(() => {
        document.getElementById('transactionAmount').focus();
    }, 300);

    // Setup modal event listeners
    setupTransactionModalListeners();
}

// Close transaction modal
function closeTransactionModal() {
    const modal = document.getElementById('transactionModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';

    // Clear form
    clearTransactionForm();
}

// Setup transaction modal event listeners
function setupTransactionModalListeners() {
    // Tab switching
    const expenseTab = document.getElementById('expenseTab');
    const incomeTab = document.getElementById('incomeTab');
    const tabsContainer = document.querySelector('.transaction-tabs');
    const modalElement = document.querySelector('.transaction-modal');

    expenseTab.addEventListener('click', () => {
        currentTransactionType = 'expense';
        updateTransactionType('expense');
    });

    incomeTab.addEventListener('click', () => {
        currentTransactionType = 'income';
        updateTransactionType('income');
    });

    // Close modal
    const closeBtn = document.getElementById('closeTransactionModal');
    const cancelBtn = document.getElementById('cancelTransaction');
    const overlay = document.getElementById('transactionModal');

    closeBtn.addEventListener('click', closeTransactionModal);
    cancelBtn.addEventListener('click', closeTransactionModal);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeTransactionModal();
        }
    });

    // Form submission
    const form = document.getElementById('transactionForm');
    form.addEventListener('submit', handleTransactionSubmit);

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closeTransactionModal();
        }
    });
}

// Update transaction type (expense/income)
function updateTransactionType(type) {
    const tabsContainer = document.querySelector('.transaction-tabs');
    const modalElement = document.querySelector('.transaction-modal');
    const expenseTab = document.getElementById('expenseTab');
    const incomeTab = document.getElementById('incomeTab');
    const categorySelect = document.getElementById('transactionCategory');
    const amountInput = document.getElementById('transactionAmount');

    // Update active tab
    expenseTab.classList.toggle('active', type === 'expense');
    incomeTab.classList.toggle('active', type === 'income');

    // Update tabs container class
    tabsContainer.classList.toggle('income-mode', type === 'income');
    modalElement.classList.toggle('income-mode', type === 'income');

    // Update categories
    populateCategories(type);

    // Update placeholder text
    if (type === 'expense') {
        amountInput.placeholder = 'Enter amount you spent';
    } else {
        amountInput.placeholder = 'Enter amount you earned';
    }

    // Save last used type
    lastUsedTransactionType = type;
    localStorage.setItem('lastTransactionType', type);
}

// Populate categories based on transaction type
function populateCategories(type) {
    const categorySelect = document.getElementById('transactionCategory');
    const categories = transactionCategories[type];

    // Clear existing options
    categorySelect.innerHTML = '<option value="">Select category</option>';

    // Add categories
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.toLowerCase().replace(/\s+/g, '-');
        option.textContent = category;
        categorySelect.appendChild(option);
    });
}

// Update currency symbol in modal
function updateCurrencySymbol() {
    const currencySymbol = document.getElementById('currencySymbol');
    if (currencySymbol) {
        currencySymbol.textContent = currencies[currentCurrency].symbol;
    }
}

// Handle transaction form submission
async function handleTransactionSubmit(e) {
    e.preventDefault();

    // Clear previous errors
    clearErrors();

    // Get form data
    const amount = parseFloat(document.getElementById('transactionAmount').value);
    const category = document.getElementById('transactionCategory').value;
    const date = document.getElementById('transactionDate').value;
    const description = document.getElementById('transactionDescription').value;

    // Validate form
    let isValid = true;

    if (!amount || amount <= 0) {
        showError('amountError', 'Please enter a valid amount');
        isValid = false;
    }

    if (!category) {
        showError('categoryError', 'Please select a category');
        isValid = false;
    }

    if (!date) {
        showError('dateError', 'Please select a date');
        isValid = false;
    }

    if (!isValid) return;

    // Show loading state
    const submitBtn = document.querySelector('.add-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');

    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnSpinner.style.display = 'flex';

    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Create transaction object
        const transaction = {
            id: Date.now(),
            name: description || getCategoryDisplayName(category),
            category: category,
            date: formatDate(date),
            amount: currentTransactionType === 'expense' ? -amount : amount,
            type: currentTransactionType
        };

        // Add to dashboard data
        window.dashboardData.recentTransactions.unshift(transaction);

        // Update dashboard
        updateDashboardAfterTransaction(transaction);

        // Close modal
        closeTransactionModal();

        // Show success toast
        showSuccessToast();

    } catch (error) {
        console.error('Error adding transaction:', error);
        showError('amountError', 'Failed to add transaction. Please try again.');
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        btnText.style.display = 'block';
        btnSpinner.style.display = 'none';
    }
}

// Update dashboard after adding transaction
function updateDashboardAfterTransaction(transaction) {
    // Update stats
    if (transaction.type === 'expense') {
        window.dashboardData.totalExpenses += Math.abs(transaction.amount);
        window.dashboardData.currentBalance -= Math.abs(transaction.amount);
        
        // Update expense breakdown for pie chart
        updateExpenseBreakdown(transaction.category, Math.abs(transaction.amount));
    } else {
        window.dashboardData.totalIncome += Math.abs(transaction.amount);
        window.dashboardData.currentBalance += Math.abs(transaction.amount);
    }

    // Update savings
    window.dashboardData.savingsThisMonth = window.dashboardData.totalIncome - window.dashboardData.totalExpenses;
    
    // Update savings trend for line chart
    updateSavingsTrend();

    // Refresh UI
    updateStatsCards();
    renderTransactions();

    // Update charts with new data
    updateChartsWithNewData();
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

// Clear all error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.classList.remove('show');
        element.textContent = '';
    });
}

// Clear transaction form
function clearTransactionForm() {
    document.getElementById('transactionForm').reset();
    clearErrors();

    // Reset to today's date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('transactionDate').value = today;
}

// Get category display name
function getCategoryDisplayName(categoryValue) {
    const allCategories = [...transactionCategories.expense, ...transactionCategories.income];
    return allCategories.find(cat =>
        cat.toLowerCase().replace(/\s+/g, '-') === categoryValue
    ) || categoryValue;
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

// Show success toast
function showSuccessToast() {
    const toast = document.getElementById('successToast');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Chatbot State
let chatHistory = [];
let isTyping = false;

// Open chatbot function
function openChatbot() {
    const modal = document.getElementById('chatbotModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Setup chatbot listeners
    setupChatbotListeners();

    // Focus on input
    setTimeout(() => {
        document.getElementById('chatbotInput').focus();
    }, 300);
}

// Close chatbot function
function closeChatbot() {
    const modal = document.getElementById('chatbotModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Setup chatbot event listeners
function setupChatbotListeners() {
    const closeBtn = document.getElementById('closeChatbot');
    const minimizeBtn = document.getElementById('minimizeChatbot');
    const sendBtn = document.getElementById('sendMessage');
    const input = document.getElementById('chatbotInput');
    const overlay = document.getElementById('chatbotModal');
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');

    // Close chatbot
    closeBtn.addEventListener('click', closeChatbot);

    // Minimize chatbot
    minimizeBtn.addEventListener('click', toggleMinimize);

    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeChatbot();
        }
    });

    // Send message
    sendBtn.addEventListener('click', sendMessage);

    // Input handling
    input.addEventListener('input', handleInputChange);
    input.addEventListener('keydown', handleKeyDown);

    // Quick actions
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const message = btn.dataset.message;
            sendUserMessage(message);
        });
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closeChatbot();
        }
    });
}

// Toggle minimize chatbot
function toggleMinimize() {
    const modal = document.querySelector('.chatbot-modal');
    modal.classList.toggle('minimized');
}

// Handle input change
function handleInputChange() {
    const input = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('sendMessage');

    // Auto-resize textarea
    input.style.height = 'auto';
    input.style.height = input.scrollHeight + 'px';

    // Enable/disable send button
    sendBtn.disabled = !input.value.trim();
}

// Handle key down
function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

// Send message
function sendMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();

    if (!message || isTyping) return;

    sendUserMessage(message);
    input.value = '';
    input.style.height = 'auto';
    document.getElementById('sendMessage').disabled = true;
}

// Send user message
function sendUserMessage(message) {
    // Add user message to chat
    addMessageToChat('user', message);

    // Hide quick actions after first message
    const quickActions = document.getElementById('quickActions');
    if (chatHistory.length === 1) {
        quickActions.style.display = 'none';
    }

    // Show typing indicator
    showTypingIndicator();

    // Simulate AI response
    setTimeout(() => {
        generateAIResponse(message);
    }, 1000 + Math.random() * 2000); // Random delay 1-3 seconds
}

// Add message to chat
function addMessageToChat(sender, message, isLoading = false) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    if (isLoading) {
        messageDiv.classList.add('loading-message');
    }

    const avatarSVG = sender === 'ai' ?
        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2"/>
        </svg>` :
        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" stroke-width="2"/>
            <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
        </svg>`;

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    messageDiv.innerHTML = `
        <div class="message-avatar">
            ${avatarSVG}
        </div>
        <div class="message-content">
            <div class="message-text">
                ${isLoading ?
            `<div class="loading-dots"><span></span><span></span><span></span></div>` :
            message
        }
            </div>
            ${!isLoading ? `<div class="message-time">${currentTime}</div>` : ''}
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
    scrollToBottom();

    // Store in chat history
    if (!isLoading) {
        chatHistory.push({ sender, message, timestamp: new Date() });
    }

    return messageDiv;
}

// Show typing indicator
function showTypingIndicator() {
    isTyping = true;
    const typingIndicator = document.getElementById('typingIndicator');
    typingIndicator.style.display = 'flex';
}

// Hide typing indicator
function hideTypingIndicator() {
    isTyping = false;
    const typingIndicator = document.getElementById('typingIndicator');
    typingIndicator.style.display = 'none';
}

// Generate AI response
async function generateAIResponse(userMessage) {
    hideTypingIndicator();

    // Add loading message
    const loadingMessage = addMessageToChat('ai', '', true);

    try {
        // Get user name for personalization
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const userName = user.firstName || user.name || 'User';

        // Get user email from localStorage
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        const userEmail = userData.email || '';

        // Call backend API
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: userMessage,
                userName: userName,
                userEmail: userEmail
            })
        });

        const data = await response.json();

        // Remove loading message
        loadingMessage.remove();

        if (data.success) {
            // Add AI response
            addMessageToChat('ai', data.response);
        } else {
            // Fallback to local response
            const fallbackResponse = getAIResponse(userMessage);
            addMessageToChat('ai', fallbackResponse);
        }

    } catch (error) {
        console.error('Error calling AI API:', error);

        // Remove loading message
        loadingMessage.remove();

        // Fallback to local response
        const fallbackResponse = getAIResponse(userMessage);
        addMessageToChat('ai', fallbackResponse);
    }
}

// Get AI response based on user message
function getAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    const userData = window.dashboardData;

    // Financial analysis responses
    if (lowerMessage.includes('spending') || lowerMessage.includes('expense')) {
        return `📊 Based on your current data, you've spent ${formatCurrencyValue(userData.totalExpenses)} this month. Your largest expense categories are:
        
        • Groceries: ${formatCurrencyValue(userData.totalExpenses * 0.4)}
        • Dining: ${formatCurrencyValue(userData.totalExpenses * 0.25)}
        • Transportation: ${formatCurrencyValue(userData.totalExpenses * 0.2)}
        
        Would you like tips on reducing expenses in any of these areas?`;
    }

    if (lowerMessage.includes('save') || lowerMessage.includes('saving')) {
        const savingsRate = ((userData.savingsThisMonth / userData.totalIncome) * 100).toFixed(1);
        return `💰 Great question! You're currently saving ${formatCurrencyValue(userData.savingsThisMonth)} per month (${savingsRate}% of your income).
        
        Here are some personalized tips:
        • Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings
        • Set up automatic transfers to savings
        • Review subscriptions and cancel unused ones
        • Cook at home more often to reduce dining expenses
        
        Would you like me to help you set a specific savings goal?`;
    }

    if (lowerMessage.includes('budget') || lowerMessage.includes('plan')) {
        return `📋 Let's create a budget plan! Based on your income of ${formatCurrencyValue(userData.totalIncome)}, here's a suggested breakdown:
        
        🏠 Needs (50%): ${formatCurrencyValue(userData.totalIncome * 0.5)}
        🎯 Wants (30%): ${formatCurrencyValue(userData.totalIncome * 0.3)}
        💰 Savings (20%): ${formatCurrencyValue(userData.totalIncome * 0.2)}
        
        You're currently spending ${formatCurrencyValue(userData.totalExpenses)}. Would you like help adjusting your spending to meet these targets?`;
    }

    if (lowerMessage.includes('goal') || lowerMessage.includes('target')) {
        return `🎯 Setting financial goals is smart! Here are some goal ideas based on your current situation:
        
        📅 Short-term (1-3 months):
        • Build an emergency fund of ${formatCurrencyValue(userData.totalExpenses * 3)}
        
        📅 Medium-term (6-12 months):
        • Save ${formatCurrencyValue(userData.totalIncome * 6)} for major purchases
        
        📅 Long-term (1+ years):
        • Investment portfolio or retirement savings
        
        Which type of goal interests you most?`;
    }

    if (lowerMessage.includes('income') || lowerMessage.includes('earn')) {
        return `💵 Your current monthly income is ${formatCurrencyValue(userData.totalIncome)}. Here are some ways to potentially increase it:
        
        • Freelance or side gigs in your spare time
        • Skill development for career advancement
        • Passive income through investments
        • Selling items you no longer need
        
        Would you like specific suggestions based on your skills or interests?`;
    }

    // Default responses for common greetings and general questions
    const responses = [
        `I'm here to help you make smarter financial decisions! Your current balance is ${formatCurrencyValue(userData.currentBalance)}. What would you like to know about your finances?`,

        `Looking at your financial data, you're doing well with ${formatCurrencyValue(userData.savingsThisMonth)} in savings this month! How can I help you optimize your finances further?`,

        `I can help you analyze your spending patterns, create budgets, or set savings goals. Your total expenses this month are ${formatCurrencyValue(userData.totalExpenses)}. What specific area would you like to focus on?`,

        `Based on your transaction history, I notice you spend most on groceries and dining. Would you like tips on managing these expenses or advice on other financial topics?`,

        `Your financial health looks good! You have ${formatCurrencyValue(userData.currentBalance)} available. I can help with budgeting, saving strategies, or expense analysis. What interests you most?`
    ];

    return responses[Math.floor(Math.random() * responses.length)];
}

// Scroll to bottom of messages
function scrollToBottom() {
    const messagesContainer = document.getElementById('chatbotMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}