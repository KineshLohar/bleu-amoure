import {
    JournalCard,
  } from "./JournalCard";
  
  import type {
    JournalListItem,
  } from "@/features/journals/journal.types";
  
  export function JournalGrid({
    journals,
  }: {
    journals: JournalListItem[];
  }) {
    return (
      <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
        {journals.map(
          (journal) => (
            <JournalCard
              key={journal._id}
              journal={journal}
            />
          ),
        )}
      </div>
    );
  }