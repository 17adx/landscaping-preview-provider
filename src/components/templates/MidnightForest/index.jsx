import ContactForm from "../../shared/ContactForm.jsx";
import DesignInspiration from "../../shared/DesignInspiration.jsx";
import { getCompanyTemplateImages } from "../../../data/companyImages.js";

export default function MidnightForestTemplate({ data }) {
  const templateImages = getCompanyTemplateImages(data, "midnight-forest");
  const midnightData = { ...data, ...templateImages };

  return (
    <div className="min-h-full bg-[#111613] font-work-sans text-[#F3F4F1] selection:bg-[#E09F3E] selection:text-[#111613]">
      <header data-site-navigation className="sticky top-0 z-50 border-b border-[#1A221E] bg-[#111613]/95 px-5 py-4 backdrop-blur sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a className="font-manrope text-base font-bold tracking-tight text-[#A3B899] sm:text-xl" href="#home">{data.companyName}</a>
          <nav aria-label="Midnight Forest sections" className="-mx-2 flex gap-5 overflow-x-auto px-2 pb-1 text-sm font-medium text-white/80 sm:mx-0 sm:gap-8 sm:pb-0">
            <a className="shrink-0 transition-colors hover:text-[#E09F3E]" href="#about">About</a>
            <a className="shrink-0 transition-colors hover:text-[#E09F3E]" href="#services">Services</a>
            <a className="shrink-0 transition-colors hover:text-[#E09F3E]" href="#projects">Inspiration</a>
            <a className="shrink-0 transition-colors hover:text-[#E09F3E]" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative isolate grid min-h-[560px] items-center overflow-hidden bg-[#111613] px-5 py-16 sm:min-h-[640px] sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-16" id="home">
          <img
            alt={templateImages.heroImageRecord?.alt || "Illustrative landscape design; not a confirmed company project."}
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55"
            fetchPriority="high"
            src={midnightData.heroImage}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#111613] via-[#111613]/80 to-[#111613]/20" />
          <div className="relative z-10 max-w-4xl lg:col-span-7">
            <p className="mb-6 inline-block rounded-full border border-[#A3B899]/30 bg-[#1A221E]/70 px-4 py-2 font-work-sans text-xs font-bold uppercase tracking-[0.2em] text-[#A3B899]">Website concept · Midnight Forest</p>
            <h1 className="font-manrope text-5xl font-bold leading-[1.05] sm:text-7xl lg:text-8xl">Landscape <br />care, in a <span className="text-[#E09F3E]">deeper</span> palette.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#F3F4F1]/75">A deep green visual direction for the landscape services offered by {data.companyName}.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="inline-block bg-[#A3B899] px-7 py-4 font-bold text-[#111613] transition-colors hover:bg-[#E09F3E]" href="#services">Explore services</a>
              <a className="inline-block border border-white/35 px-7 py-4 font-semibold text-white transition-colors hover:border-[#A3B899] hover:text-[#A3B899]" href="#contact">Contact</a>
            </div>
            <p className="mt-5 text-xs text-white/70">Illustrative photography; not a company project image.</p>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#1A221E] px-5 py-14 sm:px-8 sm:py-20 lg:px-16" id="about">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <p className="font-work-sans text-xs font-bold uppercase tracking-[0.2em] text-[#E09F3E]">About</p>
            <div>
              <h2 className="font-manrope text-3xl font-semibold leading-tight text-[#A3B899] sm:text-5xl">The services, gathered in one place.</h2>
              <p className="mt-5 max-w-3xl leading-7 text-white/70">{data.about}</p>
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-16" id="services">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="font-work-sans text-xs font-bold uppercase tracking-[0.2em] text-[#E09F3E]">Services</p>
              <h2 className="mt-3 font-manrope text-4xl font-bold text-[#A3B899] sm:text-5xl">Landscape care</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {data.services.map((service, index) => (
                <article className="flex min-h-24 items-center gap-5 border border-[#A3B899]/10 bg-[#1A221E] px-6 py-5 transition-colors hover:border-[#E09F3E]/50 sm:px-8" key={service.id}>
                  <span className="font-work-sans text-xs font-bold text-[#E09F3E]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-manrope text-lg font-bold text-white/90 sm:text-xl">{service.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="bg-[#1A221E]"><DesignInspiration data={midnightData} variant="midnight" /></div>

        <section className="bg-gradient-to-b from-[#1A221E] to-[#111613] px-5 py-16 sm:px-8 sm:py-24 lg:px-16" id="contact">
          <div className="mx-auto flex max-w-5xl flex-col items-center">
            <p className="mb-4 font-work-sans text-xs font-bold uppercase tracking-[0.2em] text-[#E09F3E]">Contact</p>
            <h2 className="mb-4 text-center font-manrope text-4xl font-bold text-[#A3B899] sm:text-5xl">Get in touch.</h2>
            <p className="mb-7 max-w-lg text-center text-white/70">Contact {data.companyName} about the listed landscape services.</p>
            <div className="mb-10 flex flex-col gap-3 text-center sm:flex-row sm:gap-8">
              {data.phone && data.phoneHref && <a className="text-[#A3B899] underline underline-offset-4" href={data.phoneHref}>{data.phone}</a>}
              {data.email && data.emailHref && <a className="text-[#A3B899] underline underline-offset-4" href={data.emailHref}>{data.email}</a>}
            </div>
            <ContactForm data={data} variant="midnight" />
          </div>
        </section>
      </main>

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#1A221E] px-5 py-8 text-center text-sm text-[#F3F4F1]/55 sm:flex-row sm:px-8 sm:text-left lg:px-16">
        <p>{data.companyName} · Midnight Forest website concept</p>
        <p>Illustrative imagery is not company project photography.</p>
      </footer>
    </div>
  );
}
