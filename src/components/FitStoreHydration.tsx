"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { decodeShareParams } from "@/lib/shareState";
import { useFitStore } from "@/store/useFitStore";
import { useVoteStore } from "@/store/useVoteStore";

export function FitStoreHydration({ children }: { children: ReactNode }) {
  const shareApplied = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (useFitStore.persist.hasHydrated() && useVoteStore.persist.hasHydrated()) {
        if (!shareApplied.current) {
          const shared = decodeShareParams(window.location.search);
          if (shared) {
            useFitStore.getState().applySharedState(shared);
          }
          shareApplied.current = true;
        }
      }
    };
    const unsubscribeFit = useFitStore.persist.onFinishHydration(finish);
    const unsubscribeVotes = useVoteStore.persist.onFinishHydration(finish);
    void useFitStore.persist.rehydrate();
    void useVoteStore.persist.rehydrate();
    finish();
    return () => {
      unsubscribeFit();
      unsubscribeVotes();
    };
  }, []);

  return children;
}
