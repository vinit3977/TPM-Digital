'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  onSnapshot,
  doc,
  type Firestore,
  type DocumentReference,
  type DocumentData,
} from 'firebase/firestore';
import { useFirestore } from './provider';

interface UseDocOptions {
  dependencies?: any[];
}

export function useDoc<T>(
  createRef: (db: Firestore) => DocumentReference<DocumentData> | null,
  options: UseDocOptions = {}
) {
  const db = useFirestore();
  const { dependencies = [] } = options;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const memoizedRef = useMemo(() => {
    if (!db) return null;
    return createRef(db);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, createRef, ...dependencies]);

  useEffect(() => {
    if (!memoizedRef) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = onSnapshot(
      memoizedRef,
      (docSnapshot) => {
        if (docSnapshot.exists()) {
          setData({ id: docSnapshot.id, ...docSnapshot.data() } as T);
        } else {
          setData(null);
        }
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error("Error fetching document: ", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [memoizedRef]);

  return { data, loading, error };
}
