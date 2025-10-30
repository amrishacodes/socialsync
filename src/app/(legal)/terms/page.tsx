export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)]">Terms & Conditions</h1>
        <p className="text-lg text-[var(--text-secondary)]">Effective Date: December 2024</p>
      </div>
      
      <div className="prose prose-lg max-w-none space-y-6">
        <p className="text-lg leading-relaxed">
          These Terms & Conditions govern the services provided by <strong>SocialSync</strong> to the client. 
          By engaging our services, you agree to these Terms.
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">1. Services Provided</h2>
          <p>SocialSync agrees to provide social media marketing services, which may include but are not limited to:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Social media account setup, management, and optimization</li>
            <li>Content creation (graphics, copy, videos)</li>
            <li>Paid advertising campaigns (PPC & social ads)</li>
            <li>Influencer marketing collaborations</li>
            <li>Brand strategy consultations</li>
            <li>Analytics and reporting</li>
          </ul>
          <p>The exact scope of services will be detailed in the proposal or service agreement.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">2. Client Responsibilities</h2>
          <p>You agree to:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Provide accurate information, brand assets, and access to necessary platforms (e.g., social media accounts, ad manager).</li>
            <li>Respond promptly to requests for approvals, feedback, or materials.</li>
            <li>Comply with applicable laws and avoid requesting content or campaigns that are illegal, offensive, or violate platform policies.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">3. Fees & Payment Terms</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Fees for services will be outlined in the proposal or invoice.</li>
            <li>Payment terms are 50% upfront, 50% upon completion / monthly in advance unless otherwise agreed.</li>
            <li>Late payments may incur a 2% monthly late fee.</li>
            <li>Paid advertising budgets (Facebook, Instagram, Google Ads, etc.) are separate from agency fees and are the responsibility of the client.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">4. Revisions & Approvals</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Clients are entitled to 2 rounds of revisions per deliverable (graphics, videos, copy). Additional revisions may incur extra fees.</li>
            <li>If content is not approved within 5 business days, SocialSync may consider it approved by default to avoid delays.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">5. Confidentiality</h2>
          <p>Both parties agree to keep all confidential information, including strategies, financial data, and campaign insights, secure and not disclose them to third parties without prior consent.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">6. Intellectual Property</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>All content created by SocialSync (graphics, copy, videos) will belong to the client once full payment is received.</li>
            <li>SocialSync reserves the right to showcase completed work in our portfolio, website, or marketing materials unless otherwise agreed in writing.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">7. Advertising Platforms & Third Parties</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>SocialSync will manage advertising campaigns on third-party platforms (Facebook, Instagram, LinkedIn, Google, etc.).</li>
            <li>We are not responsible for downtime, errors, or policy changes on these platforms.</li>
            <li>The client remains responsible for adhering to each platform&apos;s terms of service.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">8. Limitation of Liability</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>SocialSync will make every effort to achieve the best results but cannot guarantee specific outcomes such as sales, leads, or follower growth.</li>
            <li>We are not liable for indirect losses, such as lost revenue, opportunities, or reputation.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">9. Termination</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Either party may terminate this agreement with 30 days&apos; written notice.</li>
            <li>Upon termination, outstanding fees must be paid immediately.</li>
            <li>Content and strategies created up to the termination date will be delivered upon settlement of all dues.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">10. Governing Law</h2>
          <p>These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes will be subject to the exclusive jurisdiction of the courts of that region.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] border-b border-black/10 pb-2">11. Amendments</h2>
          <p>SocialSync may update these Terms from time to time. Clients will be notified in advance of any significant changes.</p>
        </section>

        <div className="bg-[var(--accent)]/10 p-6 rounded-2xl border border-[var(--accent)]/20">
          <p className="text-lg font-medium text-[var(--text-primary)]">
            By engaging SocialSync&apos;s services, you acknowledge that you have read, understood, and agreed to these Terms & Conditions.
          </p>
        </div>
      </div>
    </div>
  );
}

