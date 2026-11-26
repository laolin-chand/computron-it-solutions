import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';

const renderApp = (route = '/') => render(<MemoryRouter initialEntries={[route]}><App /></MemoryRouter>);

beforeEach(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
});

test('shows the brand promise and core service', () => {
  renderApp();
  expect(screen.getByRole('heading', { name: /making your pc\s*run smarter/i })).toBeInTheDocument();
  expect(screen.getByText('PC Maintenance & Performance Boost')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Software Installation' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Making Your PC Run Smarter' })).toBeInTheDocument();
});

test('shows valid call and WhatsApp actions', () => {
  renderApp('/contact');
  expect(screen.getByRole('link', { name: /call 848 9254/i })).toHaveAttribute('href', 'tel:+6798489254');
  expect(screen.getAllByRole('link', { name: /whatsapp/i })[0]).toHaveAttribute('href', 'https://wa.me/6798489254');
});

test('opens the services route directly', () => {
  renderApp('/services');
  expect(screen.getByRole('heading', { name: /technology support that\s*feels simple/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Data Recovery' })).toBeInTheDocument();
});

test.each([
  ['/', 'Computron Solutions | PC Maintenance & Technical Support in Nakasi'],
  ['/services', 'PC Maintenance & IT Services in Nakasi | Computron Solutions'],
  ['/about', 'About Computron Solutions | Reliable Computer Support in Fiji'],
  ['/contact', 'Contact Computron Solutions | PC Maintenance in Nakasi'],
])('sets route-specific SEO title for %s', (route, title) => {
  renderApp(route);
  expect(document.title).toBe(title);
  expect(document.querySelector('meta[name="description"]')).toBeInTheDocument();
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', `https://computron.solutions${route}`);
});

test('sets social metadata and valid local business JSON-LD', () => {
  renderApp('/');
  expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://computron.solutions/');
  expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute('content', 'https://computron.solutions/assets/computron-brand-banner.png');
  expect(document.querySelector('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');

  const structuredData = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
  expect(structuredData['@type']).toBe('ProfessionalService');
  expect(structuredData.name).toBe('Computron Solutions');
  expect(structuredData.address.addressCountry).toBe('FJ');
});

test('uses safe fallback SEO metadata for an unknown route', () => {
  renderApp('/not-a-real-page');
  expect(document.title).toBe('Computron Solutions | PC Maintenance & Technical Support in Nakasi');
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://computron.solutions/not-a-real-page');
});

test('reveals sections when they enter the viewport', () => {
  let observerCallback;
  window.IntersectionObserver = class {
    constructor(callback) { observerCallback = callback; }
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  renderApp();
  const servicesSection = screen.getByRole('heading', { name: /technology support\s*without the stress/i }).closest('section');

  expect(servicesSection).toHaveAttribute('data-reveal');
  act(() => observerCallback([{ target: servicesSection, isIntersecting: true }]));
  expect(servicesSection).toHaveClass('is-visible');
});
