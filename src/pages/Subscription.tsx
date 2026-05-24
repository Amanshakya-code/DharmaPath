import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Crown, Star, Shield, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Subscription() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const plans = [
    {
      id: 'seeker',
      name: 'Seeker',
      price: 'Free',
      features: ['5 Puja Vidhis', '5 Family Members', 'Basic Jaap Counter', 'Ad-supported'],
      icon: <Star className="w-6 h-6 text-stone-400" />,
      colorClass: 'bg-stone-50',
      iconColorClass: 'text-stone-500'
    },
    {
      id: 'devotee',
      name: 'Devotee',
      price: billingCycle === 'annual' ? '₹1,000/yr' : '₹101/mo',
      savings: billingCycle === 'annual' ? 'Save 17%' : null,
      features: ['All Puja Vidhis', 'Unlimited Family Members', 'Ad-free Experience', 'Full Jaap History'],
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      colorClass: 'bg-emerald-50',
      iconColorClass: 'text-emerald-500',
      popular: true
    },
    {
      id: 'sadhak',
      name: 'Sadhak',
      price: billingCycle === 'annual' ? '₹2,500/yr' : '₹251/mo',
      savings: billingCycle === 'annual' ? 'Save 17%' : null,
      features: ['Everything in Devotee', 'Priority Support', 'Custom Reminders', 'Unlimited AI Palmistry'],
      icon: <Crown className="w-6 h-6 text-amber-500" />,
      colorClass: 'bg-amber-50',
      iconColorClass: 'text-amber-500'
    },
    {
      id: 'guru',
      name: 'Guru Dakshina',
      price: billingCycle === 'annual' ? '₹5,000/yr' : '₹501/mo',
      savings: billingCycle === 'annual' ? 'Save 17%' : null,
      features: ['Everything in Sadhak', 'Monthly Panditji Consult', 'Physical Tulsi Mala Gift', 'Exclusive Content'],
      icon: <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center font-serif font-bold text-xs">ॐ</div>,
      colorClass: 'bg-orange-50',
      iconColorClass: 'text-orange-500'
    }
  ];

  return (
    <div className="min-h-screen bg-transparent flex flex-col relative overflow-hidden pb-24">
      {/* Header */}
      <header className="p-4 pt-6 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-stone-400 hover:text-stone-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-serif text-stone-900">Premium Plans</h1>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-serif text-stone-900 mb-2">Deepen Your Practice</h2>
          <p className="text-sm text-stone-500">Choose a plan that fits your spiritual journey.</p>
        </div>

        {/* Billing Toggle */}
        <div className="flex bg-stone-100 p-1 rounded-xl max-w-xs mx-auto">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              billingCycle === 'monthly' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all relative ${
              billingCycle === 'annual' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            Annual
            <span className="absolute -top-2 -right-2 bg-emerald-100 text-emerald-700 text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">Save 17%</span>
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="p-4 space-y-4">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1 }}
            className={`bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-sm border-2 relative overflow-hidden ${
              plan.popular ? 'border-orange-400 shadow-orange-100' : 'border-white/50'
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-bl-xl">
                Most Popular
              </div>
            )}
            
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${plan.colorClass}`}>
                  {plan.icon}
                </div>
                <div>
                  <h3 className="font-serif text-xl text-stone-900">{plan.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-stone-900">{plan.price}</span>
                    {plan.savings && <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">{plan.savings}</span>}
                  </div>
                </div>
              </div>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-start gap-3 text-sm text-stone-600">
                  <Check className={`w-5 h-5 shrink-0 ${plan.iconColorClass}`} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-3 rounded-xl font-medium transition-colors ${
              plan.id === 'seeker' 
                ? 'bg-stone-100 text-stone-600 hover:bg-stone-200' 
                : plan.popular
                  ? 'bg-orange-600 text-white hover:bg-orange-700 shadow-lg shadow-orange-600/20'
                  : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}>
              {plan.id === 'seeker' ? 'Current Plan' : 'Select Plan'}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
