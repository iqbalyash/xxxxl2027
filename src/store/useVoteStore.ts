"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { BRANDS, type CommunityVotes } from "@/data/brands";

export type VoteKind = keyof CommunityVotes;

interface VoteState {
  extras: Record<string, CommunityVotes>;
  vote: (brandId: string, kind: VoteKind) => void;
}

const EMPTY_VOTES: CommunityVotes = { small: 0, trueToSize: 0, large: 0 };

export const useVoteStore = create<VoteState>()(
  persist(
    (set, get) => ({
      extras: {},
      vote: (brandId, kind) => {
        const current = get().extras[brandId] ?? EMPTY_VOTES;
        set({
          extras: {
            ...get().extras,
            [brandId]: {
              ...current,
              [kind]: current[kind] + 1,
            },
          },
        });
      },
    }),
    {
      name: "xxxxlsize2027-community-votes",
      skipHydration: true,
    },
  ),
);

export function mergedVotes(
  brandId: string,
  extras: Record<string, CommunityVotes>,
): CommunityVotes {
  const seed = BRANDS.find((brand) => brand.id === brandId)?.communityVotes ?? EMPTY_VOTES;
  const extra = extras[brandId] ?? EMPTY_VOTES;
  return {
    small: seed.small + extra.small,
    trueToSize: seed.trueToSize + extra.trueToSize,
    large: seed.large + extra.large,
  };
}
