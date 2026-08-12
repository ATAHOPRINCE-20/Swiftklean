import { useSEO } from '../hooks/useSEO';

export function PrivacyPolicy() {
  const seo = useSEO({
    title: 'Privacy Policy',
    description: "SwiftKlean Privacy Policy and Information on how we handle user data and use cookies.",
    canonical: '/privacy-policy',
  });

  return (
    <div>
      {seo}
      <section className="relative py-28 px-6 overflow-hidden bg-slate-50">
        <div className="relative max-w-4xl mx-auto text-center text-slate-900">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Last Updated: July 2026
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto prose prose-slate lg:prose-lg">
          <h2>Introduction</h2>
          <p>
            Welcome to SwiftKlean. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
          </p>

          <h2>Information We Collect</h2>
          <p>
            We may collect information about you in a variety of ways. The information we may collect on the Site includes personal data, such as your name, email address, and telephone number, which you voluntarily give to us when you choose to participate in various activities related to the Site (such as booking a service or contacting us).
          </p>

          <h2>Use of Your Information</h2>
          <p>
            Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
          </p>
          <ul>
            <li>Fulfill and manage services, orders, and payments.</li>
            <li>Respond to customer service requests.</li>
            <li>Deliver targeted advertising, coupons, newsletters, and other information regarding promotions.</li>
          </ul>

          <h2>Cookies and Web Beacons</h2>
          <p>
            We may use cookies, web beacons, tracking pixels, and other tracking technologies on the Site to help customize the Site and improve your experience. When you access the Site, your personal information is not collected through the use of tracking technology.
          </p>

          <h3>Google AdSense & DoubleClick Cookie</h3>
          <p>
            Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to your website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our site and/or other sites on the Internet.
          </p>
          <p>
            Users may opt out of personalized advertising by visiting <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Ads Settings</a>. (Alternatively, you can direct users to opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://aboutads.info" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>).
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions or comments about this Privacy Policy, please contact us at:
            <br />
            <strong>SwiftKlean</strong>
            <br />
            Mbarara, Uganda
          </p>
        </div>
      </section>
    </div>
  );
}
