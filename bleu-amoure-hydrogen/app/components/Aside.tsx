/**
 * ASIDE — Bleu Amoure
 * Reusable sidebar component with overlay for cart, mobile nav, search
 * Follows existing Hydrogen pattern with luxury Bleu Amoure styling
 */

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import {useId} from 'react';
import {X} from 'lucide-react';

type AsideType = 'search' | 'cart' | 'mobile' | 'closed';
type AsideContextValue = {
  type: AsideType;
  open: (mode: AsideType) => void;
  close: () => void;
};

/**
 * A side bar component with Overlay
 * @example
 * ```jsx
 * <Aside type="search" heading="SEARCH">
 *  <input type="search" />
 *  ...
 * </Aside>
 * ```
 */
export function Aside({
  children,
  heading,
  type,
}: {
  children?: React.ReactNode;
  type: AsideType;
  heading: React.ReactNode;
}) {
  const {type: activeType, close} = useAside();
  const expanded = type === activeType;
  const id = useId();

  useEffect(() => {
    const abortController = new AbortController();

    if (expanded) {
      document.addEventListener(
        'keydown',
        function handler(event: KeyboardEvent) {
          if (event.key === 'Escape') {
            close();
          }
        },
        {signal: abortController.signal},
      );
    }
    return () => abortController.abort();
  }, [close, expanded]);

  // Lock body scroll when aside is open
  useEffect(() => {
    if (expanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [expanded]);

  return (
    <div
      aria-modal
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        expanded ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-labelledby={id}
    >
      {/* Backdrop */}
      <button
        className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm"
        onClick={close}
        aria-label="Close"
        tabIndex={-1}
      />

      {/* Panel */}
      <aside
        className={`absolute top-0 right-0 h-full w-full max-w-md bg-ivory shadow-luxury flex flex-col transition-transform duration-400 ${
          expanded ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-5 border-b border-pearl">
          <h3 id={id} className="text-sm font-sans font-semibold tracking-wider uppercase text-navy-900">
            {heading}
          </h3>
          <button
            className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-navy-900/5 text-ink-soft hover:text-navy-900 transition-colors"
            onClick={close}
            aria-label="Close"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </aside>
    </div>
  );
}

const AsideContext = createContext<AsideContextValue | null>(null);

Aside.Provider = function AsideProvider({children}: {children: ReactNode}) {
  const [type, setType] = useState<AsideType>('closed');

  return (
    <AsideContext.Provider
      value={{
        type,
        open: setType,
        close: () => setType('closed'),
      }}
    >
      {children}
    </AsideContext.Provider>
  );
};

export function useAside() {
  const aside = useContext(AsideContext);
  if (!aside) {
    throw new Error('useAside must be used within an AsideProvider');
  }
  return aside;
}





// import {
//   createContext,
//   type ReactNode,
//   useContext,
//   useEffect,
//   useState,
// } from 'react';
// import {useId} from 'react';

// type AsideType = 'search' | 'cart' | 'mobile' | 'closed';
// type AsideContextValue = {
//   type: AsideType;
//   open: (mode: AsideType) => void;
//   close: () => void;
// };

// /**
//  * A side bar component with Overlay
//  * @example
//  * ```jsx
//  * <Aside type="search" heading="SEARCH">
//  *  <input type="search" />
//  *  ...
//  * </Aside>
//  * ```
//  */
// export function Aside({
//   children,
//   heading,
//   type,
// }: {
//   children?: React.ReactNode;
//   type: AsideType;
//   heading: React.ReactNode;
// }) {
//   const {type: activeType, close} = useAside();
//   const expanded = type === activeType;
//   const id = useId();
//   useEffect(() => {
//     const abortController = new AbortController();

//     if (expanded) {
//       document.addEventListener(
//         'keydown',
//         function handler(event: KeyboardEvent) {
//           if (event.key === 'Escape') {
//             close();
//           }
//         },
//         {signal: abortController.signal},
//       );
//     }
//     return () => abortController.abort();
//   }, [close, expanded]);

//   return (
//     <div
//       aria-modal
//       className={`overlay ${expanded ? 'expanded' : ''}`}
//       role="dialog"
//       aria-labelledby={id}
//     >
//       <button className="close-outside" onClick={close} />
//       <aside>
//         <header>
//           <h3 id={id}>{heading}</h3>
//           <button className="close reset" onClick={close} aria-label="Close">
//             &times;
//           </button>
//         </header>
//         <main>{children}</main>
//       </aside>
//     </div>
//   );
// }

// const AsideContext = createContext<AsideContextValue | null>(null);

// Aside.Provider = function AsideProvider({children}: {children: ReactNode}) {
//   const [type, setType] = useState<AsideType>('closed');

//   return (
//     <AsideContext.Provider
//       value={{
//         type,
//         open: setType,
//         close: () => setType('closed'),
//       }}
//     >
//       {children}
//     </AsideContext.Provider>
//   );
// };

// export function useAside() {
//   const aside = useContext(AsideContext);
//   if (!aside) {
//     throw new Error('useAside must be used within an AsideProvider');
//   }
//   return aside;
// }
