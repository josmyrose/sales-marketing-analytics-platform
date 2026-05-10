import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useQuery } from '@tanstack/react-query'
import {
  BarChart3,
  Bell,
  Bot,
  ChevronDown,
  Database,
  LineChart,
  Lock,
  Moon,
  PieChart as PieChartIcon,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumFractionDigits: 1,
})

const navItems = [
  { label: 'Overview', icon: BarChart3, active: true },
  { label: 'Forecasting', icon: LineChart },
  { label: 'Attribution', icon: PieChartIcon },
  { label: 'Accounts', icon: Users },
  { label: 'AI Insights', icon: Sparkles },
  { label: 'Security', icon: ShieldCheck },
]

function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/analytics/dashboard`, {
        headers: { Authorization: 'Bearer demo-portfolio-token' },
      })

      if (!response.ok) {
        throw new Error('Unable to load dashboard metrics')
      }

      return response.json()
    },
  })
}

function App() {
  const { data, isLoading, isError } = useDashboard()

  if (isLoading) {
    return <Shell state="loading" />
  }

  if (isError) {
    return <Shell state="error" />
  }

  return <Shell data={data} />
}

function Shell({ data, state }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-slate-950/95 px-4 py-5 lg:block">
          <div className="flex items-center gap-3 px-2">
            <div className="grid size-10 place-items-center rounded-lg bg-cyan-400 text-slate-950">
              <TrendingUp size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">RevIntel</p>
              <p className="text-xs text-slate-400">Revenue OS</p>
            </div>
          </div>

          <nav className="mt-8 space-y-1">
            {navItems.map((item) => (
              <button
                className={`flex h-11 w-full items-center gap-3 rounded-md px-3 text-sm transition ${
                  item.active
                    ? 'bg-cyan-400/10 text-cyan-200 ring-1 ring-cyan-400/20'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
                key={item.label}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <Lock size={16} />
              Auth enabled
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-400">
              Demo token session with role-based dashboard access and protected API calls.
            </p>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <Header />
          {state ? <StatusPanel state={state} /> : <Dashboard data={data} />}
        </main>
      </div>
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/85 px-4 py-4 backdrop-blur xl:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-300">Executive dashboard</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-normal text-white md:text-3xl">
            Revenue Intelligence
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden h-10 items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 text-sm text-slate-400 md:flex">
            <Search size={16} />
            Search accounts, channels
          </div>
          <IconButton title="Dark mode">
            <Moon size={18} />
          </IconButton>
          <IconButton title="Alerts">
            <Bell size={18} />
          </IconButton>
          <button className="flex h-10 items-center gap-2 rounded-md bg-white px-3 text-sm font-medium text-slate-950">
            Maria Chen
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </header>
  )
}

function Dashboard({ data }) {
  const colors = ['#22d3ee', '#a3e635', '#f59e0b', '#fb7185']

  return (
    <div className="space-y-5 px-4 py-5 xl:px-8">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.kpis.map((kpi) => (
          <MetricCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <Panel
          eyebrow="Forecasting"
          title="Revenue trend and 90-day outlook"
          action="Live model"
        >
          <div className="h-80">
            <ResponsiveContainer>
              <ComposedChart data={data.revenueTrend}>
                <CartesianGrid stroke="#1f2937" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `${value / 1000}k`} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Area dataKey="revenue" fill="#22d3ee22" stroke="#22d3ee" strokeWidth={2} />
                <Line dataKey="forecast" stroke="#a3e635" strokeDasharray="5 5" strokeWidth={2} />
                <Bar dataKey="pipeline" fill="#334155" radius={[4, 4, 0, 0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel eyebrow="AI insights" title="Recommended actions" action="GPT-ready">
          <div className="space-y-3">
            {data.insights.map((insight) => (
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4" key={insight.title}>
                <div className="flex items-start gap-3">
                  <div className="mt-1 grid size-8 shrink-0 place-items-center rounded-md bg-cyan-400/10 text-cyan-200">
                    <Bot size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{insight.title}</p>
                    <p className="mt-1 text-sm leading-5 text-slate-400">{insight.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <Panel eyebrow="Attribution" title="Revenue by channel">
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={data.channels}>
                <CartesianGrid stroke="#1f2937" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `${value / 1000}k`} tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="revenue" radius={[5, 5, 0, 0]}>
                  {data.channels.map((entry, index) => (
                    <Cell fill={colors[index % colors.length]} key={entry.name} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel eyebrow="Funnel" title="Conversion quality">
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={data.funnel}>
                <CartesianGrid stroke="#1f2937" vertical={false} />
                <XAxis dataKey="stage" stroke="#94a3b8" tickLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} />
                <Tooltip content={<ChartTooltip />} />
                <Area dataKey="users" fill="#a3e63522" stroke="#a3e635" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel eyebrow="Backend" title="Platform services">
          <div className="grid gap-3">
            {data.platform.map((item) => (
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] p-3" key={item.label}>
                <div className="flex items-center gap-3">
                  <div className="grid size-9 place-items-center rounded-md bg-white/5 text-cyan-200">
                    {item.label === 'PostgreSQL' ? <Database size={17} /> : <Settings size={17} />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-xs text-slate-400">{item.detail}</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-medium text-emerald-300">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <Panel eyebrow="Segmentation" title="Account mix">
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data.segments} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={4}>
                  {data.segments.map((entry, index) => (
                    <Cell fill={colors[index % colors.length]} key={entry.name} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel eyebrow="Priority accounts" title="Expansion pipeline">
          <div className="overflow-hidden rounded-lg border border-white/10">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-white/[0.04] text-xs uppercase tracking-[0.12em] text-slate-400">
                <tr>
                  <th className="px-4 py-3">Account</th>
                  <th className="px-4 py-3">Stage</th>
                  <th className="px-4 py-3">Health</th>
                  <th className="px-4 py-3">Forecast</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {data.accounts.map((account) => (
                  <tr className="text-slate-300" key={account.name}>
                    <td className="px-4 py-4 font-medium text-white">{account.name}</td>
                    <td className="px-4 py-4">{account.stage}</td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-cyan-400/10 px-2 py-1 text-xs text-cyan-200">{account.health}</span>
                    </td>
                    <td className="px-4 py-4">{currency.format(account.forecast)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </section>
    </div>
  )
}

function MetricCard({ label, value, change, format, icon }) {
  const Icon = icon === 'target' ? Target : icon === 'users' ? Users : icon === 'sparkles' ? Sparkles : TrendingUp
  const formatted =
    format === 'currency'
      ? currency.format(value)
      : format === 'percent'
        ? percent.format(value / 100)
        : format === 'multiplier'
          ? `${value}x`
          : value.toLocaleString()

  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/10">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-400">{label}</p>
        <div className="grid size-9 place-items-center rounded-md bg-white/5 text-cyan-200">
          <Icon size={18} />
        </div>
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-normal text-white">{formatted}</p>
      <p className="mt-2 text-sm text-emerald-300">{change}</p>
    </div>
  )
}

function Panel({ eyebrow, title, action, children }) {
  return (
    <div className="rounded-lg border border-white/10 bg-slate-900/70 p-5 shadow-2xl shadow-black/10">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">{eyebrow}</p>
          <h2 className="mt-1 text-lg font-semibold tracking-normal text-white">{title}</h2>
        </div>
        {action && <span className="rounded-full border border-cyan-400/20 px-3 py-1 text-xs text-cyan-200">{action}</span>}
      </div>
      {children}
    </div>
  )
}

function IconButton({ title, children }) {
  return (
    <button className="grid size-10 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10" title={title}>
      {children}
    </button>
  )
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-md border border-white/10 bg-slate-950/95 p-3 text-sm shadow-xl">
      <p className="mb-2 font-medium text-white">{label}</p>
      {payload.map((item) => (
        <p className="text-slate-300" key={item.dataKey} style={{ color: item.color }}>
          {item.name}: {typeof item.value === 'number' && item.value > 1000 ? currency.format(item.value) : item.value}
        </p>
      ))}
    </div>
  )
}

function StatusPanel({ state }) {
  return (
    <div className="grid min-h-[70vh] place-items-center px-4">
      <div className="rounded-lg border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-lg font-semibold text-white">{state === 'loading' ? 'Loading revenue workspace' : 'API unavailable'}</p>
        <p className="mt-2 text-sm text-slate-400">
          {state === 'loading' ? 'Fetching dashboard metrics through TanStack Query.' : 'Start FastAPI on port 8000 and refresh the dashboard.'}
        </p>
      </div>
    </div>
  )
}

export default App
