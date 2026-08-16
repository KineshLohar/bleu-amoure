import {
    getCurrentCustomer,
  } from "@/features/customer/customer-account.service";
  
  export default async function AccountPage() {
    const customer =
      await getCurrentCustomer();
  
    if (!customer) {
      return null;
    }
  
    return (
      <main className="container-bleu py-12 lg:py-20">
        <div className="max-w-3xl">
          <p
            className="font-sans text-gold-700 uppercase"
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
            }}
          >
            My Account
          </p>
  
          <h1
            className="mt-3 font-serif text-navy-900 font-light"
            style={{
              fontSize:
                "clamp(2rem, 5vw, 3.5rem)",
            }}
          >
            Welcome
            {customer.firstName
              ? `, ${customer.firstName}`
              : ""}
          </h1>
  
          <p className="mt-4 text-ink-soft font-sans">
            {customer.emailAddress?.emailAddress}
          </p>
  
          <a
            href="/api/customer/logout"
            className="mt-8 inline-flex border border-pearl px-6 py-3 font-sans uppercase text-ink-soft hover:border-navy-900/30 hover:text-navy-900 transition-colors"
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.12em",
            }}
          >
            Sign out
          </a>
        </div>
      </main>
    );
  }