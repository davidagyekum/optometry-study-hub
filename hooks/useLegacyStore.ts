'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { createEmptyStoreV2 } from '@/lib/storage/migrations';
import { createStudyPersistenceCoordinator } from '@/lib/storage/persistenceCoordinator';
import type { StoreV2 } from '@/lib/storage/schemas';
import {
  resetAllStudyData,
  type StorageDiagnostic,
} from '@/lib/storage/store';

export function useLegacyStore() {
  const [storageDiagnostic, setStorageDiagnostic] = useState<StorageDiagnostic>();
  const [persistenceBlocked, setPersistenceBlocked] = useState(false);
  const reportDiagnostic = useCallback((diagnostic: StorageDiagnostic) => {
    if (
      diagnostic.code === 'MALFORMED_V1'
      || diagnostic.code === 'MALFORMED_V2'
      || diagnostic.code === 'INVALID_V2_SAVE'
    ) {
      setPersistenceBlocked(true);
    }
    setStorageDiagnostic(diagnostic);
  }, []);
  const [coordinator] = useState(() => (
    createStudyPersistenceCoordinator(undefined, reportDiagnostic)
  ));
  const [store, setStoreState] = useState<StoreV2>(createEmptyStoreV2);
  const [hydrated, setHydrated] = useState(false);
  const dirtySinceHydration = useRef(false);
  const setStore = useCallback<Dispatch<SetStateAction<StoreV2>>>((update) => {
    coordinator.markDirty();
    dirtySinceHydration.current = true;
    setStoreState(update);
  }, [coordinator]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setStoreState(coordinator.hydrate());
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [coordinator]);

  useEffect(() => {
    if (!hydrated || persistenceBlocked) return;
    const saved = coordinator.persistIfDirty(store);
    if (saved) {
      dirtySinceHydration.current = false;
      queueMicrotask(() => setStorageDiagnostic(undefined));
    }
  }, [coordinator, store, hydrated, persistenceBlocked]);

  const retryStorage = useCallback(() => {
    setStorageDiagnostic(undefined);

    if (
      storageDiagnostic?.code === 'V2_SAVE_FAILED'
      || dirtySinceHydration.current
    ) {
      coordinator.markDirty();
      const saved = coordinator.persistIfDirty(store);
      if (saved) {
        dirtySinceHydration.current = false;
        setStorageDiagnostic(undefined);
      }
      return saved;
    }

    setPersistenceBlocked(false);
    const recovered = coordinator.hydrate();
    setStoreState(recovered);
    dirtySinceHydration.current = false;
    return true;
  }, [coordinator, storageDiagnostic?.code, store]);

  const resetStore = useCallback(() => {
    const reset = resetAllStudyData(undefined, reportDiagnostic);
    if (!reset) return false;
    setStoreState(createEmptyStoreV2());
    dirtySinceHydration.current = false;
    setPersistenceBlocked(false);
    setStorageDiagnostic(undefined);
    return true;
  }, [reportDiagnostic]);

  return {
    resetStore,
    retryStorage,
    setStore,
    storageDiagnostic,
    store,
  };
}
