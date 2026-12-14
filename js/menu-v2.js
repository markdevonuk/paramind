/* ==================== HAMBURGER MENU V2 - CENTRALISED JS ==================== */
/* ParaMind - Centralised Menu JavaScript */
/* Version 2: Updated for separate pages structure */
/* FIXED: Double-tap bug (click+touchend removed) */
/* FIXED: Menu now builds even when Firebase is offline */
/* FIXED: iPad Safari scroll lock (position fixed + scroll save/restore) */
/* Add to your pages BEFORE </body>: <script src="js/menu-v2.js"></script> */

// ==================== GOOGLE ANALYTICS 4 ====================
(function() {
    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-GW385S6L0L';
    document.head.appendChild(gaScript);
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', 'G-GW385S6L0L');
})();

(function() {
    'use strict';

    // ==================== FIREBASE CONFIG (for standalone pages) ====================
    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyC01FaWpNvJQ_LyXYBUx3Z5L2BYRrCNOUE",
        authDomain: "paramind-64b8e.firebaseapp.com",
        projectId: "paramind-64b8e",
        storageBucket: "paramind-64b8e.firebasestorage.app",
        messagingSenderId: "452173393964",
        appId: "1:452173393964:web:8599c0fe1983a6f441e189",
        measurementId: "G-GW385S6L0L"
    };

    // ==================== MENU CONFIGURATION ====================
    const MENU_CONFIG = {
        // Home (top of the menu)
        homeNav: [
            { id: 'home',     href: 'landing.html',  icon: 'bi-house',      label: 'Home' },
            { id: 'news',     href: 'news.html',     icon: 'bi-newspaper',  label: 'Paramedic news' },
            { id: 'studyplan', href: 'study-plan.html', icon: 'bi-signpost-split', label: 'Study Plan' }
        ],
        // Learn section
        learnNav: [
            { id: 'chat', href: 'chat.html', icon: 'bi-chat-dots', label: 'Chat with Hollie' },
            { id: 'historytaking', href: 'history-taking.html', icon: 'bi-journal-medical', label: 'History Taking', isPro: true },
            { id: 'placement', href: 'placement.html', icon: 'bi-compass', label: 'On Placement', partialPro: true },
            { id: 'connections', href: 'connections.html', icon: 'bi-heart-pulse', label: 'A&P Connections', isPro: true },
            { id: 'ecg', href: 'ecg-monitor.html', icon: 'bi-activity', label: 'ECG Tool', isPro: true },
            { id: 'flashcards', href: 'flashcards.html', icon: 'bi-layers', label: 'Flash Cards', partialPro: true },
            { id: 'bonelab', href: 'bone-lab.html', icon: 'bi-body-text', label: 'Understanding Bones', isPro: true },
            { id: 'bloodlab', href: 'blood-lab.html', icon: 'bi-droplet-half', label: 'Understanding Bloods', isPro: true },
            { id: 'drugs', href: 'drugs.html', icon: 'bi-capsule', label: 'Understanding Drugs', isPro: true }
        ],
        // Practise section
        practiseNav: [
            { id: 'scenarios', href: 'scenarios.html', icon: 'bi-mortarboard', label: 'Scenarios' },
            { id: 'epcr', href: 'practice-epcrs.html', icon: 'bi-file-earmark-medical', label: 'ePCR Practice', isPro: true },
            { id: 'osce', href: 'osce-practice.html', icon: 'bi-clipboard2-check', label: 'OSCE Practice', partialPro: true },
            { id: 'arrest', href: 'arrest-scenarios.html', icon: 'bi-lightning-charge', label: 'Cardiac Arrest Sim', partialPro: true },
            { id: 'major-incident', href: 'major-incident.html', icon: 'bi-exclamation-triangle', label: 'Major Incident Training', isPro: true },
            { id: 'atmist', href: 'atmist.html', icon: 'bi-telephone-outbound', label: 'ATMIST/SBAR', isPro: true },
            { id: 'differentials', href: 'differentials.html', icon: 'bi-clipboard2-pulse', label: 'Differentials' },
            { id: 'interview', href: 'interview.html', icon: 'bi-mic', label: 'Interview Prep', isPro: true },
            { id: 'cluehunt', href: 'cluehunt.html', icon: 'bi-search', label: 'Clue Hunt Game', isPro: true },
            { id: 'dispatcher', href: 'dispatcher.html', icon: 'bi-broadcast', label: 'Dispatch Sim' },
            { id: 'shortanswer', href: 'short-answer.html', icon: 'bi-pencil-square', label: 'Short Answer Practice', isPro: true },
            { id: 'quizmonth', href: 'quiz-month.html', icon: 'bi-trophy', label: 'Quiz of the Month' }
        ],
        // Reflect section
        reflectNav: [
            { id: 'afterthecall', href: 'after-the-call.html', icon: 'bi-moon-stars', label: 'Debrief Your Calls', isPro: true },
            { id: 'inquests', href: 'lessons-from-inquests.html', icon: 'bi-bank', label: 'Lessons from Inquests', isPro: true },
            { id: 'cpd', href: 'cpd.html', icon: 'bi-award', label: 'CPD Portfolio', isPro: true },
            { id: 'ebook', href: 'index-free-paramedic-book.html', icon: 'bi-book', label: 'Think Like a Paramedic' }
        ],
        // Bottom items (Account, Contact)
        bottomNav: [
            { id: 'account', href: 'account.html', icon: 'bi-person-gear', label: 'Account' },
            { id: 'contact', href: 'contact.html', icon: 'bi-envelope', label: 'Contact Us' }
        ]
    };

    // ==================== DETECT CURRENT PAGE ====================
    function getCurrentPage() {
        const path = window.location.pathname.toLowerCase();

        // Section pages — no individual tool is active; suppress highlight
        if (path.includes('learn.html'))    return '';
        if (path.includes('practise.html')) return '';
        if (path.includes('reflect.html'))  return '';

        if (path.includes('landing')) return 'home';
        if (path.includes('study-plan') || path.includes('study-checkpoint')) return 'studyplan';
        if (path.includes('quiz-month')) return 'quizmonth';
        if (path.includes('chat')) return 'chat';
        if (path.includes('arrest-scenarios')) return 'arrest';
        if (path.includes('scenarios')) return 'scenarios';
        if (path.includes('differentials')) return 'differentials';
        if (path.includes('podcast')) return 'podcast';
        if (path.includes('interview')) return 'interview';
        if (path.includes('short-answer')) return 'shortanswer';
        if (path.includes('history-taking')) return 'historytaking';
        if (path.includes('cluehunt')) return 'cluehunt';
        if (path.includes('dispatcher')) return 'dispatcher';
        if (path.includes('practice-epcrs')) return 'epcr';
        if (path.includes('connections') || path.includes('connections')) return 'connections';
        if (path.includes('drugs')) return 'drugs';
        if (path.includes('bone-lab')) return 'bonelab';
        if (path.includes('atmist')) return 'atmist';
        if (path.includes('major-incident')) return 'major-incident';
        if (path.includes('ecg')) return 'ecg';
        if (path.includes('blood-lab')) return 'bloodlab';
        if (path.includes('after-the-call')) return 'afterthecall';
        if (path.includes('lessons-from-inquests')) return 'inquests';
        if (path.includes('cpd')) return 'cpd';
        if (path.includes('flashcards')) return 'flashcards';
        if (path.includes('index-free-paramedic-book')) return 'ebook';
        if (path.includes('news.html') || path.includes('whatsnew')) return 'news';
        if (path.includes('contact')) return 'contact';
        if (path.includes('account')) return 'account';

        // Default to home for root or unknown pages
        return 'home';
    }

    // ==================== BUILD MENU HTML ====================
    function buildMenuHTML(isPro) {
        const currentPage = getCurrentPage();
        
        function createNavItem(item) {
            const isActive = item.id === currentPage ? ' active' : '';
            // Pro badge variants — only shown to free users:
            //   isPro:true       -> full gold "Pro" badge (locked tool)
            //   partialPro:true  -> gold "Free (limited)" badge (tool has Pro content inside)
            let proBadge = '';
            if (!isPro) {
                if (item.isPro)            proBadge = '<span class="pro-badge">Pro</span>';
                else if (item.partialPro)  proBadge = '<span class="pro-badge partial">Free (limited)</span>';
            }
            return `
                <a class="menu-nav-item${isActive}" href="${item.href}" data-menu-id="${item.id}">
                    <i class="bi ${item.icon}"></i>
                    <span>${item.label}</span>
                    ${proBadge}
                </a>
            `;
        }

        // Build upgrade button HTML - only show if NOT Pro
        const upgradeHTML = !isPro ? `
            <div class="menu-divider"></div>
            <a class="menu-nav-item upgrade" href="#" id="menuUpgradeBtn">
                <i class="bi bi-star-fill"></i>
                <span>Upgrade to Pro</span>
            </a>
        ` : '';

        return `
            <!-- Menu Overlay -->
            <div class="menu-overlay" id="menuOverlay"></div>

            <!-- Slide-out Menu -->
            <nav class="slide-menu" id="slideMenu">
                <div class="menu-header">
                    <span class="brand-text">
                        <span class="brand-para">para</span><span class="brand-mind">mind</span>
                    </span>
                    <div class="menu-user-info">
                        <div id="menuUserEmail">Loading...</div>
                        <div class="menu-user-trust">
                            <i class="bi bi-hospital"></i>
                            <span id="menuUserTrust">—</span>
                        </div>
                    </div>
                </div>
                
                <div class="menu-nav">
                    <!-- Home -->
                    ${MENU_CONFIG.homeNav.map(createNavItem).join('')}

                    <div class="menu-divider"></div>

                    <!-- Learn -->
                    <div class="menu-section-label">Learn</div>
                    ${MENU_CONFIG.learnNav.map(createNavItem).join('')}

                    <div class="menu-divider"></div>

                    <!-- Practise -->
                    <div class="menu-section-label">Practise</div>
                    ${MENU_CONFIG.practiseNav.map(createNavItem).join('')}

                    <div class="menu-divider"></div>

                    <!-- Reflect -->
                    <div class="menu-section-label">Reflect</div>
                    ${MENU_CONFIG.reflectNav.map(createNavItem).join('')}

                    ${upgradeHTML}

                    <div class="menu-divider"></div>

                    <!-- Bottom Navigation -->
                    ${MENU_CONFIG.bottomNav.map(createNavItem).join('')}

                    <button class="menu-nav-item logout" id="menuLogoutBtn">
                        <i class="bi bi-box-arrow-right"></i>
                        <span>Sign Out</span>
                    </button>
                </div>

                <!-- Legal Links Strip -->
                <div class="menu-legal">
                    <div class="menu-legal-links">
                        <a href="sources.html">Sources &amp; Citations</a>
                        <a href="standards.html">Standards</a>
                        <a href="purpose.html">Intended Purpose</a>
                        <a href="terms.html">Terms</a>
                        <a href="privacy.html">Privacy</a>
                    </div>
                </div>
            </nav>
        `;
    }

    // ==================== MENU FUNCTIONALITY ====================
    function initMenuFunctionality() {
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const slideMenu = document.getElementById('slideMenu');
        const menuOverlay = document.getElementById('menuOverlay');
        const menuLogoutBtn = document.getElementById('menuLogoutBtn');
        const menuUpgradeBtn = document.getElementById('menuUpgradeBtn');

        if (!hamburgerBtn || !slideMenu || !menuOverlay) {
            console.error('Menu: Required elements not found');
            return;
        }

        // FIX: Save scroll position for iPad Safari scroll lock
        let savedScrollY = 0;

        function openMenu() {
            savedScrollY = window.scrollY;
            hamburgerBtn.classList.add('active');
            slideMenu.classList.add('active');
            menuOverlay.classList.add('active');
            document.body.classList.add('menu-open');
            document.documentElement.classList.add('menu-open');
            document.body.style.top = `-${savedScrollY}px`;
        }

        function closeMenu() {
            hamburgerBtn.classList.remove('active');
            slideMenu.classList.remove('active');
            menuOverlay.classList.remove('active');
            document.body.classList.remove('menu-open');
            document.documentElement.classList.remove('menu-open');
            document.body.style.top = '';
            window.scrollTo(0, savedScrollY);
        }

        function toggleMenu() {
            if (slideMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        }

        // Event listeners
        // FIX: Single click handler only - works on ALL devices
        // The old touchend + click combo caused double-firing on mobile,
        // which opened then immediately closed the menu
        hamburgerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMenu();
        });

        menuOverlay.addEventListener('click', closeMenu);

        // Close on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && slideMenu.classList.contains('active')) {
                closeMenu();
            }
        });

        // Logout button
        if (menuLogoutBtn) {
            menuLogoutBtn.addEventListener('click', function() {
                closeMenu();
                
                // Try Firebase auth first
                if (typeof firebase !== 'undefined' && firebase.auth) {
                    firebase.auth().signOut().then(() => {
                        window.location.href = 'index.html';
                    }).catch((error) => {
                        console.error('Sign out error:', error);
                        window.location.href = 'index.html';
                    });
                } else if (typeof window.signOut === 'function') {
                    window.signOut();
                } else if (typeof window.logout === 'function') {
                    window.logout();
                } else {
                    window.location.href = 'index.html';
                }
            });
        }

        // Upgrade button
        if (menuUpgradeBtn) {
            menuUpgradeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                closeMenu();
                // 7-day trial offer: see showTrialMenuLink()
                if (menuUpgradeBtn.dataset.trial === '1') {
                    window.location.href = 'upgrade.html?trial=1';
                    return;
                }
                if (typeof window.handleUpgrade === 'function') {
                    window.handleUpgrade();
                } else if (typeof window.showUpgradeModal === 'function') {
                    window.showUpgradeModal();
                } else if (typeof window.createCheckoutSession === 'function') {
                    window.createCheckoutSession();
                } else {
                    // Fallback: redirect to a page that can handle upgrade
                    window.location.href = 'landing.html?upgrade=true';
                }
            });
        }

        // Expose functions globally
        window.ParamindMenu = {
            open: openMenu,
            close: closeMenu,
            toggle: toggleMenu,
            updateUser: function(email, trust) {
                const emailEl = document.getElementById('menuUserEmail');
                const trustEl = document.getElementById('menuUserTrust');
                if (email && emailEl) emailEl.textContent = email;
                if (trust && trustEl) trustEl.textContent = trust;
            }
        };
    }

    // ==================== GET USER DATA ====================
    // This function tries multiple methods to get user data:
    // 1. From existing DOM elements (if populated by another script)
    // 2. From Firebase compat SDK
    
    function getUserData(callback) {
        // Method 1: Try to read from existing DOM elements
        const existingEmail = document.querySelector('#userEmail');
        const existingTrust = document.querySelector('#userTrust');
        const proBadge = document.querySelector('#proBadgeWelcome');
        
        // Check if these elements have real data (not just placeholders)
        if (existingEmail && existingEmail.textContent && 
            existingEmail.textContent !== 'user@nhs.net' && 
            existingEmail.textContent !== 'Loading...') {
            
            // User data already available in DOM
            const isPro = proBadge && proBadge.style.display !== 'none';
            callback({
                email: existingEmail.textContent,
                trust: existingTrust ? existingTrust.textContent : null,
                isPro: isPro
            });
            return;
        }
        
        // Method 2: Load Firebase and get user data
        loadFirebaseAndGetUser(callback);
    }
    
    // Load Firebase SDK dynamically if not already loaded
    function loadFirebaseAndGetUser(callback) {
        // Check if Firebase is already loaded
        if (typeof firebase !== 'undefined' && firebase.auth) {
            initFromFirebaseCompat(callback);
            return;
        }
        
        // Prevent multiple loading attempts
        if (window._firebaseLoading) {
            // Wait and retry
            setTimeout(() => loadFirebaseAndGetUser(callback), 100);
            return;
        }
        
        window._firebaseLoading = true;
        
        // Load Firebase scripts
        const scripts = [
            'https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js',
            'https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js',
            'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js'
        ];
        
        let loaded = 0;
        scripts.forEach((src, index) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => {
                loaded++;
                if (loaded === scripts.length) {
                    window._firebaseLoading = false;
                    try {
                        initFromFirebaseCompat(callback);
                    } catch (e) {
                        console.error('Menu: Firebase init error', e);
                        window._firebaseLoading = false;
                        callback({ email: null, trust: null, isPro: false });
                    }
                }
            };
            script.onerror = () => {
                console.error('Menu: Failed to load Firebase script', src);
                window._firebaseLoading = false;
                callback({ email: null, trust: null, isPro: false });
            };
            document.head.appendChild(script);
        });
    }
    
    // Initialize from Firebase compat SDK
    function initFromFirebaseCompat(callback) {
        if (typeof firebase === 'undefined' || !firebase.auth) {
            callback({ email: null, trust: null, isPro: false });
            return;
        }
        
        // Initialize if not already done
        try {
            if (!firebase.apps || firebase.apps.length === 0) {
                firebase.initializeApp(FIREBASE_CONFIG);
            }
        } catch (e) {
            // Already initialized, that's fine
        }
        
        firebase.auth().onAuthStateChanged(function(user) {
            if (user) {
                // Update last login time on every page load (fire-and-forget)
                if (firebase.firestore) {
                    firebase.firestore().collection('users').doc(user.uid).update({
                        lastLogin: new Date().toISOString()
                    }).catch(function(err) {
                        console.warn('Menu: Could not update lastLogin:', err);
                    });
                }

                // User is signed in - get their data from Firestore
                if (firebase.firestore) {
                    firebase.firestore().collection('users').doc(user.uid).get()
                        .then(function(doc) {
                            if (doc.exists) {
                                const data = doc.data();
                                callback({
                                    email: user.email,
                                    trust: data.trust || data.trustName || null,
                                    isPro: data.subscriptionStatus === 'active' || data.isPro === true,
                                    trialUsed: data.trialUsed === true
                                });
                            } else {
                                callback({
                                    email: user.email,
                                    trust: null,
                                    isPro: false
                                });
                            }
                        })
                        .catch(function(error) {
                            console.error('Menu: Error fetching user data:', error);
                            callback({
                                email: user.email,
                                trust: null,
                                isPro: false
                            });
                        });
                } else {
                    callback({
                        email: user.email,
                        trust: null,
                        isPro: false
                    });
                }
            } else {
                // User not signed in - redirect to login
                callback({ email: null, trust: null, isPro: false });
            }
        });
    }

    // ==================== UPDATE USER DISPLAY ====================
    function updateUserDisplay(email, trust) {
        const menuUserEmail = document.getElementById('menuUserEmail');
        const menuUserTrust = document.getElementById('menuUserTrust');

        if (menuUserEmail && email) {
            menuUserEmail.textContent = email;
        } else if (menuUserEmail) {
            menuUserEmail.textContent = 'Not signed in';
        }

        if (menuUserTrust && trust) {
            menuUserTrust.textContent = trust;
        } else if (menuUserTrust) {
            menuUserTrust.textContent = '—';
        }
    }

   
   // ==================== INITIALIZE ====================
    // FIX: Menu builds IMMEDIATELY with defaults, then UPDATES when Firebase responds.
    // This prevents the old bug where the 2-second timeout would lock in "not signed in"
    // and block the real Firebase data from ever appearing.
    function init() {
        // Check if hamburger button exists
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        if (!hamburgerBtn) {
            console.error('Menu: Hamburger button not found.');
            return;
        }

        // STEP 1: Build menu IMMEDIATELY with defaults (so it always appears fast)
        buildMenuNow({ email: null, trust: null, isPro: false });

        // STEP 2: Get real user data from Firebase, then UPDATE the menu in-place
        getUserData(function(userData) {
            console.log('Menu v2: Firebase responded', userData.isPro ? '(Pro user)' : '(Free user)');
            
            // Update the email and trust display
            updateUserDisplay(userData.email, userData.trust);
            
            // Update Pro badges - remove them if user IS Pro
            if (userData.isPro) {
                updateProStatus(true);
            } else if (userData.email && !userData.trialUsed) {
                showTrialMenuLink();
            }
        });
    }

    // Build the menu into the page (called once on load)
    function buildMenuNow(userData) {
        // Remove existing menu if any
        const existingMenu = document.getElementById('menuContainer');
        if (existingMenu) {
            existingMenu.remove();
        }

        // Inject menu HTML into the page
        const menuContainer = document.createElement('div');
        menuContainer.id = 'menuContainer';
        menuContainer.innerHTML = buildMenuHTML(userData.isPro);
        document.body.insertBefore(menuContainer, document.body.firstChild);

        // Initialize click handlers etc.
        initMenuFunctionality();

        // Update user display
        updateUserDisplay(userData.email, userData.trust);

        console.log('Menu v2: Built with defaults (waiting for Firebase...)');
    }

    // 7-day Pro trial: for free members who have never had a trial, relabel
    // "Upgrade to Pro" as "Try Pro free for 7 days" while the offer is
    // switched ON (config/trialOffer, set in Admin > Emails > Pro Trial).
    function showTrialMenuLink() {
        if (typeof firebase === 'undefined' || !firebase.firestore) return;
        firebase.firestore().collection('config').doc('trialOffer').get()
            .then(function(doc) {
                if (!doc.exists || doc.data().enabled !== true) return;
                const btn = document.getElementById('menuUpgradeBtn');
                if (!btn) return;
                btn.dataset.trial = '1';
                const icon = btn.querySelector('i');
                const label = btn.querySelector('span');
                if (icon) icon.className = 'bi bi-gift';
                if (label) label.textContent = 'Try Pro free for 7 days';
            })
            .catch(function(err) {
                console.warn('Menu: Could not check trial offer:', err);
            });
    }

    // Update Pro status in-place WITHOUT rebuilding the entire menu
    function updateProStatus(isPro) {
        if (!isPro) return;

        // 1. Remove all Pro badges from menu items
        const proBadges = document.querySelectorAll('#menuContainer .pro-badge');
        proBadges.forEach(function(badge) {
            badge.remove();
        });

        // 2. Hide the upgrade button if it exists
        const upgradeBtn = document.getElementById('menuUpgradeBtn');
        if (upgradeBtn) {
            upgradeBtn.style.display = 'none';
        }

        // 3. Update the user section to show Pro status
        const menuUserTrust = document.getElementById('menuUserTrust');
        if (menuUserTrust) {
            if (menuUserTrust.textContent === '—' || menuUserTrust.textContent === '') {
                menuUserTrust.textContent = '⭐ Pro Member';
            }
        }

        console.log('Menu v2: Updated to Pro status');
    }
   
   
   
    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();