import { useEffect } from "react";
import ValuOrb from "@/components/ValuOrb";
import ValuWordmark from "@/components/ValuWordmark";

const CONTACT = "michiel@valu-app.com";
const UPDATED = "20 December 2026";

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  useEffect(() => {
    document.title = `${title} — Valu`;
  }, [title]);
  return (
    <div className="valu-hub-site legal-site">
      <header className="site-nav is-scrolled">
        <div className="site-nav-inner">
          <a className="brand-lockup" href="/" aria-label="Valu home">
            <ValuOrb size={30} className="brand-orb" />
            <span className="brand-wordmark"><ValuWordmark width={61} color="#4f4f4f" /></span>
          </a>
          <nav className="legal-nav" aria-label="Legal">
            <a href="/privacy/">Privacy</a>
            <a href="/terms/">Terms</a>
          </nav>
        </div>
      </header>
      <main className="legal-main site-container">
        <h1>{title}</h1>
        <p className="legal-updated">Last updated: {UPDATED}</p>
        {children}
      </main>
      <footer className="site-footer">
        <div className="site-container footer-inner">
          <div className="footer-links">
            <a href="/">Valu home</a>
            <a href="/groceries/">Groceries</a>
            <a href="/finance/">Finance</a>
            <a href="/privacy/">Privacy</a>
            <a href="/terms/">Terms</a>
          </div>
          <span className="footer-note">© {new Date().getFullYear()} Valu</span>
        </div>
      </footer>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <Shell title="Privacy policy">
      <p>
        This policy explains how the Valu apps, <strong>Valu Groceries</strong> (groceries.valu-app.com) and{" "}
        <strong>Valu Finance</strong> (finance.valu-app.com), and this website (valu-app.com) handle your information.
        The short version: your data lives in spreadsheets in your own Google Drive, the apps run in your browser,
        and Valu has no database of your lists, transactions or balances.
      </p>

      <h2>Who is responsible</h2>
      <p>
        Valu is an independent project. For any question about privacy, write to{" "}
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>

      <h2>Your data stays in your Google Drive</h2>
      <p>
        When you sign in with Google, the app creates a spreadsheet for each group (for example “Valu Groceries:
        Home”) in your own Google Drive. Everything you enter, such as items, prices, stores, transactions, accounts
        and balances, is written to that spreadsheet directly from your browser through Google’s APIs. It is never
        sent to or stored on a Valu server. You can open, export, share or delete these spreadsheets at any time
        like any other file in your Drive.
      </p>

      <h2>Google account access</h2>
      <p>
        The apps ask for one Google permission: <code>drive.file</code>, which only covers files the app created or
        that you explicitly pick. Valu cannot see or change any other file in your Drive. Sign-in also gives the
        app your name, email address and profile picture, which are shown in the app and stored only on your
        device.
      </p>
      <p>
        To keep you signed in, a small Valu sign-in helper running on Cloudflare exchanges Google’s sign-in code
        for access tokens. It does not store anything: the long-lived refresh token is encrypted and handed back to
        your browser, and the helper only sees it again when your browser asks for a fresh access token. It never
        reads your spreadsheets.
      </p>
      <p>
        Valu’s use and transfer of information received from Google APIs adheres to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. Google user data is used only to provide the app’s features to
        you. It is not sold, not used for advertising, not used to train AI models, and not read by people,
        except where you ask for help and share it yourself, or where the law requires it.
      </p>

      <h2>What is stored on your device</h2>
      <p>
        The apps keep a few things in your browser’s local storage so they open quickly and remember your choices:
        sign-in tokens, your name, email and picture, the last group you opened, a cache of your groups and
        settings, and display preferences such as theme and number format. The app files themselves are cached so
        the apps work offline. You can remove all of this by signing out and clearing the site data in your
        browser.
      </p>

      <h2>Services Valu relies on</h2>
      <ul>
        <li><strong>Google</strong>: sign-in, Google Drive and Google Sheets, where your data is stored, under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s privacy policy</a>.</li>
        <li><strong>Cloudflare</strong>: hosts the website and apps and runs the sign-in helper. Like any web host it processes technical request data such as IP addresses to deliver pages and block abuse.</li>
        <li><strong>Frankfurter</strong> (api.frankfurter.dev): provides currency exchange rates when you use another currency. Only currency codes and dates are sent, never your amounts or other data.</li>
      </ul>

      <h2>Analytics</h2>
      <p>
        Valu uses Cloudflare Web Analytics to count page views and see roughly how many people visit. It does not
        use cookies, does not track you across sites, and does not build a profile of you. There are no
        advertising or tracking cookies on the website or in the apps.
      </p>

      <h2>The Valu assistant</h2>
      <p>
        The assistant in Valu Finance runs entirely on your device. Your questions and data are not sent to any AI
        service.
      </p>

      <h2>Removing your data and access</h2>
      <ul>
        <li>Delete the Valu spreadsheets from your Google Drive to remove your data.</li>
        <li>Remove Valu’s access at <a href="https://myaccount.google.com/connections" target="_blank" rel="noopener noreferrer">your Google account’s third-party connections</a>.</li>
        <li>Sign out and clear the site data in your browser to remove what is stored on your device.</li>
      </ul>
      <p>Because Valu does not keep your data, there is nothing else to delete on our side.</p>

      <h2>Children</h2>
      <p>Valu is not intended for children under 13 and does not knowingly collect their information.</p>

      <h2>Changes to this policy</h2>
      <p>
        If this policy changes, the new version will be posted here with a new date. Significant changes will
        also be mentioned in the apps’ “What’s new” notes.
      </p>

      <h2>Contact</h2>
      <p>
        Questions or requests: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
    </Shell>
  );
}

export function TermsPage() {
  return (
    <Shell title="Terms of use">
      <p>
        These terms apply to the Valu website (valu-app.com) and the Valu apps, <strong>Valu Groceries</strong>{" "}
        and <strong>Valu Finance</strong>. By using them you agree to these terms. If you don’t agree, please don’t
        use the apps.
      </p>

      <h2>Free to use</h2>
      <p>
        Valu is free. There is no subscription and no paid tier. Features may change, and the apps may be updated,
        paused or discontinued at any time.
      </p>

      <h2>Your data and your Google account</h2>
      <p>
        Your data is stored in spreadsheets in your own Google Drive, and you remain its owner. You are responsible
        for your Google account, for who you share your spreadsheets with, and for keeping your own copies if your
        data is important to you. Your use of Google services is also subject to Google’s terms.
      </p>
      <p>How your information is handled is described in the <a href="/privacy/">privacy policy</a>.</p>

      <h2>Use the apps fairly</h2>
      <p>
        Don’t use Valu to break the law, to interfere with the apps or the services they rely on, or to try to access
        other people’s data.
      </p>

      <h2>Not financial advice</h2>
      <p>
        Valu helps you see your own numbers. Summaries, estimates, forecasts and the financial-independence
        calculator are illustrations based on what you enter and on simple assumptions. They are not financial,
        tax or investment advice. Exchange rates come from a third-party source and may be delayed or inaccurate.
      </p>

      <h2>No warranty</h2>
      <p>
        Valu is provided “as is” and “as available”, without warranties of any kind. We do our best to keep it
        working and accurate, but we can’t promise it will always be available, error-free, or that data will
        never be lost.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent the law allows, Valu and its maker are not liable for any indirect or consequential loss, or
        for any loss of data, profit or savings, arising from your use of the apps. Nothing in these terms limits
        rights you have under consumer law that can’t be limited.
      </p>

      <h2>Changes</h2>
      <p>These terms may be updated. The current version is always on this page, with its date.</p>

      <h2>Contact</h2>
      <p>
        Questions: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
    </Shell>
  );
}
