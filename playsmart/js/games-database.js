// ============================================
// PlaySmart - Base de données des jeux
// ============================================

const GAMES_DATABASE = {
    // === PRIMAIRE ===
    'CP': {
        educatif: [
            { id: 'chasse_lettres', name: 'Chasse aux lettres', desc: 'Retrouver les lettres dans un décor animé', icon: '🔤' },
            { id: 'calcul_express', name: 'Calcul Express', desc: 'Additions et soustractions simples', icon: '➕' },
            { id: 'memoire_animaux', name: 'Mémoire des animaux', desc: 'Jeu de mémoire avec mots et images', icon: '🐾' }
        ],
        minijeux: [
            { id: 'attrape_etoiles', name: 'Attrape les étoiles', desc: 'Cliquer rapidement sur les étoiles', icon: '⭐' },
            { id: 'course_lapin', name: 'Course du lapin', desc: 'Éviter des obstacles simples', icon: '🐰' },
            { id: 'ballon_rebond', name: 'Ballon rebondissant', desc: 'Garder un ballon en l\'air', icon: '🎈' }
        ]
    },
    'CE1': {
        educatif: [
            { id: 'mots_mysteres', name: 'Mots Mystères', desc: 'Former des mots avec des lettres mélangées', icon: '🔡' },
            { id: 'calcul_pirate', name: 'Calcul Pirate', desc: 'Résoudre des opérations pour avancer', icon: '🏴‍☠️' },
            { id: 'heure_magique', name: 'Heure Magique', desc: 'Apprendre à lire l\'heure', icon: '🕐' }
        ],
        minijeux: [
            { id: 'tape_taupe', name: 'Tape Taupe', desc: 'Cliquer sur les taupes rapidement', icon: '🐹' },
            { id: 'labyrinthe_flash', name: 'Labyrinthe Flash', desc: 'Sortir d\'un mini labyrinthe', icon: '🌀' },
            { id: 'reaction_couleur', name: 'Réaction Couleur', desc: 'Cliquer sur la bonne couleur', icon: '🎨' }
        ]
    },
    'CE2': {
        educatif: [
            { id: 'mission_multi', name: 'Mission Multiplication', desc: 'Apprendre les tables', icon: '✖️' },
            { id: 'puzzle_geo', name: 'Puzzle Géographique', desc: 'Replacer régions ou pays simples', icon: '🗺️' },
            { id: 'phrase_correcte', name: 'Phrase Correcte', desc: 'Remettre les mots dans l\'ordre', icon: '📝' }
        ],
        minijeux: [
            { id: 'saut_plateforme', name: 'Saut de plateforme', desc: 'Mini jeu de saut simple', icon: '🦘' },
            { id: 'ninja_fruits', name: 'Ninja Fruits', desc: 'Couper des objets qui apparaissent', icon: '🍉' },
            { id: 'course_chrono', name: 'Course Chrono', desc: 'Finir un parcours rapidement', icon: '🏃' }
        ]
    },
    'CM1': {
        educatif: [
            { id: 'defi_grammaire', name: 'Défi Grammaire', desc: 'Trouver les fautes dans une phrase', icon: '📖' },
            { id: 'logique_robot', name: 'Logique Robot', desc: 'Résoudre des suites logiques', icon: '🤖' },
            { id: 'calcul_battle', name: 'Calcul Mental Battle', desc: 'Répondre rapidement aux calculs', icon: '⚔️' }
        ],
        minijeux: [
            { id: 'dodge_ball', name: 'Dodge Ball', desc: 'Éviter des projectiles', icon: '🏐' },
            { id: 'snake_classique', name: 'Snake Classique', desc: 'Récupérer des points sans toucher les murs', icon: '🐍' },
            { id: 'memoire_flash', name: 'Mémoire Flash', desc: 'Retenir des séquences rapides', icon: '⚡' }
        ]
    },
    'CM2': {
        educatif: [
            { id: 'explorer_sciences', name: 'Explorateur Sciences', desc: 'Quiz interactifs sur le corps humain et la nature', icon: '🔬' },
            { id: 'cartes_monde', name: 'Cartes du Monde', desc: 'Replacer continents et océans', icon: '🌍' },
            { id: 'fraction_quest', name: 'Fraction Quest', desc: 'Comprendre les fractions avec des visuels', icon: '🥧' }
        ],
        minijeux: [
            { id: 'mini_golf', name: 'Mini Golf Fun', desc: 'Viser dans des trous simples', icon: '⛳' },
            { id: 'reflexe_laser', name: 'Réflexe Laser', desc: 'Éviter des lignes lumineuses', icon: '🔴' },
            { id: 'empilement', name: 'Empilement Rapide', desc: 'Construire une tour avant le chrono', icon: '🗼' }
        ]
    },

    // === COLLÈGE ===
    '6ème': {
        educatif: [
            { id: 'aventure_fractions', name: 'Aventure des Fractions', desc: 'Résoudre des énigmes mathématiques', icon: '🧩' },
            { id: 'histoire_quiz', name: 'Histoire Quiz', desc: 'Questions sur l\'Antiquité', icon: '🏛️' },
            { id: 'mission_ortho', name: 'Mission Orthographe', desc: 'Corriger des phrases', icon: '✏️' }
        ],
        minijeux: [
            { id: 'runner_temple', name: 'Runner Temple', desc: 'Course infinie', icon: '🏃‍♂️' },
            { id: 'tir_precision', name: 'Tir de précision', desc: 'Viser des cibles mobiles', icon: '🎯' },
            { id: 'puzzle_rotation', name: 'Puzzle Rotation', desc: 'Tourner des pièces rapidement', icon: '🔄' }
        ]
    },
    '5ème': {
        educatif: [
            { id: 'escape_svt', name: 'Escape Game SVT', desc: 'Résoudre des énigmes scientifiques', icon: '🧪' },
            { id: 'calcul_geo', name: 'Calcul Géométrique', desc: 'Périmètres et aires', icon: '📐' },
            { id: 'verbes_master', name: 'Verbes Master', desc: 'Conjugaison interactive', icon: '📜' }
        ],
        minijeux: [
            { id: 'hover_dash', name: 'Hover Dash', desc: 'Esquiver des obstacles', icon: '🛸' },
            { id: 'reaction_chrono', name: 'Réaction Chrono', desc: 'Cliquer au bon moment', icon: '⏱️' },
            { id: 'cube_memory', name: 'Cube Memory', desc: 'Reproduire des motifs', icon: '🟦' }
        ]
    },
    '4ème': {
        educatif: [
            { id: 'chimie_lab', name: 'Chimie Lab', desc: 'Associer éléments et expériences', icon: '⚗️' },
            { id: 'defi_theoreme', name: 'Défi Théorème', desc: 'Exercices de géométrie', icon: '📏' },
            { id: 'analyse_texte', name: 'Analyse de Texte', desc: 'Retrouver idées principales', icon: '🔍' }
        ],
        minijeux: [
            { id: 'drift_car', name: 'Drift Mini Car', desc: 'Conduite simple', icon: '🏎️' },
            { id: 'equilibre_tower', name: 'Équilibre Tower', desc: 'Garder une tour stable', icon: '🗼' },
            { id: 'dash_pixel', name: 'Dash Pixel', desc: 'Mini plateforme rétro', icon: '👾' }
        ]
    },
    '3ème': {
        educatif: [
            { id: 'brevet_challenge', name: 'Brevet Challenge', desc: 'Quiz multi-matières', icon: '🎓' },
            { id: 'equation_express', name: 'Équation Express', desc: 'Résoudre des équations simples', icon: '🧮' },
            { id: 'carte_historique', name: 'Carte Historique', desc: 'Replacer événements importants', icon: '📜' }
        ],
        minijeux: [
            { id: 'survival_cube', name: 'Survival Cube', desc: 'Survivre le plus longtemps', icon: '🟧' },
            { id: 'aim_trainer', name: 'Aim Trainer', desc: 'Améliorer rapidité et précision', icon: '🎯' },
            { id: 'parcours_laser', name: 'Parcours Laser', desc: 'Franchir des obstacles', icon: '🔦' }
        ]
    },

    // === LYCÉE ===
    '2nde': {
        educatif: [
            { id: 'physique_motion', name: 'Physique Motion', desc: 'Vitesse et mouvement', icon: '🚀' },
            { id: 'fonction_master', name: 'Fonction Master', desc: 'Comprendre les fonctions', icon: '📈' },
            { id: 'debat_philo', name: 'Débat Philosophie', desc: 'Choix et réflexion interactive', icon: '💭' }
        ],
        minijeux: [
            { id: 'space_runner', name: 'Space Runner', desc: 'Éviter des météorites', icon: '☄️' },
            { id: 'dual_reflex', name: 'Dual Reflex', desc: 'Duel de rapidité', icon: '⚔️' },
            { id: 'gravity_jump', name: 'Gravity Jump', desc: 'Plateforme avec gravité', icon: '🪐' }
        ]
    },
    '1ère': {
        educatif: [
            { id: 'bac_francais', name: 'Bac Français Interactif', desc: 'Analyse de textes et figures de style', icon: '📚' },
            { id: 'proba_rush', name: 'Probabilité Rush', desc: 'Probabilités et statistiques', icon: '🎲' },
            { id: 'adn_explorer', name: 'ADN Explorer', desc: 'Découverte de la génétique', icon: '🧬' }
        ],
        minijeux: [
            { id: 'dash_neon', name: 'Dash Neon', desc: 'Jeu de réflexe rapide', icon: '💫' },
            { id: 'puzzle_speed', name: 'Puzzle Speed', desc: 'Assembler avant le chrono', icon: '🧩' },
            { id: 'orbit_escape', name: 'Orbit Escape', desc: 'Éviter des objets en rotation', icon: '🌌' }
        ]
    },
    'Terminale': {
        educatif: [
            { id: 'bac_final', name: 'Bac Final Quiz', desc: 'Révisions générales du bac', icon: '🎓' },
            { id: 'economie_sim', name: 'Économie Simulation', desc: 'Gérer un budget virtuel', icon: '💰' },
            { id: 'philo_duel', name: 'Philosophie Duel', desc: 'Associer concepts et auteurs', icon: '🧠' }
        ],
        minijeux: [
            { id: 'cyber_dodge', name: 'Cyber Dodge', desc: 'Esquiver des attaques numériques', icon: '🛡️' },
            { id: 'infinite_cube', name: 'Infinite Cube', desc: 'Survie et score', icon: '♾️' },
            { id: 'speed_brain', name: 'Speed Brain', desc: 'Mini défis de logique rapide', icon: '⚡' }
        ]
    }
};

window.GAMES_DATABASE = GAMES_DATABASE;
