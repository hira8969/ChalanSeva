import { Link } from "react-router-dom";
import { Mail, Phone, MessageCircle, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import { NAV_LINKS, LEGAL_LINKS, WHATSAPP_MESSAGES } from "../lib/site";
import { useConfig, buildWhatsAppLink } from "../lib/config";

const SERVICE_LINKS = [
  "Check Challan", "Challan Payment Assistance", "Legal Assistance",
  "Challan Contestation", "Traffic Law Guidance", "Corporate / Fleet Support",
];

export default function Footer() {
  const config = useConfig();
  const year = 2026;
  return (
    <footer className="bg-[#0B2D4A] text-white mt-auto" data-testid="site-footer">
      <div className="container-page py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <span className="inline-flex bg-white rounded-[8px] px-2.5 py-1.5">
              <img src="/logo.webp" alt="ChallanSEVA.org" className="h-8 w-auto" width="170" height="32" />
            </span>
            <p className="mt-4 text-sm font-semibold text-white/90">Check. Understand. Resolve.</p>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">
              Professional assistance for traffic challans and related legal processes across India.
            </p>
            <div className="flex items-center gap-3 mt-5" aria-label="Social media">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social link" className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/65 hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white mb-4">Services</h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-white/65 hover:text-white transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white mb-4">Legal</h3>
            <ul className="space-y-2.5">
              {LEGAL_LINKS.slice(0, 5).map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/65 hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                <a href={`mailto:${config.support_email}`} className="hover:text-white break-all">{config.support_email}</a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                <a href={`tel:${config.support_phone}`} className="hover:text-white">{config.support_phone}</a>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="h-4 w-4 mt-0.5 shrink-0" />
                <a href={buildWhatsAppLink(config.whatsapp_number, WHATSAPP_MESSAGES.default)} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp Support</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>India (Pan-India assistance)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10">
          <p className="text-xs text-white/50 leading-relaxed">
            ChallanSEVA.org is an independent private legal-tech platform. We are <strong className="text-white/70">not</strong> a
            government authority and are not affiliated with any police department, transport department (Parivahan/Vahan/Sarathi),
            Virtual Court, Lok Adalat or the Ministry of Road Transport &amp; Highways. We do not guarantee cancellation, waiver,
            reduction or settlement of any challan. Official authorities remain responsible for the final status of any challan.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/55">© {year} ChallanSEVA.org. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 justify-center">
              {LEGAL_LINKS.map((l) => (
                <Link key={l.to} to={l.to} className="text-xs text-white/55 hover:text-white">{l.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
