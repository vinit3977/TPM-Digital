
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getAuth, type Auth } from 'firebase/auth';
import { firebaseConfig } from './config';

// Re-export the providers and hooks
export { FirebaseProvider, useFirebase, useFirebaseApp, useFirestore, useAuth } from './provider';
export { FirebaseClientProvider } from './client-provider';
export { useCollection } from './use-collection';
export { useDoc } from './use-doc';

type FirebaseInstances = {
  app: FirebaseApp;
  db: Firestore;
  auth: Auth;
};

let firebaseInstances: FirebaseInstances | null = null;

/**
 * Initializes Firebase and returns the app, firestore, and auth instances.
 * This function ensures that Firebase is initialized only once.
 */
export function initializeFirebase(): FirebaseInstances {
  if (typeof window === 'undefined') {
    // On the server, we return a placeholder object.
    // The actual initialization will happen on the client.
    return { app: null, db: null, auth: null } as unknown as FirebaseInstances;
  }
  if (firebaseInstances) {
    return firebaseInstances;
  }

  const apps = getApps();
  const app = apps.length > 0 ? apps[0] : initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const auth = getAuth(app);

  firebaseInstances = { app, db, auth };
  return firebaseInstances;
}
