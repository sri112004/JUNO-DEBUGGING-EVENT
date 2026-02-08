import { database } from './firebase-config.js';
import { ref, update, get } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';

class AntiCheatSystem {
    constructor() {
        this.violations = 0;
        this.studentId = sessionStorage.getItem('studentId');
        this.isFullscreen = false;
        this.roundActive = false;
        this.init();
    }

    init() {
        this.blockKeyboardShortcuts();
        this.blockContextMenu();
        this.blockTextSelection();
        this.detectTabSwitch();
        this.detectFullscreenExit();
        this.detectDevTools();
        this.checkBrowser();
    }

    blockKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Block Ctrl+C, Ctrl+V, Ctrl+X
            if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 's', 'p', 'u'].includes(e.key.toLowerCase())) {
                e.preventDefault();
                this.logViolation('keyboard_shortcut');
            }

            // Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
            if (e.key === 'F12' || 
                ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(e.key.toLowerCase()))) {
                e.preventDefault();
                this.logViolation('devtools_attempt');
            }

            // Block Ctrl+U (view source)
            if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
                e.preventDefault();
            }
        });
    }

    blockContextMenu() {
        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.logViolation('right_click');
        });
    }

    blockTextSelection() {
        document.addEventListener('selectstart', (e) => {
            if (!e.target.matches('textarea, input')) {
                e.preventDefault();
            }
        });

        document.addEventListener('copy', (e) => {
            if (!e.target.matches('textarea, input')) {
                e.preventDefault();
                this.logViolation('copy_attempt');
            }
        });
    }

    detectTabSwitch() {
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && this.roundActive) {
                this.handleViolation('tab_switch');
            }
        });

        window.addEventListener('blur', () => {
            if (this.roundActive) {
                this.handleViolation('window_blur');
            }
        });
    }

    detectFullscreenExit() {
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement && this.roundActive) {
                this.handleViolation('fullscreen_exit');
                this.disqualifyStudent();
            }
        });
    }

    detectDevTools() {
        const threshold = 160;
        setInterval(() => {
            if (this.roundActive) {
                if (window.outerWidth - window.innerWidth > threshold || 
                    window.outerHeight - window.innerHeight > threshold) {
                    this.handleViolation('devtools_open');
                    this.disqualifyStudent();
                }
            }
        }, 1000);
    }

    checkBrowser() {
        const userAgent = navigator.userAgent.toLowerCase();
        const isChrome = userAgent.includes('chrome') && !userAgent.includes('edg');
        const isEdge = userAgent.includes('edg');
        
        if (!isChrome && !isEdge) {
            alert('Please use Chrome or Edge browser only!');
            window.location.href = 'student-dashboard.html';
        }

        // Check for incognito mode (limited detection)
        if ('storage' in navigator && 'estimate' in navigator.storage) {
            navigator.storage.estimate().then(estimate => {
                if (estimate.quota < 120000000) {
                    alert('Incognito mode detected! Please use normal browsing mode.');
                    window.location.href = 'student-dashboard.html';
                }
            });
        }
    }

    async handleViolation(type) {
        this.violations++;
        await this.logViolation(type);

        if (this.violations === 1) {
            alert('[WARNING] Suspicious activity detected! Next violation will result in disqualification.');
        } else if (this.violations >= 2) {
            this.disqualifyStudent();
        }
    }

    async logViolation(type) {
        const currentRound = this.getCurrentRound();
        const logRef = ref(database, `logs/${this.studentId}/${Date.now()}`);
        
        await update(logRef, {
            timestamp: new Date().toISOString(),
            violationType: type,
            roundNumber: currentRound
        });

        const studentRef = ref(database, `students/${this.studentId}`);
        await update(studentRef, {
            violations: this.violations
        });
    }

    async disqualifyStudent() {
        const studentRef = ref(database, `students/${this.studentId}`);
        await update(studentRef, {
            status: 'disqualified',
            disqualificationReason: 'Anti-cheat violation',
            disqualificationTime: new Date().toISOString()
        });

        alert('🚫 DISQUALIFIED: You have been disqualified due to rule violations.');
        window.location.href = 'student-dashboard.html';
    }

    getCurrentRound() {
        const path = window.location.pathname;
        if (path.includes('round1')) return 1;
        if (path.includes('round2')) return 2;
        if (path.includes('round3')) return 3;
        return 0;
    }

    async enterFullscreen() {
        try {
            await document.documentElement.requestFullscreen();
            this.isFullscreen = true;
            this.roundActive = true;
            return true;
        } catch (error) {
            alert('Fullscreen is required to start the round!');
            return false;
        }
    }

    setRoundActive(active) {
        this.roundActive = active;
    }
}

// Export singleton instance
const antiCheat = new AntiCheatSystem();
export default antiCheat;
