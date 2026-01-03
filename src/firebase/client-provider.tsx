
'use client';

import React, { useState, useEffect } from 'react';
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
  children: React.ReactNode;
}) {
  const [firebaseInstances, setFirebaseInstances] = useState<FirebaseInstances>({
    app: null,
    db: null,
    auth: null,
  });

  useEffect(() => {
    // Initialize Firebase only on the client side
    const instances = initializeFirebase();
    setFirebaseInstances(instances);
  }, []);
  
  return <FirebaseProvider value={firebaseInstances}>{children}</FirebaseProvider>;
}
