import {
    getCustomerProfile,
  } from "@/features/customer/customer-account.service";
  
  import {
    ProfileForm,
  } from "@/features/customer/components/ProfileForm";
  
  export const metadata = {
    title: "Profile | Bleu Amoure",
  };
  
  export default async function ProfilePage() {
    const customer =
      await getCustomerProfile();
  
    if (!customer) {
      return null;
    }
  
    return (
      <main className="min-h-full">
        <div className="px-6 lg:px-10 pt-8 lg:pt-10">
          <div className="max-w-3xl">
            <p
              className="font-sans text-gold-700 uppercase"
              style={{
                fontSize:
                  "0.65rem",
                letterSpacing:
                  "0.2em",
              }}
            >
              My Account
            </p>
  
            <h1
              className="mt-3 font-serif text-navy-900 font-light tracking-tight"
              style={{
                fontSize:
                  "clamp(1.75rem, 4vw, 2.75rem)",
                lineHeight: 1.1,
              }}
            >
              Profile
            </h1>
  
            <p className="mt-3 font-sans text-ink-muted">
              Manage your personal
              information and
              communication preferences.
            </p>
          </div>
        </div>
  
        <ProfileForm
          customer={customer}
        />
      </main>
    );
  }