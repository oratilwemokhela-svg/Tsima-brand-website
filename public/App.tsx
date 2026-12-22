import { useState, type FormEvent, type ReactNode } from "react";

const phone = "tel:+27100126004";
const address = "32 Cradock Ave, Rosebank, Johannesburg, 2196, South Africa";
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const reviews = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Tsima Brands (Pty) Ltd, ${address}`)}`;
const nav = [
  ["Capabilities", "#capabilities"], ["About", "#about"], ["Products", "#products"],
  ["Quality & Reviews", "#reviews"], ["Contact", "#contact"],
];
const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  diagonal: "M6 18 18 6M8 6h10v10",
  phone: "M22 17v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3l2 5-2 2a14 14 0 0 0 8 8l2-2 5 2Z",
  pin: "M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z m-3-10 2 2 4-4",
  star: "m12 2 3 6.5 7 .9-5 5 1.2 7.1-6.2-3.4-6.2 3.4L7 14.4l-5-5 7-.9L12 2Z",
  factory: "M3 21V10l6 3V8l6 4V5h5l1 16H3Zm4-4h1m4 0h1m4 0h1",
  box: "m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10M7.5 5l9 4",
  flask: "M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10",
  truck: "M1 5h14v12H1V5Zm14 5h4l4 4v3h-8m-6 1a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm11 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-6v6l4 2",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m6 6 12 12M18 6 6 18",
  image: "M3 3h18v18H3z M3 17l5-5 4 4 4-6 5 7 M8 7h.01",
};
type IconName = keyof typeof paths;

function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

function Photo({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <div role="img" aria-label={alt} className={`grid place-content-center gap-2 bg-[#dce5d9] text-forest ${className}`}><Icon name="image" className="mx-auto size-7" /><span className="text-sm">Image unavailable</span></div>
    : <img src={src} alt={alt} className={`object-cover ${className}`} loading={eager ? "eager" : "lazy"} onError={() => setFailed(true)} />;
}

const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-14";
const cta = "inline-flex min-h-12 items-center justify-center gap-3 border border-forest bg-forest px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#275244]";
const secondary = "inline-flex min-h-12 items-center justify-center gap-3 border border-forest px-5 py-3 text-sm font-bold text-forest transition-colors hover:bg-zest";
const heading = "font-display text-[clamp(2.6rem,5.2vw,5rem)] leading-[0.98] font-medium tracking-[-0.05em]";
const section = "scroll-mt-24 py-16 sm:py-22 lg:py-26";
const code = "font-mono text-sm font-medium tracking-[0.055em] uppercase";

function Eyebrow({ children, number }: { children: ReactNode; number?: string }) {
  return <div className={`${code} mb-5 flex items-center gap-3`}>{number ? <span aria-hidden="true" className="border border-current px-2 py-1">{number}</span> : <span aria-hidden="true" className="size-2.5 shrink-0 bg-gold" />}{children}</div>;
}

function Brand({ light = false }: { light?: boolean }) {
  return <a href="#top" aria-label="Tsima Brands home" className={`inline-flex min-h-11 shrink-0 items-center gap-3 ${light ? "text-white" : "text-forest"}`}>
    <span aria-hidden="true" className={`grid size-11 place-items-center rounded-full border font-display text-2xl leading-none font-semibold italic tracking-[-0.13em] ${light ? "border-zest text-zest" : "border-forest text-forest"}`}>TB</span>
    <span className="leading-none"><strong className="block font-sans text-base font-bold tracking-tight">Tsima Brands</strong><span className={`mt-1 block text-sm ${light ? "text-[#d0dfd6]" : "text-muted"}`}>(Pty) Ltd</span></span>
  </a>;
}

const trust: { icon: IconName; title: string; text: string }[] = [
  { icon: "star", title: "5.0 ★ Google Rated", text: "Trusted by partners & clients" },
  { icon: "pin", title: "Rosebank, Johannesburg", text: "32 Cradock Ave headquarters" },
  { icon: "shield", title: "Food-Grade Standards", text: "Strict hygiene & quality control" },
];
const capabilities: { icon: IconName; title: string; text: string }[] = [
  { icon: "factory", title: "Food Processing & Production", text: "Hygienic, batch-consistent processing tailored for retail and foodservice volumes." },
  { icon: "box", title: "Private Label & Contract Packing", text: "End-to-end packaging, labeling, and shelf-ready preparation for FMCG brands." },
  { icon: "flask", title: "Product Development & Formulation", text: "Scaling recipes and product lines to meet commercial taste and shelf-life standards." },
  { icon: "truck", title: "Bulk Supply & Distribution", text: "Reliable fulfillment for wholesalers, hospitality groups, and retail partners across Gauteng." },
];
const filters = ["All Categories", "Processed Foods", "Retail Packaging", "Bulk Supply"];
const products = [
  { category: "Processed Foods", title: "Retail-Ready FMCG Lines", text: "Consistent, shelf-ready food products for retail and foodservice.", image: "retail", alt: "Retail containers of prepared vegetables and fresh salads" },
  { category: "Bulk Supply", title: "Bulk Hospitality & Catering Supply", text: "Commercial volumes for wholesalers, caterers, and hospitality teams.", image: "bulk", alt: "Stainless foodservice trays filled with prepared ingredients" },
  { category: "Retail Packaging", title: "Custom Branded Food Packaging", text: "Flexible packing and private-label solutions for your brand.", image: "packaging", alt: "Unbranded kraft pouches and boxes for food packaging" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-30 border-b border-line bg-paper">
    <div className={`${wrap} flex h-[72px] items-center justify-between gap-5`}>
      <Brand />
      <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
        {nav.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-semibold whitespace-nowrap text-forest hover:underline">{label}</a>)}
      </nav>
      <a href="#contact" className={`${secondary} hidden lg:inline-flex`}>Partner With Us <Icon name="diagonal" className="size-4" /></a>
      <button type="button" className="grid size-11 place-items-center border border-forest text-forest lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button>
    </div>
    {open && <nav id="mobile-nav" aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-line bg-paper px-5 py-4 lg:hidden" onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); document.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav"]')?.focus(); } }}>
      {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-11 items-center border-b border-line font-semibold text-forest">{label}</a>)}
      <a href="#contact" onClick={() => setOpen(false)} className={`${cta} mt-4`}>Partner With Us <Icon name="diagonal" className="size-4" /></a>
    </nav>}
  </header>;
}

function Hero() {
  return <>
    <section aria-labelledby="hero-heading" className={`${wrap} text-forest`}>
      <div className={`${code} mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-4 sm:mt-7`}>
        <span className="flex items-center gap-2.5"><span className="size-2.5 bg-gold" aria-hidden="true" /> Food Processing &amp; FMCG</span>
        <span className="flex items-center gap-2"><Icon name="pin" className="size-4" /> Rosebank, Johannesburg</span>
      </div>
      <div className="grid items-center gap-8 pt-8 pb-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-11 lg:pb-11 xl:gap-14">
        <div>
          <h1 id="hero-heading" className="font-display text-[clamp(2.85rem,7.7vw,5rem)] leading-[0.93] font-medium tracking-[-0.055em] lg:text-[clamp(3.45rem,5.85vw,6.15rem)]">Quality Food Processing &amp; Brand Manufacturing <em className="block font-medium">Across Gauteng.</em></h1>
          <p className="mt-5 max-w-[29rem] text-base leading-relaxed text-muted sm:text-lg">Delivering safe, scalable, and consistent food production solutions from our Rosebank headquarters to retailers and distributors.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className={cta}>Request a Trade Quote <Icon name="arrow" className="size-4" /></a>
            <a href={phone} className={secondary}><Icon name="phone" className="size-4" /> Call 010 012 6004</a>
          </div>
        </div>
        <figure className="min-w-0 border border-forest p-2 sm:p-3">
          <div className="relative">
            <Photo eager src="/images/production.webp" alt="Prepared vegetables on a stainless steel food production line" className="aspect-[6/5] w-full object-[70%_center] sm:aspect-[5/4] lg:aspect-[1/1] xl:aspect-[1.13/1]" />
            <span aria-hidden="true" className="absolute top-0 right-0 grid size-10 place-items-center bg-zest sm:size-12"><Icon name="diagonal" /></span>
          </div>
          <figcaption className={`${code} flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 pt-3 pb-1`}><span>On the production line</span><span className="text-muted">Gauteng, ZA</span></figcaption>
        </figure>
      </div>
    </section>
    <div className="border-y border-forest bg-zest text-forest">
      <div className={`${wrap} grid divide-y divide-forest/30 sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
        {trust.map(({ icon, title, text }, index) => <div key={title} className="flex items-center gap-3 py-4 sm:px-4 lg:px-6 lg:py-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-forest"><Icon name={icon} className="size-4" /></span>
          <div><p className="font-bold leading-tight">{title}</p><p className="mt-1 text-sm leading-snug">{text}</p></div>
          <span aria-hidden="true" className={`${code} ml-auto hidden self-start xl:block`}>0{index + 1}</span>
        </div>)}
      </div>
    </div>
  </>;
}

function Enquiry() {
  const [submitted, setSubmitted] = useState("");
  const field = "mt-2 min-h-12 w-full border border-[#839185] bg-white px-3 py-2.5 text-sm font-normal text-ink placeholder:text-muted";
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "").trim();
    if (name) setSubmitted(name);
  }
  const fields = [
    { name: "name", label: "Full Name", type: "text", placeholder: "Your full name", auto: "name" },
    { name: "company", label: "Company Name", type: "text", placeholder: "Your company", auto: "organization" },
    { name: "phone", label: "Phone", type: "tel", placeholder: "e.g. 082 123 4567", auto: "tel" },
    { name: "email", label: "Email", type: "email", placeholder: "you@company.co.za", auto: "email" },
  ];
  return <section id="contact" className={`${section} border-t border-forest bg-zest text-forest`}>
    <div className={`${wrap} grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16`}>
      <div className="lg:pt-9">
        <Eyebrow number="05">Trade &amp; Quote Enquiries</Eyebrow>
        <h2 className={heading}>Let’s talk about your next production run.</h2>
        <p className="mt-5 max-w-md leading-relaxed text-muted">Tell us what you’re looking to make, pack, or source. Include your estimated volumes and timeline so we can discuss the right fit for your business.</p>
        <a href={phone} className="mt-7 inline-flex min-h-12 items-center gap-3 font-bold text-forest hover:underline"><span className="grid size-11 place-items-center rounded-full border border-forest"><Icon name="phone" /></span> 010 012 6004</a>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">This form is a preview. To request a quote, please call us.</p>
      </div>
      <form onSubmit={onSubmit} onChange={() => { if (submitted) setSubmitted(""); }} className="grid min-w-0 gap-5 border border-forest bg-paper p-5 sm:grid-cols-2 sm:p-8">
        {fields.map(({ name, label, type, placeholder, auto }) => <label key={name} className="text-sm font-semibold text-forest">{label}<input required name={name} type={type} placeholder={placeholder} autoComplete={auto} className={field} /></label>)}
        <label className="text-sm font-semibold text-forest sm:col-span-2">Enquiry Type<select name="type" required defaultValue="" className={field}><option value="" disabled>Select an enquiry type</option>{capabilities.map(({ title }) => <option key={title}>{title}</option>)}<option>Other trade enquiry</option></select></label>
        <label className="text-sm font-semibold text-forest sm:col-span-2">Project / Volume Details<textarea name="details" required rows={4} placeholder="Tell us about your project, expected volumes, and timeline." className={`${field} resize-y`} /></label>
        {submitted && <p role="status" className="bg-zest p-3 text-sm text-forest sm:col-span-2">{submitted}, your enquiry has not been sent. Please <a href={phone} className="inline-flex min-h-11 items-center font-bold underline">call 010 012 6004</a> to request a quote.</p>}
        <button type="submit" className={`${cta} w-full sm:col-span-2`}>Submit Enquiry <Icon name="arrow" className="size-4" /></button>
      </form>
    </div>
  </section>;
}

export default function App() {
  const [filter, setFilter] = useState(filters[0]);
  const shown = filter === filters[0] ? products : products.filter((product) => product.category === filter);
  return <div id="top" className="min-h-screen scroll-mt-24 bg-paper text-ink">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">Skip to content</a>
    <Header />
    <main id="main">
      <Hero />
      <section id="capabilities" className={`${section} ${wrap} grid gap-8 text-forest lg:grid-cols-[0.85fr_1.15fr] lg:gap-14`}>
        <div>
          <Eyebrow number="01">Our Capabilities</Eyebrow>
          <h2 className={`${heading} max-w-[9em]`}>From production to shelf.</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">Food manufacturing, packing, and supply for retailers, distributors, and foodservice partners.</p>
        </div>
        <div className="border-y border-line">
          {capabilities.map(({ title, icon, text }, index) => <article key={title} className="grid grid-cols-[2rem_minmax(0,1fr)_1.5rem] items-start gap-3 border-b border-line py-5 last:border-b-0 sm:gap-5 sm:py-6">
            <span aria-hidden="true" className={`${code} pt-1 text-muted`}>0{index + 1}</span>
            <div><h3 className="font-display text-[1.65rem] leading-[1.04] font-medium tracking-[-0.025em] sm:text-3xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{text}</p></div>
            <Icon name={icon} className="size-5 sm:size-6" />
          </article>)}
        </div>
      </section>
      <section id="about" className={`${section} bg-forest text-paper`}>
        <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <Eyebrow number="02">About Tsima Brands</Eyebrow>
            <h2 className={heading}>Built on Food Safety, Consistency &amp; Commercial Scale</h2>
            <p className="mt-5 leading-relaxed text-[#e0e9db]">Tsima Brands (Pty) Ltd is a food processing and FMCG manufacturing company based in Rosebank, Johannesburg. We help retail, foodservice, and distribution partners bring products to market at commercial volumes.</p>
            <p className="mt-4 leading-relaxed text-[#e0e9db]">Strict hygiene practices and quality checks guide how we process and pack food, so partners can count on consistent products from batch to batch.</p>
            <dl className="mt-7 grid grid-cols-3 gap-2 border-t border-paper/45 pt-5">
              {[["5.0 ★", "Rating"], ["Rosebank", "HQ"], ["100%", "Quality Focus"]].map(([value, label]) => <div key={label}><dt className="font-display text-[clamp(1.18rem,3.1vw,2rem)] font-medium tracking-tight text-zest">{value}</dt><dd className="mt-1 text-sm text-paper">{label}</dd></div>)}
            </dl>
          </div>
          <figure className="relative border border-paper/45 p-2 sm:p-3">
            <Photo src="/images/quality.webp" alt="Food production technician inspecting a commercial packing line" className="aspect-[5/4] w-full" />
            <figcaption className={`${code} flex items-center gap-2 px-1 pt-3 pb-1 text-zest`}><Icon name="pin" className="size-4" /> Serving Gauteng &amp; Beyond</figcaption>
          </figure>
        </div>
      </section>
      <section id="products" className={`${section} ${wrap} text-forest`}>
        <Eyebrow number="03">Products &amp; Packaging</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-x-9 gap-y-4">
          <h2 className={`${heading} max-w-[11em]`}>Built for your route to market.</h2>
          <p className="max-w-xs leading-relaxed text-muted">Explore options for retail shelves, foodservice kitchens, and private-label brands.</p>
        </div>
        <div className="mt-7 flex flex-wrap gap-x-4 gap-y-1 border-y border-line py-1 sm:gap-x-7" aria-label="Filter product categories" role="group">
          {filters.map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 border-b-2 px-1.5 text-sm font-bold transition-colors hover:bg-zest ${filter === item ? "border-forest" : "border-transparent text-muted"}`}>{item}</button>)}
        </div>
        <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "category" : "categories"} shown</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ category, title, text, image, alt }) => <article key={title} className="border-b border-line pb-5">
            <div className="relative"><Photo src={`/images/${image}.webp`} alt={alt} className="aspect-[4/3] w-full" /><span className={`${code} absolute bottom-0 left-0 bg-zest px-3 py-2`}>{category}</span></div>
            <div className="pt-5"><h3 className="font-display text-[1.65rem] leading-[1.04] font-medium tracking-[-0.025em] sm:text-3xl">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{text}</p></div>
          </article>)}
        </div>
      </section>
      <section id="reviews" className={`${section} border-t border-line bg-cream text-forest`}>
        <div className={wrap}>
          <Eyebrow number="04">Client Feedback &amp; Location</Eyebrow>
          <h2 className={heading}>Trusted by partners. Based in Rosebank.</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <article className="flex flex-col items-start border border-forest bg-paper p-6 sm:p-8">
              <p className={code}>Google Rating</p>
              <div className="mt-5 flex flex-wrap items-center gap-3"><strong className="font-display text-7xl leading-none font-medium tracking-tight">5.0</strong><span aria-label="5 out of 5 stars" className="text-2xl tracking-wider text-[#8a4707]">★★★★★</span></div>
              <div className="my-5 w-full border-t border-line" />
              <h3 className="font-display text-3xl leading-none font-medium">Reliability and product quality</h3>
              <p className="mt-3 mb-4 max-w-sm text-sm leading-relaxed text-muted">Read what clients and trade partners have shared about Tsima Brands on Google.</p>
              <a href={reviews} target="_blank" rel="noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest hover:underline">Read reviews on Google <Icon name="diagonal" className="size-4" /></a>
            </article>
            <article className="overflow-hidden border border-forest bg-paper">
              <iframe title="Google map of Tsima Brands’ Rosebank address" src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`} loading="lazy" className="block h-48 w-full border-0 bg-[#e3eadf]" referrerPolicy="no-referrer-when-downgrade" />
              <div className="p-5 sm:px-7">
                <h3 className="font-display text-3xl leading-none font-medium text-forest">Rosebank Headquarters</h3>
                <a href={maps} target="_blank" rel="noreferrer" className="mt-2 flex min-h-11 items-center gap-2 text-sm text-muted hover:underline"><Icon name="pin" className="size-4 text-forest" />{address}<Icon name="diagonal" className="size-4 text-forest" /></a>
                <a href={phone} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-forest hover:underline"><Icon name="phone" className="size-4" />010 012 6004</a>
                <p className="flex items-start gap-2 text-sm leading-relaxed text-muted"><Icon name="clock" className="mt-0.5 size-4 text-forest" />Mon–Fri: 08:00–16:00 (closes 4:00 PM)</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <Enquiry />
    </main>
    <footer className="bg-forest text-white">
      <div className={`${wrap} grid gap-8 pt-12 pb-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1fr]`}>
        <div><Brand light /><p className="mt-4 max-w-xs text-sm leading-relaxed text-[#dce9df]">Food Processing &amp; FMCG Manufacturing Company</p></div>
        <div><h2 className={`${code} text-zest`}>Quick Links</h2><nav aria-label="Footer navigation" className="mt-2 grid grid-cols-2 gap-x-3">{nav.map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm text-[#dce9df] hover:underline">{label}</a>)}</nav></div>
        <div><h2 className={`${code} text-zest`}>Get in Touch</h2><a href={maps} target="_blank" rel="noreferrer" className="mt-2 flex min-h-11 items-center gap-2 text-sm leading-relaxed text-[#dce9df] hover:underline"><Icon name="pin" className="size-4 text-zest" />{address}</a><a href={phone} className="flex min-h-11 items-center gap-2 text-sm text-[#dce9df] hover:underline"><Icon name="phone" className="size-4 text-zest" />010 012 6004</a></div>
      </div>
      <div className={`${wrap} pb-6`}><p className="border-t border-white/25 pt-5 text-sm text-[#dce9df]">© {new Date().getFullYear()} Tsima Brands (Pty) Ltd. All rights reserved.</p></div>
    </footer>
  </div>;
}
