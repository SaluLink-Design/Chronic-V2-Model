'use client';

import { 
  TrashIcon, 
  SunIcon, 
  UserIcon, 
  ArrowSquareOutIcon, 
  SignOutIcon 
} from '@heroicons/react/24/outline';

export default function Sidebar() {
  return (
    <div className="w-72 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">SaluLink</h1>
            <p className="text-sm text-gray-500">Chronic Treatment</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <nav className="space-y-2">
          <button className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <TrashIcon className="w-5 h-5" />
            <span>Clear conversations</span>
          </button>
          
          <button className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <SunIcon className="w-5 h-5" />
            <span>Light mode</span>
          </button>
          
          <button className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <UserIcon className="w-5 h-5" />
            <span>My account</span>
          </button>
          
          <button className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowSquareOutIcon className="w-5 h-5" />
            <span>Updates & FAQ</span>
          </button>
          
          <button className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <SignOutIcon className="w-5 h-5" />
            <span>Log out</span>
          </button>
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          Does not submit requests to medical aids
        </div>
      </div>
    </div>
  );
}
