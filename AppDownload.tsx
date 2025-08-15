import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Smartphone, Apple, Play, QrCode } from 'lucide-react';

export default function AppDownload() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Download our app
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Take DriveLink with you wherever you go. Book cars, manage your rentals, 
              and earn money hosting - all from your mobile device.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Smartphone className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Book on the go</h3>
                  <p className="text-gray-600">Find and book cars instantly, wherever you are</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <QrCode className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Contactless access</h3>
                  <p className="text-gray-600">Unlock cars with your phone - no keys needed</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" className="bg-black hover:bg-gray-800 flex items-center justify-center px-6">
                <Apple className="h-6 w-6 mr-2" />
                <div className="text-left">
                  <div className="text-xs text-gray-300">Download on the</div>
                  <div className="text-sm font-medium">App Store</div>
                </div>
              </Button>
              
              <Button size="lg" className="bg-black hover:bg-gray-800 flex items-center justify-center px-6">
                <Play className="h-6 w-6 mr-2" />
                <div className="text-left">
                  <div className="text-xs text-gray-300">Get it on</div>
                  <div className="text-sm font-medium">Google Play</div>
                </div>
              </Button>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Phone Frame */}
              <div className="bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
                <div className="bg-black rounded-[2.5rem] p-1">
                  <div className="bg-white rounded-[2rem] overflow-hidden w-80 h-[640px] relative">
                    {/* Status Bar */}
                    <div className="bg-gray-100 h-6 flex items-center justify-between px-6 text-xs">
                      <span className="font-medium">9:41</span>
                      <div className="flex space-x-1">
                        <div className="w-4 h-2 bg-gray-400 rounded-sm"></div>
                        <div className="w-4 h-2 bg-gray-400 rounded-sm"></div>
                        <div className="w-6 h-2 bg-green-500 rounded-sm"></div>
                      </div>
                    </div>

                    {/* App Content */}
                    <div className="p-6 space-y-6">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-bold">DriveLink</h3>
                        <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold">JD</span>
                        </div>
                      </div>

                      {/* Search Bar */}
                      <div className="bg-gray-100 rounded-xl p-4">
                        <div className="text-gray-500 text-sm">Where to?</div>
                        <div className="font-medium">San Francisco, CA</div>
                      </div>

                      {/* Car Card */}
                      <Card className="shadow-lg">
                        <CardContent className="p-4">
                          <img 
                            src="/api/placeholder/200/120" 
                            alt="Car" 
                            className="w-full h-24 object-cover rounded-lg mb-3"
                          />
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-bold">Audi A4</h4>
                              <p className="text-sm text-gray-500">2.5 miles away</p>
                              <p className="text-emerald-600 font-bold">$237/day</p>
                            </div>
                            <Button size="sm" className="bg-emerald-600">
                              Book
                            </Button>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Quick Actions */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-blue-50 rounded-xl p-4 text-center">
                          <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-2"></div>
                          <div className="text-sm font-medium">My Trips</div>
                        </div>
                        <div className="bg-emerald-50 rounded-xl p-4 text-center">
                          <div className="w-8 h-8 bg-emerald-500 rounded-full mx-auto mb-2"></div>
                          <div className="text-sm font-medium">Earnings</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating notification */}
              <div className="absolute -right-4 top-32 bg-white rounded-lg shadow-lg p-3 hidden lg:block">
                <div className="text-xs text-gray-500">New booking</div>
                <div className="text-sm font-medium">BMW 3 Series</div>
                <div className="text-xs text-emerald-600">+$129</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}