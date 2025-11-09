/* ============================================
   STUDY CHINA PORTAL - JAVASCRIPT
   ============================================
   
   This file handles all interactive features
   like buttons, filters, and local storage
*/

// ============================================
// GLOBAL VARIABLES
// ============================================

/* Array to store saved university IDs */
let savedUniversities = JSON.parse(localStorage.getItem('savedUnis')) || [];

/* Log startup message */
console.log('🚀 Study China Portal loaded!');
console.log('Saved universities:', savedUniversities);

// ============================================
// INITIALIZATION
// ============================================

/* Run when page fully loads */
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Page loaded - initializing');
    
    /* Run setup functions */
    initializeEventListeners();
    loadSavedUniversities();
    setupMobileMenu();
    
    console.log('✅ All initialization complete');
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================

/**
 * Setup mobile hamburger menu
 * Shows/hides navigation on mobile devices
 */
function setupMobileMenu() {
    console.log('📱 Setting up mobile menu');
    
    /* Get hamburger button */
    const hamburger = document.querySelector('.hamburger');
    
    /* Get navigation menu */
    const navMenu = document.querySelector('.nav-menu');
    
    /* If hamburger exists, add click listener */
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            console.log('🍔 Hamburger clicked');
            
            /* Toggle active class to show/hide menu */
            navMenu.classList.toggle('active');
        });
    }
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================

/**
 * Initialize all event listeners
 * Runs once when page loads
 */
function initializeEventListeners() {
    console.log('🔗 Setting up event listeners');
    
    /* Get all save buttons (heart icons) */
    const saveButtons = document.querySelectorAll('.btn-save');
    
    console.log(`Found ${saveButtons.length} save buttons`);
    
    /* Loop through each save button */
    saveButtons.forEach((button, index) => {
        /* Add click event to each button */
        button.addEventListener('click', function(e) {
            /* Stop default action */
            e.preventDefault();
            
            /* Get university ID (index + 1) */
            const uniId = index + 1;
            
            console.log(`❤️ Save button clicked for university ${uniId}`);
            
            /* Save the university */
            saveUniversity(uniId);
            
            /* Update button appearance */
            updateSaveButtons();
        });
    });
}

// ============================================
// SAVE/UNSAVE UNIVERSITY
// ============================================

/**
 * Save or unsave a university
 * @param {number} uniId - University ID to save
 */
function saveUniversity(uniId) {
    console.log(`💾 Toggling university ${uniId}`);
    
    /* Check if already saved */
    if (savedUniversities.includes(uniId)) {
        /* Remove from saved list */
        savedUniversities = savedUniversities.filter(id => id !== uniId);
        console.log(`❌ Removed university ${uniId} from saved`);
    } else {
        /* Add to saved list */
        savedUniversities.push(uniId);
        console.log(`✅ Added university ${uniId} to saved`);
    }
    
    /* Save to browser storage */
    localStorage.setItem('savedUnis', JSON.stringify(savedUniversities));
    
    /* Show what's saved */
    console.log('Currently saved:', savedUniversities);
}

// ============================================
// UPDATE SAVE BUTTONS APPEARANCE
// ============================================

/**
 * Update heart button colors based on saved status
 * Makes saved universities show red hearts
 */
function updateSaveButtons() {
    console.log('🔄 Updating save button colors');
    
    /* Get all save buttons */
    const saveButtons = document.querySelectorAll('.btn-save');
    
    /* Loop through each button */
    saveButtons.forEach((button, index) => {
        /* Get university ID */
        const uniId = index + 1;
        
        /* Check if this university is saved */
        if (savedUniversities.includes(uniId)) {
            /* Make heart red */
            button.textContent = '❤️';
            button.classList.add('saved');
            console.log(`❤️ University ${uniId} marked as saved`);
        } else {
            /* Make heart empty/white */
            button.textContent = '🤍';
            button.classList.remove('saved');
            console.log(`🤍 University ${uniId} marked as unsaved`);
        }
    });
}

// ============================================
// LOAD SAVED UNIVERSITIES ON PAGE LOAD
// ============================================

/**
 * Load saved universities from browser storage
 * Runs when page loads
 */
function loadSavedUniversities() {
    console.log('📂 Loading saved universities from storage');
    console.log('Found:', savedUniversities);
    
    /* Update button colors to match saved status */
    updateSaveButtons();
}

// ============================================
// FILTER FUNCTIONS
// ============================================

/**
 * Apply search filters
 * Gets values from dropdown menus
 */
function applyFilters() {
    console.log('🔍 Applying filters');
    
    /* Get location filter value */
    const location = document.getElementById('location-filter')?.value;
    
    /* Get program filter value */
    const program = document.getElementById('program-filter')?.value;
    
    /* Get tuition filter value */
    const tuition = document.getElementById('tuition-filter')?.value;
    
    /* Get ranking filter value */
    const ranking = document.getElementById('ranking-filter')?.value;
    
    /* Log selected filters */
    console.log('Selected filters:', {
        location: location,
        program: program,
        tuition: tuition,
        ranking: ranking
    });
    
    /* Show results to user */
    const message = `
📍 Location: ${location}
🎓 Program: ${program}
💰 Tuition: ${tuition}
⭐ Ranking: ${ranking}

Searching for universities...
    `;
    
    alert(message);
    
    /* TODO: Send filters to backend API */
    console.log('✅ Filters applied successfully');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format number as currency with Yuan symbol
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency
 */
function formatCurrency(amount) {
    /* Convert to string and add commas */
    const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    /* Add Yuan symbol */
    return '¥' + formatted;
}

/**
 * Debounce function - prevents function running too often
 * Useful for search and filter operations
 * @param {function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {function} Debounced function
 */
function debounce(func, wait) {
    /* Store timeout ID */
    let timeout;
    
    /* Return new function */
    return function executedFunction(...args) {
        /* Function to run after delay */
        const later = () => {
            /* Clear timeout */
            clearTimeout(timeout);
            
            /* Run the function */
            func(...args);
        };
        
        /* Clear previous timeout */
        clearTimeout(timeout);
        
        /* Set new timeout */
        timeout = setTimeout(later, wait);
    };
}

/**
 * Log page view for analytics
 * Helpful for tracking user behavior
 */
function trackPageView() {
    console.log('📊 Page view tracked');
    
    /* Send to analytics service */
    // ga('send', 'pageview');
}

/**
 * Show notification/toast message
 * @param {string} message - Message to show
 * @param {string} type - Type: 'success', 'error', 'info'
 */
function showNotification(message, type = 'info') {
    console.log(`📢 Notification [${type}]: ${message}`);
    
    /* You could add a toast notification here */
    alert(`[${type.toUpperCase()}] ${message}`);
}

// ============================================
// PAGE READY - ALL SYSTEMS GO
// ============================================

console.log('%c🎓 Study China Portal Ready!', 'color: #1a73e8; font-size: 18px; font-weight: bold;');
console.log('✅ JavaScript initialized successfully');
console.log('📱 Responsive design enabled');
console.log('💾 Local storage active');
console.log('Ready for user interaction!');


// ============================================
// LOAD MORE UNIVERSITIES FUNCTION
// ============================================

/**
 * Load more universities from the list
 * Simulates pagination/infinite scroll
 */
function loadMoreUniversities() {
    console.log('📚 Loading more universities');
    
    showNotification('Loading 10 more universities...', 'info');
    
    /* Simulate loading delay */
    setTimeout(() => {
        showNotification('✅ 10 more universities loaded!', 'success');
        console.log('✅ Universities loaded successfully');
    }, 1500);
}

// ============================================
// APPLY FILTERS FUNCTION (Enhanced)
// ============================================

/**
 * Apply search filters on search page
 * Gets values from filter dropdowns
 */
function applyFilters() {
    console.log('🔍 Applying filters on search page');
    
    /* Get filter values */
    const region = document.getElementById('region-filter')?.value || 'All';
    const subject = document.getElementById('subject-filter')?.value || 'All';
    const tuition = document.getElementById('tuition-filter')?.value || 'All';
    const ranking = document.getElementById('ranking-filter')?.value || 'All';
    
    /* Log selected filters */
    console.log('Filters applied:', {
        region: region,
        subject: subject,
        tuition: tuition,
        ranking: ranking
    });
    
    /* Show success message */
    showNotification(`Filtered: ${region} | ${subject} | ${tuition} | ${ranking}`, 'success');
    
    /* TODO: Send to backend API for filtering */
}

// ============================================
// RESET FILTERS FUNCTION
// ============================================

/**
 * Reset all filters to default values
 */
function resetFilters() {
    console.log('🔄 Resetting all filters');
    
    /* Reset all select dropdowns */
    document.getElementById('region-filter').value = '';
    document.getElementById('subject-filter').value = '';
    document.getElementById('tuition-filter').value = '';
    document.getElementById('ranking-filter').value = '';
    
    showNotification('✅ All filters have been reset', 'success');
}

// ============================================
// COMPARE UNIVERSITIES FUNCTION
// ============================================

/**
 * Compare selected universities
 * Fills comparison table with data
 */
function compareUniversities() {
    console.log('⚖️ Comparing universities');
    
    /* Get selected university IDs */
    const uni1 = document.getElementById('uni1-select')?.value;
    const uni2 = document.getElementById('uni2-select')?.value;
    const uni3 = document.getElementById('uni3-select')?.value;
    
    console.log('Selected:', { uni1, uni2, uni3 });
    
    /* Check if at least 2 universities selected */
    if (!uni1 || !uni2) {
        showNotification('❌ Please select at least 2 universities to compare', 'error');
        return;
    }
    
    /* University data */
    const universities = {
        1: {
            name: 'Tsinghua University',
            rank: '#1',
            location: 'Beijing, North China',
            tuition: '¥28,000 - ¥45,000/year',
            qs: '#14 Globally',
            intl: '3,500+ students',
            rating: '⭐⭐⭐⭐⭐ (4.9/5)'
        },
        2: {
            name: 'Peking University',
            rank: '#2',
            location: 'Beijing, North China',
            tuition: '¥25,000 - ¥42,000/year',
            qs: '#81 Globally',
            intl: '2,800+ students',
            rating: '⭐⭐⭐⭐⭐ (4.8/5)'
        },
        3: {
            name: 'Fudan University',
            rank: '#3',
            location: 'Shanghai, East China',
            tuition: '¥30,000 - ¥48,000/year',
            qs: '#34 Globally',
            intl: '2,200+ students',
            rating: '⭐⭐⭐⭐⭐ (4.8/5)'
        },
        4: {
            name: 'Shanghai Jiao Tong University',
            rank: '#4',
            location: 'Shanghai, East China',
            tuition: '¥32,000 - ¥50,000/year',
            qs: '#46 Globally',
            intl: '1,800+ students',
            rating: '⭐⭐⭐⭐⭐ (4.8/5)'
        },
        5: {
            name: 'Wuhan University',
            rank: '#5',
            location: 'Wuhan, Central China',
            tuition: '¥22,000 - ¥38,000/year',
            qs: '#194 Globally',
            intl: '1,500+ students',
            rating: '⭐⭐⭐⭐⭐ (4.7/5)'
        },
        6: {
            name: 'Zhejiang University',
            rank: '#6',
            location: 'Hangzhou, East China',
            tuition: '¥24,000 - ¥40,000/year',
            qs: '#42 Globally',
            intl: '1,700+ students',
            rating: '⭐⭐⭐⭐⭐ (4.7/5)'
        }
    };
    
    /* Populate table with university 1 */
    if (uni1 && universities[uni1]) {
        const data = universities[uni1];
        document.getElementById('uni1-name').textContent = data.name;
        document.getElementById('uni1-rank').textContent = data.rank;
        document.getElementById('uni1-location').textContent = data.location;
        document.getElementById('uni1-tuition').textContent = data.tuition;
        document.getElementById('uni1-qs').textContent = data.qs;
        document.getElementById('uni1-intl').textContent = data.intl;
        document.getElementById('uni1-rating').textContent = data.rating;
    }
    
    /* Populate table with university 2 */
    if (uni2 && universities[uni2]) {
        const data = universities[uni2];
        document.getElementById('uni2-name').textContent = data.name;
        document.getElementById('uni2-rank').textContent = data.rank;
        document.getElementById('uni2-location').textContent = data.location;
        document.getElementById('uni2-tuition').textContent = data.tuition;
        document.getElementById('uni2-qs').textContent = data.qs;
        document.getElementById('uni2-intl').textContent = data.intl;
        document.getElementById('uni2-rating').textContent = data.rating;
    }
    
    /* Populate table with university 3 (if selected) */
    if (uni3 && universities[uni3]) {
        /* Show university 3 column */
        document.getElementById('uni3-name').style.display = 'table-cell';
        document.getElementById('uni3-rank').style.display = 'table-cell';
        document.getElementById('uni3-location').style.display = 'table-cell';
        document.getElementById('uni3-tuition').style.display = 'table-cell';
        document.getElementById('uni3-qs').style.display = 'table-cell';
        document.getElementById('uni3-intl').style.display = 'table-cell';
        document.getElementById('uni3-rating').style.display = 'table-cell';
        
        const data = universities[uni3];
        document.getElementById('uni3-name').textContent = data.name;
        document.getElementById('uni3-rank').textContent = data.rank;
        document.getElementById('uni3-location').textContent = data.location;
        document.getElementById('uni3-tuition').textContent = data.tuition;
        document.getElementById('uni3-qs').textContent = data.qs;
        document.getElementById('uni3-intl').textContent = data.intl;
        document.getElementById('uni3-rating').textContent = data.rating;
    } else {
        /* Hide university 3 column */
        document.getElementById('uni3-name').style.display = 'none';
        document.getElementById('uni3-rank').style.display = 'none';
        document.getElementById('uni3-location').style.display = 'none';
        document.getElementById('uni3-tuition').style.display = 'none';
        document.getElementById('uni3-qs').style.display = 'none';
        document.getElementById('uni3-intl').style.display = 'none';
        document.getElementById('uni3-rating').style.display = 'none';
    }
    
    showNotification('✅ Comparison loaded successfully!', 'success');
    console.log('✅ Comparison complete');
    
    /* Scroll to table */
    document.querySelector('.comparison-table-section').scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// UPDATE DASHBOARD SAVED COUNT
// ============================================

/**
 * Update the saved universities count on dashboard
 */
function updateDashboardCount() {
    console.log('📊 Updating dashboard count');
    
    const savedCount = document.getElementById('saved-count');
    if (savedCount) {
        let saved = JSON.parse(localStorage.getItem('savedUnis')) || [];
        savedCount.textContent = saved.length;
        console.log(`Dashboard count updated: ${saved.length}`);
    }
}


// ============================================
// SEARCH PAGE FILTER FUNCTIONS
// ============================================

/**
 * Reset all filters on search page (IMPROVED VERSION)
 */
function resetFiltersSearch() {
    console.log('🔄 Resetting all filters');
    
    /* Reset all select dropdowns */
    document.getElementById('city-filter').value = '';
    document.getElementById('subject-filter').value = '';
    document.getElementById('tuition-filter').value = '';
    document.getElementById('ranking-filter').value = '';
    
    /* Hide filter status */
    document.getElementById('filter-status').style.display = 'none';
    
    showNotification('✅ All filters have been reset', 'success');
    console.log('✅ Filters reset successfully');
}

// ============================================
// UNIVERSITY PROFILE PAGE FUNCTIONS
// ============================================

/**
 * Load university profile from URL parameter
 */
function loadUniversityProfile() {
    console.log('📖 Loading university profile');
    
    /* Get university ID from URL */
    const urlParams = new URLSearchParams(window.location.search);
    const uniId = urlParams.get('id');
    
    console.log('University ID:', uniId);
    
    /* University database */
    const universities = {
        tsinghua: {
            name: 'Tsinghua University',
            chinese: '清华大学',
            location: 'Beijing',
            rank: '#1',
            qs: '#14 Globally',
            tuition: '¥28,000 - ¥45,000/year',
            intl: '3,500+ students',
            rating: '⭐⭐⭐⭐⭐',
            score: '(4.9/5)',
            website: 'https://www.tsinghua.edu.cn/en/',
            phone: '+86-10-6279-4000',
            email: 'international@tsinghua.edu.cn',
            address: 'Haidian District, Beijing 100084, China',
            description: 'Tsinghua University is a leading research institution in China and ranks among the top universities globally. Known for its excellence in engineering, computer science, and business education.',
            highlights: [
                'World-class research facilities and laboratories',
                'Strong international collaboration with 200+ partner universities',
                'State-of-the-art engineering and technology programs',
                'Vibrant international student community',
                'Located in China\'s capital city with rich cultural heritage',
                'Strong alumni network in tech and business industries'
            ]
        },
        peking: {
            name: 'Peking University',
            chinese: '北京大学',
            location: 'Beijing',
            rank: '#2',
            qs: '#81 Globally',
            tuition: '¥25,000 - ¥42,000/year',
            intl: '2,800+ students',
            rating: '⭐⭐⭐⭐⭐',
            score: '(4.8/5)',
            website: 'https://english.pku.edu.cn/',
            phone: '+86-10-6275-1234',
            email: 'admission@pku.edu.cn',
            address: 'Yanyuan Road, Haidian District, Beijing, China',
            description: 'Peking University, China\'s premier comprehensive research university, is renowned for its excellence in humanities, social sciences, and business education.',
            highlights: [
                'Prestigious humanities and social sciences programs',
                'Beautiful historic campus in Beijing',
                'Top-ranked business school (PKU Guanghua)',
                'Strong law and political science departments',
                'Extensive international student exchange programs',
                'Leadership in China\'s intellectual and cultural development'
            ]
        },
        fudan: {
            name: 'Fudan University',
            chinese: '复旦大学',
            location: 'Shanghai',
            rank: '#3',
            qs: '#34 Globally',
            tuition: '¥30,000 - ¥48,000/year',
            intl: '2,200+ students',
            rating: '⭐⭐⭐⭐⭐',
            score: '(4.8/5)',
            website: 'https://www.fudan.edu.cn/en/',
            phone: '+86-21-5566-4000',
            email: 'intl-admission@fudan.edu.cn',
            address: 'Handan Road, Yangpu District, Shanghai, China',
            description: 'Fudan University is a leading comprehensive research university in Shanghai with strengths in medicine, engineering, and liberal arts.',
            highlights: [
                'Excellent medical school with modern research facilities',
                'Strong international medicine and healthcare programs',
                'Located in Shanghai - China\'s financial capital',
                'Vibrant multicultural student community',
                'Advanced research centers and laboratories',
                'Strong partnerships with healthcare institutions'
            ]
        },
        sjtu: {
            name: 'Shanghai Jiao Tong University',
            chinese: '上海交通大学',
            location: 'Shanghai',
            rank: '#4',
            qs: '#46 Globally',
            tuition: '¥32,000 - ¥50,000/year',
            intl: '1,800+ students',
            rating: '⭐⭐⭐⭐⭐',
            score: '(4.8/5)',
            website: 'https://en.sjtu.edu.cn/',
            phone: '+86-21-5474-0570',
            email: 'international@sjtu.edu.cn',
            address: 'Dongchuan Road, Minhang District, Shanghai, China',
            description: 'SJTU is a prestigious research university known for its engineering and technology programs, located in Shanghai\'s innovation hub.',
            highlights: [
                'World-class engineering and technology programs',
                'Strong entrepreneurship and innovation ecosystem',
                'State-of-the-art campus and facilities',
                'Close proximity to Shanghai\'s tech industries',
                'Excellent computer science and AI programs',
                'Active startup incubator on campus'
            ]
        },
        wuhan: {
            name: 'Wuhan University',
            chinese: '武汉大学',
            location: 'Wuhan',
            rank: '#5',
            qs: '#194 Globally',
            tuition: '¥22,000 - ¥38,000/year',
            intl: '1,500+ students',
            rating: '⭐⭐⭐⭐⭐',
            score: '(4.7/5)',
            website: 'https://en.whu.edu.cn/',
            phone: '+86-27-6875-5006',
            email: 'whuis@whu.edu.cn',
            address: 'Luoyu Road, Wuhan, Hubei Province, China',
            description: 'Wuhan University is a comprehensive research university with beautiful campus scenery and strong programs in engineering, liberal arts, and science.',
            highlights: [
                'Beautiful campus with lakeside setting',
                'Strong engineering and technology programs',
                'Comprehensive range of disciplines',
                'Affordable tuition compared to top-tier universities',
                'Growing international reputation',
                'Vibrant student life and cultural activities'
            ]
        },
        zhejiang: {
            name: 'Zhejiang University',
            chinese: '浙江大学',
            location: 'Hangzhou',
            rank: '#6',
            qs: '#42 Globally',
            tuition: '¥24,000 - ¥40,000/year',
            intl: '1,700+ students',
            rating: '⭐⭐⭐⭐⭐',
            score: '(4.7/5)',
            website: 'https://www.zju.edu.cn/english/',
            phone: '+86-571-8795-1111',
            email: 'intl@zju.edu.cn',
            address: 'Hangzhou, Zhejiang Province, China',
            description: 'Zhejiang University is a leading research institution known for its engineering, computer science, and innovative research, located in the tech hub of Hangzhou.',
            highlights: [
                'Excellent computer science and AI programs',
                'Located in Hangzhou - China\'s tech innovation center',
                'Strong research collaboration with Alibaba and tech companies',
                'Modern campus facilities and dormitories',
                'Vibrant entrepreneurship ecosystem',
                'High-quality international study environment'
            ]
        }
    };
    
    /* Get university data */
    const uni = universities[uniId];
    
    if (!uni) {
        console.error('❌ University not found');
        showNotification('❌ University profile not found', 'error');
        document.querySelector('.page-hero-content h1').textContent = 'University Not Found';
        return;
    }
    
    /* Populate page header */
    document.getElementById('uni-name-header').textContent = uni.name;
    document.getElementById('uni-location-header').textContent = `📍 ${uni.location}, China`;
    
    /* Populate profile section */
    document.getElementById('uni-name-profile').textContent = uni.name;
    document.getElementById('uni-chinese-profile').textContent = uni.chinese;
    document.getElementById('uni-rating-profile').textContent = uni.rating;
    document.getElementById('uni-score-profile').textContent = uni.score;
    
    /* Populate quick facts */
    document.getElementById('uni-rank-profile').textContent = uni.rank;
    document.getElementById('uni-qs-profile').textContent = uni.qs;
    document.getElementById('uni-tuition-profile').textContent = uni.tuition;
    document.getElementById('uni-intl-profile').textContent = uni.intl;
    
    /* Populate overview */
    document.getElementById('uni-description').textContent = uni.description;
    document.getElementById('uni-highlights').innerHTML = uni.highlights
        .map(h => `<li>${h}</li>`)
        .join('');
    
    /* Populate contacts */
    document.getElementById('uni-phone').textContent = uni.phone;
    document.getElementById('uni-email').href = `mailto:${uni.email}`;
    document.getElementById('uni-email').textContent = uni.email;
    document.getElementById('uni-website-contact').href = uni.website;
    document.getElementById('uni-website-contact').textContent = uni.website;
    document.getElementById('uni-address').textContent = uni.address;
    
    /* Set website button */
    document.getElementById('uni-website-btn').href = uni.website;
    document.getElementById('uni-website-btn').target = '_blank';
    
    console.log('✅ University profile loaded:', uni.name);
}

/**
 * Switch between tabs on profile page
 */
function switchTab(tabName) {
    console.log(`📑 Switching to tab: ${tabName}`);
    
    /* Hide all tab contents */
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => tab.classList.remove('active'));
    
    /* Remove active class from all buttons */
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    /* Show selected tab */
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    /* Add active class to clicked button */
    event.target.classList.add('active');
    
    /* Scroll to tab content */
    selectedTab.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Apply for university
 */
function applyNow() {
    console.log('📝 Starting application');
    showNotification('🎓 Application form will open soon!', 'info');
    /* TODO: Redirect to application form */
}

/**
 * Save university profile
 */
function saveUniProfile() {
    console.log('💾 Saving university profile');
    const uniName = document.getElementById('uni-name-profile').textContent;
    saveUniversity(Date.now(), uniName);
}

/**
 * Show more information
 */
function showMore(type) {
    console.log(`ℹ️ Showing more info: ${type}`);
    showNotification(`📚 Loading ${type} details...`, 'info');
    /* TODO: Show detailed information modal */
}

