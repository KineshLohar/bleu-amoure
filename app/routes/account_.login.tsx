import type {Route} from './+types/account_.login';

export async function loader({request, context}: Route.LoaderArgs) {
  const url = new URL(request.url);
  const acrValues = url.searchParams.get('acr_values') || undefined;
  const loginHint = url.searchParams.get('login_hint') || undefined;
  const loginHintMode = url.searchParams.get('login_hint_mode') || undefined;
  const locale = url.searchParams.get('locale') || undefined;

  return context.customerAccount.login({
    countryCode: context.storefront.i18n.country,
    acrValues,
    loginHint,
    loginHintMode,
    locale,
  });
}


// export default function Login() {
//   return (
//     <section className="relative overflow-hidden bg-navy-950 text-ivory">
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.22),transparent_42%)]" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_46%)]" />

//       <div className="relative mx-auto flex min-h-[72vh] w-full max-w-6xl items-center px-6 py-20 lg:px-10">
//         <div className="grid w-full gap-10 rounded-3xl border border-gold-500/20 bg-white/4 p-8 shadow-luxury backdrop-blur-xl lg:grid-cols-[1.2fr_1fr] lg:p-12">
//           <div className="space-y-6">
//             <p className="font-sans text-xs tracking-[0.3em] text-gold-400/80 uppercase">
//               Bleu Amoure Account
//             </p>
//             <h1 className="max-w-xl font-serif text-4xl leading-tight text-ivory md:text-5xl">
//               Redirecting to secure sign in.
//             </h1>
//             <p className="max-w-lg font-sans text-sm leading-relaxed text-ivory/70 md:text-base">
//               You are being directed to Shopify to complete your account access.
//             </p>
//           </div>

//           <div className="rounded-2xl border border-gold-500/25 bg-navy-950/60 p-6 md:p-8">
//             <div className="space-y-4">
//               <div className="h-10 w-full animate-pulse rounded-xl border border-gold-500/20 bg-white/5" />
//               <div className="h-10 w-full animate-pulse rounded-xl border border-gold-500/20 bg-white/5" />
//               <p className="font-sans text-xs tracking-[0.14em] text-ivory/55 uppercase">
//                 Secure redirect in progress
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }