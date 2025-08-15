import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DollarSign, Shield, Clock, TrendingUp, Users, Award } from 'lucide-react';

const benefits = [
  {
    icon: DollarSign,
    title: 'Earn Extra Income',
    description: 'Make up to $10,000+ per year sharing your car when you\'re not using it'
  },
  {
    icon: Shield,
    title: 'Full Protection',
    description: 'Comprehensive insurance coverage and 24/7 roadside assistance included'
  },
  {
    icon: Clock,
    title: 'Flexible Schedule',
    description: 'Set your own availability and rent on your terms'
  },
  {
    icon: TrendingUp,
    title: 'Smart Pricing',
    description: 'AI-powered pricing optimization to maximize your earnings'
  }
];

export default function HostSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              List your car for rent
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Turn your car into a money-making asset. Join thousands of hosts earning extra income 
              by sharing their vehicles with our trusted community.
            </p>

            <div className="space-y-6 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <benefit.icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 px-8">
                Start Earning Today
              </Button>
              <Button variant="outline" size="lg" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50">
                Learn More
              </Button>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            {/* Mock Phone Interface */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 max-w-sm mx-auto">
              <div className="bg-gray-100 rounded-2xl p-4 mb-6">
                <img 
                  src="/api/placeholder/280/160" 
                  alt="Car listing" 
                  className="w-full h-40 object-cover rounded-xl"
                />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Audi A4</h3>
                  <p className="text-gray-600">$237/day</p>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">12 trips</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <span className="text-gray-600">4.9 rating</span>
                  </div>
                </div>
                
                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">This month earnings</span>
                    <TrendingUp className="h-4 w-4 text-emerald-600" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-600">$1,847</div>
                  <div className="text-sm text-gray-500">+23% from last month</div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -left-6 bg-white rounded-lg shadow-lg p-4 hidden lg:block">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-emerald-600" />
                </div>
                <div>
                  <div className="text-sm font-medium">Weekly earning</div>
                  <div className="text-lg font-bold text-emerald-600">$423</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-4 hidden lg:block">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Shield className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm font-medium">Protection</div>
                  <div className="text-sm text-blue-600">Fully Covered</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}