// The web app config from the Firebase console (Project settings > Your apps > the web app). These values are
// public by design; the Firestore rules (firestore.rules) are what keep each person's data private.
// Set it to null to switch accounts off; saved views then stay on each device.
//
// PLACEHOLDERS BELOW: this consumer copy points at the Firebase project "treeoflifenri", whose real web-app
// values (apiKey, messagingSenderId, appId) exist only in that project's Firebase console. Until they are
// pasted in, sign-in cannot complete and the site runs on each device. To finish: Firebase console >
// project "treeoflifenri" > Project settings > Your apps > the web app > copy its firebaseConfig values here.
export const firebaseConfig = {
  apiKey: 'PASTE-FROM-FIREBASE-CONSOLE',
  authDomain: 'treeoflifenri.firebaseapp.com',
  projectId: 'treeoflifenri',
  storageBucket: 'treeoflifenri.firebasestorage.app',
  messagingSenderId: 'PASTE-FROM-FIREBASE-CONSOLE',
  appId: 'PASTE-FROM-FIREBASE-CONSOLE',
};
