import { MessageCircle, Phone } from 'lucide-react';
import { contacts } from '../data/content';

export default function ContactActions({ secondary = false }) {
  const contact = secondary ? contacts.secondary : contacts.primary;
  return (
    <div className="contact-actions">
      <a className="button button--primary" href={`tel:${contact.phone}`} aria-label={`Call ${contact.display}`}>
        <Phone size={18} /> Call {contact.display}
      </a>
      <a className="button button--ghost" href={`https://wa.me/${contact.whatsapp}`} aria-label={`WhatsApp ${contact.display}`} target="_blank" rel="noreferrer">
        <MessageCircle size={18} /> WhatsApp
      </a>
    </div>
  );
}
