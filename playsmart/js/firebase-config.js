// ============================================
// PlaySmart - Firebase Configuration
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged,
    reauthenticateWithPopup,
    deleteUser
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
    getFirestore,
    doc,
    setDoc,
    getDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ⚠️ Config Firebase de PlaySmart (Maxence Davanture)
const firebaseConfig = {
    apiKey: "AIzaSyCbrUTNOQbM5zNbQXK6DSrdYCFw-k1FRPw",
    authDomain: "playsmart-ac133.firebaseapp.com",
    projectId: "playsmart-ac133",
    storageBucket: "playsmart-ac133.firebasestorage.app",
    messagingSenderId: "671625382444",
    appId: "1:671625382444:web:ee77f125602ab099611f89",
    measurementId: "G-RVRW1C9WEV"
};

let app, auth, db, googleProvider;
let firebaseReady = false;

try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
    firebaseReady = true;
} catch (e) {
    console.warn("Firebase non configuré", e);
    firebaseReady = false;
}

export const FirebaseAPI = {
    isReady: () => firebaseReady,

    async signInWithGoogle() {
        if (!firebaseReady) throw new Error("Firebase n'est pas configuré");
        const result = await signInWithPopup(auth, googleProvider);
        return result.user;
    },

    async signOut() {
        if (!firebaseReady) return;
        try { await signOut(auth); }
        catch (error) { console.error("Erreur de déconnexion :", error); }
    },

    onAuthChange(callback) {
        if (!firebaseReady) { callback(null); return () => {}; }
        return onAuthStateChanged(auth, callback);
    },

    async saveUserData(userId, data) {
        if (!firebaseReady) {
            console.warn("⚠️ Firebase non prêt, sauvegarde ignorée");
            return false;
        }
        try {
            await setDoc(doc(db, "users", userId), data, { merge: true });
            console.log("✅ Données sauvegardées sur Firebase");
            return true;
        } catch (error) {
            console.error("❌ Erreur de sauvegarde Firebase :", error);
            return false;
        }
    },

    async loadUserData(userId) {
        if (!firebaseReady) return null;
        try {
            const docSnap = await getDoc(doc(db, "users", userId));
            if (docSnap.exists()) {
                console.log("✅ Données chargées depuis Firebase");
                return docSnap.data();
            }
            return null;
        } catch (error) {
            console.error("❌ Erreur de chargement Firebase :", error);
            return null;
        }
    },

    getCurrentUser() {
        if (!firebaseReady) return null;
        return auth.currentUser;
    },

    /**
     * Suppression RGPD complète :
     * 1. Supprime le document Firestore (toutes les données)
     * 2. Supprime le compte Firebase Auth (peut nécessiter une re-auth)
     */
    async deleteAccount() {
        if (!firebaseReady) throw new Error("Firebase n'est pas configuré");
        const user = auth.currentUser;
        if (!user) throw new Error("Aucun utilisateur connecté");

        // 1. Supprimer les données Firestore
        try {
            await deleteDoc(doc(db, "users", user.uid));
        } catch (error) {
            console.error("Erreur suppression Firestore :", error);
            // On continue même si la suppression Firestore échoue
        }

        // 2. Supprimer le compte Firebase Auth
        try {
            await deleteUser(user);
        } catch (error) {
            if (error.code === 'auth/requires-recent-login') {
                // Re-authentification nécessaire
                try {
                    await reauthenticateWithPopup(user, googleProvider);
                    await deleteUser(user);
                } catch (reAuthError) {
                    console.error("Erreur re-auth :", reAuthError);
                    throw reAuthError;
                }
            } else {
                throw error;
            }
        }
    }
};

window.FirebaseAPI = FirebaseAPI;
