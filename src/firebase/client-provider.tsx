
'use client';

import React, { useState, useEffect, type ReactNode } from 'react';
import { initializeFirebase } from './index';
import { FirebaseProvider } from './provider';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

type FirebaseInstances = {
  app: FirebaseApp | null;
  db: Firestore | null;
  auth: Auth | null;
};

export function FirebaseClientProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [firebaseInstances, setFirebaseInstances] = useState<FirebaseInstances>({
    app: null,
    db: null,
    auth: null,
  });

  useEffect(() => {
    // Initialize Firebase only on the client side
    const instances = initializeFirebase();
    if (instances.app) { // Check if initialization was successful
      setFirebaseInstances(instances);
    }
  }, []);

  // Don't render children until firebase is initialized
  if (!firebaseInstances.app) {
    return null; 
  }

  return <FirebaseProvider value={firebaseInstances}>{children}</FirebaseProvider>;
}
