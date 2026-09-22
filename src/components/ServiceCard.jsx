import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ service }) {
  const Icon = service.icon;
  return <article className="service-card"><span className="service-icon"><Icon size={25} /></span><ArrowUpRight className="service-arrow" size={20} aria-hidden="true" /><h3>{service.title}</h3><p>{service.copy}</p><span className="card-line" /></article>;
}
