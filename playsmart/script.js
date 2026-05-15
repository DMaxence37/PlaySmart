// ============================================
// PlaySmart - Script principal
// ============================================

const BACKGROUND_PAIRS = [
    {
        light: { id: 'light1', name: 'Violet Simple', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
        dark: { id: 'dark1', name: 'Bleu Nuit', color: 'linear-gradient(135deg, #1e3a8a 0%, #1e293b 100%)' }
    },
    {
        light: { id: 'light2', name: 'Bleu Océan', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
        dark: { id: 'dark2', name: 'Bleu Profond', color: 'linear-gradient(135deg, #0c4a6e 0%, #082f49 100%)' }
    },
    {
        light: { id: 'light3', name: 'Rose Doux', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
        dark: { id: 'dark3', name: 'Rouge Sombre', color: 'linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%)' }
    },
    {
        light: { id: 'light4', name: 'Vert Nature', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
        dark: { id: 'dark4', name: 'Vert Forêt', color: 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)' }
    },
    {
        light: { id: 'light5', name: 'Orange Soleil', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
        dark: { id: 'dark5', name: 'Gris Nuit', color: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)' }
    },
    {
        light: { id: 'light6', name: 'Cyan Ciel', color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
        dark: { id: 'dark6', name: 'Noir Profond', color: 'linear-gradient(135deg, #0f172a 0%, #020617 100%)' }
    },
    {
        light: { id: 'light7', name: 'Pêche Tendre', color: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
        dark: { id: 'dark7', name: 'Pourpre Royal', color: 'linear-gradient(135deg, #4a1d96 0%, #2e1065 100%)' }
    },
    {
        light: { id: 'light8', name: 'Menthe Fraîche', color: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)' },
        dark: { id: 'dark8', name: 'Cyan Abysse', color: 'linear-gradient(135deg, #134e4a 0%, #042f2e 100%)' }
    }
];

// 8 styles vraiment différents
const BUTTON_STYLES = [
    { id: 'glass', name: 'Verre' },
    { id: 'solid', name: 'Plein' },
    { id: 'outline', name: 'Contour' },
    { id: 'neon', name: 'Néon' },
    { id: 'pill', name: 'Pilule' },
    { id: '3d', name: '3D' },
    { id: 'brutal', name: 'Brutal' },
    { id: 'rainbow', name: 'Arc-en-ciel' }
];

const FONTS = [
    { id: 'default', name: 'Système', preview: 'Aa' },
    { id: 'poppins', name: 'Poppins', preview: 'Aa' },
    { id: 'quicksand', name: 'Quicksand', preview: 'Aa' },
    { id: 'comfortaa', name: 'Comfortaa', preview: 'Aa' },
    { id: 'montserrat', name: 'Montserrat', preview: 'Aa' },
    { id: 'nunito', name: 'Nunito', preview: 'Aa' },
    { id: 'raleway', name: 'Raleway', preview: 'Aa' },
    { id: 'fredoka', name: 'Fredoka', preview: 'Aa' }
];

window.PLAYSMART_OPTIONS = { BACKGROUND_PAIRS, BUTTON_STYLES, FONTS };

function applySettings() {
    const bg = document.getElementById('background');
    if (bg) {
        const savedGradient = localStorage.getItem('backgroundGradient');
        if (savedGradient) bg.style.background = savedGradient;
        else bg.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }

    const btnStyle = localStorage.getItem('buttonStyle') || 'glass';
    document.body.setAttribute('data-btn-style', btnStyle);

    const font = localStorage.getItem('fontFamily') || 'default';
    document.body.setAttribute('data-font', font);
}

if (document.body) applySettings();
else document.addEventListener('DOMContentLoaded', applySettings);

window.PlaySmartApp = { applySettings, BACKGROUND_PAIRS, BUTTON_STYLES, FONTS };

// ============================================
// Tracking des pages visitées (succès "Explorateur")
// ============================================
// On enregistre chaque page principale visitée. Le succès "Explorateur"
// est débloqué dès que les 8 pages ont été visitées, mais seulement sur
// une page qui a chargé achievements.js (donc le déblocage effectif peut
// avoir lieu un peu plus tard).
function trackPageVisit() {
    if (!localStorage.getItem('userType')) return; // pas connecté

    const path = window.location.pathname.toLowerCase();
    let pageKey = null;

    // Identifier la page courante
    if (path === '/' || path.endsWith('/index.html')) pageKey = 'accueil';
    else if (path.endsWith('/educatif.html')) pageKey = 'educatif';
    else if (path.endsWith('/minijeux.html')) pageKey = 'minijeux';
    else if (path.endsWith('/profil.html')) pageKey = 'profil';
    else if (path.endsWith('/parametres.html')) pageKey = 'parametres';
    else if (path.endsWith('/personnalisation.html')) pageKey = 'personnalisation';
    else if (path.endsWith('/about.html')) pageKey = 'about';
    else if (path.endsWith('/changelog.html')) pageKey = 'changelog';

    if (!pageKey) return;

    // 1. Enregistrer la visite (toujours, même sans AchievementSystem)
    const visited = JSON.parse(localStorage.getItem('visitedPages') || '[]');
    if (!visited.includes(pageKey)) {
        visited.push(pageKey);
        localStorage.setItem('visitedPages', JSON.stringify(visited));
    }

    // 2. Vérifier si toutes les pages requises sont visitées
    const REQUIRED_PAGES = ['accueil', 'educatif', 'minijeux', 'profil', 'parametres', 'personnalisation', 'about', 'changelog'];
    const allVisited = REQUIRED_PAGES.every(p => visited.includes(p));

    if (!allVisited) return;

    // 3. Toutes visitées : essayer de débloquer le succès maintenant ou plus tard
    function tryUnlock() {
        if (window.AchievementSystem) {
            window.AchievementSystem.unlock('explorer');
            return true;
        }
        return false;
    }

    if (tryUnlock()) return;

    // Si AchievementSystem n'est pas encore prêt, on retente plusieurs fois
    let attempts = 0;
    const retry = setInterval(() => {
        attempts++;
        if (tryUnlock() || attempts >= 20) {
            clearInterval(retry);
        }
    }, 200); // 20 tentatives sur 4 secondes
}

// Appeler dès que possible
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(trackPageVisit, 100);
} else {
    document.addEventListener('DOMContentLoaded', () => setTimeout(trackPageVisit, 100));
}
