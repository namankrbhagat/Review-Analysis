import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  MessageSquare, TrendingUp, AlertCircle, CheckCircle2, 
  Search, Bell, Settings, LayoutDashboard, Users, 
  ShoppingCart, Star, Filter, ChevronDown, 
  ThumbsUp, ThumbsDown, Activity, Command
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = {
  positive: '#34d399', // emerald-400
  neutral:  '#fbbf24', // amber-400
  negative: '#f87171', // red-400
  primary:  '#818cf8', // indigo-400
  secondary: '#c084fc' // purple-400
};

const PIE_COLORS = [COLORS.positive, COLORS.neutral, COLORS.negative];

const sentimentData = [
  { name: 'Positive', value: 6800 },
  { name: 'Neutral', value: 2000 },
  { name: 'Negative', value: 1200 },
];

const trendData = [
  { name: 'Mon', amazon: 400, flipkart: 240, shopify: 200 },
  { name: 'Tue', amazon: 300, flipkart: 139, shopify: 221 },
  { name: 'Wed', amazon: 550, flipkart: 380, shopify: 229 },
  { name: 'Thu', amazon: 450, flipkart: 390, shopify: 200 },
  { name: 'Fri', amazon: 600, flipkart: 480, shopify: 218 },
  { name: 'Sat', amazon: 800, flipkart: 380, shopify: 250 },
  { name: 'Sun', amazon: 750, flipkart: 430, shopify: 210 },
];

const ALL_REVIEWS = [
  { id: 1, platform: 'Amazon', rating: 5, sentiment: 'Positive', text: 'Absolutely love the quality. Exceeded my expectations!', date: '2 hrs ago', user: 'Sarah J.' },
  { id: 2, platform: 'Flipkart', rating: 2, sentiment: 'Negative', text: 'Delivery was delayed by 3 days. Packaging was damaged.', date: '4 hrs ago', user: 'Rahul M.' },
  { id: 3, platform: 'Shopify', rating: 4, sentiment: 'Positive', text: 'Great product, but customer service could be a bit faster.', date: '5 hrs ago', user: 'Emily R.' },
  { id: 4, platform: 'Amazon', rating: 1, sentiment: 'Negative', text: 'Completely different color than shown in pictures.', date: '1 day ago', user: 'John D.' },
  { id: 5, platform: 'Shopify', rating: 5, sentiment: 'Positive', text: 'Best purchase of the year! Highly recommend.', date: '1 day ago', user: 'Michael B.' },
  { id: 6, platform: 'Flipkart', rating: 3, sentiment: 'Neutral', text: 'It is okay for the price. Not amazing, but functional.', date: '2 days ago', user: 'Priya K.' },
  { id: 7, platform: 'Amazon', rating: 4, sentiment: 'Positive', text: 'Good build quality overall.', date: '2 days ago', user: 'David W.' },
  { id: 8, platform: 'Amazon', rating: 5, sentiment: 'Positive', text: 'Seamless experience. Will buy again!', date: '3 days ago', user: 'Linda S.' },
];

// Reusable Components
const Card = ({ children, className = '', ...props }) => (
  <motion.div 
    whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
    className={`bg-[#121620] rounded-3xl border border-[#232936] shadow-2xl relative overflow-hidden backdrop-blur-3xl ${className}`}
    {...props}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
    <div className="relative z-10">{children}</div>
  </motion.div>
);

const Badge = ({ children, type }) => {
  const styles = {
    Positive: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Negative: 'bg-red-500/10 text-red-400 border-red-500/20',
    Neutral: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Amazon: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    Flipkart: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    Shopify: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  };
  return (
    <span className={`px-3 py-1 text-xs font-semibold tracking-wide rounded-full border ${styles[type] || 'bg-white/5 text-gray-400 border-white/10'}`}>
      {children}
    </span>
  );
};

export default function Dashboard() {
  const [filterPlatform, setFilterPlatform] = useState('All');
  const [filterSentiment, setFilterSentiment] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filteredReviews = useMemo(() => {
    return ALL_REVIEWS.filter(review => {
      const matchPlatform = filterPlatform === 'All' || review.platform === filterPlatform;
      const matchSentiment = filterSentiment === 'All' || review.sentiment === filterSentiment;
      const matchSearch = review.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          review.platform.toLowerCase().includes(searchQuery.toLowerCase());
      return matchPlatform && matchSentiment && matchSearch;
    });
  }, [filterPlatform, filterSentiment, searchQuery]);

  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-300 font-sans flex flex-col md:flex-row selection:bg-indigo-500/30">
      
      {/* Sidebar Focus Animation */}
      <motion.aside 
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full md:w-[280px] bg-[#0E121B] border-r border-[#1D2331] flex-shrink-0 flex flex-col md:min-h-screen relative z-20 shadow-[4px_0_24px_rgba(0,0,0,0.5)]"
      >
        <div className="p-8 flex items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25"
          >
            <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
          </motion.div>
          <span className="text-2xl font-black tracking-tight text-white drop-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400">
            Revlytics
          </span>
        </div>
        
        <nav className="flex-1 px-5 py-6 space-y-2">
          {[
            { icon: LayoutDashboard, label: 'Dashboard', active: true },
            { icon: MessageSquare, label: 'All Reviews' },
            { icon: TrendingUp, label: 'Analytics' },
            { icon: Users, label: 'Customers' },
            { icon: Settings, label: 'Settings' },
          ].map((item, idx) => (
            <motion.a 
              key={idx} 
              href="#"
              whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.03)" }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
                item.active 
                  ? 'bg-gradient-to-r from-indigo-500/10 to-transparent text-indigo-400 font-semibold border border-indigo-500/10' 
                  : 'text-gray-400 font-medium hover:text-white'
              }`}
            >
              <item.icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${item.active ? 'text-indigo-400' : 'text-gray-500 group-hover:text-indigo-400'}`} />
              {item.label}
              {item.active && (
                <motion.div layoutId="sidebar-active" className="absolute left-0 w-1 h-8 bg-indigo-500 rounded-r-full" />
              )}
            </motion.a>
          ))}
        </nav>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto overflow-x-hidden relative">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Topbar */}
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-[#0b0e14]/80 backdrop-blur-xl border-b border-[#1D2331] px-10 py-5 flex items-center justify-between sticky top-0 z-30"
        >
          <div className="flex items-center gap-4 flex-1">
            <motion.div 
              className={`relative max-w-lg w-full transition-all duration-300 ${isSearchFocused ? 'scale-[1.02]' : 'scale-100'}`}
            >
              <div className={`absolute inset-0 bg-indigo-500/20 blur-md rounded-2xl transition-opacity duration-300 ${isSearchFocused ? 'opacity-100' : 'opacity-0'}`} />
              <div className={`relative flex items-center bg-[#131824] border ${isSearchFocused ? 'border-indigo-500/50' : 'border-[#262C3A] hover:border-[#384050]'} rounded-2xl px-4 py-2.5 transition-colors`}>
                <Search className={`w-5 h-5 transition-colors ${isSearchFocused ? 'text-indigo-400' : 'text-gray-500'}`} />
                <input 
                  type="text" 
                  placeholder="Search reviews, trends, or platforms..." 
                  className="w-full bg-transparent border-none text-white placeholder-gray-500 text-sm font-medium focus:ring-0 outline-none ml-3"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                />
                <div className="hidden sm:flex items-center gap-1.5 ml-3 px-2 py-1 rounded-md bg-[#1D2331] text-xs font-semibold text-gray-400">
                  <Command className="w-3 h-3" />
                  <span>K</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="flex items-center gap-6">
            <motion.button 
              whileHover={{ rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-2.5 text-gray-400 hover:text-white transition-colors bg-[#131824] border border-[#262C3A] rounded-xl hover:border-[#384050]"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#131824]"></span>
            </motion.button>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#252b36] to-[#1a1f29] border-2 border-[#313847] flex items-center justify-center cursor-pointer overflow-hidden shadow-lg"
            >
              <img src="https://ui-avatars.com/api/?name=Admin+User&background=6366f1&color=fff&rounded=true" alt="User avatar" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </motion.header>

        {/* Dashboard Content */}
        <div className="flex-1 p-10">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mb-10"
          >
            <h1 className="text-3xl font-black text-white tracking-tight">Overview</h1>
            <p className="text-gray-400 mt-2 text-lg font-medium">Customer sentiment metrics across all platforms.</p>
          </motion.div>

          {/* Core Stats */}
          <motion.div 
            variants={containerVariants}
            initial="hidden" animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10"
          >
            <motion.div variants={itemVariants}>
              <Card className="p-7 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-500" />
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#1A1F30] border border-[#2D334A] text-indigo-400 flex items-center justify-center shadow-inner">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <span className="flex items-center gap-1 text-sm font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-lg border border-emerald-400/20">
                    <TrendingUp className="w-3.5 h-3.5" /> +12%
                  </span>
                </div>
                <h3 className="text-4xl font-black text-white mb-2 tracking-tight">10,000</h3>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Total Reviews</p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-7 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all duration-500" />
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#152B24] border border-[#224A3B] text-emerald-400 flex items-center justify-center shadow-inner">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-4xl font-black text-white mb-2 tracking-tight">68%</h3>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Positive</p>
                </div>
                <div className="w-full bg-[#1A202C] rounded-full h-2 overflow-hidden border border-[#2D3748]">
                  <motion.div initial={{ width: 0 }} animate={{ width: '68%' }} transition={{ duration: 1, delay: 0.5 }} className="bg-emerald-400 h-full rounded-full relative"><div className="absolute inset-0 bg-white/20 w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3) 50%, transparent)' }} /></motion.div>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-7 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all duration-500" />
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#2A2315] border border-[#483A20] text-amber-400 flex items-center justify-center shadow-inner">
                    <Activity className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-4xl font-black text-white mb-2 tracking-tight">20%</h3>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Neutral</p>
                </div>
                <div className="w-full bg-[#1A202C] rounded-full h-2 overflow-hidden border border-[#2D3748]">
                  <motion.div initial={{ width: 0 }} animate={{ width: '20%' }} transition={{ duration: 1, delay: 0.6 }} className="bg-amber-400 h-full rounded-full relative"><div className="absolute inset-0 bg-white/20 w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3) 50%, transparent)' }} /></motion.div>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="p-7 relative overflow-hidden group">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-500/10 rounded-full blur-2xl group-hover:bg-red-500/20 transition-all duration-500" />
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#2D161A] border border-[#4F252C] text-red-500 flex items-center justify-center shadow-inner">
                    <ThumbsDown className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-4xl font-black text-white mb-2 tracking-tight">12%</h3>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Negative</p>
                </div>
                <div className="w-full bg-[#1A202C] rounded-full h-2 overflow-hidden border border-[#2D3748]">
                  <motion.div initial={{ width: 0 }} animate={{ width: '12%' }} transition={{ duration: 1, delay: 0.7 }} className="bg-red-500 h-full rounded-full relative"><div className="absolute inset-0 bg-white/20 w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3) 50%, transparent)' }} /></motion.div>
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Charts & Insights */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
            
            {/* Trend Chart */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="xl:col-span-2"
            >
              <Card className="p-8 h-full flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Review Volume Trends</h3>
                    <p className="text-sm text-gray-400">Daily breakdown by platform</p>
                  </div>
                  <motion.select 
                    whileFocus={{ scale: 1.05 }}
                    className="bg-[#1A202E] border border-[#2D3547] text-sm font-medium text-white rounded-xl py-2 px-4 focus:ring-2 focus:ring-indigo-500 outline-none hover:border-indigo-500/50 cursor-pointer shadow-sm transition-all"
                  >
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </motion.select>
                </div>
                <div className="flex-1 w-full min-h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorAmz" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.4}/>
                          <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorFlp" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={COLORS.secondary} stopOpacity={0.4}/>
                          <stop offset="95%" stopColor={COLORS.secondary} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#1F2937" strokeOpacity={0.5} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#6B7280', fontWeight: 500 }} dy={15} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#6B7280', fontWeight: 500 }} dx={-10} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#0F172A', borderRadius: '16px', border: '1px solid #1E293B', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}
                        itemStyle={{ color: '#F8FAFC', fontWeight: 600 }}
                        cursor={{ stroke: '#334155', strokeWidth: 1.5, strokeDasharray: '4 4' }}
                      />
                      <Area type="monotone" dataKey="amazon" name="Amazon" stroke={COLORS.primary} strokeWidth={4} fillOpacity={1} fill="url(#colorAmz)" activeDot={{ r: 8, strokeWidth: 2, stroke: '#1E1E2F' }} />
                      <Area type="monotone" dataKey="flipkart" name="Flipkart" stroke={COLORS.secondary} strokeWidth={4} fillOpacity={1} fill="url(#colorFlp)" activeDot={{ r: 8, strokeWidth: 2, stroke: '#1E1E2F' }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </motion.div>

            {/* Sentiment Pie */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="p-8 h-full flex flex-col">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Sentiment Split</h3>
                  <p className="text-sm text-gray-400">Total proportion of feedback</p>
                </div>
                <div className="flex-1 min-h-[250px] relative flex items-center justify-center pt-8">
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-8">
                    <span className="text-3xl font-black text-white">68%</span>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Positive</span>
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={sentimentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={75}
                        outerRadius={105}
                        paddingAngle={6}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={8}
                      >
                        {sentimentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} style={{ filter: `drop-shadow(0px 4px 12px ${PIE_COLORS[index % PIE_COLORS.length]}40)` }} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: '1px solid #1E293B' }} 
                        itemStyle={{ color: '#F8FAFC' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-5 mt-6 pt-6 border-t border-[#1F2937]">
                  {sentimentData.map((item, idx) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)]" style={{ backgroundColor: PIE_COLORS[idx], boxShadow: `0 0 10px ${PIE_COLORS[idx]}80` }}></div>
                      <span className="text-sm font-bold text-gray-400">{item.name}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Top Insights */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mb-10"
          >
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">AI Driven Insights</h3>
                  <p className="text-sm text-gray-400">Automatically extracted trends</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Positives */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="bg-[#0b291d] rounded-2xl p-6 border border-[#134933] shadow-lg shadow-emerald-500/5 relative overflow-hidden"
                >
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
                  <div className="flex items-center gap-3 mb-6 text-emerald-400 font-bold text-lg">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <ThumbsUp className="w-4 h-4" /> 
                    </div>
                    Top Positive Highlights
                  </div>
                  <ul className="space-y-4 relative z-10">
                    <li className="flex items-start gap-4">
                      <div className="mt-1 w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                      <div>
                        <p className="text-base font-bold text-white mb-1">Great Build Quality</p>
                        <p className="text-xs text-emerald-400/80 font-medium">Mentioned in 840 recent reviews</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="mt-1 w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>
                      <div>
                        <p className="text-base font-bold text-white mb-1">Fast Shipping</p>
                        <p className="text-xs text-emerald-400/80 font-medium">Mentioned in 620 recent reviews</p>
                      </div>
                    </li>
                  </ul>
                </motion.div>

                {/* Negatives */}
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="bg-[#2a1318] rounded-2xl p-6 border border-[#4d1d26] shadow-lg shadow-red-500/5 relative overflow-hidden"
                >
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-red-500/10 rounded-full blur-3xl" />
                  <div className="flex items-center gap-3 mb-6 text-red-400 font-bold text-lg">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                      <ThumbsDown className="w-4 h-4" /> 
                    </div>
                    Top Recurring Complaints
                  </div>
                  <ul className="space-y-5 relative z-10">
                    <li className="flex items-start gap-4">
                      <div className="mt-1 w-2 h-2 rounded-full bg-red-400 flex-shrink-0 shadow-[0_0_8px_rgba(248,113,113,0.8)]"></div>
                      <div className="flex-1">
                        <div className="flex justify-between items-end mb-2">
                          <p className="text-base font-bold text-white">Late Delivery</p>
                          <p className="text-xs text-red-400/80 font-medium">340 mentions</p>
                        </div>
                        <div className="w-full bg-[#180A0D] rounded-full h-1.5 border border-[#3A1820]"><div className="bg-gradient-to-r from-red-600 to-red-400 h-1.5 rounded-full shadow-[0_0_5px_rgba(248,113,113,0.5)]" style={{width: '60%'}}></div></div>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="mt-1 w-2 h-2 rounded-full bg-red-400 flex-shrink-0 shadow-[0_0_8px_rgba(248,113,113,0.8)]"></div>
                      <div className="flex-1">
                        <div className="flex justify-between items-end mb-2">
                          <p className="text-base font-bold text-white">Damaged Packaging</p>
                          <p className="text-xs text-red-400/80 font-medium">150 mentions</p>
                        </div>
                        <div className="w-full bg-[#180A0D] rounded-full h-1.5 border border-[#3A1820]"><div className="bg-gradient-to-r from-red-600 to-red-400 h-1.5 rounded-full shadow-[0_0_5px_rgba(248,113,113,0.5)]" style={{width: '30%'}}></div></div>
                      </div>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Recent Reviews Table */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Card className="overflow-hidden">
              <div className="p-8 border-b border-[#232A3B] flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#181D29]/50">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Recent Feedback</h3>
                  <p className="text-sm text-gray-400">Real-time pulse of customer reviews</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-4">
                  <div className="relative group">
                    <select 
                      className="appearance-none pl-5 pr-12 py-2.5 border border-[#2D3342] rounded-xl text-sm font-bold text-gray-200 bg-[#121620] hover:bg-[#1A1F2D] hover:border-[#3A4358] focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer shadow-sm"
                      value={filterPlatform}
                      onChange={(e) => setFilterPlatform(e.target.value)}
                    >
                      <option value="All">All Platforms</option>
                      <option value="Amazon">Amazon</option>
                      <option value="Flipkart">Flipkart</option>
                      <option value="Shopify">Shopify</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none group-hover:text-gray-300 transition-colors" />
                  </div>
                  
                  <div className="relative group">
                    <select 
                      className="appearance-none pl-5 pr-12 py-2.5 border border-[#2D3342] rounded-xl text-sm font-bold text-gray-200 bg-[#121620] hover:bg-[#1A1F2D] hover:border-[#3A4358] focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer shadow-sm"
                      value={filterSentiment}
                      onChange={(e) => setFilterSentiment(e.target.value)}
                    >
                      <option value="All">All Sentiments</option>
                      <option value="Positive">Positive</option>
                      <option value="Neutral">Neutral</option>
                      <option value="Negative">Negative</option>
                    </select>
                    <Filter className="w-4 h-4 text-gray-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none group-hover:text-gray-300 transition-colors" />
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="bg-[#10141D] text-gray-400 text-xs uppercase font-extrabold tracking-wider border-b border-[#232A3B]">
                    <tr>
                      <th className="px-8 py-5">Customer</th>
                      <th className="px-8 py-5">Platform</th>
                      <th className="px-8 py-5">Rating</th>
                      <th className="px-8 py-5">Sentiment</th>
                      <th className="px-8 py-5">Review Snippet</th>
                      <th className="px-8 py-5 text-right">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D2330]">
                    <AnimatePresence>
                      {filteredReviews.length > 0 ? (
                        filteredReviews.map((review, idx) => (
                          <motion.tr 
                            key={review.id} 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ delay: idx * 0.05 }}
                            className="hover:bg-[#1A1F2D]/60 transition-colors group cursor-pointer"
                          >
                            <td className="px-8 py-5 whitespace-nowrap">
                              <span className="font-bold text-white flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#2A3042] to-[#1E2330] flex items-center justify-center text-xs font-black shadow-inner border border-[#31384B]">
                                  {review.user.charAt(0)}
                                </div>
                                {review.user}
                              </span>
                            </td>
                            <td className="px-8 py-5 whitespace-nowrap">
                              <Badge type={review.platform}>{review.platform}</Badge>
                            </td>
                            <td className="px-8 py-5 whitespace-nowrap">
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_3px_rgba(251,191,36,0.6)]' : 'text-[#2D3342] fill-[#2D3342]'}`} />
                                ))}
                              </div>
                            </td>
                            <td className="px-8 py-5 whitespace-nowrap">
                              <Badge type={review.sentiment}>{review.sentiment}</Badge>
                            </td>
                            <td className="px-8 py-5 max-w-sm">
                              <p className="text-gray-400 truncate font-medium group-hover:text-gray-200 transition-colors">
                                "{review.text}"
                              </p>
                            </td>
                            <td className="px-8 py-5 whitespace-nowrap text-right text-gray-500 font-semibold tracking-wide">
                              {review.date}
                            </td>
                          </motion.tr>
                        ))
                      ) : (
                        <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                          <td colSpan="6" className="px-8 py-20 text-center">
                            <div className="flex flex-col items-center justify-center text-gray-500">
                              <Search className="w-12 h-12 mb-4 opacity-20" />
                              <p className="text-lg font-bold">No reviews found</p>
                              <p className="text-sm">Try adjusting your filters or search query.</p>
                            </div>
                          </td>
                        </motion.tr>
                      )}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
