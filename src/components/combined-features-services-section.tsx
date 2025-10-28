'use client';

import {
  FileText,
  Languages,
  CalendarClock,
  Users,
  BookCopy,
  BarChart,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const items = [
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: 'Assignment Assistance',
    description: 'Expert help for your assignments, essays, and reports, ensuring top grades and deep understanding.',
    category: 'service',
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Expert Guidance',
    description: 'Guidance from experts with international academic experience.',
    category: 'feature',
  },
  {
    icon: <Languages className="h-10 w-10 text-primary" />,
    title: 'Multilingual Support',
    description: 'Bridge the language gap. We offer support in various Indian languages for your comfort and clarity.',
    category: 'service',
  },
  {
    icon: <BookCopy className="h-10 w-10 text-primary" />,
    title: 'Cultural Context',
    description: 'Support that understands Indian cultural and linguistic contexts.',
    category: 'feature',
  },
  {
    icon: <CalendarClock className="h-10 w-10 text-primary" />,
    title: 'Consultation Scheduling',
    description: 'Book one-on-one sessions with our academic advisors to plan your studies and career path.',
    category: 'service',
  },
  {
    icon: <BarChart className="h-10 w-10 text-primary" />,
    title: 'Plagiarism-Free',
    description: 'Confidential and plagiarism-free assistance, guaranteed.',
    category: 'feature',
  },
];

const animationDelays = ['animation-delay-200', 'animation-delay-400', 'animation-delay-600', 'animation-delay-800'];

export function CombinedFeaturesServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-muted/20">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold font-headline bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
            Everything You Need to Succeed
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From services designed for your unique needs to features that make us your perfect academic partner.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <Card
              key={item.title}
              className={`text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ease-in-out bg-card/80 backdrop-blur-sm animate-fade-in-up ${animationDelays[index % animationDelays.length]}`}
            >
              <CardHeader className="items-center p-8">
                {item.icon}
                <CardTitle className="font-headline pt-4 text-xl">{item.title}</CardTitle>
                <CardDescription className="pt-2 text-base">{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
