import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Settings, LogOut, ChevronRight, Award, Flame, BarChart3, Crown, Edit3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile({ onLogout }: { onLogout: () => void }) {
  const [user, setUser] = useState({
    name: 'Rahul',
    phone: '+91 9876543210',
    city: 'New Delhi',
    deity: 'Shiva',
    gotra: 'Kashyap',
    subscription: 'Free'
  });

  const analytics = {
    totalJaap: 10800,
    currentStreak: 12,
    longestStreak: 45,
    mostChanted: 'Om Namah Shivaya'
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col relative overflow-hidden pb-24">
      {/* Header */}
      <header className="p-4 pt-6 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-serif text-stone-900">Profile</h1>
          <button className="p-2 text-stone-400 hover:text-stone-600 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-3xl border-4 border-white shadow-md overflow-hidden">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200&q=80" alt={user.name} className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-0 right-0 w-6 h-6 bg-white rounded-full shadow-sm border border-stone-200 flex items-center justify-center text-stone-500 hover:text-orange-600">
              <Edit3 className="w-3 h-3" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-serif text-stone-900 leading-tight">{user.name}</h2>
            <p className="text-sm text-stone-500 mb-1">{user.phone}</p>
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="bg-stone-100 text-stone-600 px-2 py-1 rounded-md">{user.city}</span>
              <span className="bg-stone-100 text-stone-600 px-2 py-1 rounded-md">{user.gotra} Gotra</span>
            </div>
          </div>
        </div>

        {/* Subscription Banner */}
        <Link to="/subscription" className="block bg-gradient-to-r from-stone-900 to-stone-800 rounded-2xl p-4 text-white shadow-lg flex items-center justify-between group hover:from-stone-800 hover:to-stone-700 transition-all">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
              <Crown className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h4 className="font-medium mb-0.5">Current Plan: {user.subscription}</h4>
              <p className="text-xs text-stone-400">Upgrade for ad-free experience</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-white transition-colors" />
        </Link>
      </header>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Analytics Dashboard */}
        <section>
          <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4" /> Spiritual Progress
          </h3>
          
          <div className="grid grid-cols-2 gap-3 mb-3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50 flex flex-col items-center justify-center text-center"
            >
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center mb-2">
                <Award className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-2xl font-serif text-stone-900 mb-1">{analytics.totalJaap.toLocaleString()}</span>
              <span className="text-xs text-stone-500 uppercase tracking-wider">Total Jaaps</span>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 }}
              className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50 flex flex-col items-center justify-center text-center"
            >
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center mb-2">
                <Flame className="w-5 h-5 text-rose-600" />
              </div>
              <span className="text-2xl font-serif text-stone-900 mb-1">{analytics.currentStreak} Days</span>
              <span className="text-xs text-stone-500 uppercase tracking-wider">Current Streak</span>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium text-stone-700">Most Chanted</span>
              <span className="text-xs text-orange-600 font-medium">{analytics.mostChanted}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-stone-700">Longest Streak</span>
              <span className="text-xs text-stone-500 font-medium">{analytics.longestStreak} Days</span>
            </div>
          </motion.div>
        </section>

        {/* Preferences */}
        <section>
          <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-4">Preferences</h3>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 overflow-hidden"
          >
            <div className="p-4 border-b border-stone-100/50 flex justify-between items-center hover:bg-stone-50/50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-stone-900">Primary Deity</p>
                <p className="text-xs text-stone-500">{user.deity}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400" />
            </div>
            <div className="p-4 border-b border-stone-100 flex justify-between items-center hover:bg-stone-50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-stone-900">Daily Reminder</p>
                <p className="text-xs text-stone-500">06:00 AM</p>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400" />
            </div>
            <div className="p-4 flex justify-between items-center hover:bg-stone-50/50 cursor-pointer transition-colors">
              <div>
                <p className="font-medium text-stone-900">Language</p>
                <p className="text-xs text-stone-500">English (with Sanskrit terms)</p>
              </div>
              <ChevronRight className="w-4 h-4 text-stone-400" />
            </div>
          </motion.div>
        </section>

        {/* Actions */}
        <section className="pt-4">
          <button 
            onClick={onLogout}
            className="w-full py-4 rounded-2xl bg-stone-100 text-stone-600 font-medium text-sm flex items-center justify-center gap-2 hover:bg-stone-200 hover:text-stone-900 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Log Out
          </button>
        </section>
      </div>
    </div>
  );
}
