import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, MapPin, Fuel, Users, Zap } from 'lucide-react';

const featuredCars = [
  {
    id: 1,
    name: 'Audi A4',
    price: 75,
    image: '/api/placeholder/300/200',
    rating: 4.9,
    reviews: 127,
    location: 'Downtown',
    features: ['Premium', 'Bluetooth', 'GPS'],
    specs: { seats: 5, mpg: 32, type: 'Sedan' }
  },
  {
    id: 2,
    name: 'Tesla Model 3',
    price: 99,
    image: '/api/placeholder/300/200',
    rating: 4.8,
    reviews: 89,
    location: 'Airport Area',
    features: ['Electric', 'Autopilot', 'Premium'],
    specs: { seats: 5, mpg: 120, type: 'Electric' }
  },
  {
    id: 3,
    name: 'BMW 3 Series',
    price: 129,
    image: '/api/placeholder/300/200',
    rating: 4.9,
    reviews: 156,
    location: 'City Center',
    features: ['Luxury', 'Sport Mode', 'Premium'],
    specs: { seats: 5, mpg: 28, type: 'Sedan' }
  },
  {
    id: 4,
    name: 'Ford Mustang',
    price: 85,
    image: '/api/placeholder/300/200',
    rating: 4.7,
    reviews: 203,
    location: 'Suburbs',
    features: ['Convertible', 'V8 Engine', 'Sport'],
    specs: { seats: 4, mpg: 23, type: 'Convertible' }
  }
];

export default function FeaturedCars() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Cars</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular vehicles, chosen by travelers just like you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map((car) => (
            <Card key={car.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
              <div className="relative">
                <img 
                  src={car.image} 
                  alt={car.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white shadow-sm"
                >
                  <Heart className="h-4 w-4" />
                </Button>
                <div className="absolute bottom-3 left-3">
                  <Badge variant="secondary" className="bg-white/90 text-gray-700">
                    {car.specs.type}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{car.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{car.rating}</span>
                    <span className="text-sm text-gray-500">({car.reviews})</span>
                  </div>
                </div>

                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{car.location}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>{car.specs.seats} seats</span>
                  </div>
                  <div className="flex items-center">
                    {car.specs.type === 'Electric' ? (
                      <Zap className="h-4 w-4 mr-1" />
                    ) : (
                      <Fuel className="h-4 w-4 mr-1" />
                    )}
                    <span>{car.specs.mpg} {car.specs.type === 'Electric' ? 'MPGe' : 'MPG'}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {car.features.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">${car.price}</span>
                    <span className="text-gray-600">/day</span>
                  </div>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50">
            View All Cars
          </Button>
        </div>
      </div>
    </section>
  );
}