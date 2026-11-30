import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import WebsitePreview from "./components/previews/WebsitePreview.jsx";
import { getCompanyById } from "./data/companyRegistry.js";
import { getGenericConceptImages } from "./data/genericPresentation.js";
import { Analytics } from '@vercel/analytics/react';

const conceptDefinitions = [
  {
    id: "modern-hardscape",
    number: "01",
    name: "Modern Hardscape",
    category: "Modern & Structured",
    description: "A contemporary, geometric direction with clean lines and a minimal, structured feel.",
    colors: ["#18181B", "#3D7A47", "#D9F99D"],
    hero: "Clean lines. Clear structure.",
  },
  {
    id: "luxury-landscape",
    number: "02",
    name: "Luxury Landscape",
    category: "Refined & Elegant",
    description: "A sophisticated, editorial direction with an elegant and considered visual style.",
    colors: ["#2C3E35", "#C27D5A", "#EBE8E0"],
    hero: "Refined forms. Considered detail.",
  },
  {
    id: "warm-natural",
    number: "03",
    name: "Warm Natural",
    category: "Warm & Organic",
    description: "An earthy, welcoming direction shaped by warm tones and natural forms.",
    colors: ["#5C6B54", "#B85D3B", "#EFE8DC"],
    hero: "Natural forms. A warmer welcome.",
  },
  {
    id: "midnight-forest",
    number: "04",
    name: "Midnight Forest",
    category: "Dark & Atmospheric",
    description: "A dramatic, immersive direction with a dark, contemporary atmosphere.",
    colors: ["#111613", "#A3B899", "#E09F3E"],
    hero: "A darker mood. A modern point of view.",
  },
];

const cx = (...classes) => classes.filter(Boolean).join(" ");
const isKnownPreview = (previewId) => conceptDefinitions.some((concept) => concept.id === previewId);

function removePreviewFromCurrentUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("preview");
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, "", nextUrl);
}

function removeCompanyIdFromCurrentUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete("companyId");
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState(window.history.state, "", nextUrl);
}

function getConceptsForCompany(company) {
  return conceptDefinitions.map((concept) => ({
    ...concept,
    image: company
      ? company.inspirationImages.find(
          (image) => image.id === company.templateImageIds?.[concept.id]?.hero
        )?.src || null
      : getGenericConceptImages(concept.id)?.hero || null,
  }));
}

function getPresentationData(company) {
  return {
    companyName: company?.companyName || "",
    providerName: company?.companyName || "Concept Gallery",
    companyLogo: company?.companyLogo || null,
    heroImage: company?.galleryHeroImage || company?.heroImage || null,
  };
}

function MiniSite({ concept, companyName, variant = "card" }) {
  const isDark = concept.id === "midnight-forest";

  return (
    <div
      className={cx(
        "relative h-full w-full overflow-hidden",
        isDark ? "bg-[#111613] text-white" : "bg-[#f5f2ea] text-white"
      )}
    >
      {concept.image && (
        <img
          src={concept.image}
          alt={`${concept.name} concept preview. Illustrative image, not a company project photo.`}
          loading={variant === "card" ? "lazy" : "eager"}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        className={cx(
          "absolute inset-0",
          isDark
            ? "bg-gradient-to-t from-[#09110e]/95 via-[#09110e]/35 to-black/20"
            : "bg-gradient-to-t from-[#17211c]/85 via-[#17211c]/15 to-black/15"
        )}
      />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-4 py-3 text-[7px] font-semibold uppercase tracking-[0.18em] text-white sm:px-5 sm:text-[8px]">
        <span className="max-w-[55%] truncate">{companyName || "Website concept"}</span>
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

function Footer({ companyName }) {
  return (
    <footer className="border-t border-[#24382d]/10 px-5 py-7 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs text-[#34463b]/65 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium text-[#26382d]">
          {companyName ? `${companyName} · Website concepts.` : "Generic landscaping website concepts."}
        </p>
        <p>Illustrative imagery is not company project photography.</p>
      </div>
    </footer>
  );
}

function PreviewShell({ concept, companyId, onClose }) {
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      const focusableElements = dialog?.querySelectorAll(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
      );
      if (!dialog || !focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === firstElement || !dialog.contains(activeElement))) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (activeElement === lastElement || !dialog.contains(activeElement))) {
        event.preventDefault();
        firstElement.focus();
      }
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
      ref={dialogRef}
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
        <WebsitePreview companyId={companyId} designId={concept.id} />
      </div>
    </motion.div>
  );
}

function ConceptCard({ concept, companyName, onSelect }) {
  return (
    <button
      type="button"
      onClick={(event) => onSelect(concept, event.currentTarget)}
      aria-label={`Explore ${concept.name} website concept`}
      className="group w-full overflow-hidden rounded-[1.25rem] border border-[#25382d]/10 bg-white text-left shadow-[0_8px_28px_rgba(31,49,38,0.045)] transition duration-300 hover:-translate-y-1 hover:border-[#789381]/45 hover:shadow-[0_18px_42px_rgba(31,49,38,0.11)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#789381] focus-visible:ring-offset-4 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#e9e9e3]">
        <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none">
          <MiniSite companyName={companyName} concept={concept} />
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

function CustomerPage({ company, companyId, hasCompanyParameter, concepts, onSelect, previewData, invalidCompanyId, onDismissInvalidCompany, invalidPreviewId, onDismissInvalidPreview }) {
  if (hasCompanyParameter && !company) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#F6F5F0] px-5 text-[#1D2922]">
        <p role="alert" className="max-w-xl text-center text-lg font-medium">
          No company data is registered for “{companyId || "(missing company ID)"}”.
        </p>
      </main>
    );
  }

  const heroImage = previewData.heroImage || concepts[1]?.image;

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
              {previewData.companyName
                ? `A fresh direction for ${previewData.companyName}.`
                : "Four visual directions for your landscaping website."}
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-6 text-[#5F6C62] sm:mt-6 sm:text-base sm:leading-7">
              {previewData.companyName
                ? `Explore four distinct design concepts created for ${previewData.companyName}.`
                : "Explore four distinct design concepts, each with its own visual identity and approach to presenting a landscaping business."}
            </p>

            <div className="mt-7 flex items-center gap-3 text-xs font-semibold text-[#34473a] sm:mt-8 sm:text-sm">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#E7EBE4]">
                <ArrowRight size={15} aria-hidden="true" />
              </span>
              Choose a concept below to explore.
            </div>
          </div>

          <div className="relative min-h-[220px] overflow-hidden rounded-[1.4rem] bg-[#dce2d9] shadow-[0_18px_45px_rgba(31,49,38,0.12)] sm:min-h-[310px] md:min-h-[350px]">
            {heroImage && (
              <img
                src={heroImage}
                alt="Illustrative landscape image; not a company project photo."
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#14241b]/55 via-transparent to-black/5" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-white sm:p-6">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75">
                  {previewData.companyName ? "Made for your next chapter" : "Illustrative design concepts"}
                </p>
                <p className="mt-1.5 max-w-xs text-lg font-medium leading-tight sm:text-2xl">
                  {previewData.companyName ? "Your business. A new perspective." : "Design directions for a landscaping website."}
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
          {invalidCompanyId !== null && (
            <div
              className="mb-5 flex flex-col gap-3 rounded-xl border border-[#C27D5A]/35 bg-white px-4 py-3 text-sm text-[#34473a] shadow-sm sm:flex-row sm:items-center sm:justify-between"
              role="alert"
            >
              <div>
                <p className="font-semibold">Company Not Found</p>
                <p>We couldn't find the requested company profile. You can still explore our four design concepts below.</p>
              </div>
              <button
                className="w-fit shrink-0 rounded-full px-3 py-2 font-semibold text-[#34473a] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#789381]"
                onClick={onDismissInvalidCompany}
                type="button"
              >
                Dismiss
              </button>
            </div>
          )}
          {invalidPreviewId !== null && (
            <div
              className="mb-5 flex flex-col gap-3 rounded-xl border border-[#C27D5A]/35 bg-white px-4 py-3 text-sm text-[#34473a] shadow-sm sm:flex-row sm:items-center sm:justify-between"
              role="alert"
            >
              <p>
                The requested design preview{invalidPreviewId ? ` “${invalidPreviewId}”` : ""} could not be found. Choose one of the four concepts below to continue.
              </p>
              <button
                className="w-fit shrink-0 rounded-full px-3 py-2 font-semibold text-[#34473a] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#789381]"
                onClick={onDismissInvalidPreview}
                type="button"
              >
                Dismiss
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-6">
            {concepts.map((concept) => (
              <ConceptCard
                key={concept.id}
                companyName={previewData.companyName}
                concept={concept}
                onSelect={onSelect}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer companyName={previewData.companyName} />
    </div>
  );
}

export default function App() {
  const previewTriggerRef = useRef(null);
  const dismissedInvalidCompanyIdsRef = useRef(new Set());
  const initialParams = new URLSearchParams(window.location.search);
  const initialPreview = initialParams.get("preview");
  const initialPreviewIsValid = initialPreview !== null && isKnownPreview(initialPreview);
  const initialCompanyId = initialParams.get("companyId");
  const initialCompany = initialParams.has("companyId") ? getCompanyById(initialCompanyId) : null;
  const initialInvalidCompanyId = initialParams.has("companyId") && !initialCompany ? initialCompanyId : null;
  const [hasCompanyParameter, setHasCompanyParameter] = useState(() => Boolean(initialCompany));
  const [companyId, setCompanyId] = useState(() => initialCompany ? initialCompanyId : null);
  const [selectedId, setSelectedId] = useState(() => initialPreviewIsValid ? initialPreview : null);
  const [invalidCompanyId, setInvalidCompanyId] = useState(() => initialInvalidCompanyId);
  const [invalidPreviewId, setInvalidPreviewId] = useState(() =>
    initialPreview !== null && !initialPreviewIsValid ? initialPreview : null
  );
  const company = getCompanyById(companyId);
  const concepts = getConceptsForCompany(company);
  const previewData = getPresentationData(company);
  const selected = conceptDefinitions.find((concept) => concept.id === selectedId) || null;

  useEffect(() => {
    document.title = previewData.companyName
      ? `Website Concepts · ${previewData.companyName}`
      : "Landscaping Website Design Concepts";

    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = "noindex, nofollow, noarchive";
  }, [previewData.companyName]);

  useEffect(() => {
    if (invalidPreviewId === null) return;
    const requestedPreview = new URLSearchParams(window.location.search).get("preview");
    if (requestedPreview === invalidPreviewId && !isKnownPreview(requestedPreview)) {
      removePreviewFromCurrentUrl();
    }
  }, [invalidPreviewId]);

  useEffect(() => {
    if (invalidCompanyId === null) return;
    const params = new URLSearchParams(window.location.search);
    const requestedCompanyId = params.get("companyId");
    if (params.has("companyId") && !getCompanyById(requestedCompanyId)) {
      removeCompanyIdFromCurrentUrl();
    }
  }, [invalidCompanyId]);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const requestedPreview = params.get("preview");
      const validPreview = requestedPreview !== null && isKnownPreview(requestedPreview);
      const requestedCompanyId = params.get("companyId");
      const requestedCompany = params.has("companyId") ? getCompanyById(requestedCompanyId) : null;
      const hasInvalidCompany = params.has("companyId") && !requestedCompany;
      if (hasInvalidCompany) removeCompanyIdFromCurrentUrl();
      setHasCompanyParameter(Boolean(requestedCompany));
      setCompanyId(requestedCompany ? requestedCompanyId : null);
      if (hasInvalidCompany) {
        setInvalidCompanyId(
          dismissedInvalidCompanyIdsRef.current.has(requestedCompanyId) ? null : requestedCompanyId
        );
      } else if (requestedCompany) {
        setInvalidCompanyId(null);
      }
      setSelectedId(validPreview ? requestedPreview : null);
      setInvalidPreviewId(requestedPreview !== null && !validPreview ? requestedPreview : null);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openPreview = useCallback((concept, trigger) => {
    previewTriggerRef.current = trigger;
    setInvalidPreviewId(null);
    const params = new URLSearchParams(window.location.search);
    params.set("preview", concept.id);
    const nextUrl = `${window.location.pathname}?${params.toString()}${window.location.hash}`;

    window.history.pushState({ preview: concept.id, companyId }, "", nextUrl);
    setSelectedId(concept.id);
  }, [companyId]);

  const dismissInvalidPreview = useCallback(() => setInvalidPreviewId(null), []);
  const dismissInvalidCompany = useCallback(() => {
    if (invalidCompanyId !== null) {
      dismissedInvalidCompanyIdsRef.current.add(invalidCompanyId);
    }
    setInvalidCompanyId(null);
  }, [invalidCompanyId]);

  const restorePreviewFocus = useCallback(() => {
    if (new URLSearchParams(window.location.search).has("preview")) return;

    const trigger = previewTriggerRef.current;
    if (trigger?.isConnected) trigger.focus();
    previewTriggerRef.current = null;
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
    setSelectedId(null);
  }, []);


  return (
    <>
      <CustomerPage
        company={company}
        companyId={companyId}
        hasCompanyParameter={hasCompanyParameter}
        invalidCompanyId={invalidCompanyId}
        onDismissInvalidCompany={dismissInvalidCompany}
        invalidPreviewId={invalidPreviewId}
        onDismissInvalidPreview={dismissInvalidPreview}
        concepts={concepts}
        onSelect={openPreview}
        previewData={previewData}
      />

      <AnimatePresence onExitComplete={restorePreviewFocus}>
        {selected && (
          <PreviewShell
            key={selected.id}
            concept={selected}
            companyId={companyId}
            onClose={closePreview}
          />
        )}
      </AnimatePresence>
    
      <Analytics />
    </>
  );
}
