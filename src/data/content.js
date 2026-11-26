import { Cpu, HardDrive, Laptop, ShieldCheck, Wrench } from 'lucide-react';

export const contacts = {
  primary: { display: '848 9254', phone: '+6798489254', whatsapp: '6798489254' },
  address: 'Naidiridiri Rd, Wainibuku Nakasi',
};

export const SITE_ORIGIN = 'https://computron.solutions';

export const siteSEO = {
  '/': {
    title: 'Computron Solutions | PC Maintenance & Technical Support in Nakasi',
    description: 'Reliable PC maintenance, laptop support, software installation and data recovery from Computron Solutions in Nakasi, Fiji.',
    heading: 'Computron Solutions',
  },
  '/services': {
    title: 'PC Maintenance & IT Services in Nakasi | Computron Solutions',
    description: 'Explore PC maintenance, software installation, performance upgrades, data recovery and malware removal services in Nakasi, Fiji.',
    heading: 'PC Maintenance & IT Services',
  },
  '/about': {
    title: 'About Computron Solutions | Reliable Computer Support in Fiji',
    description: 'Learn about Computron Solutions and our practical, reliable approach to computer support for people and businesses in Fiji.',
    heading: 'About Computron Solutions',
  },
  '/contact': {
    title: 'Contact Computron Solutions | PC Maintenance in Nakasi',
    description: 'Call or WhatsApp Computron Solutions in Nakasi, Fiji for PC maintenance, laptop support, installations and data recovery.',
    heading: 'Contact Computron Solutions',
  },
};

export const services = [
  { title: 'PC Maintenance & Performance Boost', copy: 'Hardware and software troubleshooting, diagnostics, maintenance and speed improvements.', icon: Laptop },
  { title: 'Windows 10 & 11 Installation', copy: 'Windows 10 and 11 installation, setup and driver configuration.', icon: Cpu },
  { title: 'Software Installation', copy: 'Microsoft Office, Adobe Suite, Antivirus and many more essential applications.', icon: Cpu },
  { title: 'Microsoft Office Setup', copy: 'Installation and configuration for Microsoft Office and everyday tools.', icon: Wrench },
  { title: 'Data Recovery', copy: 'Recover important files and secure your data when it matters most.', icon: HardDrive },
  { title: 'Virus & Malware Removal', copy: 'Remove threats and keep your system safe and protected.', icon: ShieldCheck },
];

export const values = [
  ['Experienced & Reliable', 'Practical solutions you can trust.'],
  ['Quick Turnaround', 'We value your time and keep you informed.'],
  ['Customer Satisfaction', 'Your technology should work for you.'],
];
