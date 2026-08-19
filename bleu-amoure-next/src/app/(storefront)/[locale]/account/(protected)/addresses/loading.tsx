export default function AddressesLoading() {
    return (
      <main className="min-h-full bg-ivory">
        <div className="px-6 py-6 lg:px-10 lg:py-8">
          <div className="mb-6">
            <div className="h-3 w-20 animate-pulse rounded bg-pearl" />
            <div className="mt-3 h-9 w-56 animate-pulse rounded bg-pearl" />
            <div className="mt-3 h-4 w-72 animate-pulse rounded bg-pearl" />
          </div>
  
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-44 animate-pulse rounded-2xl border border-pearl bg-white"
              />
            ))}
          </div>
        </div>
      </main>
    );
  }