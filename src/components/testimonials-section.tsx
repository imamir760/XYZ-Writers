'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    university: "University of Toronto",
    avatarId: "avatar-1",
    quote: "XYZ Writers was a lifesaver! Their guidance on my thesis was invaluable, and they really understood the challenges I faced as an international student. Highly recommended!",
  },
  {
    name: "Amit Singh",
    university: "King's College London",
    avatarId: "avatar-2",
    quote: "The assignment help I received was top-notch. It not only improved my grades but also my writing skills. The support in Hindi made complex topics so much easier to grasp.",
  },
  {
    name: "Sneha Patel",
    university: "University of Melbourne",
    avatarId: "avatar-3",
    quote: "Scheduling consultations was so easy. My advisor was incredibly helpful in planning my semesters. It felt like I had a mentor guiding me through my academic journey abroad.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">What Our Students Say</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Real stories from students who have achieved success with our support.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
                const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
                return (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-2 h-full">
                        <Card className="h-full flex flex-col shadow-sm hover:shadow-lg transition-shadow">
                            <CardContent className="flex flex-col items-start p-6 flex-grow">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
                                </div>
                                <p className="mt-4 text-base text-muted-foreground flex-grow">"{testimonial.quote}"</p>
                                <div className="mt-6 flex items-center gap-4 pt-4 border-t w-full">
                                    {avatar && (
                                        <Avatar>
                                            <AvatarImage src={avatar.imageUrl} alt={avatar.description} data-ai-hint={avatar.imageHint} />
                                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div>
                                        <p className="font-semibold">{testimonial.name}</p>
                                        <p className="text-xs text-muted-foreground">{testimonial.university}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        </div>
                    </CarouselItem>
                )
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden lg:flex"/>
          <CarouselNext className="hidden lg:flex"/>
        </Carousel>
      </div>
    </section>
  );
}
