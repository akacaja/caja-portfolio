"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Mail, MessageCircle, XIcon } from "lucide-react";
import { SITE } from "@/lib/site";

const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  locale: "pt" | "en";
}

const links = (locale: string) => [
  {
    label: locale === "pt" ? "Me envie um e-mail" : "Send me an email",
    href: `mailto:${SITE.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: locale === "pt" ? "Me mande um zap" : "WhatsApp me",
    href: SITE.whatsapp,
    icon: MessageCircle,
    external: true,
  },
  {
    label: "LinkedIn",
    href: SITE.linkedin,
    icon: LinkedinIcon,
    external: true,
  },
  {
    label: "Twitter / X",
    href: SITE.x,
    icon: XIcon,
    external: true,
  },
];

export function ContactModal({ open, onClose, locale }: ContactModalProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[90] bg-black/[0.88] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          <motion.div
            key="modal"
            className="contact-modal"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] as const }}
          >
            <button
              className="contact-modal-close"
              onClick={onClose}
              aria-label={locale === "pt" ? "Fechar" : "Close"}
            >
              <X size={16} />
            </button>

            <h2 className="contact-modal-title">
              {locale === "pt" ? "Contato" : "Contact"}
            </h2>

            <div className="contact-modal-links">
              {links(locale).map(({ label, href, icon: Icon, external }) => (
                <a
                  key={href}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="contact-modal-link"
                  onClick={onClose}
                >
                  <span className="contact-modal-link-icon">
                    <Icon size={20} />
                  </span>
                  <span className="contact-modal-link-label">{label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
