import {Link} from 'react-router';

interface CategoryNavProps {
  pathname: string;

  currentCategory:
    string[];

  availableFilters: {
    label: string;
    type: string;

    values: {
      label: string;
      count: number;
    }[];
  }[];
}

function buildCategoryUrl(
  pathname: string,
  label?: string,
) {
  if (!label) {
    return pathname;
  }

  const params =
    new URLSearchParams();

  params.set(
    'category',
    label.toLowerCase(),
  );

  return `${pathname}?${params.toString()}`;
}

export function CategoryNav({
  pathname,
  currentCategory,
  availableFilters,
}: CategoryNavProps) {
  const categoryFilter =
    availableFilters.find(
      (filter) =>
        filter.label
          .toLowerCase()
          .includes(
            'product type',
          ),
    );

  if (
    !categoryFilter ||
    categoryFilter.values
      .length === 0
  ) {
    return null;
  }

  return (
    <div className="border-b border-pearl bg-white">
      <div className="container-bleu overflow-x-auto">
        <div className="flex items-center gap-8 min-w-max py-5">
          <Link
            to={pathname}
            className={`font-sans text-xs uppercase tracking-[0.14em] transition-colors ${
              currentCategory
                .length === 0
                ? 'text-gold-700'
                : 'text-ink-muted hover:text-navy-900'
            }`}
          >
            All
          </Link>

          {categoryFilter.values.map(
            (item) => {
              const active =
                currentCategory.includes(
                  item.label.toLowerCase(),
                );

              return (
                <Link
                  key={
                    item.label
                  }
                  to={buildCategoryUrl(
                    pathname,
                    item.label,
                  )}
                  prefetch="intent"
                  className={`font-sans text-xs uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                    active
                      ? 'text-gold-700'
                      : 'text-ink-muted hover:text-navy-900'
                  }`}
                >
                  {
                    item.label
                  }{' '}
                  (
                  {
                    item.count
                  }
                  )
                </Link>
              );
            },
          )}
        </div>
      </div>
    </div>
  );
}