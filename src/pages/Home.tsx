import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import { Sun, Moon, Calendar, ArrowRight, CircleDashed, BookOpen, Sparkles, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [greeting, setGreeting] = useState('');
  const [userName, setUserName] = useState('Rahul');
  const [city, setCity] = useState('New Delhi');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Suprabhat');
    else if (hour < 18) setGreeting('Shubh Dophar');
    else setGreeting('Shubh Sandhya');

    const prefs = localStorage.getItem('userPreferences');
    if (prefs) {
      const parsed = JSON.parse(prefs);
      if (parsed.city) setCity(parsed.city);
    }
  }, []);

  const today = new Date();

  // Mock Panchang Data
  const panchang = {
    tithi: 'Shukla Paksha Ekadashi',
    nakshatra: 'Rohini',
    samvat: 'Vikram Samvat 2081',
    sunrise: '06:14 AM',
    sunset: '06:28 PM',
    brahmaMuhurta: '04:38 AM - 05:26 AM',
    abhijitMuhurta: '11:58 AM - 12:46 PM',
    rahuKaal: '04:30 PM - 06:00 PM'
  };

  const festivals = [
    { name: 'Maha Shivaratri', date: 'Mar 14', daysLeft: 3 },
    { name: 'Holi', date: 'Mar 25', daysLeft: 14 },
    { name: 'Chaitra Navratri', date: 'Apr 9', daysLeft: 29 }
  ];

  return (
    <div className="min-h-screen bg-transparent p-4 pb-24">
      <header className="flex justify-between items-center mb-6 pt-4 pb-2 sticky top-0 z-20 bg-[#FDFBF7]/80 backdrop-blur-md -mx-4 px-4">
        <div>
          <h1 className="text-2xl font-serif text-stone-900">Namaste, {userName}</h1>
          <p className="text-stone-500 text-sm">{greeting} • {format(today, 'EEEE, d MMMM')}</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold border-2 border-orange-200 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80" alt={userName} className="w-full h-full object-cover" />
        </div>
      </header>

      {/* Daily Panchang Card */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className="bg-white/80 backdrop-blur-md rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 mb-6 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -z-0 opacity-50"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-orange-500 uppercase mb-1">Today's Panchang</h2>
              <p className="text-xs text-stone-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {city}</p>
            </div>
            <button className="p-2 bg-stone-50 rounded-full text-stone-400 hover:text-orange-500 transition-colors">
              <Calendar className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-stone-500 mb-0.5">Tithi</p>
              <p className="font-medium text-stone-800 text-sm">{panchang.tithi}</p>
            </div>
            <div>
              <p className="text-xs text-stone-500 mb-0.5">Nakshatra</p>
              <p className="font-medium text-stone-800 text-sm">{panchang.nakshatra}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-3 border-y border-stone-100 mb-4">
            <div className="flex-1 flex items-center gap-2">
              <Sun className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-[10px] text-stone-500">Sunrise</p>
                <p className="text-xs font-medium text-stone-800">{panchang.sunrise}</p>
              </div>
            </div>
            <div className="w-px h-8 bg-stone-200"></div>
            <div className="flex-1 flex items-center gap-2">
              <Moon className="w-5 h-5 text-indigo-400" />
              <div>
                <p className="text-[10px] text-stone-500">Sunset</p>
                <p className="text-xs font-medium text-stone-800">{panchang.sunset}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 rounded-lg bg-emerald-50/50 border border-emerald-100/50">
              <span className="text-xs font-medium text-emerald-800">Abhijit Muhurta</span>
              <span className="text-xs text-emerald-600">{panchang.abhijitMuhurta}</span>
            </div>
            <div className="flex justify-between items-center p-2 rounded-lg bg-rose-50/50 border border-rose-100/50">
              <span className="text-xs font-medium text-rose-800">Rahu Kaal</span>
              <span className="text-xs text-rose-600">{panchang.rahuKaal}</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Quick Actions */}
      <section className="mb-8">
        <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-3">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-3">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <Link to="/jaap" className="flex flex-col items-center justify-center p-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 hover:border-orange-200 hover:shadow-md transition-all group h-full">
              <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center mb-2 group-hover:bg-orange-100 transition-colors">
                <CircleDashed className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-xs font-medium text-stone-700">Start Jaap</span>
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <Link to="/puja" className="flex flex-col items-center justify-center p-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 hover:border-orange-200 hover:shadow-md transition-all group h-full">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mb-2 group-hover:bg-amber-100 transition-colors">
                <BookOpen className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-xs font-medium text-stone-700">Puja Vidhi</span>
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <Link to="/palm-reading" className="flex flex-col items-center justify-center p-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 hover:border-purple-200 hover:shadow-md transition-all group h-full">
              <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center mb-2 group-hover:bg-purple-100 transition-colors">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-xs font-medium text-stone-700">Palmistry</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Upcoming Festivals */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase">Upcoming Festivals</h3>
          <button className="text-xs text-orange-600 font-medium flex items-center gap-1">View All <ArrowRight className="w-3 h-3" /></button>
        </div>
        <div className="space-y-3">
          {festivals.map((fest, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 flex flex-col items-center justify-center text-orange-600">
                  <span className="text-xs font-bold leading-none">{fest.date.split(' ')[1]}</span>
                  <span className="text-[8px] uppercase tracking-wider leading-none mt-1">{fest.date.split(' ')[0]}</span>
                </div>
                <div>
                  <h4 className="font-medium text-stone-800 text-sm">{fest.name}</h4>
                  <p className="text-xs text-stone-500">In {fest.daysLeft} days</p>
                </div>
              </div>
              <button className="w-8 h-8 rounded-full bg-stone-50 flex items-center justify-center text-stone-400 hover:bg-orange-50 hover:text-orange-500 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
