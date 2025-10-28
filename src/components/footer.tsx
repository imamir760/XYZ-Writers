import { Facebook, Linkedin, Twitter, Youtube } from 'lucide-react';
import { Logo } from '@/components/ui/logo';
import Link from 'next/link';

const footerLinks = {
  company: [
    { href: '#', label: 'About Us' },
    { href: '#', label: 'Careers' },
    { href: '#', label: 'Contact' },
  ],
  services: [
    { href: '#services', label: 'Assignment Help' },
    { href: '#services', label: 'Consultations' },
    { href: '#services', label: 'Language Support' },
  ],
  legal: [
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
  ],
};

const socialLinks = [
  { href: '#', label: 'Twitter', icon: Twitter },
  { href: '#', label: 'Facebook', icon: Facebook },
  { href: '#', label: 'LinkedIn', icon: Linkedin },
  { href: '#', label: 'YouTube', icon: Youtube },
];

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Logo />
            <p className="text-muted-foreground text-sm max-w-xs">
              Your trusted partner in academic excellence for Indian students abroad.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([key, links]) => (
              <div key={key} className="space-y-4">
                <h4 className="font-semibold font-headline capitalize">{key}</h4>
                <ul className="space-y-2">
                  {links.map(link => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} XYZ Writers. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <Link key={label} href={href} aria-label={label} className="text-muted-foreground hover:text-primary transition-colors">
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
