import SiteHeader from "../components/SiteHeader"
import SiteFooter from "../components/SiteFooter"
import LegalEntity from "../components/LegalEntity"
import { CONTACT_EMAIL, SITE_HOST, STUDIO_NAME } from "../lib/brand"
import styles from "../components/LegalPage.module.css"

export default function PrivacyPolicy() {
  return (
    <>
      <SiteHeader base="/" />
      <main className={styles.page} id="top">
        <div className={styles.container}>
          <h1>Privacy Policy</h1>
          <p className={styles.lastUpdated}>Last Updated: 30 December, 2026</p>

          <p className={styles.intro}>Thank you for playing our games!</p>

          <p>
            This Privacy Policy applies to all of {STUDIO_NAME}, our games, this website and
            related services (collectively the &ldquo;Service&rdquo;). {STUDIO_NAME} is a
            trading name of a sole proprietorship established in Poland; the registration
            details are in section 12, and the data controller for the purposes of the GDPR is
            that business. We may occasionally update this Privacy Policy by posting a revised
            version on {SITE_HOST}. If we make any significant changes, we will notify you in
            accordance with applicable laws, which may include placing a notice within the
            Service before the update becomes effective. Your continued use of the Service after
            the effective date signifies your agreement to the updated Privacy Policy.
          </p>

          <section>
            <h2>1. Information We Collect</h2>
            <p>
              What we collect depends on what a game does, not on its name, so this policy describes
              it by feature. Games that run offline send us nothing, but some of them show ads (section 1a). Games played online
              need some information to work (sections 1b to 1d). This website is a set of static pages.
              We do not sell your personal information for money, and we have never done so. The ads in
              our phone games can be based on data about your device; see sections 1a and 1b.
            </p>

            <h3 id="offline-games">a. Games that run offline</h3>
            <p>
              These games have <strong>no account and no password</strong>, and no analytics,
              telemetry or crash-reporting software of our own. Nothing you do in a game is sent
              to us.
            </p>
            <p>
              Your progress, your settings and a note of what you bought are kept on your own
              device. Deleting the game deletes them there, and we never receive a copy. If you
              back up your phone, that backup may contain them.
            </p>
            <p>
              <strong>Ads.</strong> Most of our offline games have none. Some of our free phone
              games are paid for by ads from Google AdMob. To show and measure ads, prevent fraud and fix faults, Google and its
              partners may process your device&rsquo;s advertising identifier or another device
              identifier, your IP address and the approximate location derived from it, how you use
              the app and its ads (such as starts, taps and views), and technical data such as crash
              and speed reports. In the European Economic Area, the United Kingdom and Switzerland
              you are asked for your consent before ads are loaded, and on an iPhone or iPad Apple
              also asks whether the app may track you. The game plays the same whatever you answer.
              You can change your choice in your phone&rsquo;s settings, or in the game under
              Settings where that option is offered. See{" "}
              <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer" target="_blank">
                how Google uses this data
              </a>
              .
            </p>
            <p>
              <strong>Purchases.</strong> Where a game sells something, such as playing without ads,
              Apple or Google handles the payment. We never see your payment details, only sales
              reports that do not name you. After you buy playing without ads, the game loads no
              more ads.
            </p>

            <h3 id="online-games">b. Games played online</h3>
            <p>
              These games are played with other people over the internet. Your progress is kept on a
              server, and other players can see part of what you do. This section applies to all of
              them; section 1c adds what depends on the features a game has.
            </p>
            <ul>
              <li>
                <strong>How the game recognises you.</strong> If you play without an account: by an identifier of your device, or one the game makes up. With an account: by the way you chose to sign in, which can be an email address and password, or LINE, Google or Apple where the game offers them. Those services can tell us your name, picture and email address. We use this only to find your progress again. Passwords are kept by our server provider, and we cannot read them.
              </li>
              <li>
                <strong>Your player.</strong> The name and look you choose, your progress and results, what you have used, earned or bought, and the time of your last visits.
              </li>
              <li>
                <strong>Matches.</strong> To play together, your game sends your player number, name, look, points and what you do in the match to our matchmaking provider, which passes it on to the other players. Your phones connect to its servers and not directly to each other, so other players do not get your IP address.
              </li>
              <li>
                <strong>Purchases.</strong> Apple or Google handles the payment. We receive the receipt and what was bought, never your card details.
              </li>
              <li>
                <strong>Reports.</strong> If you report another player, or are reported, we keep the player numbers of both and the date. Section 1c says what happens then.
              </li>
              <li>
                <strong>Blocked players.</strong> In some games, if you block another player, we keep their player number, name and colour in your list until you unblock them or delete your account.
              </li>
              <li>
                <strong>Technical data.</strong> Our providers process your IP address, an approximate location derived from it, your device type and the time you signed in. If something goes wrong on our server, the error is noted with your player number.
              </li>
            </ul>
            <p>
              <strong>What other players see.</strong> Your name, your look, your points, and what
              you write, draw or send during a match. In a private room, everybody who has the room
              code can come in, so share it only with people you want to play with. Do not use your
              full name as your player name, and do not write anything private in a game. Other
              players can take a picture of their screen or share a result; we have no control over
              that.
            </p>
            <p>
              <strong>Bad words.</strong> Names, and in some games what you write, are checked automatically against
              a list, and what is on it is replaced with ***. Nobody reads along.
            </p>
            <p>
              <strong>Ads.</strong> Free games can show ads through Google AdMob, which may pass requests
              to partners such as Unity Ads. They can use your device&rsquo;s advertising identifier
              and IP address to choose ads and measure them. Where the law or your phone requires it,
              you are asked first. You can change your choice in your phone&rsquo;s settings, or in the
              game under Settings where that option is offered. Where a game sells
              a version or subscription without ads, you see none while you have it.
            </p>
            <p>
              <strong>Who runs what.</strong> Which of these are involved depends on the game. Player data is kept by Microsoft (Azure PlayFab, and
              Azure servers in Southeast Asia). Matches run over Photon, by Exit Games in Germany, on
              its servers in Asia. Google provides AdMob, Google sign-in and Firebase.
              LINE and Apple are involved if you sign in with them. Their policies:{" "}
              <a href="https://privacy.microsoft.com/privacystatement" rel="noopener noreferrer" target="_blank">
                Microsoft
              </a>
              ,{" "}
              <a href="https://www.photonengine.com/terms/privacyandcookiepolicy" rel="noopener noreferrer" target="_blank">
                Photon
              </a>
              ,{" "}
              <a href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">
                Google
              </a>
              ,{" "}
              <a href="https://line.me/en/terms/policy/" rel="noopener noreferrer" target="_blank">
                LINE
              </a>
              ,{" "}
              <a href="https://www.apple.com/legal/privacy/" rel="noopener noreferrer" target="_blank">
                Apple
              </a>{" "}
              and{" "}
              <a href="https://unity.com/legal/privacy-policy" rel="noopener noreferrer" target="_blank">
                Unity
              </a>
              .
            </p>

            <h3 id="features">c. What depends on the game&rsquo;s features</h3>
            <p>Each of these applies only if the game you play has it.</p>
            <ul>
              <li>
                <strong>Rankings.</strong> The players with the most points are listed with name and points, and every player can see that list.
              </li>
              <li>
                <strong>Rewards and invitations.</strong> We note the days you played and what you received for it, and who invited you.
              </li>
              <li>
                <strong>What you write.</strong> Answers you write for other players go through our server, where bad words, links and phone numbers are replaced with ***. The server does not keep them. They are shown to the players of that match, and your name can be shown with them.
              </li>
              <li>
                <strong>Drawings and stickers.</strong> They are shown to the players of that match and are not kept afterwards. If a drawing is reported, we keep the latest reported one with the data of the player who drew it, to deal with the report.
              </li>
              <li>
                <strong>Votes.</strong> The players of a match can see how many votes each answer received.
              </li>
              <li>
                <strong>Suggestions.</strong> If the game refuses an answer and you tell us it should count, we receive that word, the question and your player number.
              </li>
              <li>
                <strong>Your age.</strong> A game can ask for the month and year of your birth before you play with strangers or open content for adults. We do not keep it. We keep only the dates on which you reach the ages that matter, such as 13 and 18, and use them only to decide what you may play.
              </li>
              <li>
                <strong>What happens after a report.</strong> In some games we also receive the reported name, and a person looks at it and may change the name or close the player. In others the game acts by itself: when several players report the same person within a short time, it first shows a warning and then closes matches with strangers to that player for some days. If you think it was unfair, write to us and a person will look at it.
              </li>
              <li>
                <strong>Messages to us.</strong> A message sent from inside a game goes to a form hosted on Google Forms, with your player name and number, the version of the game, your phone model and system, how you sign in and whether you have a subscription. We use it to help you and to fix the game.
              </li>
              <li>
                <strong>How the game is used.</strong> Google Firebase counts events such as a finished match, a watched ad or a purchase. We do not attach your name or what you write to them.
              </li>
              <li>
                <strong>Crashes.</strong> When the game breaks, Firebase Crashlytics tells us where in the game it happened, on which phone model and system version, with a number for the installation. It does not say who you are.
              </li>
              <li>
                <strong>Notifications,</strong> if you allow them. Reminders are set by your phone itself. For news about the game, Firebase keeps an address for your device.
              </li>
            </ul>

            <h3 id="delete-account">d. Deleting your player and account</h3>
            <p>
              This applies to every online game by {STUDIO_NAME}. In the game, open Settings, then
              Account (บัญชี), then Delete account (ลบบัญชี). This also works if you play without an
              account. It removes your player, name, progress and linked sign-ins from our server, and
              it cannot be undone. Each game has its own player, so delete it in each.
            </p>
            <p>
              Without the game, write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Delete my account")}`}>
                {CONTACT_EMAIL}
              </a>{" "}
              and tell us which game, your player name and how you signed in; we may ask a question to
              make sure the account is yours. Apple and Google keep their own records of purchases.
              Deleting the account does not cancel a subscription: do that in the App Store or Google
              Play.
            </p>

            <h3>e. Mixed reality apps on Meta Quest</h3>
            <p>
              Our mixed reality apps use a few headset features while they
              run, and only on the headset itself:
            </p>
            <ul>
              <li>
                <strong>Hand tracking</strong>, so you can grab, turn and point at things with your
                hands.
              </li>
              <li>
                <strong>Your room layout</strong> as the headset already knows it (for example,
                where a table is), so the app can place things in your room. The app does not save
                it.
              </li>
              <li>
                <strong>Passthrough</strong>, to show your real room behind the app. The headset
                draws that view itself; our apps never receive camera images.
              </li>
            </ul>
            <p>
              None of this is recorded, stored or sent to us. The settings these apps remember,
              such as the background you chose or the jobs you have finished, are stored on the
              headset and deleted when you uninstall the app.
            </p>

            <h3>f. The store you get the game from</h3>
            <p>
              Our games are distributed through storefronts such as Steam, itch.io, the Meta
              Horizon Store, the App Store and Google Play. Those platforms have their own accounts, their own payment handling
              and their own data collection, all governed by their own privacy policies rather
              than this one — see{" "}
              <a
                href="https://store.steampowered.com/privacy_agreement/"
                rel="noopener noreferrer"
                target="_blank"
              >
                Valve&rsquo;s privacy policy
              </a>
              ,{" "}
              <a href="https://itch.io/docs/legal/privacy-policy" rel="noopener noreferrer" target="_blank">
                itch.io&rsquo;s privacy policy
              </a>{" "}
              and{" "}
              <a href="https://www.meta.com/legal/privacy-policy/" rel="noopener noreferrer" target="_blank">
                Meta&rsquo;s privacy policy
              </a>
              . What reaches us from them is aggregate reporting — how many copies sold,
              wishlists, refunds, broad country and platform breakdowns — which does not
              identify individual players.
            </p>

            <h3>g. Feedback you choose to send us</h3>
            <p>
              Some builds offer a feedback button that opens an optional form hosted on Google
              Forms. It requires no sign-in, and you decide what to write. If you include your
              email address so we can follow up, we use it only to reply to you. Google processes
              the form submission under its own privacy policy.
            </p>

            <h3>h. This website</h3>
            <p>
              This site is a set of static pages hosted on GitHub Pages. It sets{" "}
              <strong>no cookies</strong> and carries no analytics, no advertising and no
              tracking pixels. As the host, GitHub processes standard server request logs,
              including your IP address, to deliver the pages and protect the service; see{" "}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                rel="noopener noreferrer"
                target="_blank"
              >
                GitHub&rsquo;s privacy statement
              </a>
              . Game trailers are hosted on YouTube and load only when you press play; from then
              on Google processes your request under{" "}
              <a href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">
                its own privacy policy
              </a>
              . An invitation to a room of one of our games opens a page here; the room number stays in
              your browser and is not sent to us.
            </p>

            <h3>i. Contact information</h3>
            <p>
              If you contact us by email, we receive your email address and whatever you choose
              to tell us, and we keep it only as long as needed to answer you.
            </p>

            <div className={styles.note}>
              Note: Our games do not collect or process any sensitive medical information. They
              are designed for entertainment and learning.
            </div>
          </section>

          <section>
            <h2>2. How We Use Your Information</h2>
            <p>We use the information we receive to:</p>
            <ul>
              <li>Provide, maintain, and improve the functionality of our Service.</li>
              <li>
                Run our online games: keep your progress, bring you together with other players, pass
                on what you play to them, check purchases, and prevent cheating and abuse.
              </li>
              <li>Keep bad language out of names and answers, and content for adults away from minors.</li>
              <li>Show ads in some of our games, which pay for the free game, and count how some of our online games are used.</li>
              <li>Understand what players think of a game so we can make it better.</li>
              <li>Respond to user inquiries and provide customer support.</li>
              <li>Comply with legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2>3. Legal Basis for Processing Personal Data (For Users in the EU/UK)</h2>
            <p>
              We are established in Poland, so the GDPR applies to our processing. The legal
              grounds we rely on are:
            </p>
            <ul>
              <li>
                Contract: in our online games, to give you the game, your progress and what you bought.
              </li>
              <li>
                Consent: when you choose to send us feedback or write to us, allow notifications, or
                accept personalised ads where you are asked. You can withdraw it at any time.
              </li>
              <li>
                Legitimate Interests: for operational purposes such as delivering this website
                securely, handling reports, filtering bad language, protecting minors, preventing cheating
                and abuse, and maintaining and improving the Service.
              </li>
              <li>Legal Obligation: when required to comply with applicable laws.</li>
            </ul>
          </section>

          <section>
            <h2>4. Sharing and Disclosure of Information</h2>
            <p>We only share your information under the following limited circumstances:</p>

            <h3>a. Service Providers</h3>
            <p>
              We rely on a small number of third parties to run the Service: the storefront
              distributing a game (such as Valve, itch.io, Meta, Apple or Google), GitHub for hosting this website,
              Google for the optional feedback form and for the ads in some games (sections 1a and 1b), our email provider, and for our online games the
              providers named in sections 1b and 1c. Each processes data under its own privacy policy and only
              for the purposes described in section 1.
            </p>

            <h3>b. Other Players</h3>
            <p>
              In our online games, the people you play with see what sections 1b and 1c describe. That is what
              a multiplayer game is, and it cannot be turned off.
            </p>

            <h3>c. Legal Compliance</h3>
            <p>
              We may disclose your information if required to do so by law or in response to valid legal requests by
              public authorities.
            </p>

            <h3>d. Business Transfers</h3>
            <p>
              If the business behind {STUDIO_NAME} undergoes a merger, acquisition, or asset
              sale, your information may be transferred as part of that transaction. You will be
              notified of any such change.
            </p>
          </section>

          <section>
            <h2>5. International Data Transfers</h2>
            <p>
              Some of the providers listed in section 4 are established outside the European
              Economic Area, including in the United States, and for our online games in Asia, so the information they handle on our behalf may be processed there. Where that happens we rely on the
              safeguards those providers put in place under the GDPR, such as the European
              Commission&rsquo;s adequacy decisions or Standard Contractual Clauses.
            </p>
          </section>

          <section>
            <h2>6. Data Retention</h2>
            <p>
              We retain your information only as long as necessary to fulfill the purposes
              outlined in this Privacy Policy, or as required by law. In practice that means
              correspondence and feedback are kept while they are still useful and then deleted.
              Progress in our offline games is not ours to retain at all: it lives in a save file on
              your own device, and clearing it removes it permanently.
            </p>
            <p>
              Your player in an online game is kept until you delete it (see section 1d). What is said,
              written or drawn in a match ends with the match; we keep no record of it. The one exception is a reported drawing: it
              is kept until a newer report replaces it or that player is deleted. Reports, error
              notes and usage counts are kept only as long as they are needed to deal with abuse, find
              faults and see how the game is doing.
            </p>
          </section>

          <section>
            <h2>7. Your Rights</h2>
            <p>Depending on your location, you may have the following rights regarding your personal information:</p>
            <ul>
              <li>Access: Request access to the data we hold about you.</li>
              <li>Correction: Request correction of inaccurate or incomplete data.</li>
              <li>Erasure: Request deletion of your data (subject to legal and contractual obligations).</li>
              <li>Restriction: Request the restriction of data processing.</li>
              <li>Objection: Object to data processing based on legitimate interests.</li>
              <li>Portability: Request the transfer of your data to another service.</li>
              <li>Withdraw Consent: Withdraw consent for processing where applicable.</li>
              <li>
                Human review: Ask for a person to look at a decision the game made automatically, such as
                closing matches with strangers after reports.
              </li>
              <li>
                Advertising: Refuse ads based on your data, in your phone&rsquo;s settings or in the
                game. Some laws, such as California&rsquo;s, call this opting out of &ldquo;sharing&rdquo;.
              </li>
            </ul>
            <p>
              To exercise these rights, please contact us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We will respond in
              accordance with applicable laws. If you are in the European Union and believe we
              have not handled your data properly, you may also complain to a supervisory
              authority — in Poland that is the President of the Personal Data Protection Office
              (Prezes Urzędu Ochrony Danych Osobowych, UODO). If you
              are in Thailand, you have these rights under the Personal Data Protection Act (PDPA) and
              may complain to the Personal Data Protection Committee.
            </p>
          </section>

          <section>
            <h2>8. Children&rsquo;s Privacy</h2>
            <p>
              Our Service is not intended for children under 13 years old (or the minimum age in your
              jurisdiction). We do not knowingly collect personal data from children. If the law where
              you live asks for a parent&rsquo;s permission at your age, please ask them before you play
              online or buy something. Where a game asks for your age, players who say they are under 13 cannot play with
              strangers, and content for adults opens only to players who say they are 18 or older. If you
              believe we have collected data from a child, please contact us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, and we will take steps to delete
              it.
            </p>
          </section>

          <section>
            <h2>9. Security Measures</h2>
            <p>
              We implement reasonable technical and organizational measures to protect your information. However, no
              method of transmission over the internet or electronic storage is completely secure, and we cannot
              guarantee absolute security.
            </p>
          </section>

          <section>
            <h2>10. Third-Party Links</h2>
            <p>
              Our Service may include links to third-party websites or services. We are not responsible for the privacy
              practices of these third parties, and we encourage you to review their privacy policies.
            </p>
          </section>

          <section>
            <h2>11. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page, with the
              updated date at the top. We encourage you to review the Privacy Policy periodically.
            </p>
          </section>

          <section>
            <h2>12. Contact Us</h2>
            <p>If you have any questions, concerns, or requests regarding this Privacy Policy, you can reach us at:</p>
            <LegalEntity className={styles.note} />
            <p>Thank you for playing our games and trusting {STUDIO_NAME}!</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
