import type {JournalListItem} from "@/features/journals/journal.types";

import {JournalCard} from "./JournalCard";

type JournalGridProps = {
  journals: JournalListItem[];
};

export function JournalGrid({journals}: JournalGridProps) {
  const [featured, secondaryOne, secondaryTwo, ...grid] = journals;

  return (
    <div>
      <section className="border-b border-pearl py-14 lg:py-16">
        <JournalCard
          journal={featured}
          variant="featured"
        />
      </section>

      {secondaryOne || secondaryTwo ? (
        <section className="border-b border-pearl py-14 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {[secondaryOne, secondaryTwo]
              .filter(
                (journal): journal is JournalListItem =>
                  Boolean(journal),
              )
              .map((journal) => (
                <JournalCard
                  key={journal._id}
                  journal={journal}
                  variant="secondary"
                />
              ))}
          </div>
        </section>
      ) : null}

      {grid.length > 0 ? (
        <section className="py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {grid.map((journal, index) => (
              <JournalCard
                key={journal._id}
                journal={journal}
                variant="grid"
                animationDelay={index * 70}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}