import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Star, CheckCircle2, Circle, CheckCircle, Info, PlayCircle } from 'lucide-react';
import { motion } from 'motion/react';

// Mock DB
const pujaDetailsDB = {
  1: {
    title: 'Daily Shiva Puja', deity: 'Shiva', duration: '15 mins', rating: 4.8, verified: true,
    overview: 'A simple daily puja dedicated to Lord Shiva for peace, prosperity, and spiritual growth. Best performed in the morning after a bath.',
    samagri: [
      { id: 1, name: 'Shiva Linga or Idol', checked: false },
      { id: 2, name: 'Fresh Water (Jal) in a copper vessel', checked: false },
      { id: 3, name: 'Raw Milk', checked: false },
      { id: 4, name: 'Bilva Patra (Bael leaves)', checked: false },
      { id: 5, name: 'Sandalwood paste (Chandan)', checked: false },
      { id: 6, name: 'Incense sticks (Agarbatti) & Diya', checked: false }
    ],
    steps: [
      { step: 1, title: 'Achamana (Purification)', instruction: 'Take three sips of water from your right hand, chanting:', mantra: 'Om Keshavaya Namah, Om Narayanaya Namah, Om Madhavaya Namah' },
      { step: 2, title: 'Sankalpa', instruction: 'Take some water and rice in your right hand and state your intent for the puja.' },
      { step: 3, title: 'Abhishekam', instruction: 'Bathe the Shiva Linga with water, then milk, and again with water while chanting:', mantra: 'Om Namah Shivaya' },
      { step: 4, title: 'Offering (Upachara)', instruction: 'Apply Chandan, offer Bilva Patra (with the smooth side facing down), and light the Diya and Agarbatti.' },
      { step: 5, title: 'Aarti & Kshama Prarthana', instruction: 'Perform Aarti and ask for forgiveness for any mistakes made during the puja.' }
    ]
  }
};

export default function PujaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'samagri' | 'vidhi'>('overview');
  
  const basePuja = pujaDetailsDB[Number(id) as keyof typeof pujaDetailsDB] || {
    title: 'Puja Vidhi', deity: 'Various', duration: '30 mins', rating: 4.5, verified: false,
    overview: 'Detailed instructions for this puja will be available soon.',
    samagri: [{ id: 1, name: 'Basic Puja Samagri Kit', checked: false }],
    steps: [{ step: 1, title: 'Preparation', instruction: 'Clean the puja area and gather all materials.' }]
  };

  const [samagri, setSamagri] = useState(basePuja.samagri);

  const toggleSamagri = (id: number) => {
    setSamagri(samagri.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const allChecked = samagri.every(s => s.checked);

  return (
    <div className="min-h-screen bg-transparent flex flex-col relative overflow-hidden pb-24">
      {/* Header */}
      <header className="p-4 pt-6 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-stone-400 hover:text-stone-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold tracking-widest text-orange-500 uppercase">{basePuja.deity}</span>
              {basePuja.verified && (
                <span className="flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3 h-3" /> Verified
                </span>
              )}
            </div>
            <h1 className="text-xl font-serif text-stone-900 leading-tight">{basePuja.title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-stone-500 mb-6">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" /> {basePuja.duration}
          </div>
          <div className="flex items-center gap-1 text-amber-600 font-medium">
            <Star className="w-4 h-4 fill-amber-500" /> {basePuja.rating}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-stone-100 p-1 rounded-xl">
          {(['overview', 'samagri', 'vidhi'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all capitalize ${
                activeTab === tab ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="p-4 flex-1 overflow-y-auto">
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-white/50">
              <h3 className="font-serif text-lg text-stone-900 mb-2">About this Puja</h3>
              <p className="text-stone-600 text-sm leading-relaxed">{basePuja.overview}</p>
            </div>
            
            <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 flex gap-4 items-start">
              <Info className="w-6 h-6 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-stone-900 mb-1">Before you begin</h4>
                <p className="text-sm text-stone-600">Ensure you have taken a bath, wear clean clothes, and sit facing East or North. Keep all Samagri ready before starting the Vidhi.</p>
              </div>
            </div>
            
            <button onClick={() => setActiveTab('samagri')} className="w-full py-4 rounded-xl bg-stone-900 text-white font-medium shadow-lg hover:bg-stone-800 transition-colors">
              Check Samagri List
            </button>
          </motion.div>
        )}

        {activeTab === 'samagri' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="flex justify-between items-end mb-2">
              <h3 className="font-serif text-lg text-stone-900">Required Items</h3>
              <span className="text-xs font-medium text-stone-500">
                {samagri.filter(s => s.checked).length} / {samagri.length} Ready
              </span>
            </div>
            
            <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 overflow-hidden">
              {samagri.map((item, index) => (
                <div 
                  key={item.id}
                  onClick={() => toggleSamagri(item.id)}
                  className={`flex items-center gap-3 p-4 cursor-pointer transition-colors ${
                    index !== samagri.length - 1 ? 'border-b border-stone-100' : ''
                  } ${item.checked ? 'bg-stone-50' : 'hover:bg-stone-50'}`}
                >
                  {item.checked ? (
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-stone-300 shrink-0" />
                  )}
                  <span className={`text-sm ${item.checked ? 'text-stone-400 line-through' : 'text-stone-700'}`}>
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setActiveTab('vidhi')}
              disabled={!allChecked}
              className={`w-full py-4 rounded-xl font-medium shadow-lg transition-colors ${
                allChecked 
                  ? 'bg-orange-600 text-white hover:bg-orange-700 shadow-orange-600/20' 
                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
              }`}
            >
              {allChecked ? 'Start Vidhi' : 'Gather all items to start'}
            </button>
          </motion.div>
        )}

        {activeTab === 'vidhi' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {basePuja.steps.map((step, index) => (
              <div key={step.step} className="relative pl-8">
                {/* Timeline line */}
                {index !== basePuja.steps.length - 1 && (
                  <div className="absolute left-3.5 top-8 bottom-[-24px] w-px bg-stone-200"></div>
                )}
                
                {/* Step number */}
                <div className="absolute left-0 top-0 w-7 h-7 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm">
                  {step.step}
                </div>
                
                <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/50">
                  <h4 className="font-medium text-stone-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-stone-600 mb-3">{step.instruction}</p>
                  
                  {step.mantra && (
                    <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
                      <div className="flex items-center gap-2 mb-1">
                        <PlayCircle className="w-4 h-4 text-orange-500" />
                        <span className="text-xs font-bold tracking-widest text-orange-500 uppercase">Chant</span>
                      </div>
                      <p className="text-sm font-medium text-orange-900 italic">"{step.mantra}"</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            <div className="pt-4">
              <button 
                onClick={() => {
                  alert("Puja Completed Successfully! May you be blessed.");
                  navigate('/home');
                }}
                className="w-full py-4 rounded-xl bg-emerald-600 text-white font-medium shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" /> Complete Puja
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
