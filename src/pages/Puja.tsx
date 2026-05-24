import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, BookOpen, Clock, CheckCircle2, Star, ShoppingBag, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Puja() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const categories = ['All', 'Daily', 'Deity', 'Occasion', 'Festival'];

  const pujas = [
    { id: 1, title: 'Daily Shiva Puja', category: 'Daily', deity: 'Shiva', duration: '15 mins', rating: 4.8, verified: true },
    { id: 2, title: 'Satyanarayan Katha', category: 'Occasion', deity: 'Vishnu', duration: '90 mins', rating: 4.9, verified: true },
    { id: 3, title: 'Ganesh Chaturthi Sthapana', category: 'Festival', deity: 'Ganesha', duration: '45 mins', rating: 5.0, verified: true },
    { id: 4, title: 'Navratri Ghatasthapana', category: 'Festival', deity: 'Durga', duration: '60 mins', rating: 4.7, verified: true },
    { id: 5, title: 'Hanuman Chalisa Path', category: 'Daily', deity: 'Hanuman', duration: '10 mins', rating: 4.9, verified: false },
  ];

  const filteredPujas = pujas.filter(puja => 
    (activeCategory === 'All' || puja.category === activeCategory) &&
    puja.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (!verifiedOnly || puja.verified)
  );

  return (
    <div className="min-h-screen bg-transparent flex flex-col relative overflow-hidden pb-24">
      {/* Header */}
      <header className="p-4 pt-6 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-xl font-serif text-stone-900">Puja Vidhi</h1>
            <p className="text-xs text-stone-500">Authentic step-by-step guides</p>
          </div>
          <button className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center hover:bg-orange-100 transition-colors">
            <BookOpen className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
          <input 
            type="text" 
            placeholder="Search pujas, deities, occasions..."
            className="w-full pl-10 pr-4 py-3 bg-white/50 border border-stone-200/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 transition-colors ${showFilters ? 'text-orange-600' : 'text-stone-400 hover:text-orange-600'}`}
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Options */}
        {showFilters && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-4 bg-white/80 backdrop-blur-md p-3 rounded-xl border border-white/50 shadow-sm flex items-center justify-between"
          >
            <span className="text-sm text-stone-700 font-medium">Verified Pujas Only</span>
            <button 
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              className={`w-10 h-6 rounded-full transition-colors relative ${verifiedOnly ? 'bg-orange-500' : 'bg-stone-200'}`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${verifiedOnly ? 'left-5' : 'left-1'}`} />
            </button>
          </motion.div>
        )}

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat 
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/20' 
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="p-4 space-y-4">
        {filteredPujas.map(puja => (
          <motion.div
            key={puja.id}
            onClick={() => navigate(`/puja/${puja.id}`)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50 flex flex-col gap-3 group cursor-pointer hover:border-orange-200 hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">{puja.category}</span>
                  {puja.verified && (
                    <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-lg text-stone-900 leading-tight mb-1 group-hover:text-orange-700 transition-colors">{puja.title}</h3>
                <p className="text-xs text-stone-500">Deity: {puja.deity}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                <span className="text-2xl">🕉️</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-stone-100">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-xs text-stone-500">
                  <Clock className="w-3.5 h-3.5" />
                  {puja.duration}
                </div>
                <div className="flex items-center gap-1 text-xs text-amber-600 font-medium">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  {puja.rating}
                </div>
              </div>
              <button className="flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-700">
                Start <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}

        {filteredPujas.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-stone-400" />
            </div>
            <h3 className="text-lg font-medium text-stone-900 mb-1">No pujas found</h3>
            <p className="text-stone-500 text-sm">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {/* Shop Banner */}
      <div className="mt-auto p-4">
        <div className="bg-gradient-to-r from-orange-600 to-amber-500 rounded-2xl p-4 text-white shadow-lg shadow-orange-600/20 flex items-center justify-between">
          <div>
            <h4 className="font-serif font-medium mb-1">Need Samagri?</h4>
            <p className="text-xs text-orange-100">Shop authentic puja essentials</p>
          </div>
          <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
