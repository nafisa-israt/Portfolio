import {
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa";
import { site } from "@/data/site";

export default function Contact() {
  const items = [
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
    },
    site.phone && {
      icon: <FaPhoneAlt />,
      label: "Phone",
      value: site.phone,
      href: `tel:${site.phone}`,
    },
    site.whatsapp && {
      icon: <FaWhatsapp />,
      label: "WhatsApp",
      value: site.whatsapp,
    },
    site.socials.linkedin && {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      value: "nafisa-israt",
      href: site.socials.linkedin,
      external: true,
    },
    site.socials.facebook && {
      icon: <FaFacebook />,
      label: "Facebook",
      value: "Nafisa Anjum Israt",
      href: site.socials.facebook,
      external: true,
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="py-20">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-plum">Contact Me</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-orchid to-gold mx-auto mt-3 rounded-full" />
        <p className="mt-6 text-ink/80">
          Have a project or an opportunity in mind? I&apos;d love to hear from
          you.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {items.map((i) => {
            const Tag = i.href ? "a" : "div";
            const linkProps = i.href
              ? {
                  href: i.href,
                  ...(i.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {}),
                }
              : {};
            return (
              <Tag
                key={i.label}
                {...linkProps}
                className="flex items-center gap-4 bg-white border border-blush rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-rose transition text-left"
              >
                <span className="text-2xl text-orchid">{i.icon}</span>
                <span>
                  <span className="block text-sm text-ink/60">{i.label}</span>
                  <span className="block font-semibold text-plum break-all">
                    {i.value}
                  </span>
                </span>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}