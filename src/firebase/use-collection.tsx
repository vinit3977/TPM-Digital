'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  onSnapshot,
  collection,
  query,
  where,
  limit,
  orderBy,
  startAfter,
  endBefore,
  limitToLast,
  doc,
  getDoc,
  type Firestore,
  type Query,
  type DocumentData,
  type QueryConstraint,
  type CollectionReference,
} from 'firebase/firestore';
import { useFirestore } from './provider';

interface UseCollectionOptions {
  dependencies?: any[];
}

export function useCollection<T>(
  createQuery: (db: Firestore) => Query<DocumentData> | null,
  options: UseCollectionOptions = {}
) {
  const db = useFirestore();
  const { dependencies = [] } = options;
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const memoizedQuery = useMemo(() => {
    if (!db) return null;
    return createQuery(db);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, createQuery, ...dependencies]);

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
