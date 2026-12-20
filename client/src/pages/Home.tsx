import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Globe2,
  LockKeyhole,
  Menu,
  MoreHorizontal,
  Play,
  Plus,
  RotateCcw,
  ShoppingBasket,
  Sparkles,
  Store,
  Utensils,
  Users,
  X,
} from "lucide-react";
import GroceriesDemo from "@/components/GroceriesDemo";
import ValuOrb from "@/components/ValuOrb";
import ValuIntroVisual from "@/components/ValuIntroVisual";
import ValuWordmark from "@/components/ValuWordmark";

const APP_URL = "https://groceries.valu-app.com/";

function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const revealVisible = () => {
      elements.forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight - 44) {
          element.classList.add("visible");
        }
      });
    };
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    revealVisible();
    window.addEventListener("scroll", revealVisible, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealVisible);
    };
  }, []);
}

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a className={`brand-lockup ${dark ? "is-dark" : ""}`} href="#top" aria-label="Valu Groceries home">
      <ValuOrb size={30} className="brand-orb" dark={dark} />
      <span className="brand-wordmark"><ValuWordmark width={61} color={dark ? "#f4f0eb" : "#4f4f4f"} /></span>
      <span className="brand-product">Groceries</span>
    </a>
  );
}

function Eyebrow({ children, tone = "teal" }: { children: React.ReactNode; tone?: "teal" | "terracotta" | "light" }) {
  return <span className={`eyebrow eyebrow-${tone}`}><span className="eyebrow-dot" />{children}</span>;
}

function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <a className={`text-link ${light ? "is-light" : ""}`} href={href}>{children}<ArrowRight size={15} /></a>;
}

function FeatureRow({
  eyebrow,
  title,
  body,
  icon,
  children,
  reverse = false,
  accent = "teal",
}: {
  eyebrow: string;
  title: string;
  body: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  reverse?: boolean;
  accent?: "teal" | "terracotta";
}) {
  return (
    <article className={`feature-row reveal ${reverse ? "is-reverse" : ""}`}>
      <div className="feature-copy">
        <div className={`feature-icon feature-icon-${accent}`}>{icon}</div>
        <Eyebrow tone={accent}>{eyebrow}</Eyebrow>
        <h3>{title}</h3>
        <p>{body}</p>
        <ArrowLink href="#demo">See it in the demo</ArrowLink>
      </div>
      <div className="feature-visual">{children}</div>
    </article>
  );
}

export default function Home() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Valu Groceries — Private shopping lists in your Google Drive";
    return () => { document.title = previousTitle; };
  }, []);

  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div id="top" className="groceries-site">
      <div className="grain" aria-hidden="true" />
      <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-nav-inner">
          <Logo />
          <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <a href="#product" onClick={closeMenu}>Product</a>
            <a href="#how-it-works" onClick={closeMenu}>How it works</a>
            <a href="#privacy" onClick={closeMenu}>Privacy</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <div className="nav-mobile-actions">
              <a className="button button-soft" href="#demo" onClick={closeMenu}>Quick look</a>
              <a className="button button-primary" href={APP_URL} onClick={closeMenu}>Start a list <ArrowRight size={15} /></a>
            </div>
          </nav>
          <div className="nav-actions">
            <a className="nav-demo" href="#demo">Quick look</a>
            <a className="button button-primary button-small" href={APP_URL}>Start a list <ArrowRight size={14} /></a>
          </div>
          <button className="nav-menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-orb hero-orb-one"><ValuIntroVisual field /></div>
          <div className="hero-inner site-container">
            <div className="hero-copy reveal">
              <Eyebrow>Valu Groceries</Eyebrow>
              <h1>A clearer picture of <em>what you buy.</em></h1>
              <p className="hero-lede">Make the list effortless. See useful patterns over time. Valu Groceries helps you plan the next shop while keeping your data in your own Google Drive.</p>
              <div className="hero-actions">
                <a className="button button-primary button-large" href={APP_URL}>Start a list <ArrowRight size={17} /></a>
                <a className="button button-outline button-large" href="#demo"><Play size={16} fill="currentColor" /> Try Quick look</a>
              </div>
              <div className="hero-note"><LockKeyhole size={14} /> No account for the demo · your real lists stay in your Drive</div>
            </div>
            <div className="hero-product reveal reveal-delay-2">
              <div className="hero-demo-shadow" aria-hidden="true" />
              <GroceriesDemo compact initialView="groceries" />
              <div className="hero-float-card hero-float-card-top"><span className="float-icon float-icon-teal"><Check size={15} /></span><span><strong>9 items ready</strong><small>Across 3 stores</small></span></div>
              <div className="hero-float-card hero-float-card-bottom"><span className="float-icon float-icon-terracotta"><ShoppingBasket size={15} /></span><span><strong>Patterns, made visible</strong><small>See what you buy over time</small></span></div>
            </div>
          </div>
          <div className="hero-scroll-hint"><span>Scroll to explore</span><ChevronDown size={16} /></div>
        </section>

        <section className="proof-strip" aria-label="Product principles">
          <div className="site-container proof-strip-inner">
            <div><strong>Quick look</strong><span>Try it with sample data</span></div>
            <div><strong>By store</strong><span>One list for every shop</span></div>
            <div><strong>In your Drive</strong><span>Not in a black-box database</span></div>
            <div><strong>Free to use</strong><span>No subscription required</span></div>
          </div>
        </section>

        <section className="cross-product cross-product-finance">
          <div className="site-container cross-product-inner">
            <div><Eyebrow>Also from Valu</Eyebrow><h2>Want the same clarity for <span>your money?</span></h2><p>Valu Finance is the companion product for accounts, income, expenses, balances, and patterns over time.</p></div>
            <a className="button button-outline" href="/finance/">Explore Valu Finance <ArrowRight size={15} /></a>
          </div>
        </section>

        <section id="product" className="section product-section">
          <div className="site-container">
            <div className="section-intro reveal">
              <Eyebrow>Designed around the real trip</Eyebrow>
              <h2>Less friction. More <span>“now I see it.”</span></h2>
              <p>Groceries is focused enough to use with one hand in the aisle, then helpful enough to turn everyday inputs into a clearer picture of your habits.</p>
            </div>
            <div className="feature-list">
              <FeatureRow
                eyebrow="Groceries"
                title="See the right list at the right store."
                body="Keep Metro, Costco, the market, or a shop abroad in their own tabs. Add quantities, prices, and notes only when they help."
                icon={<Store size={19} />}
              >
                <div className="visual-card visual-card-list">
                  <div className="visual-card-label"><span>Groceries</span><span className="visual-status"><span /> Demo</span></div>
                  <div className="visual-tabs"><span className="is-active">Metro <b>5</b></span><span>Costco <b>2</b></span><span>Market <b>2</b></span><i><Plus size={13} /></i></div>
                  <div className="visual-total"><strong>5 items</strong><span>· $24.27</span><MoreHorizontalIcon /></div>
                  <div className="visual-list-items">
                    {["Milk", "Eggs", "Bread", "Chicken thighs", "Spinach"].map((name, index) => <div className="visual-list-item" key={name}><span className="fake-check" /><span><strong>{name}</strong><small>{["2000 ml", "12", "1", "800 g", "300 g"][index]}</small></span><b>{["$4.29", "$4.99", "$3.49", "$11.50", "—"][index]}</b></div>)}
                  </div>
                  <div className="visual-add"><span>Add to Metro...</span><b><Plus size={16} /></b></div>
                </div>
              </FeatureRow>
              <FeatureRow
                eyebrow="For every trip"
                title="Every store, exactly where you left it."
                body="The Stores page keeps branches and cities distinct, lets you search by name or city, filter visible or hidden stores, sort the list, and hide a store without deleting its data. Add a currency when a shop is abroad; prices entered there are converted to your group’s base currency at the exchange rate of the day."
                icon={<Globe2 size={19} />}
                reverse
                accent="teal"
              >
                <div className="visual-card visual-card-stores">
                  <div className="visual-card-label"><span>Stores</span><span className="visual-status"><span /> 4 stores</span></div>
                  <div className="stores-toolbar"><div className="stores-search"><SearchIcon /><span>Name or city...</span></div><span className="stores-sort">↕ My order</span></div>
                  <div className="stores-filters"><span className="is-active">All <b>4</b></span><span>Visible <b>4</b></span><span>Hidden <b>0</b></span></div>
                  <div className="stores-list">
                    <div className="stores-row"><span className="stores-check" /><div><strong>Metro</strong><small>Toronto</small><p>6 to buy · 543 bought · $54.26 this month</p></div><span className="stores-toggle" /></div>
                    <div className="stores-row"><span className="stores-check" /><div><strong>Costco</strong><small>Toronto</small><p>2 to buy · 232 bought · $51.22 this month</p></div><span className="stores-toggle" /></div>
                    <div className="stores-row"><span className="stores-check" /><div><strong>Farmers' market</strong><small>Toronto</small><p>2 to buy · 140 bought · $13.16 this month</p></div><span className="stores-toggle" /></div>
                    <div className="stores-row"><span className="stores-check" /><div><strong>Carrefour (Paris) <b>EUR</b></strong><small>Paris</small><p>0 to buy · 4 bought · Mon, Oct 12</p></div><span className="stores-toggle" /></div>
                  </div>
                  <div className="stores-add">ADD STORE</div>
                </div>
              </FeatureRow>
              <FeatureRow
                eyebrow="Make it yours"
                title="Small inputs. Useful patterns."
                body="Add what you need, record what you bought, and let history become useful context. Over time, everyday shopping data can help you plan, focus, and improve."
                icon={<RotateCcw size={19} />}
                accent="terracotta"
              >
                <div className="visual-card visual-card-history">
                  <div className="visual-card-label"><span>History</span><span className="visual-icon-row"><SearchIcon /><MoreHorizontalIcon /></span></div>
                  <div className="history-total"><span>Last 12 months</span><strong>$1,846.32</strong></div>
                  <div className="history-rows">
                    {[['Milk', '5× · Metro', '$21.45'], ['Eggs', '4× · Metro, Costco', '$19.96'], ['Coffee beans', '3× · Metro', '$49.50'], ['Chicken thighs', '3× · Metro, Costco', '$32.80']].map(([name, meta, price]) => <div className="history-row" key={name}><span className="history-dot" /><span><strong>{name}</strong><small>{meta}</small></span><b>{price}</b></div>)}
                  </div>
                  <div className="history-foot">Compare by store, average price, and frequency <ChevronRight size={14} /></div>
                </div>
              </FeatureRow>
              <FeatureRow
                eyebrow="Optional nutrition"
                title="A little more insight, when you want it."
                body="Turn on nutrition per group to see calories, protein, carbs, and fat based on what you bought. It is an estimate to help you notice patterns—not a judgement of eating."
                icon={<Sparkles size={19} />}
                reverse
              >
                <div className="visual-card visual-card-nutrition">
                  <div className="visual-card-label"><span>Nutrition</span><span>March</span></div>
                  <div className="nutrition-total"><span>Per day · bought</span><strong>1,842 <small>kcal</small></strong><em>Based on 92% of purchases</em></div>
                  <div className="nutrition-bar"><i className="protein" /><i className="carbs" /><i className="fat" /></div>
                  <div className="nutrition-legend"><span><i className="protein" />Protein <b>28%</b></span><span><i className="carbs" />Carbs <b>44%</b></span><span><i className="fat" />Fat <b>28%</b></span></div>
                  <div className="nutrition-link"><span><UtensilsIcon /><strong>Most calories bought</strong><small>Chicken thighs · 18%</small></span><ChevronRight size={15} /></div>
                </div>
              </FeatureRow>
            </div>
          </div>
        </section>

        <section id="demo" className="demo-section section-dark">
          <div className="demo-section-orb"><ValuIntroVisual field dark /></div>
          <div className="site-container demo-section-inner">
            <div className="demo-section-copy reveal">
              <Eyebrow tone="light">Quick look</Eyebrow>
              <h2>Try the rhythm before you sign in.</h2>
              <p>Explore a sample group with realistic grocery data. Add an item, switch stores, mark something bought, or tap through Home, History, and Nutrition. Nothing is saved.</p>
              <div className="demo-steps"><span><b>01</b> Open the list</span><span><b>02</b> Tap around</span><span><b>03</b> Make it yours</span></div>
              <a className="button button-light button-large" href={APP_URL}>Open Valu Groceries <ArrowRight size={17} /></a>
            </div>
            <div className="demo-stage reveal reveal-delay-2"><GroceriesDemo initialView="home" /></div>
          </div>
        </section>

        <section id="how-it-works" className="section how-section">
          <div className="site-container">
            <div className="section-intro reveal">
              <Eyebrow>How it works</Eyebrow>
              <h2>A simple app with a more useful <span>view.</span></h2>
              <p>Valu Groceries is a browser app that talks to Google’s APIs from your device. Your lists and history are ordinary spreadsheets in your account, ready to become useful to you.</p>
            </div>
            <div className="steps-grid">
              <article className="step-card reveal"><span className="step-number">01</span><div className="step-icon"><Users size={20} /></div><h3>Try it first</h3><p>Quick look opens a sample group without a Google account. See the whole flow before you commit.</p><ArrowLink href="#demo">Open the demo</ArrowLink></article>
              <article className="step-card reveal reveal-delay-1"><span className="step-number">02</span><div className="step-icon"><Plus size={20} /></div><h3>Create a group</h3><p>Connect with Google and Valu creates a “Valu Groceries: [Group]” spreadsheet in your Drive.</p><ArrowLink href={APP_URL}>Start a group</ArrowLink></article>
              <article className="step-card reveal reveal-delay-2"><span className="step-number">03</span><div className="step-icon"><ShoppingBasket size={20} /></div><h3>Shop your way</h3><p>Share a sheet, set stores, add prices, or leave all of that off. The list adapts to you.</p><ArrowLink href="#privacy">See the model</ArrowLink></article>
            </div>
          </div>
        </section>

        <section id="privacy" className="privacy-section section-dark">
          <div className="site-container privacy-inner">
            <div className="privacy-copy reveal">
              <Eyebrow tone="light">Privacy by design</Eyebrow>
              <h2>Your list is yours—<span>literally.</span></h2>
              <p>Valu Groceries does not need a central database full of your shopping history. The sensitive path is simple: your browser, Google’s APIs, and a spreadsheet in your Drive.</p>
              <div className="privacy-points">
                <div><Check size={16} /><span><strong>Only the files you create or choose</strong><small>Least-privilege access. The rest of Drive stays out of reach.</small></span></div>
                <div><Check size={16} /><span><strong>Share when you want to</strong><small>Share a Google Sheet with another shopper and use the same list together.</small></span></div>
                <div><Check size={16} /><span><strong>Leave whenever you like</strong><small>Export, copy, or delete your spreadsheet. There is no lock-in.</small></span></div>
              </div>
              <ArrowLink href={`${APP_URL}?demo#about`} light>Read the privacy notes in the app</ArrowLink>
            </div>
            <div className="privacy-diagram reveal reveal-delay-2" aria-label="Your browser connects to your Google spreadsheet">
              <div className="diagram-node diagram-browser"><Globe2 size={22} /><span>Your browser</span><small>Valu Groceries</small></div>
              <div className="diagram-line"><span>direct</span><i /></div>
              <div className="diagram-node diagram-google"><div className="sheet-mark"><span /><span /><span /><span /></div><span>Your Google Sheet</span><small>Owned by you</small></div>
              <div className="diagram-caption"><LockKeyhole size={14} /> No Valu database for your lists</div>
            </div>
          </div>
        </section>

        <section id="faq" className="faq-section section">
          <div className="site-container faq-inner">
            <div className="faq-copy reveal"><Eyebrow>Good to know</Eyebrow><h2>Small app. Honest answers.</h2><p>Grocery shopping has enough surprises. The way your data works shouldn’t be one of them.</p><a className="button button-outline" href={`${APP_URL}?demo#faq`}>Read the full FAQ <ArrowRight size={15} /></a></div>
            <div className="faq-list reveal reveal-delay-1">
              <details open><summary>Do I need a Google account to try it? <ChevronDown size={17} /></summary><p>No. Quick look uses sample data in memory. Sign in only when you want your own lists.</p></details>
              <details><summary>Can I turn price tracking off? <ChevronDown size={17} /></summary><p>Yes. Price tracking is optional per group, so you can keep a clean list without totals or spending insights.</p></details>
              <details><summary>Can I share a list with someone? <ChevronDown size={17} /></summary><p>Yes. Share the Google Sheet in Drive, then open it from Groups on the other device.</p></details>
              <details><summary>What happens to my data if I stop using Valu? <ChevronDown size={17} /></summary><p>Your spreadsheet stays in your Drive. Export it, copy it, keep it, or delete it—your choice.</p></details>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="final-cta-orb"><ValuIntroVisual field /></div>
          <div className="site-container final-cta-inner reveal">
            <Logo />
            <h2>Make the next shop<br /><span>make more sense.</span></h2>
            <p>Start with a Quick look. Connect when you’re ready. Build a record you can use, understand, and keep in your Drive.</p>
            <div className="hero-actions"><a className="button button-primary button-large" href={APP_URL}>Start a list <ArrowRight size={17} /></a><a className="button button-outline button-large" href="#demo"><Play size={16} fill="currentColor" /> Try Quick look</a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-inner">
          <Logo />
          <div className="footer-links"><a href="#product">Product</a><a href="#privacy">Privacy</a><a href={`${APP_URL}?demo#about`}>About</a><a href={`${APP_URL}?demo#faq`}>FAQ</a><a href="/">All Valu products</a><a href="/privacy/">Privacy policy</a><a href="/terms/">Terms</a></div>
          <span className="footer-note">© {new Date().getFullYear()} Valu · Your lists, your Drive.</span>
        </div>
      </footer>
    </div>
  );
}

function MoreHorizontalIcon() { return <MoreHorizontal size={16} />; }
function SearchIcon() { return <span className="mini-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg></span>; }
function UtensilsIcon() { return <Utensils size={15} />; }
