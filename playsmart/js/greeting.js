// ============================================
// PlaySmart - Message d'accueil selon l'heure
// ============================================

function getGreeting(firstName) {
    const hour = new Date().getHours();
    const name = firstName || '';

    let messages;

    if (hour >= 5 && hour < 12) {
        // Matin
        messages = [
            `Bonjour ${name} ! ☀️`,
            `Salut ${name}, prêt(e) pour aujourd'hui ? ☕`,
            `Bon matin ${name} ! 🌅`,
            `Hello ${name} ! Bien dormi ? 😊`
        ];
    } else if (hour >= 12 && hour < 18) {
        // Après-midi
        messages = [
            `Bon après-midi ${name} ! 🌤️`,
            `Re ${name} ! 👋`,
            `Salut ${name}, ça avance ? 💪`,
            `Coucou ${name} ! 🌻`
        ];
    } else if (hour >= 18 && hour < 22) {
        // Soir
        messages = [
            `Bonsoir ${name} ! 🌆`,
            `Salut ${name}, encore là ? 🌙`,
            `Bonsoir ${name}, la journée a été bonne ? 🌟`,
            `Hello ${name}, on termine en beauté ? ✨`
        ];
    } else {
        // Nuit (22h - 5h)
        messages = [
            `Tu joues tard ${name} ! 🦉`,
            `Encore debout ${name} ? 🌙`,
            `Salut ${name}, les insomniaques ont aussi le droit d'apprendre ! 💫`,
            `Hey ${name}, le sommeil c'est surfait non ? 😴`
        ];
    }

    // Choix pseudo-aléatoire stable sur ~15 min pour éviter que ça change à chaque refresh
    const seed = Math.floor(Date.now() / (15 * 60 * 1000));
    return messages[seed % messages.length];
}

window.getGreeting = getGreeting;
