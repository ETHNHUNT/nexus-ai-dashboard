import { useState, useEffect } from 'react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Brain, TrendingUp, Users, DollarSign, ShoppingCart, Zap, MessageSquare, Send, Sparkles, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react'

const generateData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return months.map((name, i) => ({
    name,
    revenue: Math.floor(40000 + Math.random() * 30000 + i * 2000),
    users: Math.floor(2000 + Math.random() * 1500 + i * 100),
    orders: Math.floor(800 + Math.random() * 600 + i * 50),
  }))
}

const categoryData = [
  { name: 'Electronics', value: 35, color: '#6366f1' },
  { name: 'Clothing', value: 25, color: '#8b5cf6' },
  { name: 'Home & Garden', value: 20, color: '#a78bfa' },
  { name: 'Sports', value: 12, color: '#c4b5fd' },
  { name: 'Other', value: 8, color: '#ddd6fe' },
]

const recentActivity = [
  { id: 1, type: 'order', message: 'New order #4829 from Premium Customer', time: '2 min ago', status: 'success' },
  { id: 2, type: 'alert', message: 'Inventory low for Product SKU-7734', time: '15 min ago', status: 'warning' },
  { id: 3, type: 'ai', message: 'AI detected 23% growth in mobile traffic', time: '1 hr ago', status: 'info' },
  { id: 4, type: 'order', message: 'Refund processed for order #4821', time: '2 hr ago', status: 'info' },
  { id: 5, type: 'success', message: 'Campaign "Summer Blast" reached 10K impressions', time: '3 hr ago', status: 'success' },
  { id: 6, type: 'ai', message: 'Churn prediction: 3 accounts flagged for review', time: '4 hr ago', status: 'warning' },
]

const aiInsights = [
  {
    title: 'Revenue Forecast',
    content: 'Based on current trends, Q4 revenue is projected to reach $485K, a 12% increase vs last quarter. Key driver: holiday season uplift in Electronics category.',
    trend: 'up',
    confidence: 94,
  },
  {
    title: 'Customer Behavior',
    content: 'Mobile conversion rate increased 18% after checkout optimization. Average session duration now 4m 32s. Cart abandonment decreased by 7%.',
    trend: 'up',
    confidence: 87,
  },
  {
    title: 'Anomaly Detection',
    content: 'Unusual traffic spike detected from region APAC between 2-4 AM UTC. Potential bot activity flagged for review. No revenue impact detected.',
    trend: 'neutral',
    confidence: 76,
  },
]

function KpiCard({ icon: Icon, label, value, change, positive, color }) {
  return (
    <div className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-5 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className={`text-sm font-medium flex items-center gap-1 ${positive ? 'text-emerald-400' : 'text-rose-400'}`}>
          <TrendingUp className={`w-3.5 h-3.5 ${!positive ? 'rotate-180' : ''}`} />
          {change}
        </span>
      </div>
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  )
}

function ActivityItem({ item }) {
  const StatusIcon = item.status === 'success' ? CheckCircle2 : item.status === 'warning' ? AlertTriangle : Activity
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-700/50 last:border-0">
      <StatusIcon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${item.status === 'success' ? 'text-emerald-400' : item.status === 'warning' ? 'text-amber-400' : 'text-blue-400'}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-200 leading-snug">{item.message}</p>
        <p className="text-xs text-gray-500 mt-1">{item.time}</p>
      </div>
    </div>
  )
}

function ChatInterface({ onClose }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm your AI analytics assistant. Ask me about revenue trends, customer behavior, anomalies, or any metric on this dashboard. How can I help?" }
  ])
  const [input, setInput] = useState('')

  const aiResponses = [
    "Based on the dashboard data, revenue is trending upward with a 12.3% MoM growth. The Electronics category is driving most of this growth.",
    "I've analyzed the user acquisition channels. Organic search contributes 42% of new users, followed by paid social at 28%. Consider increasing SEO investment.",
    "The anomaly I detected earlier has been resolved. It was a scheduled traffic simulation, not a bot. No action needed.",
    "Customer retention rate stands at 78.3% this quarter. I recommend focusing on the 21.7% churn segment — they show decreased engagement after day 14.",
    "Projected revenue for next month: ~$52K based on current trajectory. Key variables: holiday seasonality, new campaign launch, and APAC expansion.",
    "The mobile traffic spike you asked about correlates with our new PWA launch on Aug 15. Conversion rate on mobile is up 18% since then.",
  ]
  let responseIndex = 0

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = { role: 'user', content: input }
    const aiMsg = { role: 'assistant', content: aiResponses[responseIndex % aiResponses.length] }
    responseIndex++
    setMessages(prev => [...prev, userMsg, aiMsg])
    setInput('')
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl w-full max-w-2xl border border-gray-700 shadow-2xl flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between p-5 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">AI Analytics Assistant</h3>
              <p className="text-xs text-gray-400">Powered by advanced data analysis</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-md'
                  : 'bg-gray-700 text-gray-200 rounded-bl-md'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-gray-700">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about your data, trends, or get recommendations..."
              className="flex-1 bg-gray-900 text-white rounded-xl px-4 py-3 text-sm border border-gray-600 focus:border-indigo-500 focus:outline-none placeholder-gray-500"
            />
            <button onClick={handleSend} className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-3 rounded-xl transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function InsightCard({ insight }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50 hover:border-indigo-500/30 transition-all duration-200">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h4 className="text-sm font-semibold text-white">{insight.title}</h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">{insight.confidence}% confidence</span>
          <span className={`w-2 h-2 rounded-full ${insight.trend === 'up' ? 'bg-emerald-400' : 'bg-gray-500'}`} />
        </div>
      </div>
      <p className={`text-sm text-gray-300 leading-relaxed ${!expanded ? 'line-clamp-2' : ''}`}>{insight.content}</p>
      <button onClick={() => setExpanded(!expanded)} className="text-xs text-indigo-400 hover:text-indigo-300 mt-2 font-medium">
        {expanded ? 'Show less' : 'Read more'}
      </button>
    </div>
  )
}

export default function App() {
  const [data] = useState(generateData())
  const [chatOpen, setChatOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0)
  const totalUsers = data.reduce((sum, d) => sum + d.users, 0)
  const totalOrders = data.reduce((sum, d) => sum + d.orders, 0)

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Nexus AI Dashboard</h1>
              <p className="text-xs text-gray-500">Real-time analytics & AI insights</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500 hidden sm:block">
              {currentTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} • Updated {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button
              onClick={() => setChatOpen(true)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Ask AI</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard icon={DollarSign} label="Total Revenue" value={`$${(totalRevenue / 1000).toFixed(0)}K`} change="+12.3%" positive={true} color="bg-indigo-500" />
          <KpiCard icon={Users} label="Active Users" value={totalUsers.toLocaleString()} change="+8.7%" positive={true} color="bg-purple-500" />
          <KpiCard icon={ShoppingCart} label="Total Orders" value={totalOrders.toLocaleString()} change="+15.2%" positive={true} color="bg-violet-500" />
          <KpiCard icon={TrendingUp} label="Conversion Rate" value="3.24%" change="+0.4%" positive={true} color="bg-fuchsia-500" />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-gray-800/60 backdrop-blur-sm rounded-xl p-5 border border-gray-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Revenue Trend</h3>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>Revenue</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>Users</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}K`} />
                <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="users" stroke="#a855f7" strokeWidth={2.5} fill="url(#colorUsers)" yAxisId={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Category Distribution */}
          <div className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-5 border border-gray-700/50">
            <h3 className="text-white font-semibold mb-4">Sales by Category</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '12px', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-3">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: cat.color }}></span>
                    <span className="text-gray-300">{cat.name}</span>
                  </div>
                  <span className="text-gray-400 font-medium">{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Orders Chart + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders Bar Chart */}
          <div className="lg:col-span-2 bg-gray-800/60 backdrop-blur-sm rounded-xl p-5 border border-gray-700/50">
            <h3 className="text-white font-semibold mb-4">Monthly Orders</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="orders" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Activity Feed */}
          <div className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-5 border border-gray-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Live Activity</h3>
              <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Live
              </span>
            </div>
            <div className="space-y-0 max-h-[260px] overflow-y-auto">
              {recentActivity.map((item) => (
                <ActivityItem key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-semibold text-white">AI-Generated Insights</h2>
            <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">
              Updated hourly
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiInsights.map((insight, i) => (
              <InsightCard key={i} insight={insight} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-800 pt-4 pb-6 text-center">
          <p className="text-xs text-gray-500">
            Nexus AI Dashboard v1.0 • Built with React, Vite, Recharts, Tailwind CSS & AI integration
          </p>
        </footer>
      </main>

      {/* Chat Modal */}
      {chatOpen && <ChatInterface onClose={() => setChatOpen(false)} />}
    </div>
  )
}
