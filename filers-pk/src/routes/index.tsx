import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "../lib/contact.functions";
import { contactSchema } from "../lib/contact-schema";
import { asset } from "../lib/pdf-assets";

const DESC = "We help individuals, freelancers, and businesses stay FBR, SECP & PSEB compliant.";
export const PDF_HREF = "/filers-2025-07-21-21_54_53.pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Filers.pk — Trusted Since 2021 In Tax & Compliance" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Filers.pk — Trusted Since 2021 In Tax & Compliance" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["HOME", "#home"],
  ["ABOUT US", "#about"],
  ["OUR SERVICES", "#services"],
  ["PROJECT", "#stats"],
  ["NEWS", "#news"],
  ["CONTACT", "#contact"],
] as const;

const SERVICES = [
  ["s1", "Income Tax Return Filing", "Salaried individuals, businesses, and freelancers."],
  ["s2", "NTN Registration & Verification", "Quick and hassle-free NTN registration and validation."],
  ["s3", "Wealth Statement Preparation", "Accurate and compliant wealth statements for tax filing."],
  ["s4", "Company Registration", "SECP registration for startups and growing businesses."],
  ["s5", "PSEB Registration", "For IT companies and freelancers seeking certification."],
  ["s6", "SECP Compliance", "Form A, Form 29, and other corporate compliance services."],
  ["s7", "Sales Tax Registration & Filing", "GST compliance, registration, and monthly filing."],
  ["s8", "Partnership Deeds & Firm Registration", "Legal documentation and registration for partnerships."],
  ["s9", "Bookkeeping & Financial Statements", "Organized financial records and professional reporting."],
] as const;

const STATS = [
  ["st1", "700", "Projects Finished"],
  ["st2", "1400", "Happy Clients"],
  ["st3", "1680", "Hours Worked"],
  ["st4", "2100", "Cups of Coffee"],
] as const;

const NEWS = [
  ["n1", "Best Marketing Ways Of 2017"],
  ["n2", "No.1 Template Ever You Seen"],
  ["n3", "We Are Pixel Perfect Coder!"],
] as const;

const LOGOS = [
  ["l1", "Joseph Henderson — Photography · Design · Marketing"],
  ["l2", "Smokeville — Ye Old Brewing Company, Premium Lager Beer"],
  ["l3", "New York Young Rebels — Urban Clothing"],
  ["l4", "Winter Sports Mountain"],
  ["l5", "Winter Sports Mountain"],
  ["l6", "New York Young Rebels — Urban Clothing"],
] as const;

function Icon({ name, className = "h-[18px] w-auto" }: { name: string; className?: string }) {
  return <img src={asset(name)} alt="" aria-hidden="true" className={`inline-block shrink-0 ${className}`} />;
}

function Heading({ title, id, children }: { title: React.ReactNode; id?: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 text-center">
      <h2 id={id} className="text-3xl font-normal text-foreground sm:text-[36px]">{title}</h2>
      <span className="mx-auto mt-5 block h-0.5 w-[50px] bg-brand" aria-hidden="true" />
      <p className="mt-5 text-[15px] leading-[25px] text-muted-foreground">{children}</p>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <div id="home" className="text-sm">
      {/* Fixed gear tabs from the original page */}
      <div className="pointer-events-none fixed left-0 top-[244px] z-40 hidden flex-col gap-[390px] md:flex" aria-hidden="true">
        <img src={asset("gear")} alt="" className="h-[50px] w-[50px]" />
        <img src={asset("gear")} alt="" className="h-[50px] w-[50px]" />
      </div>

      <div className="bg-topbar text-[13px] text-white">
        <div className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <li className="flex items-center gap-1.5"><Icon name="i-globe" className="h-4" />Language: English</li>
            <li className="flex items-center gap-1.5"><Icon name="i-phone1" className="h-4" /><a href="tel:+923137169953">(+92) 0313-7169953</a></li>
            <li className="flex items-center gap-1.5"><Icon name="i-phone2" className="h-4" /><a href="tel:+923074104927">(+92)0307-4104927</a></li>
          </ul>
          <ul className="flex items-center gap-5">
            <li className="flex items-center gap-1.5"><Icon name="i-send" className="h-4" /><a href="mailto:filers.pk@gmail.com">filers.pk@gmail.com</a></li>
            <li><span title="Twitter" role="img" aria-label="Twitter"><Icon name="i-tw" className="h-4" /></span></li>
            <li><span title="Facebook" role="img" aria-label="Facebook"><Icon name="i-fb" className="h-4" /></span></li>
            <li><span title="LinkedIn" role="img" aria-label="LinkedIn"><Icon name="i-in" className="h-4" /></span></li>
          </ul>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(0,0,0,0.05)]">
        <div className="mx-auto flex h-[100px] max-w-[1140px] items-center justify-between px-4 lg:justify-start lg:gap-[90px]">
          <a href="#home" className="shrink-0"><img src={asset("logo.png")} alt="Filers.pk" width={126} height={38} /></a>
          <button
            type="button"
            className="rounded border border-border px-3 py-2 text-xs font-medium lg:hidden"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="main-nav" aria-label="Main" className={`${open ? "block" : "hidden"} absolute left-0 right-0 top-full border-t border-border bg-white lg:static lg:block lg:border-0`}>
            <ul className="flex flex-col px-4 py-2 lg:flex-row lg:gap-[62px] lg:p-0">
              {NAV.map(([label, href], i) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`relative block py-3 text-[13px] font-medium tracking-wide lg:py-0 ${i === 0 ? "text-brand after:absolute after:-bottom-3 after:left-0 after:hidden after:h-0.5 after:w-full after:bg-brand lg:after:block" : "text-foreground hover:text-brand"}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={PDF_HREF} download className="block py-3 text-[13px] font-medium tracking-wide text-foreground hover:text-brand lg:py-0">Download PDF</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <section aria-labelledby="hero-title" className="relative bg-cover bg-center" style={{ backgroundImage: `url(${asset("hero-clean.jpg")})` }}>
        <div className="mx-auto flex min-h-[600px] max-w-[1140px] flex-col justify-center px-4 py-16">
          <h1 id="hero-title" className="text-4xl font-bold leading-[1.55] text-white sm:text-[56px]">
            Trusted Since 2021<br />In Tax &amp; Compliance
          </h1>
          <p className="mt-1 text-[13px] text-[#555]">{DESC}</p>
          <div className="mt-10 flex flex-wrap gap-[35px]">
            <a href="#contact" className="inline-flex h-[50px] w-40 items-center justify-center bg-brand text-sm font-medium text-white hover:opacity-90">Contact Us</a>
            <a href="#services" className="inline-flex h-[50px] w-40 items-center justify-center bg-white text-sm font-medium text-foreground hover:bg-panel">View Services</a>
          </div>
          <a href="#services" aria-label="Scroll to Our Services" className="mt-9 w-fit"><img src={asset("tri-white.png")} alt="" className="h-6 w-10" /></a>
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="scroll-mt-[100px] bg-white py-[100px]">
        <Heading id="services-title" title="Our Services">
          We provide a comprehensive range of tax, registration, and compliance services to individuals, freelancers, and businesses.
        </Heading>
        <ul className="mx-auto mt-[75px] grid max-w-[1140px] gap-x-8 gap-y-14 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(([ic, t, d]) => (
            <li key={t} className="grid grid-cols-[70px_minmax(0,1fr)]">
              <img src={asset(ic + ".png")} alt="" aria-hidden="true" className="h-auto max-h-[50px] w-auto max-w-[62px]" />
              <div className="min-w-0">
                <h3 className="text-[19px] font-medium leading-[22px] text-foreground">{t}</h3>
                <p className="mt-4 text-[14px] leading-[25px] text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="stats" aria-label="Statistics" className="scroll-mt-[100px] bg-cover bg-center" style={{ backgroundImage: `url(${asset("stats-clean.jpg")})` }}>
        <ul className="mx-auto grid min-h-[365px] max-w-[1140px] grid-cols-2 content-center gap-y-12 px-4 py-14 lg:grid-cols-4">
          {STATS.map(([ic, n, l]) => (
            <li key={l} className="flex flex-col items-center text-white">
              <img src={asset(ic + ".png")} alt="" aria-hidden="true" className="h-[60px] w-auto" />
              <span className="mt-6 text-[30px] font-medium leading-none">{n}</span>
              <span className="mt-4 block h-0.5 w-9 bg-brand" aria-hidden="true" />
              <span className="mt-4 text-[14px] font-medium">{l}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="news" aria-labelledby="news-title" className="scroll-mt-[100px] bg-white pb-[100px] pt-[100px]">
        <Heading id="news-title" title="Latest News">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
        </Heading>
        <ul className="mx-auto mt-[85px] grid max-w-[1170px] gap-[30px] px-4 md:grid-cols-3">
          {NEWS.map(([img, t]) => (
            <li key={t} className="border border-[#eee] bg-[#f7f7f7]">
              <img src={asset(img + ".png")} alt="" loading="lazy" width={358} height={245} className="block aspect-[358/245] w-full object-cover" />
              <div className="px-[30px] pb-[40px] pt-[30px]">
                <h3 className="text-[17px] font-medium text-foreground">{t}</h3>
                <p className="mt-2 text-[12px] text-[#aaa]">Marketing / 16 Feb, 2017</p>
                <p className="mt-6 text-[14px] leading-[25px] text-muted-foreground">Lorem ipsum dolor a sit ameti, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et</p>
                <a className="mt-3 inline-block text-[14px] text-brand">Read More »</a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="scroll-mt-[100px] bg-panel pb-[100px] pt-[100px]">
        <Heading id="contact-title" title={<span className="inline-flex items-center gap-3"><img src={asset("phone.png")} alt="" aria-hidden="true" className="h-11 w-auto mix-blend-multiply" />Contact Us</span>}>
          We're here to assist individuals and businesses across Pakistan.
        </Heading>
        <div className="mx-auto mt-10 grid max-w-[1170px] gap-[30px] px-4 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-5">
            <div className="rounded-md bg-[#f6f6f6] p-[30px] shadow-[0_0_6px_rgba(0,0,0,0.06)]">
              <h3 className="text-[22px] font-normal text-foreground">Get in Touch</h3>
              <ul className="mt-5 space-y-1.5 text-[13px] text-foreground">
                <li className="flex flex-wrap items-center gap-1"><Icon name="i-wa" className="h-4 mix-blend-multiply" /><strong>WhatsApp:</strong> 0313-7169953, 0307-4104927</li>
                <li className="flex flex-wrap items-center gap-1"><Icon name="i-mail" className="h-4 mix-blend-multiply" /><strong>Email:</strong> <a className="text-[#337ab7]" href="mailto:filers.pk@gmail.com">filers.pk@gmail.com</a></li>
                <li className="flex flex-wrap items-center gap-1"><Icon name="i-web" className="h-4 mix-blend-multiply" /><strong>Website:</strong> <a className="text-[#337ab7]" href="https://www.filers.pk">www.filers.pk</a></li>
              </ul>
              <hr className="my-5 border-[#e5e5e5]" />
              <p className="text-[13px] text-foreground"><strong>Address:</strong> Lahore, Pakistan (or add your office address)</p>
            </div>
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-md bg-maps px-6 py-10 text-center" style={{ fontFamily: "Roboto, Arial, sans-serif" }}>
              <img src={asset("warn.png")} alt="" aria-hidden="true" className="h-11 w-11 mix-blend-multiply" />
              <p className="mt-4 text-[22px] text-[#333]">Oops! Something went wrong.</p>
              <p className="mt-4 max-w-[420px] text-[12px] leading-[25px] text-[#222]">This page didn't load Google Maps correctly. See the JavaScript console for technical details.</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section aria-label="Clients" className="border-t border-[#e2e2e2] bg-band py-12">
        <ul className="mx-auto flex max-w-[1140px] flex-wrap items-center justify-center gap-x-12 gap-y-8 px-4 lg:justify-between">
          {LOGOS.map(([img, alt], i) => (
            <li key={i}><img src={asset(img + ".png")} alt={alt} loading="lazy" className="h-[100px] w-auto mix-blend-multiply" /></li>
          ))}
        </ul>
      </section>

      <footer className="bg-footer text-white">
        <div className="mx-auto grid max-w-[1140px] gap-12 px-4 pb-[90px] pt-[90px] md:grid-cols-3">
          <div id="about" className="scroll-mt-[100px]">
            <img src={asset("flogo.png")} alt="Filers.pk — Complied Individuals" width={200} height={80} loading="lazy" />
            <p className="mt-7 text-[13px] leading-[25px]">Your Trusted Tax &amp; Corporate Compliance Partner Since 2021</p>
            <a href="#about" className="mt-7 inline-flex h-11 items-center rounded-full bg-brand px-9 text-[14px] font-medium">About Us</a>
          </div>
          <div style={{ fontFamily: "Arial, sans-serif" }}>
            <h2 className="text-[17px] font-semibold" style={{ fontFamily: "var(--font-sans)" }}>CONTACT US</h2>
            <ul className="mt-6 space-y-3 text-[14px] leading-[25px]">
              <li className="grid grid-cols-[40px_minmax(0,1fr)]"><Icon name="f-map" className="mt-1 h-5 mix-blend-screen" /><span>Address: Lahore, Pakistan (or add your office address)</span></li>
              <li className="grid grid-cols-[40px_minmax(0,1fr)]"><Icon name="f-phone" className="mt-1 h-5 mix-blend-screen" /><span>Phone: +0313-7169953, 0307-4104927</span></li>
              <li className="grid grid-cols-[40px_minmax(0,1fr)]"><Icon name="f-mail" className="mt-1 h-5 mix-blend-screen" /><span>Email:<a href="mailto:filers.pk@gmail.com">filers.pk@gmail.com</a></span></li>
            </ul>
          </div>
          <div>
            <h2 className="text-[17px] font-semibold">FOLLOW US</h2>
            <ul className="mt-6 grid grid-cols-2 text-[14px] font-medium">
              <li className="flex items-center gap-3"><Icon name="f-fb" className="h-5 mix-blend-screen" />Facebook</li>
              <li className="flex items-center gap-3"><Icon name="f-in" className="h-5 mix-blend-screen" />LinkedIn</li>
            </ul>
          </div>
        </div>
        <p className="bg-footer-bottom py-4 text-center text-[13px] text-[#bbb]">© 2025 Filers.pk — All Rights Reserved</p>
      </footer>
    </div>
  );
}

const FIELDS = [
  ["fullName", "Full Name", "text"],
  ["email", "Email Address", "email"],
  ["subject", "Subject", "text"],
] as const;

function ContactForm() {
  const send = useServerFn(submitContact);
  const openedAt = useRef(Date.now());
  const [status, setStatus] = useState<{ kind: "idle" | "sending" | "sent" | "error"; msg?: string }>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = contactSchema.safeParse({
      fullName: String(fd.get("fullName") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
      elapsedMs: Date.now() - openedAt.current,
    });
    if (!parsed.success) {
      setStatus({ kind: "error", msg: parsed.error.issues[0]?.message ?? "Please check the form." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await send({ data: parsed.data });
      if (res.ok) {
        form.reset();
        openedAt.current = Date.now();
        setStatus({ kind: "sent", msg: "Thank you! Your message has been sent." });
      } else setStatus({ kind: "error", msg: res.error });
    } catch {
      setStatus({ kind: "error", msg: "Your message could not be sent. Please try again later." });
    }
  }

  return (
    <form className="min-w-0 rounded-md bg-white p-[30px]" onSubmit={onSubmit} aria-labelledby="msg-title" noValidate>
      <h3 id="msg-title" className="text-[22px] font-normal text-foreground">Send Us a Message</h3>
      <div className="mt-5 space-y-4">
        {FIELDS.map(([name, p, type]) => (
          <input key={name} name={name} aria-label={p} placeholder={p} type={type} required={name !== "subject"} maxLength={name === "email" ? 255 : name === "subject" ? 150 : 100} className="h-[50px] w-full rounded border border-[#bbb] px-4 text-[13px] outline-hidden focus:border-brand" />
        ))}
        <textarea name="message" aria-label="Your Message" placeholder="Your Message" rows={5} required maxLength={2000} className="h-[122px] w-full rounded border border-[#bbb] px-4 py-3 text-[13px] outline-hidden focus:border-brand" />
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button type="submit" disabled={status.kind === "sending"} className="flex h-[34px] w-full items-center justify-center gap-1.5 rounded bg-send text-[14px] text-white disabled:opacity-70">
          <img src={asset("plane.png")} alt="" aria-hidden="true" className="h-4 w-4 mix-blend-screen" />
          {status.kind === "sending" ? "Sending…" : "Send Message"}
        </button>
        <p role="status" aria-live="polite" className={`min-h-5 text-[13px] ${status.kind === "error" ? "text-destructive" : "text-[#2e7d32]"}`}>
          {status.msg ?? ""}
        </p>
      </div>
    </form>
  );
}
