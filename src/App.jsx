import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import WebsitePreview from "./components/previews/WebsitePreview.jsx";
import { companyData, inspirationImages } from "./components/shared/data/companyData.js";

const previewData = {
  companyName: companyData.name,
  ownerName: "",
  companyLogo: null,
  providerName: companyData.name,
  heroImage: inspirationImages[1].src,
};

const concepts = [
  {
    id: "modern-hardscape",
    number: "01",
    name: "Modern Hardscape",
    category: "Lawn · Irrigation · Yard Care",
    description: "Lawn maintenance, irrigation and landscape care.",
    colors: ["#18181B", "#3D7A47", "#D9F99D"],
    image: inspirationImages[0].src,
    hero: "A modern direction for landscape care.",
  },
  {
    id: "luxury-landscape",
    number: "02",
    name: "Luxury Landscape",
    category: "Garden Care · Planting · Shrubs",
    description: "Planting beds, shrub care and garden maintenance.",
    colors: ["#2C3E35", "#C27D5A", "#EBE8E0"],
    image: inspirationImages[0].src,
    hero: "A warm direction for garden care.",
  },
  {
    id: "warm-natural",
    number: "03",
    name: "Warm Natural",
    category: "Gardening · Sod · Cleanup",
    description: "Gardening, sod installation and yard cleanup.",
    colors: ["#5C6B54", "#B85D3B", "#EFE8DC"],
    image: inspirationImages[1].src,
    hero: "A natural direction for landscape care.",
  },
  {
    id: "midnight-forest",
    number: "04",
    name: "Midnight Forest",
    category: "Irrigation · Tree Care · Yard Care",
    description: "Irrigation, tree care and yard cleanup.",
    colors: ["#111613", "#A3B899", "#E09F3E"],
    image: inspirationImages[0].src,
    hero: "A deep green direction for landscape care.",
  },
];

const cx = (...classes) => classes.filter(Boolean).join(" ");

function MiniSite({ concept, variant = "card" }) {
  const isDark = concept.id === "midnight-forest";

  return (
    <div
      className={cx(
        "relative h-full w-full overflow-hidden",
        isDark ? "bg-[#111613] text-white" : "bg-[#f5f2ea] text-white"
      )}
    >
      <img
        src={concept.image}
        alt={`${concept.name} concept preview. Illustrative image, not a company project photo.`}
        loading={variant === "card" ? "lazy" : "eager"}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className={cx(
          "absolute inset-0",
          isDark
            ? "bg-gradient-to-t from-[#09110e]/95 via-[#09110e]/35 to-black/20"
            : "bg-gradient-to-t from-[#17211c]/85 via-[#17211c]/15 to-black/15"
        )}
      />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-4 py-3 text-[7px] font-semibold uppercase tracking-[0.18em] text-white sm:px-5 sm:text-[8px]">
        <span className="max-w-[55%] truncate">{previewData.companyName}</span>
        <span className="flex shrink-0 gap-2 opacity-85 sm:gap-3">
          <i className="not-italic">Services</i>
          <i className="not-italic">Work</i>
          <i className="not-italic">Contact</i>
        </span>
      </div>
      <div className="absolute bottom-0 left-0 max-w-[88%] p-4 text-white sm:p-6">
        <div className="mb-2 text-[7px] font-bold uppercase tracking-[0.22em] opacity-85 sm:text-[8px]">
          {concept.category.split(" · ")[0]}
        </div>
        <div
          className={cx(
            "max-w-lg leading-[0.98]",
            variant === "hero"
              ? "text-4xl sm:text-6xl"
              : "text-xl sm:text-3xl",
            concept.id === "luxury-landscape"
              ? "font-serif"
              : "font-semibold tracking-[-0.035em]"
          )}
        >
          {concept.hero}
        </div>
        <div
          className="mt-3 h-1 w-12 rounded-full sm:mt-4"
          style={{ backgroundColor: concept.colors[1] }}
        />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#24382d]/10 px-5 py-7 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-[#34463b]/65 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium text-[#26382d]">
          {previewData.companyName} · Website concepts.
        </p>
        <p>Illustrative imagery is not company project photography.</p>
      </div>
    </footer>
  );
}

function PreviewShell({ concept, onClose }) {
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [concept.id]);

  const handleSectionNavigation = (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    const container = scrollRef.current;
    if (!link || !container || !container.contains(link)) return;

    const targetId = link.getAttribute("href")?.slice(1);
    const target = targetId
      ? Array.from(container.querySelectorAll("[id]")).find((element) => element.id === targetId)
      : null;
    if (!target || !container.contains(target)) return;

    event.preventDefault();
    const containerTop = container.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const stickyHeaderHeight =
      container.querySelector("[data-site-navigation]")?.getBoundingClientRect().height ?? 0;
    container.scrollTo({
      top: Math.max(0, container.scrollTop + targetTop - containerTop - stickyHeaderHeight),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.18 }}
      className="fixed inset-0 z-[100] bg-[#edf0eb]"
      role="dialog"
      aria-modal="true"
      aria-label={`${concept.name} website preview`}
    >
      <div className="relative z-10 flex h-14 items-center justify-between border-b border-black/10 bg-white px-3 shadow-sm sm:px-5">
        <button
          id="preview-close-button"
          autoFocus
          type="button"
          onClick={onClose}
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#1d2b24] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#31463b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#86a994] focus-visible:ring-offset-2 motion-reduce:transition-none"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to All Concepts</span>
        </button>

        <div className="hidden items-center gap-3 text-sm sm:flex">
          <span className="text-black/45">Website preview</span>
          <span className="h-4 w-px bg-black/15" />
          <strong>
            {concept.number} · {concept.name}
          </strong>
        </div>

        <span className="rounded-full border border-black/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black/50">
          Preview
        </span>
      </div>

      <div
        className="h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain"
        onClick={handleSectionNavigation}
        ref={scrollRef}
      >
        <WebsitePreview companyData={companyData} designId={concept.id} />
      </div>
    </motion.div>
  );
}

function ConceptCard({ concept, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(concept)}
      aria-label={`Explore ${concept.name} website concept`}
      className="group w-full overflow-hidden rounded-[1.25rem] border border-[#25382d]/10 bg-white text-left shadow-[0_8px_28px_rgba(31,49,38,0.045)] transition duration-300 hover:-translate-y-1 hover:border-[#789381]/45 hover:shadow-[0_18px_42px_rgba(31,49,38,0.11)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#789381] focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#e9e9e3]">
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none">
          <MiniSite concept={concept} />
        </div>
        <span className="absolute right-3 top-3 rounded-full border border-white/35 bg-black/25 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-md sm:right-4 sm:top-4">
          Concept {concept.number}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-5 sm:py-[1.15rem]">
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#758579] sm:text-[10px]">
            {concept.number} / WEBSITE CONCEPT
          </p>
          <h2 className="mt-1.5 text-lg font-semibold tracking-[-0.025em] text-[#1d2922] sm:text-xl">
            {concept.name}
          </h2>
          <p className="mt-1 text-xs leading-5 text-[#667168] sm:text-sm">
            {concept.description}
          </p>
        </div>

        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#25382d]/12 text-[#26382d] transition-all duration-300 group-hover:border-[#26382d] group-hover:bg-[#26382d] group-hover:text-white motion-reduce:transition-none">
          <ArrowRight size={17} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}

function CustomerPage({ onSelect }) {
  const heroImage = previewData.heroImage || concepts[1].image;

  return (
    <div className="min-h-screen bg-[#F6F5F0] font-sans text-[#1D2922]">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
        <div className="flex min-w-0 items-center gap-3">
          {previewData.companyLogo ? (
            <img
              src={previewData.companyLogo}
              alt={`${previewData.companyName} logo`}
              className="h-9 w-9 rounded-lg object-contain"
            />
          ) : (
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#26382d] text-xs font-semibold tracking-wide text-white">
              {previewData.providerName.slice(0, 1).toUpperCase()}
            </span>
          )}
          <span className="truncate text-xs font-bold uppercase tracking-[0.2em] text-[#26382d] sm:text-sm">
            {previewData.providerName}
          </span>
        </div>

        <span className="hidden shrink-0 rounded-full border border-[#26382d]/12 bg-white/65 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#657469] sm:inline-flex sm:px-3.5 sm:text-[10px]">
          Website concepts
        </span>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20">
        <section className="grid items-center gap-7 pb-10 pt-3 sm:gap-10 sm:pb-14 sm:pt-7 md:grid-cols-[1.03fr_0.97fr] lg:gap-14">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#748579] sm:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#829788]" />
              Website design presentation
            </div>

            <h1 className="max-w-xl font-serif text-[2.7rem] leading-[1.02] tracking-[-0.045em] text-[#1D2922] sm:text-6xl lg:text-[4.35rem]">
              A fresh direction for your business.
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-6 text-[#5F6C62] sm:mt-6 sm:text-base sm:leading-7">
              Four visual directions for{" "}
              <span className="font-semibold text-[#34473a]">
                {previewData.ownerName || previewData.companyName}
              </span>
              .
            </p>

            <div className="mt-7 flex items-center gap-3 text-xs font-semibold text-[#34473a] sm:mt-8 sm:text-sm">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#E7EBE4]">
                <ArrowRight size={15} aria-hidden="true" />
              </span>
              Choose a concept below to explore.
            </div>
          </div>

          <div className="relative min-h-[220px] overflow-hidden rounded-[1.4rem] bg-[#dce2d9] shadow-[0_18px_45px_rgba(31,49,38,0.12)] sm:min-h-[310px] md:min-h-[350px]">
            <img
              src={heroImage}
              alt="Illustrative lawn photograph; not a company project image."
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#14241b]/55 via-transparent to-black/5" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-white sm:p-6">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75">
                  Made for your next chapter
                </p>
                <p className="mt-1.5 max-w-xs text-lg font-medium leading-tight sm:text-2xl">
                  Your business. A new perspective.
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-white/35 bg-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.13em] text-white backdrop-blur-md">
                4 concepts
              </span>
            </div>
          </div>
        </section>

        <section aria-labelledby="concept-gallery-title" className="pt-2">
          <div className="mb-5 flex items-end justify-between gap-4 border-b border-[#26382d]/12 pb-4 sm:mb-6 sm:pb-5">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#829084] sm:text-[10px]">
                Find your direction
              </p>
              <h2
                id="concept-gallery-title"
                className="mt-1.5 font-serif text-2xl tracking-[-0.025em] text-[#203329] sm:text-3xl"
              >
                Explore the concepts
              </h2>
            </div>
            <span className="pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A958B] sm:text-xs">
              01 — 04
            </span>
          </div>

          <p className="mb-4 text-xs leading-5 text-[#657469]">
            Gallery and banner photos are illustrative, not photographs of company projects.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6">
            {concepts.map((concept) => (
              <ConceptCard
                key={concept.id}
                concept={concept}
                onSelect={onSelect}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const initialPreview = params.get("preview");
    return concepts.find((concept) => concept.id === initialPreview) || null;
  });

  useEffect(() => {
    document.title = `Website Concepts · ${previewData.companyName}`;

    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = "noindex, nofollow, noarchive";

    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const previewId = params.get("preview");
      setSelected(
        concepts.find((concept) => concept.id === previewId) || null
      );
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openPreview = useCallback((concept) => {
    const params = new URLSearchParams(window.location.search);
    params.set("preview", concept.id);
    const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;

    window.history.pushState({ preview: concept.id }, "", nextUrl);
    setSelected(concept);
  }, []);

  const closePreview = useCallback(() => {
    const hasPreviewParam = new URLSearchParams(window.location.search).has(
      "preview"
    );

    if (hasPreviewParam && window.history.state?.preview) {
      window.history.back();
      return;
    }

    // Handles direct visits/reloads to a URL that already contains ?preview=...
    const params = new URLSearchParams(window.location.search);
    params.delete("preview");
    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", nextUrl);
    setSelected(null);
  }, []);


  return (
    <>
      <CustomerPage onSelect={openPreview} />

      <AnimatePresence>
        {selected && (
          <PreviewShell
            key={selected.id}
            concept={selected}
            onClose={closePreview}
          />
        )}
      </AnimatePresence>
    </>
  );
}
