import ContactForm from "../../shared/ContactForm.jsx";
import DesignInspiration from "../../shared/DesignInspiration.jsx";
import { getCompanyTemplateImages } from "../../../data/companyImages.js";

export default function LuxuryLandscapeTemplate({ data }) {
  const templateImages = getCompanyTemplateImages(data, "luxury-landscape");
  const luxuryData = { ...data, ...templateImages };

  return (
    <div className="min-h-full bg-[#F7F6F2] font-jakarta text-[#2C3E35] selection:bg-[#C27D5A] selection:text-white">
      <header data-site-navigation className="sticky top-0 z-50 border-b border-[#2C3E35]/10 bg-[#F7F6F2]/95 px-5 py-4 backdrop-blur sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 lg:flex-row lg:justify-between">
          <h1 className="text-center font-fraunces text-xl italic lg:text-left lg:text-2xl">{data.companyName}</h1>
          <nav aria-label="Luxury Landscape sections" className="flex max-w-full gap-5 overflow-x-auto text-xs uppercase tracking-[0.12em] sm:gap-7 sm:text-sm">
            <a className="shrink-0 transition-colors hover:text-[#C27D5A]" href="#about">About</a>
            <a className="shrink-0 transition-colors hover:text-[#C27D5A]" href="#services">Services</a>
            <a className="shrink-0 transition-colors hover:text-[#C27D5A]" href="#projects">Inspiration</a>
            <a className="shrink-0 transition-colors hover:text-[#C27D5A]" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto flex max-w-[90rem] flex-col items-center px-5 pb-12 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-16" id="home">
          <div className="mb-10 mt-4 max-w-5xl text-center sm:mb-16 sm:mt-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#C27D5A]">Website concept · Luxury Landscape</p>
            <h2 className="font-fraunces text-5xl font-light leading-[1.1] text-[#2C3E35] sm:text-7xl lg:text-8xl">
              Landscape <br /><span className="italic text-[#C27D5A]">care</span>, with room to breathe.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#1E2421]/70">An editorial visual direction for the landscape services offered by {data.companyName}.</p>
          </div>
          <div className="relative h-[360px] w-full overflow-hidden rounded-sm bg-[#EBE8E0] sm:h-[480px] lg:h-[60vh]">
            <img alt={templateImages.heroImageRecord?.alt ?? "Illustrative landscape design; not a confirmed company project."} className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]" fetchPriority="high" src={luxuryData.heroImage} />
            <span className="absolute bottom-4 left-4 rounded bg-[#F7F6F2]/90 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#2C3E35]">Design inspiration</span>
          </div>
        </section>

        <section className="bg-[#EBE8E0] px-5 py-16 sm:px-8 sm:py-24 lg:px-16" id="about">
          <div className="mx-auto max-w-4xl space-y-7 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C27D5A]">About</p>
            <h3 className="font-fraunces text-4xl text-[#2C3E35] sm:text-5xl">A thoughtful presentation.</h3>
            <p className="text-lg font-light leading-loose text-[#1E2421]/80">{data.about}</p>
          </div>
        </section>

        <section className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-16" id="services">
          <h3 className="mb-10 border-b border-[#2C3E35]/20 pb-6 font-fraunces text-4xl text-[#2C3E35] sm:mb-14 sm:pb-8 sm:text-5xl">Services</h3>
          <div className="grid gap-x-16 gap-y-8 sm:grid-cols-2 sm:gap-y-12">
            {data.services.map((service, index) => (
              <article className="flex flex-col border-b border-[#2C3E35]/10 pb-7 sm:pb-8" key={service.id}>
                <span className="mb-2 font-fraunces text-xl text-[#C27D5A]">{String(index + 1).padStart(2, "0")}</span>
                <h4 className="font-fraunces text-2xl text-[#2C3E35] sm:text-3xl">{service.name}</h4>
              </article>
            ))}
          </div>
        </section>

        <div className="bg-[#2C3E35]"><DesignInspiration data={luxuryData} variant="luxury" /></div>

        <section className="bg-[#2C3E35] px-5 py-16 text-[#F7F6F2] sm:px-8 sm:py-24 lg:px-16" id="contact">
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C27D5A]">Contact</p>
            <h3 className="mb-6 font-fraunces text-4xl italic sm:text-5xl">Begin a conversation.</h3>
            <p className="mb-8 max-w-xl font-light leading-relaxed text-[#F7F6F2]/75">Reach {data.companyName} directly by phone or email.</p>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:gap-8">
              {data.phone && data.phoneHref && <a className="underline decoration-[#C27D5A] underline-offset-4" href={data.phoneHref}>{data.phone}</a>}
              {data.email && data.emailHref && <a className="underline decoration-[#C27D5A] underline-offset-4" href={data.emailHref}>{data.email}</a>}
            </div>
            <ContactForm data={data} variant="luxury" />
          </div>
        </section>
      </main>

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#F7F6F2]/10 bg-[#2C3E35] px-5 py-10 text-center text-xs uppercase tracking-widest text-[#F7F6F2]/60 sm:flex-row sm:px-8 sm:text-left lg:px-16">
        <p>{data.companyName}</p>
        <p>Luxury Landscape website concept · Illustrative imagery only</p>
      </footer>
    </div>
  );
}
