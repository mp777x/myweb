import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Car Owner',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    review: 'Great experience! The car was spotless and exactly as described. The renter was respectful and returned it in perfect condition.',
    badgeText: 'Verified Owner',
    badgeColor: 'bg-blue-100 text-blue-800'
  },
  {
    id: 2,
    name: 'Jane Smith',
    role: 'Frequent Renter',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    review: 'Super easy and convenient process. The booking was seamless and the car exceeded my expectations. Would definitely book again!',
    badgeText: 'Top Renter',
    badgeColor: 'bg-emerald-100 text-emerald-800'
  },
  {
    id: 3,
    name: 'Mike Johnson',
    role: 'Business Traveler',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    review: 'Perfect for business trips. Professional service, clean vehicles, and competitive pricing. DriveLink has become my go-to choice.',
    badgeText: 'Business User',
    badgeColor: 'bg-purple-100 text-purple-800'
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    role: 'Weekend Explorer',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    review: 'Amazing selection of unique cars! Found the perfect convertible for our weekend getaway. The whole experience was fantastic.',
    badgeText: 'Adventure Seeker',
    badgeColor: 'bg-orange-100 text-orange-800'
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted by owners & renters</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust DriveLink for their car rental needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback className="bg-emerald-100 text-emerald-700 text-lg font-medium">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">{testimonial.name}</h4>
                        <p className="text-gray-600">{testimonial.role}</p>
                      </div>
                      <Badge className={testimonial.badgeColor}>
                        {testimonial.badgeText}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 h-8 w-8 text-emerald-200" />
                  <blockquote className="text-gray-700 leading-relaxed pl-6">
                    "{testimonial.review}"
                  </blockquote>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">10K+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">5K+</div>
              <div className="text-gray-600">Cars Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">98%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">24/7</div>
              <div className="text-gray-600">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}