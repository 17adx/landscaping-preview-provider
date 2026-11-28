const layouts = {
  modern: "grid gap-4 md:grid-cols-2",
  luxury: "grid gap-5 md:grid-cols-12",
  warm: "grid gap-4 sm:grid-cols-2",
  midnight: "grid gap-3 sm:grid-cols-2",
};

const imageStyles = {
  modern: "aspect-[4/3] rounded-2xl",
  luxury: "aspect-[4/3] rounded-sm md:aspect-[5/4]",
  warm: "aspect-[4/3] rounded-[2rem]",
  midnight: "aspect-[4/3] rounded-xl",
};

const textStyles = {
  modern: "text-white",
  luxury: "text-[#F7F6F2]",
  warm: "text-white",
  midnight: "text-white",
};

export default function DesignInspiration({ variant = "modern", data }) {
  const layout = layouts[variant] || layouts.modern;
  const imageStyle = imageStyles[variant] || imageStyles.modern;
  const textStyle = textStyles[variant] || textStyles.modern;

  return (
    <section
      aria-labelledby={`${variant}-inspiration-title`}
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"
      id="projects"
    >
      <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className={`text-xs font-bold uppercase tracking-[0.2em] opacity-65 ${textStyle}`}>
            Visual direction
          </p>
          <h2
            className={`mt-2 text-3xl font-semibold tracking-tight sm:text-4xl ${textStyle}`}
            id={`${variant}-inspiration-title`}
          >
            Design Inspiration
          </h2>
        </div>
        <p className={`max-w-xl text-sm leading-6 opacity-75 ${textStyle}`}>
          Illustrative photography only. These images are not photographs of work completed by {data.companyName}.
        </p>
      </div>
      <div className={layout}>
        {data.inspirationImages.map((image, index) => (
          <figure
            className={variant === "luxury" ? (index === 0 ? "md:col-span-7" : "md:col-span-5") : ""}
            key={image.id}
          >
            <div className={`overflow-hidden ${imageStyle}`}>
              <img
                alt={image.alt}
                className="h-full w-full object-cover"
                decoding="async"
                loading="lazy"
                src={image.src}
              />
            </div>
            <figcaption className={`mt-3 text-xs font-semibold uppercase tracking-[0.14em] opacity-65 ${textStyle}`}>
              {image.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
