// ============================================
// PlaySmart - Helper niveaux/classes
// ============================================

const CLASSES_BY_LEVEL = {
    primaire: ['CP', 'CE1', 'CE2', 'CM1', 'CM2'],
    college: ['6ème', '5ème', '4ème', '3ème'],
    lycee: ['2nde', '1ère', 'Terminale']
};

const LEVEL_LABELS = {
    primaire: '🎒 Primaire',
    college: '📚 Collège',
    lycee: '🎓 Lycée'
};

const LEVEL_EMOJIS = {
    primaire: '🎒',
    college: '📚',
    lycee: '🎓'
};

// Trouver le niveau scolaire à partir d'une classe
function levelFromClasse(classe) {
    for (const [level, classes] of Object.entries(CLASSES_BY_LEVEL)) {
        if (classes.includes(classe)) return level;
    }
    return null;
}

window.PLAYSMART_LEVELS = {
    CLASSES_BY_LEVEL,
    LEVEL_LABELS,
    LEVEL_EMOJIS,
    levelFromClasse
};
