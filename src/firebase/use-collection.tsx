'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  onSnapshot,
  type Firestore,
  type Query,
  type DocumentData,
} from 'firebase/firestore';
import { useFirestore } from './provider';

// A custom hook to memoize the Firestore query.
// This is the key to preventing infinite loops.
export function useMemoizedQuery(
  createQuery: (db: Firestore) => Query<DocumentData> | null
) {
  const db = useFirestore();
  const query = createQuery(db);

  return useMemo(() => {
    // The query is stringified to create a stable dependency for useEffect.
    return query ? { query, id: JSON.stringify(query) } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);
}

interface UseCollectionOptions {
  dependencies?: any[];
}

export function useCollection<T>(
  createQuery: (db: Firestore) => Query<DocumentData> | null,
  options: UseCollectionOptions = {}
) {
  const db = useFirestore();
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  // We can't pass createQuery directly to useMemo as it's a function
  // and will be different on every render. So we rely on dependencies array.
  const memoizedQuery = useMemo(() => {
    if (!db) return null;
    return createQuery(db);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, ...(options.dependencies || [])]);


  useEffect(() => {
    if (!memoizedQuery) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = onSnapshot(
      memoizedQuery,
      (querySnapshot) => {
        const result: T[] = [];
        querySnapshot.forEach((doc) => {
          result.push({ id: doc.id, ...doc.data() } as T);
        });
        setData(result);
        setLoading(false);
        setError(null);
      },
      (err) => {
        console.error("Error fetching collection: ", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [memoizedQuery]);

  return { data, loading, error };
}
