import { MapPin } from 'lucide-react';
import { contacts } from '../data/content';

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-brand"><img src="/assets/computron-logo.png" alt="" /><div><strong>COMPUTRON</strong><span> IT SOLUTIONS</span><p>Making your PC run smarter.</p></div></div>
    <div className="footer-contact"><span>Call / WhatsApp</span><a href="tel:+6798489254">{contacts.primary.display}</a><a href="tel:+6797518071">{contacts.secondary.display}</a></div>
    <div className="footer-address"><MapPin size={18} /><span>{contacts.address}</span></div>
    <small>© {new Date().getFullYear()} Computron Solutions.</small>
  </footer>;
}
