'use client';

import { useState } from 'react';
import { Menu, X, Bell, User, ShoppingCart, FileText, Undo2, Redo2, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onMenuToggle?: () => void;
}

export default function Navbar({ onMenuToggle }: NavbarProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-full mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex items-center space-x-8">
            <button
              onClick={onMenuToggle}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
            
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-gray-900">MINDSIGHT MEDICAL</h1>
            </div>

            <nav className="hidden lg:flex space-x-6">
              <a href="#" className="text-gray-900 font-medium hover:text-teal-600 transition-colors">
                Dashboard
              </a>
              <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors">
                Benefits Verifications
              </a>
              <div className="relative group">
                <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors flex items-center">
                  Orders
                  <ChevronDown className="ml-1 h-4 w-4" />
                </a>
              </div>
              <div className="relative group">
                <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors flex items-center">
                  Accounting & Finance
                  <ChevronDown className="ml-1 h-4 w-4" />
                </a>
              </div>
              <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors">
                Patient Insights
              </a>
              <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors">
                Chart Review
              </a>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100">
              <Undo2 className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100">
              <Redo2 className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100">
              <FileText className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100">
              <ShoppingCart className="h-5 w-5" />
            </button>
            <button className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100">
              <Bell className="h-5 w-5" />
            </button>
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100"
              >
                <div className="relative">
                  <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    AH
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border">
                  <a
                    href="#"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </a>
                  <a
                    href="#"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Settings
                  </a>
                  <hr className="my-1" />
                  <a
                    href="#"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Sign out
                  </a>
                </div>
              )}
            </div>

            <button className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 lg:hidden">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

