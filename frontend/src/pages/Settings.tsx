import { useState } from 'react';
import { Bell, Globe } from 'lucide-react';

export default function Settings() {
  const [notifications, setNotifications] = useState({
    flightUpdates: true,
    promotions: false,
    priceAlerts: true,
  });

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 pb-24 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Settings</h1>
        <p className="text-slate-500">Manage your application preferences and configurations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="space-y-1">
          {['Preferences', 'Notifications', 'Payment Methods', 'Privacy & Data'].map((tab, idx) => (
            <button 
              key={idx} 
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-colors ${
                idx === 0 ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="md:col-span-3 space-y-6">
          
          {/* Preferences Section */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center space-x-3">
              <Globe className="w-5 h-5 text-slate-400" />
              <h2 className="text-xl font-bold text-slate-800">Regional Preferences</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Language</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600 font-medium text-slate-700">
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>French (FR)</option>
                    <option>Spanish (ES)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Currency</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600 font-medium text-slate-700">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                    <option>AED (د.إ)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center space-x-3">
              <Bell className="w-5 h-5 text-slate-400" />
              <h2 className="text-xl font-bold text-slate-800">Notifications</h2>
            </div>
            <div className="p-6 space-y-6">
              {[
                { id: 'flightUpdates', label: 'Flight Updates', desc: 'Get notified about gate changes, delays, and boarding times.' },
                { id: 'priceAlerts', label: 'Price Alerts', desc: 'Receive notifications when saved flight routes drop in price.' },
                { id: 'promotions', label: 'Promotions & Offers', desc: 'Occasional emails about sales and frequent flyer rewards.' },
              ].map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="pr-8">
                    <h4 className="font-semibold text-slate-800">{item.label}</h4>
                    <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                  </div>
                  <button 
                    onClick={() => setNotifications({...notifications, [item.id]: !(notifications as any)[item.id]})}
                    className={`relative w-12 h-6 rounded-full transition-colors flex-shrink-0 ${
                      (notifications as any)[item.id] ? 'bg-blue-600' : 'bg-slate-300'
                    }`}
                  >
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      (notifications as any)[item.id] ? 'translate-x-7' : 'translate-x-1'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
