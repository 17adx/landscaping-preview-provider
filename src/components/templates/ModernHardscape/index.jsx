import ContactForm from "../../shared/ContactForm.jsx";
import DesignInspiration from "../../shared/DesignInspiration.jsx";
import { getCompanyTemplateImages } from "../../../data/companyImages.js";

export default function ModernHardscapeTemplate({ data }) {
  const templateImages = getCompanyTemplateImages(data, "modern-hardscape");
  const modernData = { ...data, ...templateImages };

  return (
    <div className="min-h-full bg-[#FAFAFA] font-inter text-[#27272A] selection:bg-[#D9F99D] selection:text-[#18181B]">
      <header data-site-navigation className="sticky top-0 z-50 border-b border-[#E4E4E7] bg-[#FAFAFA]/95 px-5 py-4 backdrop-blur sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a className="font-syne text-lg font-bold tracking-tight text-[#18181B]" href="#home">
            {data.companyName}
          </a>
          <nav aria-label="Modern Hardscape sections" className="-mx-2 flex gap-5 overflow-x-auto px-2 pb-1 text-sm font-medium sm:mx-0 sm:pb-0">
            <a className="shrink-0 transition-colors hover:text-[#3D7A47]" href="#about">About</a>
            <a className="shrink-0 transition-colors hover:text-[#3D7A47]" href="#services">Services</a>
            <a className="shrink-0 transition-colors hover:text-[#3D7A47]" href="#projects">Inspiration</a>
            <a className="shrink-0 transition-colors hover:text-[#3D7A47]" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-12 lg:py-24" id="home">
          <div className="space-y-6">
            <p className="font-syne text-xs font-bold uppercase tracking-[0.2em] text-[#3D7A47]">Website concept · Modern Hardscape</p>
            <h1 className="font-syne text-5xl font-bold leading-[1.05] tracking-tight text-[#18181B] sm:text-6xl lg:text-7xl">
              Structured <br /> Outdoor <span className="text-[#3D7A47]">Living.</span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-[#27272A]/80">A modern visual direction for landscape care and outdoor spaces.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a className="rounded bg-[#18181B] px-6 py-4 font-medium text-white transition-colors hover:bg-[#27272A]" href="#contact">Get in touch</a>
              <a className="rounded bg-[#E4E4E7] px-6 py-4 font-medium text-[#18181B] transition-colors hover:bg-[#d4d4d8]" href="#projects">View inspiration</a>
            </div>
          </div>
          <div className="relative h-[300px] overflow-hidden rounded-xl bg-[#E4E4E7] shadow-xl sm:h-[420px] lg:h-[500px]">
            <img alt={templateImages.heroImageRecord?.alt ?? "Illustrative landscape design; not a confirmed company project."} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" fetchPriority="high" src={modernData.heroImage} />
            <div className="absolute bottom-4 left-4 rounded-lg bg-white/90 p-4 shadow-lg backdrop-blur sm:bottom-6 sm:left-6">
              <p className="font-bold text-[#18181B]">Landscape care</p>
              <p className="text-sm text-[#27272A]">A website design concept</p>
            </div>
          </div>
        </section>

        <section className="bg-[#E4E4E7]/30 py-16 sm:py-24" id="about">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <p className="mb-3 font-syne text-xs font-bold uppercase tracking-[0.2em] text-[#3D7A47]">About</p>
            <h2 className="mb-6 font-syne text-3xl font-bold text-[#18181B] sm:text-4xl">A clear view of available services.</h2>
            <p className="max-w-3xl text-lg leading-relaxed text-[#27272A]/75">{data.about}</p>
          </div>
        </section>

        <section className="py-16 sm:py-24" id="services">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <h2 className="mb-10 font-syne text-3xl font-bold text-[#18181B] sm:text-4xl">Services</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.services.map((service) => (
                <article className="rounded-xl border border-[#E4E4E7] bg-white p-6 transition-shadow hover:shadow-lg sm:p-8" key={service.id}>
                  <span aria-hidden="true" className="mb-4 block text-4xl">{service.icon}</span>
                  <h3 className="font-syne text-xl font-bold text-[#18181B]">{service.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="bg-[#18181B]"><DesignInspiration data={modernData} variant="modern" /></div>

        <section className="bg-[#18181B] py-16 text-white sm:py-24" id="contact">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
            <div>
              <h2 className="mb-6 font-syne text-3xl font-bold text-[#D9F99D] sm:text-4xl">Get in touch.</h2>
              <p className="mb-8 max-w-md text-[#E4E4E7]">Contact {data.companyName} about the services listed above.</p>
              <div className="space-y-3 text-[#E4E4E7]">
                {data.phone && data.phoneHref && <a className="block font-medium underline decoration-[#3D7A47] underline-offset-4" href={data.phoneHref}>{data.phone}</a>}
                {data.email && data.emailHref && <a className="block font-medium underline decoration-[#3D7A47] underline-offset-4" href={data.emailHref}>{data.email}</a>}
              </div>
            </div>
            <ContactForm data={data} variant="modern" />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#27272A] bg-[#18181B] px-5 py-8 text-center text-sm text-[#E4E4E7]/65 sm:px-8">
        <p>{data.companyName} · Modern Hardscape website concept</p>
        <p className="mt-2">Illustrative imagery is not company project photography.</p>
      </footer>
    </div>
  );
}
