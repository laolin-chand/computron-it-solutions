import { Cpu, Gauge, HardDrive, Laptop, ShieldCheck, Wrench } from 'lucide-react';

export const contacts = {
  primary: { display: '848 9254', phone: '+6798489254', whatsapp: '6798489254' },
  secondary: { display: '751 8071', phone: '+6797518071', whatsapp: '6797518071' },
  address: 'Nairiri Road, Wainibuku, Nakasi',
};

export const services = [
  { title: 'PC & Laptop Repair', copy: 'Hardware and software troubleshooting, diagnostics and complete repairs.', icon: Laptop },
  { title: 'OS & Software Installation', copy: 'Windows setup, drivers and essential software installation.', icon: Cpu },
  { title: 'Microsoft Office Setup', copy: 'Installation and configuration for Microsoft Office and everyday tools.', icon: Wrench },
  { title: 'PC Performance Boost', copy: 'Speed up your slow PC and improve its overall performance.', icon: Gauge },
  { title: 'Data Backup & Recovery', copy: 'Secure important files and recover data when it matters most.', icon: HardDrive },
  { title: 'Virus & Malware Removal', copy: 'Remove threats and keep your system safe and protected.', icon: ShieldCheck },
];

export const values = [
  ['Experienced & Reliable', 'Practical solutions you can trust.'],
  ['Quick Turnaround', 'We value your time and keep you informed.'],
  ['Customer Satisfaction', 'Your technology should work for you.'],
];
