import ServiceCard from '../components/ServiceCard';
import ContactActions from '../components/ContactActions';
import { services } from '../data/content';

export default function ServicesPage() { return <><section className="page-hero"><div className="page-hero__content"><p className="eyebrow">OUR SERVICES</p><h1>Technology support that<br /><span>feels simple.</span></h1><p>Whether your device needs a quick tune-up or serious attention, we’ll help you get back to what matters.</p></div></section><section className="section" data-reveal><div className="service-grid service-grid--full">{services.map((service) => <ServiceCard key={service.title} service={service} />)}</div></section><section className="cta-panel" data-reveal><div><h2>Not sure what you need?</h2><p>Talk with us about your PC or laptop issue.</p></div><ContactActions /></section></> }
