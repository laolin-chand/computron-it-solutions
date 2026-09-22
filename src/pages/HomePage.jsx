import { ArrowRight, CheckCircle2, Clock3, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactActions from '../components/ContactActions';
import ServiceCard from '../components/ServiceCard';
import { services, values } from '../data/content';

const trustPoints = [
  [ShieldCheck, 'Reliable service'],
  [MapPin, 'Local to Nakasi'],
  [Clock3, 'Responsive support'],
];

export default function HomePage() {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">PC REPAIR & TECHNICAL SUPPORT <span>NAKASI, FIJI</span></p>
        <h1>Making your <em>PC</em><br />run smarter.</h1>
        <p className="hero-lead">Straightforward computer repairs and technical support, delivered with care and built around your time.</p>
        <ContactActions />
        <div className="hero-trust">{trustPoints.map(([Icon, label]) => <span key={label}><Icon size={17} />{label}</span>)}</div>
      </div>
      <div className="hero-visual" aria-label="Computron diagnostic support">
        <div className="hero-media">
          <img src="/assets/computron-brand-banner.png" alt="Computron Solutions brand artwork" />
          <span className="scan-line" aria-hidden="true" />
        </div>
        <div className="system-panel">
          <div className="system-panel__heading"><span className="status-dot" />SYSTEMS READY</div>
          <div><span>Device diagnostics</span><CheckCircle2 size={15} /></div>
          <div><span>Repairs & upgrades</span><CheckCircle2 size={15} /></div>
          <div><span>Data protection</span><CheckCircle2 size={15} /></div>
        </div>
        <div className="hero-badge"><span>01</span><div>Local support<br /><strong>Built around you</strong></div></div>
      </div>
    </section>
    <section className="section services-preview" data-reveal><div className="section-heading"><div><p className="eyebrow">OUR SERVICES</p><h2>Technology support<br /><span>without the stress.</span></h2></div><Link className="text-link" to="/services">View all services <ArrowRight size={18} /></Link></div><div className="service-grid">{services.slice(0, 3).map((service) => <ServiceCard key={service.title} service={service} />)}</div></section>
    <section className="proof" data-reveal><div className="proof-copy"><p className="eyebrow">WHY COMPUTRON</p><h2>Small issues. Big problems.<br />We have you covered.</h2><p>Clear advice, careful work and reliable support for the computers you depend on every day.</p></div><div className="value-list">{values.map(([title, copy], index) => <div className="value" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div></section>
    <section className="cta-panel" data-reveal><div><p className="eyebrow">READY WHEN YOU ARE</p><h2>Let’s get your computer<br />working at its best.</h2></div><ContactActions secondary /></section>
  </>;
}
