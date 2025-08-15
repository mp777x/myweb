import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Search, User, Car, Heart, MessageCircle } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Car className="h-8 w-8 text-emerald-600" />
          <span className="text-2xl font-bold text-gray-900">DriveLink</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
            Find Cars
          </a>
          <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
            List Your Car
          </a>
          <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
            How It Works
          </a>
          <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
            Safety
          </a>
          <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">
            Support
          </a>
        </nav>

        {/* Right Side Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="text-gray-700 hover:text-emerald-600">
            <Heart className="h-4 w-4 mr-2" />
            Favorites
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-700 hover:text-emerald-600">
            <MessageCircle className="h-4 w-4 mr-2" />
            Messages
          </Button>
          <Button variant="outline" size="sm">
            Log In
          </Button>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
            Sign Up
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <div className="flex flex-col space-y-4 mt-8">
              <div className="flex items-center space-x-2 pb-4 border-b">
                <User className="h-8 w-8 text-gray-400" />
                <div>
                  <p className="font-medium">Welcome to DriveLink</p>
                  <p className="text-sm text-gray-500">Sign in to continue</p>
                </div>
              </div>
              
              <nav className="flex flex-col space-y-4">
                <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
                  Find Cars
                </a>
                <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
                  List Your Car
                </a>
                <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
                  How It Works
                </a>
                <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
                  Safety
                </a>
                <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
                  Support
                </a>
                <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
                  Favorites
                </a>
                <a href="#" className="text-gray-700 hover:text-emerald-600 font-medium">
                  Messages
                </a>
              </nav>
              
              <div className="pt-4 border-t space-y-2">
                <Button variant="outline" className="w-full">
                  Log In
                </Button>
                <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Sign Up
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}