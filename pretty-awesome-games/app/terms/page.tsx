import SiteHeader from "../components/SiteHeader"
import SiteFooter from "../components/SiteFooter"
import LegalEntity from "../components/LegalEntity"
import { JURISDICTION, STUDIO_NAME } from "../lib/brand"
import styles from "../components/LegalPage.module.css"

export default function Terms() {
  return (
    <>
      <SiteHeader base="/" />
      <main className={styles.page} id="top">
        <div className={styles.container}>
          <h1>Terms of Service</h1>
          <p className={styles.lastUpdated}>Last Updated: 25 December, 2026</p>

          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using the games, websites, stores, and related services provided by {STUDIO_NAME}{" "}
              (collectively, the &ldquo;Service&rdquo;), you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;).{" "}
              {STUDIO_NAME} is a trading name of a sole proprietorship established in Poland; the
              registration details are in section 16. If you do not
              agree to these Terms, you must discontinue your use of the Service immediately. We reserve the right to
              modify these Terms at any time by posting updated Terms on our website or within the Service. Your
              continued use of the Service after the effective date of any changes constitutes your acceptance of those
              changes.
            </p>
          </section>

          <section>
            <h2>2. Eligibility</h2>
            <h3>2.1 Age Requirement</h3>
            <p>
              You must be at least 13 years old (or the minimum age in your jurisdiction) to use our Service. By using
              the Service, you represent that you meet this age requirement.
            </p>
            <h3>2.2 Compliance with Laws</h3>
            <p>
              You are responsible for ensuring that your use of the Service complies with all applicable laws and
              regulations in your place of residence. If any applicable law prohibits your participation, you must cease
              using the Service.
            </p>
          </section>

          <section>
            <h2>3. License Grant</h2>
            <h3>3.1 Limited License</h3>
            <p>
              Subject to your compliance with these Terms, {STUDIO_NAME} grants you a non-exclusive,
              non-transferable, revocable, limited license to access and use the Service solely for your personal,
              non-commercial entertainment purposes.
            </p>
            <h3>3.2 Restrictions</h3>
            <ul>
              <li>Modify, reverse engineer, decompile, or disassemble any part of the Service.</li>
              <li>
                Use cheats, exploits, automation software, bots, or any unauthorized third-party software designed to
                modify or interfere with the Service.
              </li>
              <li>Use the Service for commercial purposes without our prior written consent.</li>
              <li>Remove or alter any proprietary notices or labels from the Service.</li>
              <li>
                Circumvent or attempt to circumvent any security feature, access control measure, or other technological
                protection used in the Service.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Intellectual Property</h2>
            <h3>4.1 Ownership</h3>
            <p>
              All content, features, and functionality of the Service—including but not limited to software, text,
              graphics, logos, and trademarks—are owned by {STUDIO_NAME} or its licensors and are protected by
              intellectual property laws.
            </p>
            <h3>4.2 User-Generated Content</h3>
            <p>
              Any content you create, upload, or share through the Service (&ldquo;User Content&rdquo;) remains your property.
              However, by providing User Content, you grant {STUDIO_NAME} a worldwide, non-exclusive,
              royalty-free, irrevocable, transferable, and sub-licensable license to use, display, reproduce, modify,
              distribute, and otherwise exploit your User Content in connection with the Service. You represent and
              warrant that you have all necessary rights to grant this license and that your User Content does not
              infringe any third-party rights.
            </p>
          </section>

          <section>
            <h2>5. Code of Conduct</h2>
            <p>When using the Service, you agree not to:</p>
            <ul>
              <li>
                Post or transmit any content that is unlawful, threatening, harassing, defamatory, obscene, or otherwise
                objectionable.
              </li>
              <li>Impersonate any person or entity or falsely claim an affiliation with any person or entity.</li>
              <li>
                Engage in any activity that disrupts or interferes with the Service or the servers/networks connected to
                the Service.
              </li>
              <li>Harvest or collect personal information of other users without their consent.</li>
              <li>Upload or share any content containing viruses, malware, or other harmful components.</li>
            </ul>
          </section>

          <section>
            <h2>6. Virtual Items and Purchases</h2>
            <h3>6.1 Virtual Items</h3>
            <p>
              The Service may allow the purchase of virtual currency, goods, or other in-game items (collectively
              &ldquo;Virtual Items&rdquo;). These Virtual Items have no real-world monetary value and cannot be sold, transferred,
              or exchanged for cash or any other goods or services outside the Service.
            </p>
            <h3>6.2 Payment and Refunds</h3>
            <ul>
              <li>
                All purchases are final and non-refundable unless otherwise specified by applicable law or our written
                refund policy.
              </li>
              <li>You agree to pay all fees and applicable taxes incurred by you or anyone using your account.</li>
              <li>
                We reserve the right to change our pricing and refund policy at any time. Any changes will be posted as
                described in Section 1.
              </li>
            </ul>
            <h3>6.3 Subscriptions</h3>
            <p>
              Some games offer a subscription. It is sold by the App Store
              or Google Play, which show the price and period before you buy, take the payment and
              renew it automatically until you cancel. You can cancel at any time in your store
              account; it then runs to the end of the period already paid for. If a free trial is
              offered, it becomes a paid subscription unless you cancel before it ends. Refunds are
              requested from the store. What comes with the subscription is available while it runs.
            </p>
          </section>

          <section>
            <h2>7. User Accounts</h2>
            <h3>7.1 Account Creation</h3>
            <p>
              You may be required to create an account to access certain features of the Service. You must provide
              accurate and complete information during the registration process and keep your account information
              up-to-date at all times.
            </p>
            <h3>7.2 Account Security</h3>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials and for any activity
              that occurs under your account. If you suspect any unauthorized use of your account, you must notify us
              immediately at <a href="mailto:contact@iskragames.com">contact@iskragames.com</a>.
            </p>
          </section>

          <section>
            <h2>8. Termination</h2>
            <h3>8.1 Termination by {STUDIO_NAME}</h3>
            <p>
              We reserve the right to suspend or terminate your access to the Service at any time and for any reason,
              including but not limited to your violation of these Terms or any other policies.
            </p>
            <h3>8.2 Effects of Termination</h3>
            <p>
              Upon termination, your right to use the Service will immediately cease. You acknowledge that we are not
              required to provide refunds or compensation for any unused Virtual Items or other purchases.
            </p>
          </section>

          <section>
            <h2>9. Disclaimer of Warranties</h2>
            <h3>9.1 &ldquo;As Is&rdquo; Basis</h3>
            <p>
              The Service is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind. To the
              fullest extent permitted by law, {STUDIO_NAME} disclaims all warranties, express or implied,
              including but not limited to implied warranties of merchantability, fitness for a particular purpose, and
              non-infringement.
            </p>
            <h3>9.2 No Guarantee</h3>
            <p>
              We do not guarantee that the Service will be uninterrupted, error-free, secure, or free of viruses or
              other harmful components. Your use of the Service is at your own risk.
            </p>
          </section>

          <section>
            <h2>10. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, {STUDIO_NAME} shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages arising out of or related to your use of the
              Service, including but not limited to loss of revenue, loss of data, or loss of goodwill. In no event
              shall {STUDIO_NAME}&rsquo; total liability to you exceed the amounts paid by you (if any) for the
              Service in the six (6) months preceding the event giving rise to such liability.
            </p>
          </section>

          <section>
            <h2>11. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless {STUDIO_NAME} and its affiliates, officers,
              employees, agents, and licensors from and against any claims, liabilities, damages, judgments, awards,
              losses, costs, or expenses (including reasonable attorneys&rsquo; fees) arising out of or relating to your
              violation of these Terms or your use of the Service.
            </p>
          </section>

          <section>
            <h2>12. Dispute Resolution</h2>
            <h3>12.1 Governing Law</h3>
            <p>
              These Terms and any dispute arising under them are governed by and construed in
              accordance with the law of {JURISDICTION}, without regard to its conflict of law
              provisions.
            </p>
            <h3>12.2 Where Disputes Are Heard</h3>
            <p>
              Disputes are subject to the jurisdiction of the Polish courts competent for our
              registered seat. <strong>This does not take away your rights as a consumer.</strong>{" "}
              If you are a consumer resident in the European Union, you keep the protection of the
              mandatory rules of your own country of residence and you may bring proceedings
              against us in the courts of that country, whatever this section says.
            </p>
            <h3>12.3 Talk To Us First</h3>
            <p>
              We would much rather sort a problem out directly. Please write to us at the address
              in section 16 before starting formal proceedings — most things are resolved that
              way.
            </p>
          </section>

          <section>
            <h2>13. Jurisdiction-Specific Requirements</h2>
            <h3>13.1 U.S. State-Specific Rights</h3>
            <p>
              Certain U.S. states (e.g., California) may grant you additional rights under state-specific consumer
              protection, privacy, or other laws. For example, residents of California may be entitled to certain
              disclosures about data collection or usage under the California Consumer Privacy Act (&ldquo;CCPA&rdquo;) or
              California Privacy Rights Act (&ldquo;CPRA&rdquo;). We comply with these state-level legal requirements to the extent
              they apply to our operations.
            </p>
            <h3>13.2 EU Consumer Protections</h3>
            <ul>
              <li>
                We are established in the European Union, so EU consumer law applies to us directly.
                If you are a resident of an EU member state you have rights under it that cannot be
                waived by contract (for example certain cancellation, refund, or withdrawal rights),
                and nothing in these Terms limits them.
              </li>
              <li>
                Additionally, if you access the Service from within the European Economic Area (EEA), Switzerland, or
                the United Kingdom, you may have rights under data protection regulations like the General Data
                Protection Regulation (&ldquo;GDPR&rdquo;). We will respect these rights in accordance with applicable law.
              </li>
            </ul>
            <h3>13.3 Other Territories</h3>
            <ul>
              <li>
                Different countries or regions may have local laws granting you additional rights (e.g., mandatory
                cooling-off periods, automatic refund rights, or other statutory protections). If your jurisdiction
                mandates certain consumer or data protection measures, we will comply with the applicable provisions to
                the extent required by law.
              </li>
              <li>
                In the event any provision of these Terms conflicts with mandatory local laws, those local laws will
                prevail solely to the extent of the conflict, and all other provisions of these Terms will remain in
                effect.
              </li>
            </ul>
          </section>

          <section>
            <h2>14. Changes to These Terms</h2>
            <p>
              We may revise these Terms from time to time by posting an updated version on our website or within the
              Service. If we make any material changes, we will notify you by posting a notice or by other means
              required by law. Your continued use of the Service after the effective date of any updated Terms indicates
              your acceptance of the new Terms.
            </p>
          </section>

          <section>
            <h2>15. Miscellaneous</h2>
            <h3>15.1 Severability</h3>
            <p>
              If any provision of these Terms is held invalid or unenforceable, the remaining provisions shall remain in
              full force and effect.
            </p>
            <h3>15.2 No Waiver</h3>
            <p>
              Our failure to enforce any right or provision in these Terms shall not constitute a waiver of such right
              or provision.
            </p>
            <h3>15.3 Assignment</h3>
            <p>
              You may not assign or transfer these Terms or your rights or obligations hereunder without our prior
              written consent. We may freely assign or transfer these Terms without restriction.
            </p>
            <h3>15.4 Entire Agreement</h3>
            <p>
              These Terms and any additional policies or guidelines we provide regarding the Service constitute the
              entire agreement between you and {STUDIO_NAME} and supersede all prior agreements, whether written
              or oral, with respect to the Service.
            </p>
          </section>

          <section>
            <h2>16. Contact Us</h2>
            <p>If you have any questions or concerns about these Terms, please contact us at:</p>
            <LegalEntity className={styles.note} />
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
