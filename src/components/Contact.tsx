import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "./styles";
import { profile } from "../constants";
import { Section } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

type FormStatus =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") setStatus({ type: "idle" });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "idle" });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setLoading(false);
      setStatus({
        type: "error",
        message: `Email service is not configured yet. Please email me directly at ${profile.email}.`,
      });
      return;
    }

    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        publicKey
      )
      .then(() => {
        setLoading(false);
        setStatus({
          type: "success",
          message: "Thank you for reaching out! I'll get back to you soon.",
        });
        setForm({ name: "", email: "", message: "" });
      })
      .catch((error: { status?: number }) => {
        setLoading(false);
        console.error("EmailJS Error:", error);

        const message =
          error.status === 422
            ? "Email template configuration error. Please contact me directly via email."
            : error.status === 400
              ? "Invalid input. Please double-check your details and try again."
              : `Could not send message right now. Please email me directly at ${profile.email}.`;

        setStatus({ type: "error", message });
      });
  };

  return (
    <Section id="contact">
      <motion.div variants={textVariant(0) as never} className="max-w-2xl">
        <p className={styles.sectionSubText}>Get In Touch</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>Contact.</h2>
        <p className="mt-3 text-sm sm:text-base text-[#a6a0c4]">
          Interested in working together or discussing a Frontend / Fullstack opportunity? Drop a message or reach out directly.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Direct Contact Details */}
        <motion.div
          variants={fadeIn("right", "tween", 0.08, 0.5) as never}
          className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-7 space-y-5"
        >
          <div>
            <h3 className="text-lg font-bold text-white">Direct Contact</h3>
            <p className="text-xs sm:text-sm text-[#a6a0c4] mt-1">
              Fastest way to reach me for roles, collaborations, or technical discussions.
            </p>
          </div>

          <div className="space-y-3.5">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 hover:bg-[#915eff]/15 border border-white/10 hover:border-[#915eff]/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#915eff]/15 text-[#c4b5fd] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-[#a6a0c4]">
                  Email
                </p>
                <p className="text-sm font-medium text-white truncate group-hover:text-[#d4c2ff]">
                  {profile.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 hover:bg-[#915eff]/15 border border-white/10 hover:border-[#915eff]/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#915eff]/15 text-[#c4b5fd] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#a6a0c4]">
                  Phone
                </p>
                <p className="text-sm font-medium text-white group-hover:text-[#d4c2ff]">
                  {profile.phone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-lg bg-[#915eff]/15 text-[#c4b5fd] flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#a6a0c4]">
                  Location
                </p>
                <p className="text-sm font-medium text-white">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-[#915eff]/20 border border-white/10 hover:border-[#915eff]/40 text-white transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-[#915eff]/20 border border-white/10 hover:border-[#915eff]/40 text-white transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          variants={fadeIn("left", "tween", 0.14, 0.5) as never}
          className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-7"
        >
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#c9c3e3] mb-2">
                  Your Name
                </span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="bg-[#0b0914]/80 border border-white/10 focus:border-[#915eff] py-3 px-4 placeholder:text-[#6f6891] text-white text-sm rounded-xl outline-none transition-colors"
                  required
                />
              </label>

              <label className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#c9c3e3] mb-2">
                  Your Email
                </span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="bg-[#0b0914]/80 border border-white/10 focus:border-[#915eff] py-3 px-4 placeholder:text-[#6f6891] text-white text-sm rounded-xl outline-none transition-colors"
                  required
                />
              </label>
            </div>

            <label className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#c9c3e3] mb-2">
                Message
              </span>
              <textarea
                rows={5}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or how I can help..."
                className="bg-[#0b0914]/80 border border-white/10 focus:border-[#915eff] py-3 px-4 placeholder:text-[#6f6891] text-white text-sm rounded-xl outline-none resize-none transition-colors"
                required
              />
            </label>

            {status.type !== "idle" && (
              <div
                role="status"
                className={`text-xs sm:text-sm px-4 py-3 rounded-xl border ${
                  status.type === "success"
                    ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-200"
                    : "bg-rose-500/15 border-rose-500/35 text-rose-200"
                }`}
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-[#915eff] hover:bg-[#7f47ff] disabled:opacity-60 py-3 px-7 rounded-xl w-fit text-white font-semibold text-sm shadow-lg shadow-[#915eff]/25 transition-all duration-200 cursor-pointer"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
};

export default Contact;
