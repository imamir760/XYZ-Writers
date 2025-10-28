import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileText, Languages, CalendarClock } from 'lucide-react';

const services = [
  {
    icon: <FileText className="h-10 w-10 text-primary" />,
    title: 'Assignment Assistance',
    description: 'Expert help for your assignments, essays, and reports, ensuring top grades and deep understanding.',
  },
  {
    icon: <Languages className="h-10 w-10 text-primary" />,
    title: 'Multilingual Support',
    description: 'Bridge the language gap. We offer support in various Indian languages for your comfort and clarity.',
  },
  {
    icon: <CalendarClock className="h-10 w-10 text-primary" />,
    title: 'Consultation Scheduling',
    description: 'Book one-on-one sessions with our academic advisors to plan your studies and career path.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">A Service for Every Need</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We offer a comprehensive suite of services designed for the unique needs of Indian students studying overseas.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="text-center hover:shadow-xl hover:-translate-y-2 transition-transform duration-300 ease-in-out">
              <CardHeader className="items-center p-8">
                {service.icon}
                <CardTitle className="font-headline pt-4 text-xl">{service.title}</CardTitle>
                <CardDescription className="pt-2 text-base">{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
