import { useSEO } from '../hooks/useSEO';

export function TermsOfService() {
  const seo = useSEO({
    title: 'Terms of Service',
    description: "Terms of Service and conditions for using SwiftKlean laundry and cleaning services.",
    canonical: '/terms-of-service',
  });

  return (
    <div>
      {seo}
      <section className="relative py-28 px-6 overflow-hidden bg-slate-50">
        <div className="relative max-w-4xl mx-auto text-center text-slate-900">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Terms of Service</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Last Updated: July 2026
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto prose prose-slate lg:prose-lg">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using SwiftKlean ("the Site") and our services, you accept and agree to be bound by the terms and provision of this agreement.
          </p>

          <h2>2. Description of Service</h2>
          <p>
            SwiftKlean provides professional cleaning, laundry, and related services in Mbarara, Uganda. We reserve the right to modify or discontinue any aspect of our service at any time without notice.
          </p>

          <h2>3. Service Bookings & Cancellations</h2>
          <p>
            When you book a service, you agree to provide accurate and complete information. Cancellations must be made at least 24 hours in advance. Failure to do so may result in a cancellation fee.
          </p>

          <h2>4. Payments</h2>
          <p>
            Payment for services is due upon completion unless otherwise agreed upon. We accept various forms of payment as outlined during the booking process.
          </p>

          <h2>5. Liability</h2>
          <p>
            While we take the utmost care in providing our services, SwiftKlean is not liable for any pre-existing damage or wear and tear. Our liability for any damage caused by our services is limited to the cost of the service provided.
          </p>

          <h2>6. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites or services that are not owned or controlled by SwiftKlean. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third party websites or services.
          </p>

          <h2>7. Contact Information</h2>
          <p>
            If you have any questions about these Terms, please contact us through our website.
          </p>
        </div>
      </section>
    </div>
  );
}
