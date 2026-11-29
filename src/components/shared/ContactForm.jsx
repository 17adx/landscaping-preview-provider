import { useState } from "react";

const styles = {
  modern: {
    wrapper: "border border-white/15 bg-[#27272A] text-white",
    field: "border-white/20 bg-[#18181B] text-white placeholder:text-white/50",
    button: "bg-[#3D7A47] text-white",
    note: "text-white/75",
    link: "text-[#D9F99D] underline underline-offset-4",
  },
  luxury: {
    wrapper: "border border-[#F7F6F2]/20 bg-[#2C3E35] text-[#F7F6F2]",
    field: "border-[#F7F6F2]/30 bg-transparent text-[#F7F6F2] placeholder:text-[#F7F6F2]/55",
    button: "bg-[#C27D5A] text-white",
    note: "text-[#F7F6F2]/75",
    link: "text-[#F7F6F2] underline decoration-[#C27D5A] underline-offset-4",
  },
  warm: {
    wrapper: "border border-[#5C6B54]/15 bg-white text-[#292524]",
    field: "border-[#EFE8DC] bg-[#FAF7F2] text-[#292524] placeholder:text-[#292524]/55",
    button: "bg-[#5C6B54] text-white",
    note: "text-[#292524]/75",
    link: "text-[#5C6B54] underline decoration-[#B85D3B] underline-offset-4",
  },
  midnight: {
    wrapper: "border border-[#A3B899]/20 bg-[#1A221E] text-[#F3F4F1]",
    field: "border-[#A3B899]/30 bg-[#111613] text-white placeholder:text-white/50",
    button: "bg-[#E09F3E] text-[#111613]",
    note: "text-white/75",
    link: "text-[#A3B899] underline decoration-[#E09F3E] underline-offset-4",
  },
};

export default function ContactForm({ variant = "modern", data }) {
  const [status, setStatus] = useState("");
  const theme = styles[variant] || styles.modern;
  const services = Array.isArray(data?.services) ? data.services : [];
  const phoneHref = data?.phone && data?.phoneHref ? data.phoneHref : "";
  const emailHref = data?.email && data?.emailHref ? data.emailHref : "";
  const connected = Boolean(data?.formEndpoint);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!data?.formEndpoint) return;

    const form = event.currentTarget;
    try {
      const response = await fetch(data.formEndpoint, {
        method: "POST",
        body: new FormData(form),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("Your message was submitted.");
    } catch {
      setStatus("The message could not be submitted. Please call or email instead.");
    }
  }

  return (
    <div className={`w-full max-w-lg rounded-lg p-5 sm:p-8 ${theme.wrapper}`}>
      <p className={`mb-5 text-sm leading-6 ${theme.note}`}>
        {connected
          ? "Send a message using this form."
          : "Online submissions are not connected yet. This preview form does not send messages."}
      </p>
      <form className="w-full space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm font-medium">
            <span>Name</span>
            <input
              autoComplete="name"
              className={`min-h-12 w-full rounded border border-opacity-20 p-3 outline-none ${theme.field}`}
              disabled={!connected}
              name="name"
              placeholder="Name"
              required
              type="text"
            />
          </label>
          <label className="space-y-1.5 text-sm font-medium">
            <span>Email</span>
            <input
              autoComplete="email"
              className={`min-h-12 w-full rounded border border-opacity-20 p-3 outline-none ${theme.field}`}
              disabled={!connected}
              name="email"
              placeholder="Email"
              required
              type="email"
            />
          </label>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm font-medium">
            <span>Phone</span>
            <input
              autoComplete="tel"
              className={`min-h-12 w-full rounded border border-opacity-20 p-3 outline-none ${theme.field}`}
              disabled={!connected}
              name="phone"
              placeholder="Phone"
              type="tel"
            />
          </label>
          <label className="space-y-1.5 text-sm font-medium">
            <span>Service</span>
            <select
              className={`min-h-12 w-full rounded border border-opacity-20 p-3 outline-none ${theme.field}`}
              disabled={!connected}
              name="service"
              defaultValue=""
              required
            >
              <option value="">Service needed</option>
              {services.map((service, index) => (
                <option key={service.id || `service-${index + 1}`} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="block space-y-1.5 text-sm font-medium">
          <span>Message</span>
          <textarea
            className={`min-h-28 w-full resize-y rounded border border-opacity-20 p-3 outline-none ${theme.field}`}
            disabled={!connected}
            name="message"
            placeholder="Message"
            required
            rows="4"
          />
        </label>
        <button
          className={`min-h-12 w-full px-5 py-3 font-bold transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-55 ${theme.button}`}
          disabled={!connected}
          type="submit"
        >
          {connected ? "Send message" : "Online form unavailable"}
        </button>
        <p aria-live="polite" className={`min-h-5 text-xs leading-5 ${theme.note}`}>{status}</p>
      </form>
      {(phoneHref || emailHref) && (
        <div className={`mt-5 flex flex-col gap-3 border-t border-current/15 pt-4 text-sm ${theme.note}`}>
          {phoneHref && <a className={theme.link} href={phoneHref}>{data.phone}</a>}
          {emailHref && <a className={theme.link} href={emailHref}>{data.email}</a>}
        </div>
      )}
    </div>
  );
}
