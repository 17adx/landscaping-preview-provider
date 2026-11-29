import ContactForm from "../../shared/ContactForm.jsx";
import DesignInspiration from "../../shared/DesignInspiration.jsx";
import { getCompanyTemplateImages } from "../../../data/companyImages.js";

export default function WarmNaturalTemplate({ data }) {
  const templateImages = getCompanyTemplateImages(data, "warm-natural");
  const warmData = { ...data, ...templateImages };

  return (
    <div className="min-h-full bg-[#FAF7F2] font-dm-sans text-[#292524] selection:bg-[#B85D3B] selection:text-white">
      <header data-site-navigation className="sticky top-0 z-50 border-b border-[#5C6B54]/10 bg-[#FAF7F2]/95 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a className="font-outfit text-xl font-semibold text-[#5C6B54] sm:text-2xl" href="#home">{data.companyName}</a>
          <nav aria-label="Warm Natural sections" className="-mx-2 flex gap-5 overflow-x-auto px-2 pb-1 text-sm font-medium text-[#5C6B54] sm:mx-0 sm:pb-0">
            <a className="shrink-0 transition-colors hover:text-[#B85D3B]" href="#about">About</a>
            <a className="shrink-0 transition-colors hover:text-[#B85D3B]" href="#services">Services</a>
            <a className="shrink-0 transition-colors hover:text-[#B85D3B]" href="#projects">Inspiration</a>
            <a className="shrink-0 transition-colors hover:text-[#B85D3B]" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12 lg:px-10" id="home">
          <div className="relative flex flex-col items-center gap-10 overflow-hidden rounded-[2rem] bg-[#EFE8DC] p-6 sm:rounded-[2.5rem] sm:p-10 lg:flex-row lg:p-16">
            <div className="relative z-10 lg:w-1/2">
              <p className="mb-5 font-outfit text-xs font-bold uppercase tracking-[0.22em] text-[#B85D3B]">Website concept · Warm Natural</p>
              <h1 className="mb-6 font-outfit text-5xl font-medium leading-[1.08] text-[#5C6B54] sm:text-6xl lg:text-7xl">Cultivate <br /><span className="text-[#B85D3B]">Nature.</span></h1>
              <p className="mb-8 max-w-md text-lg leading-relaxed text-[#292524]/80">Thoughtful care for outdoor spaces, from lawns and planting beds to irrigation and yard upkeep.</p>
              <a className="inline-block rounded-full bg-[#B85D3B] px-8 py-4 font-medium text-white shadow-lg shadow-[#B85D3B]/20 transition-colors hover:bg-[#9d4d30]" href="#contact">Get in touch</a>
            </div>
            <div className="relative h-[300px] w-full overflow-hidden rounded-[1.5rem] sm:h-[400px] sm:rounded-[2rem] lg:h-[440px] lg:w-1/2">
              <img
                alt={templateImages.heroImageRecord?.alt || "Illustrative garden design; not a confirmed company project."}
                className="absolute inset-0 h-full w-full object-cover"
                fetchPriority="high"
                src={warmData.heroImage}
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-[#FAF7F2]/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#5C6B54]">Design inspiration</span>
            </div>
            <div aria-hidden="true" className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#5C6B54]/10 blur-3xl" />
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:px-10" id="about">
          <p className="font-outfit text-xs font-bold uppercase tracking-[0.2em] text-[#B85D3B]">About</p>
          <div>
            <h2 className="max-w-2xl font-outfit text-3xl font-medium leading-tight text-[#5C6B54] sm:text-5xl">A simple guide to the services offered.</h2>
            <p className="mt-5 max-w-3xl leading-7 text-[#5C6B54]/85">{data.about}</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10" id="services">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="font-outfit text-xs font-bold uppercase tracking-[0.2em] text-[#B85D3B]">Services</p>
            <h2 className="mt-3 font-outfit text-4xl font-medium text-[#5C6B54] sm:text-5xl">Outdoor care, clearly listed.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.services.map((service, index) => (
              <article className="rounded-3xl border border-[#EFE8DC] bg-white p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:p-8" key={service.id}>
                <span className="font-outfit text-xs font-bold uppercase tracking-[0.16em] text-[#B85D3B]">Service {String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-outfit text-xl font-medium text-[#5C6B54]">{service.name}</h3>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-10 rounded-t-[3rem] bg-[#EFE8DC]"><DesignInspiration data={warmData} variant="warm" /></div>

        <section className="bg-[#EFE8DC]/70 px-5 py-16 sm:px-8 sm:py-24 lg:px-10" id="contact">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="font-outfit text-xs font-bold uppercase tracking-[0.2em] text-[#B85D3B]">Contact</p>
              <h2 className="mt-3 max-w-xl font-outfit text-4xl font-medium leading-tight text-[#5C6B54] sm:text-5xl">Let’s talk about your outdoor space.</h2>
              <p className="mt-5 max-w-lg leading-7 text-[#5C6B54]/85">Contact {data.companyName} directly by phone or email.</p>
              <div className="mt-6 flex flex-col gap-3 text-[#5C6B54]">
                {data.phone && data.phoneHref && <a className="w-fit underline underline-offset-4" href={data.phoneHref}>{data.phone}</a>}
                {data.email && data.emailHref && <a className="w-fit underline underline-offset-4" href={data.emailHref}>{data.email}</a>}
              </div>
            </div>
            <ContactForm data={data} variant="warm" />
          </div>
        </section>
      </main>

      <footer className="px-5 py-7 text-center text-sm text-[#5C6B54]/70 sm:px-8">
        <p>{data.companyName} · Warm Natural website concept</p>
        <p className="mt-2">Illustrative imagery is not company project photography.</p>
      </footer>
    </div>
  );
}
