import React from 'react';
import { Building2, Activity } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Building2 className="w-8 h-8 text-indigo-600" />
        <Activity className="w-4 h-4 text-green-500 absolute -bottom-1 -right-1 animate-pulse" />
      </div>
      <div>
        <h1 className="text-xl font-bold text-gray-900">RealTime</h1>
        <p className="text-xs text-indigo-600 -mt-1 font-medium">Analytics Dashboard</p>
      </div>
    </div>
  );
}