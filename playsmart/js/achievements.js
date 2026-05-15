// ============================================
// PlaySmart - Système de Succès, XP et Niveaux
// ============================================
// Refonte v3 : succès basés sur quantité (B) + maîtrise de SA classe (C).
// Plus de "terminer tous les jeux du primaire/collège/lycée" qui forçait
// à jouer hors de son niveau scolaire.
// ============================================

const STATIC_ACHIEVEMENTS = [
    // === Découverte (XP faible) ===
    { id: 'first_login', name: 'Premier pas', desc: 'Se connecter pour la première fois', icon: '🚀', category: 'Découverte', xp: 15 },
    { id: 'google_link', name: 'Synchronisé', desc: 'Se connecter avec Google', icon: '☁️', category: 'Découverte', xp: 20 },
    { id: 'class_selected', name: 'Élève appliqué', desc: 'Sélectionner sa classe', icon: '🎒', category: 'Découverte', xp: 15 },
    { id: 'explorer', name: 'Explorateur', desc: 'Visiter toutes les pages principales', icon: '🗺️', category: 'Découverte', xp: 40 },

    // === Personnalisation ===
    { id: 'first_theme', name: 'Style à toi', desc: 'Changer le thème pour la première fois', icon: '🌓', category: 'Personnalisation', xp: 20 },
    { id: 'bg_collector', name: 'Décorateur', desc: 'Essayer 4 fonds d\'écran différents', icon: '🖼️', category: 'Personnalisation', xp: 40 },
    { id: 'bg_master', name: 'Maître du décor', desc: 'Essayer tous les fonds d\'écran', icon: '🎨', category: 'Personnalisation', xp: 120 },
    { id: 'btn_style', name: 'Designer en herbe', desc: 'Changer le style des boutons', icon: '🎭', category: 'Personnalisation', xp: 20 },
    { id: 'all_btn_styles', name: 'Architecte UI', desc: 'Essayer tous les styles de boutons', icon: '🏛️', category: 'Personnalisation', xp: 120 },
    { id: 'font_change', name: 'Typographe', desc: 'Changer la police de caractères', icon: '🔤', category: 'Personnalisation', xp: 20 },
    { id: 'all_fonts', name: 'Maître des lettres', desc: 'Essayer toutes les polices', icon: '✍️', category: 'Personnalisation', xp: 120 },
    { id: 'full_custom', name: 'Identité unique', desc: 'Tout personnaliser (thème, fond, bouton, police)', icon: '💎', category: 'Personnalisation', xp: 150 },

    // === Jeux - Quantité (B) ===
    { id: 'first_game', name: 'Joueur débutant', desc: 'Lancer son premier jeu', icon: '🎮', category: 'Jeux', xp: 30 },
    { id: 'games_5', name: 'On s\'amuse', desc: 'Jouer à 5 jeux différents', icon: '🎲', category: 'Jeux', xp: 60 },
    { id: 'games_15', name: 'Mordu', desc: 'Jouer à 15 jeux différents', icon: '🔥', category: 'Jeux', xp: 120 },
    { id: 'games_30', name: 'Marathonien', desc: 'Jouer à 30 jeux différents', icon: '🏃', category: 'Jeux', xp: 250 },
    { id: 'edu_lover', name: 'Studieux', desc: 'Jouer à 10 jeux éducatifs', icon: '📚', category: 'Jeux', xp: 100 },
    { id: 'mini_lover', name: 'Joueur arcade', desc: 'Jouer à 10 mini-jeux', icon: '🕹️', category: 'Jeux', xp: 100 },
    { id: 'all_rounder', name: 'Polyvalent', desc: 'Jouer à des jeux éducatifs ET des mini-jeux', icon: '⚖️', category: 'Jeux', xp: 50 },
    { id: 'perfect_score', name: 'Score parfait', desc: 'Obtenir un score parfait à un jeu', icon: '⭐', category: 'Jeux', xp: 100 },
    { id: 'perfect_5', name: 'Pas une faute', desc: 'Obtenir un score parfait à 5 jeux différents', icon: '💯', category: 'Jeux', xp: 200 },

    // === Niveaux d'XP ===
    { id: 'level_5', name: 'Apprenti', desc: 'Atteindre le niveau 5', icon: '🌱', category: 'Progression', xp: 0 }, // déjà gagné via XP
    { id: 'level_10', name: 'Confirmé', desc: 'Atteindre le niveau 10', icon: '🌿', category: 'Progression', xp: 0 },
    { id: 'level_20', name: 'Expert', desc: 'Atteindre le niveau 20', icon: '🌳', category: 'Progression', xp: 0 },
    { id: 'level_30', name: 'Maître', desc: 'Atteindre le niveau 30', icon: '👑', category: 'Progression', xp: 0 },

    // === Spéciaux ===
    { id: 'streak_3', name: 'Habitué', desc: 'Se connecter 3 jours de suite', icon: '🔥', category: 'Spécial', xp: 50 },
    { id: 'streak_7', name: 'Fidèle', desc: 'Se connecter 7 jours de suite', icon: '⚡', category: 'Spécial', xp: 150 },
    { id: 'streak_30', name: 'Inarrêtable', desc: 'Se connecter 30 jours de suite', icon: '🌟', category: 'Spécial', xp: 500 },
    { id: 'night_owl', name: 'Hibou nocturne', desc: 'Jouer après 22h', icon: '🦉', category: 'Spécial', xp: 25 },
    { id: 'early_bird', name: 'Lève-tôt', desc: 'Jouer avant 7h du matin', icon: '🐦', category: 'Spécial', xp: 25 },

    // === Secret ===
    { id: 'last_note', name: 'Jusqu\'à la dernière note', desc: 'Regarder le générique de fin en entier', icon: '🎬', category: 'Secret', xp: 1000, secret: true },
    { id: 'owner_tour', name: 'Tour du propriétaire', desc: 'Aller visiter le site du créateur', icon: '🏠', category: 'Secret', xp: 200, secret: true }
];

// === Succès de maîtrise dynamiques (C) ===
// On génère dynamiquement "Maître du CP", "Maître du CE1"... selon la classe de l'utilisateur.
// Quand on change de classe, le succès reste acquis pour l'ancienne classe et un nouveau apparaît.
const CLASS_MASTERY_XP = {
    // XP variable selon la difficulté de la classe (plus élevée = plus d'XP)
    'CP': 150, 'CE1': 170, 'CE2': 200, 'CM1': 230, 'CM2': 260,
    '6ème': 300, '5ème': 350, '4ème': 400, '3ème': 450,
    '2nde': 500, '1ère': 550, 'Terminale': 600
};

function getMasteryAchievement(classe) {
    // Adapter "Maître du/de la/des" selon la classe
    const feminineClasses = ['Terminale', '2nde', '1ère', '6ème', '5ème', '4ème', '3ème'];
    const prefix = feminineClasses.includes(classe) ? 'Maître de la' : 'Maître du';
    return {
        id: `mastery_${classe}`,
        name: `${prefix} ${classe}`,
        desc: `Terminer tous les jeux éducatifs de ${classe}`,
        icon: '🎓',
        category: 'Maîtrise',
        xp: CLASS_MASTERY_XP[classe] || 300
    };
}

// Liste de TOUS les succès POSSIBLES (statiques + maîtrises pour toutes les classes).
// Sert pour le calcul d'XP des succès déjà débloqués (même si plus visibles).
const ALL_ACHIEVEMENTS = [
    ...STATIC_ACHIEVEMENTS,
    ...Object.keys(CLASS_MASTERY_XP).map(getMasteryAchievement)
];

// Liste des succès VISIBLES dans le profil pour une classe donnée :
// = tous les statiques + UNIQUEMENT le succès de maîtrise de la classe actuelle.
// Quand on change de classe, les anciens succès de maîtrise ne sont plus affichés
// MAIS l'XP gagnée reste cumulée (via STATIC_DELETED_XP gardé en localStorage).
function getVisibleAchievementsForClass(classe) {
    const result = [...STATIC_ACHIEVEMENTS];
    if (classe && CLASS_MASTERY_XP[classe]) {
        result.push(getMasteryAchievement(classe));
    }
    return result;
}

// === Système de niveaux ===
function xpRequiredForLevel(level) {
    if (level <= 1) return 0;
    let total = 0;
    for (let i = 1; i < level; i++) total += 200 + 100 * (i - 1);
    return total;
}

function levelFromXp(xp) {
    let lvl = 1;
    while (xpRequiredForLevel(lvl + 1) <= xp) lvl++;
    return lvl;
}

function xpProgressInLevel(xp) {
    const lvl = levelFromXp(xp);
    const xpForCurrent = xpRequiredForLevel(lvl);
    const xpForNext = xpRequiredForLevel(lvl + 1);
    return {
        level: lvl,
        currentXp: xp - xpForCurrent,
        neededXp: xpForNext - xpForCurrent,
        totalXp: xp,
        percent: Math.round(((xp - xpForCurrent) / (xpForNext - xpForCurrent)) * 100)
    };
}

const AchievementSystem = {
    ALL: ALL_ACHIEVEMENTS,
    STATIC: STATIC_ACHIEVEMENTS,

    // Renvoie la liste des succès affichables dans le profil pour l'utilisateur courant
    // (= statiques + maîtrise de sa classe actuelle uniquement)
    getVisible() {
        const userClasse = localStorage.getItem('userClasse');
        return getVisibleAchievementsForClass(userClasse);
    },

    // Renvoie un succès par son id (statique OU maîtrise dynamique)
    getById(id) {
        const found = ALL_ACHIEVEMENTS.find(a => a.id === id);
        if (found) return found;
        // Maîtrise pour une classe qu'on ne connaîtrait pas (extensible)
        if (id.startsWith('mastery_')) {
            const classe = id.substring('mastery_'.length);
            return getMasteryAchievement(classe);
        }
        return null;
    },

    getUnlocked() {
        const data = localStorage.getItem('achievements');
        return data ? JSON.parse(data) : [];
    },

    getBonusXp() {
        return parseInt(localStorage.getItem('bonusXp') || '0', 10);
    },

    addBonusXp(amount) {
        const oldLevel = this.getLevel();
        const current = this.getBonusXp();
        localStorage.setItem('bonusXp', (current + amount).toString());

        const newLevel = this.getLevel();
        this.syncToCloud();

        // Vérifier les succès de palier de niveau
        this.checkLevelAchievements();

        if (newLevel > oldLevel) {
            setTimeout(() => this.showLevelUp(newLevel), 300);
        }
    },

    // Vérifie et débloque les succès "Atteindre le niveau X"
    checkLevelAchievements() {
        const lvl = this.getLevel();
        if (lvl >= 5) this.unlock('level_5');
        if (lvl >= 10) this.unlock('level_10');
        if (lvl >= 20) this.unlock('level_20');
        if (lvl >= 30) this.unlock('level_30');
    },

    unlock(id) {
        const unlocked = this.getUnlocked();
        if (unlocked.find(a => a.id === id)) return false;
        const achievement = this.getById(id);
        if (!achievement) return false;

        const oldLevel = this.getLevel();

        unlocked.push({ id: achievement.id, unlockedAt: new Date().toISOString() });
        localStorage.setItem('achievements', JSON.stringify(unlocked));

        const newLevel = this.getLevel();

        this.syncToCloud();
        this.showNotification(achievement);

        if (newLevel > oldLevel) {
            setTimeout(() => this.showLevelUp(newLevel), 1500);
        }
        return true;
    },

    getTotalXp() {
        const unlocked = this.getUnlocked();
        const xpFromAchievements = unlocked.reduce((sum, u) => {
            const a = this.getById(u.id);
            return sum + (a ? a.xp : 0);
        }, 0);
        return xpFromAchievements + this.getBonusXp();
    },

    getLevel() { return levelFromXp(this.getTotalXp()); },
    getProgress() { return xpProgressInLevel(this.getTotalXp()); },

    showNotification(achievement) {
        const notif = document.createElement('div');
        notif.innerHTML = `
            <div class="achievement-notif-icon">${achievement.icon}</div>
            <div>
                <div class="achievement-notif-title">🏆 Succès débloqué !</div>
                <div class="achievement-notif-name">${achievement.name}</div>
                <div class="achievement-notif-desc">${achievement.desc}</div>
                ${achievement.xp > 0 ? `<div class="achievement-notif-xp">+${achievement.xp} XP</div>` : ''}
            </div>
        `;
        notif.style.cssText = `
            position: fixed; top: 30px; right: 30px;
            background: rgba(0, 0, 0, 0.88); backdrop-filter: blur(15px);
            color: white; padding: 18px 22px; border-radius: 14px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
            display: flex; gap: 14px; align-items: center;
            z-index: 9999; min-width: 320px; border: 2px solid gold;
            animation: achievementSlide 0.5s ease;
        `;
        document.body.appendChild(notif);

        if (!document.getElementById('achievementStyles')) {
            const style = document.createElement('style');
            style.id = 'achievementStyles';
            style.textContent = `
                .achievement-notif-icon { font-size: 2.6rem; }
                .achievement-notif-title { font-size: 0.8rem; color: gold; font-weight: bold; margin-bottom: 3px; }
                .achievement-notif-name { font-size: 1rem; font-weight: bold; margin-bottom: 3px; }
                .achievement-notif-desc { font-size: 0.8rem; opacity: 0.85; margin-bottom: 4px; }
                .achievement-notif-xp { font-size: 0.85rem; color: #4ade80; font-weight: bold; }
                @keyframes achievementSlide {
                    from { transform: translateX(420px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes achievementSlideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(420px); opacity: 0; }
                }
                @keyframes levelUpPop {
                    0% { transform: translate(-50%, -50%) scale(0.3); opacity: 0; }
                    60% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
                    100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
                }
                @keyframes levelUpOut {
                    from { transform: translate(-50%, -50%) scale(1); opacity: 1; }
                    to { transform: translate(-50%, -50%) scale(1.2); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => {
            notif.style.animation = 'achievementSlideOut 0.5s ease forwards';
            setTimeout(() => notif.remove(), 500);
        }, 4000);
    },

    showLevelUp(level) {
        const notif = document.createElement('div');
        notif.innerHTML = `
            <div style="font-size: 3rem; text-align:center;">⭐</div>
            <div style="font-size: 1rem; color: #fbbf24; font-weight: bold; margin-bottom: 4px;">NIVEAU SUPÉRIEUR !</div>
            <div style="font-size: 2rem; font-weight: bold;">Niveau ${level}</div>
        `;
        notif.style.cssText = `
            position: fixed; top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.95), rgba(118, 75, 162, 0.95));
            backdrop-filter: blur(20px); color: white;
            padding: 35px 50px; border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            text-align: center; z-index: 10000; border: 3px solid gold;
            animation: levelUpPop 0.6s ease forwards;
        `;
        document.body.appendChild(notif);

        setTimeout(() => {
            notif.style.animation = 'levelUpOut 0.5s ease forwards';
            setTimeout(() => notif.remove(), 500);
        }, 2500);
    },

    async syncToCloud() {
        if (!window.FirebaseAPI || !window.FirebaseAPI.isReady()) return;
        const user = window.FirebaseAPI.getCurrentUser();
        if (!user) return;
        await window.FirebaseAPI.saveUserData(user.uid, {
            achievements: this.getUnlocked(),
            bonusXp: this.getBonusXp(),
            updatedAt: new Date().toISOString()
        });
    }
};

window.AchievementSystem = AchievementSystem;
window.LevelSystem = { xpRequiredForLevel, levelFromXp, xpProgressInLevel };
