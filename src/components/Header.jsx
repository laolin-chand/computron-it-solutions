import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const links = [['Home', '/'], ['Services', '/services'], ['About', '/about'], ['Contact', '/contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <NavLink to="/" className="brand" onClick={close} aria-label="Computron Solutions home">
      <img src="/assets/computron-logo.png" alt="Computron Solutions logo" />
      <span><strong>COMPUTRON</strong><small>IT SOLUTIONS</small></span>
    </NavLink>
    <button className="menu-toggle" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? <X /> : <Menu />}
    </button>
    <nav className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
      {links.map(([label, to]) => <NavLink end={to === '/'} key={to} to={to} onClick={close}>{label}</NavLink>)}
      <NavLink className="nav-cta" to="/contact" onClick={close}>Contact Us</NavLink>
    </nav>
  </header>;
}
