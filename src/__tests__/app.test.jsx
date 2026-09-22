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
  expect(screen.getByText('PC & Laptop Repair')).toBeInTheDocument();
});

test('shows valid call and WhatsApp actions', () => {
  renderApp('/contact');
  expect(screen.getByRole('link', { name: /call 848 9254/i })).toHaveAttribute('href', 'tel:+6798489254');
  expect(screen.getByRole('link', { name: /whatsapp 751 8071/i })).toHaveAttribute('href', 'https://wa.me/6797518071');
});

test('opens the services route directly', () => {
  renderApp('/services');
  expect(screen.getByRole('heading', { name: /technology support that\s*feels simple/i })).toBeInTheDocument();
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
