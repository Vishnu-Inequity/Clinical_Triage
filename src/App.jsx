import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';
import LoginPage from './LoginPage.jsx';
import { 
  LayoutDashboard, 
  Bot, 
  History, 
  FileText, 
  Library, 
  Search, 
  Bell, 
  Settings, 
  Lightbulb, 
  HelpCircle, 
  LogOut, 
  Menu, 
  X,
  BrainCircuit,
  ClipboardCheck,
  Map as MapIcon,
  Stethoscope,
  Calendar,
  Thermometer,
  Sun,
  Wind,
  Droplets,
  Upload,
  MessageSquare,
  Hospital,
  ChevronRight,
  AlertCircle,
  Activity,
  Download,
  Plus,
  CheckCircle,
  FlaskConical,
  FileCheck,
  Share2,
  ChevronDown,
  Filter,
  Moon,
  Utensils,
  Brain,
  ArrowRight,
  Clock,
  Bookmark,
  Scale,
  Pill,
  Heart,
  Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SidebarItem = ({ icon: Icon, label, active = false, onClick }) => (
  <button 
    onClick={onClick}
    style={active ? {
      backgroundColor: 'var(--th-border)',
      color: 'var(--th-text)',
      borderLeft: '2px solid var(--th-accent)',
      fontWeight: 700
    } : {
      color: 'var(--th-text-secondary)'
    }}
    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 text-left ${
      active ? '' : 'hover:opacity-80'
    }`}
    onMouseEnter={e => { if (!active) e.currentTarget.style.backgroundColor = 'var(--th-border-subtle)'; }}
    onMouseLeave={e => { if (!active) e.currentTarget.style.backgroundColor = ''; }}
  >
    <Icon size={20} />
    <span className="text-[13px]">{label}</span>
  </button>
);

const ModuleCard = ({ icon: Icon, title, description, colorClass = "bg-secondary-container" }) => (
  <div className="rounded-xl p-5 transition-all cursor-pointer group" style={{ backgroundColor: 'var(--th-bg-card)', border: '1px solid var(--th-border)', boxShadow: 'var(--th-shadow-card)' }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--th-shadow-elevated)'}
    onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--th-shadow-card)'}
  >
    <div className={`w-10 h-10 rounded-full ${colorClass} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
      <Icon size={20} style={{ color: 'var(--th-text-secondary)' }} />
    </div>
    <h3 className="font-semibold text-[15px] mb-2" style={{ color: 'var(--th-text)' }}>{title}</h3>
    <p className="text-[13px] leading-relaxed" style={{ color: 'var(--th-text-secondary)' }}>{description}</p>
  </div>
);

const VisitRow = ({ concern, domain, date, status }) => (
  <tr className="transition-colors" style={{ borderBottom: '1px solid var(--th-border)' }}
    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--th-bg-card-hover)'}
    onMouseLeave={e => e.currentTarget.style.backgroundColor = ''}
  >
    <td className="py-4 px-4 text-sm font-medium" style={{ color: 'var(--th-text)' }}>{concern}</td>
    <td className="py-4 px-4 text-sm" style={{ color: 'var(--th-text-secondary)' }}>{domain}</td>
    <td className="py-4 px-4 text-sm" style={{ color: 'var(--th-text-secondary)' }}>{date}</td>
    <td className="py-4 px-4 text-sm">
      <span className="px-2 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider" style={{ backgroundColor: 'var(--th-badge-bg)', color: 'var(--th-text-secondary)' }}>
        {status}
      </span>
    </td>
  </tr>
);

const DashboardView = ({ user }) => {  
  const firstName = user?.fullName?.split(' ')[0] || 'there';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return (
  <div className="flex-1 flex flex-col lg:flex-row gap-8 h-full min-h-0 w-full overflow-hidden p-6 lg:p-10">
    <div className="flex-1 flex flex-col gap-8 min-w-0 h-full overflow-y-auto pr-4 custom-scrollbar min-h-0 pb-10">
      {/* Header */}
      <div className="shrink-0">
        <h1 className="text-3xl font-bold tracking-tight mb-1" style={{ color: 'var(--th-text)' }}>{greeting}, {firstName}</h1>
        <p className="text-lg" style={{ color: 'var(--th-text-secondary)' }}>Here is your health summary for today.</p>
      </div>

      {/* Quick Assessment */}
      <section className="rounded-xl p-6 shrink-0" style={{ backgroundColor: 'var(--th-bg-card)', border: '1px solid var(--th-border)', boxShadow: 'var(--th-shadow-card)' }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h2 className="text-[18px] font-semibold flex items-center gap-3" style={{ color: 'var(--th-text)' }}>
            <BrainCircuit style={{ color: 'var(--th-accent)' }} size={20} />
            How are you feeling today?
          </h2>
          <button className="px-4 py-2 rounded text-[13px] font-medium transition-colors flex items-center gap-2 w-fit" style={{ backgroundColor: 'var(--th-accent)', color: 'var(--th-accent-text)' }}>
            <FileText size={16} />
            Get Assessment
          </button>
        </div>
        <textarea 
          placeholder="Describe any symptoms, pain, or general well-being..."
          className="w-full min-h-[100px] p-4 rounded-lg text-sm outline-none transition-all resize-none"
          style={{ backgroundColor: 'var(--th-bg-input)', border: '1px solid var(--th-border-input)', color: 'var(--th-text)' }}
        />
      </section>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 shrink-0">
        <ModuleCard 
          icon={Stethoscope} 
          title="Check Symptoms" 
          description="Analyze your current symptoms with our AI to get possible conditions."
          colorClass="bg-[#E2E2E2]"
        />
        <ModuleCard 
          icon={ClipboardCheck} 
          title="Verify Information" 
          description="Fact-check health advice or articles you've found online."
          colorClass="bg-[#E2E2E2]"
        />
        <ModuleCard 
          icon={MapIcon} 
          title="My Health Map" 
          description="Visualize your health journey, past conditions, and milestones."
          colorClass="bg-[#E2E2E2]"
        />
        <ModuleCard 
          icon={Library} 
          title="Health Library" 
          description="Access curated medical articles, research, and wellness tips."
          colorClass="bg-[#E2E2E2]"
        />
      </div>

      {/* Activity Table */}
      <section className="rounded-xl overflow-hidden mb-4 shrink-0" style={{ border: '1px solid var(--th-border)', backgroundColor: 'var(--th-bg-card)' }}>
        <div className="px-6 py-4 flex justify-between items-center" style={{ borderBottom: '1px solid var(--th-border)', backgroundColor: 'var(--th-bg-sidebar)' }}>
          <h2 className="text-[16px] font-semibold" style={{ color: 'var(--th-text)' }}>My Recent Visits</h2>
          <button className="text-[13px] font-medium flex items-center" style={{ color: 'var(--th-accent)' }}>
            View All <ChevronRight size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead style={{ backgroundColor: 'var(--th-bg-table-header)', borderBottom: '1px solid var(--th-border)' }}>
              <tr className="text-[11px] uppercase tracking-wider font-semibold" style={{ color: 'var(--th-text-muted)' }}>
                <th className="py-3 px-4">Concern</th>
                <th className="py-3 px-4">Domain</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              <VisitRow 
                concern="Routine Checkup" 
                domain="General Practice" 
                date="Oct 12, 2023" 
                status="Completed" 
              />
              <VisitRow 
                concern="Persistent Cough" 
                domain="Pulmonology" 
                date="Sep 28, 2023" 
                status="Completed" 
              />
              <VisitRow 
                concern="Dental Cleaning" 
                domain="Dentistry" 
                date="Aug 05, 2023" 
                status="Completed" 
              />
            </tbody>
          </table>
        </div>
      </section>
    </div>

    {/* Right Sidebar Area */}
    <aside className="w-full lg:w-[320px] flex flex-col gap-6 shrink-0 h-full overflow-y-auto pr-2 custom-scrollbar pb-10 min-h-0">
      {/* Doctor Info */}
      <div className="rounded-xl p-6 flex flex-col items-center text-center shrink-0" style={{ backgroundColor: 'var(--th-bg-card)', border: '1px solid var(--th-border)', boxShadow: 'var(--th-shadow-card)' }}>
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ9kjLCvBorMTO3Br8e_OsmXBc0UfLE-CERH1FEqOwIuM0_VtD8h2i0wQiDO88QR2vdduyqG-I4Iv6v8F7wOUyJI4aIFCuFak6OivdGidEaP71NZk32kfaK3qA5It65HeVYxs5_w1wapMsrmoEv0kXOOUGVSmPwAWeDmjkrFid6LZBS05-gCGJWY5eX4deXuVkTaOYAM4tsQTIUts-flWn6piVt0dRy75m17m_E9TOOunFe6ZN6plt4AEeP4DDMfnb_9Uu2p8x3jgr" 
          alt="Doctor" 
          className="w-24 h-24 rounded-full object-cover border-4 border-surface-container-highest mb-4"
          referrerPolicy="no-referrer"
        />
        <div className="mb-6">
          <h3 className="text-lg font-bold" style={{ color: 'var(--th-text)' }}>Dr. Rohit Sharma</h3>
          <p className="text-sm" style={{ color: 'var(--th-text-secondary)' }}>General Physician</p>
        </div>
        <button className="w-full py-2.5 text-[13px] font-semibold rounded transition-colors mb-6" style={{ backgroundColor: 'var(--th-accent)', color: 'var(--th-accent-text)' }}>
          Book Appointment
        </button>
        
        <div className="w-full pt-6 border-t text-left" style={{ borderColor: 'var(--th-border)' }}>
          <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--th-text-muted)' }}>Next Appointment</p>
          <div className="flex items-center gap-3">
            <Calendar size={18} style={{ color: 'var(--th-text)' }} />
            <span className="text-sm font-medium" style={{ color: 'var(--th-text)' }}>Oct 24, 2023 at 10:00 AM</span>
          </div>
        </div>
      </div>

      {/* Environmental Data */}
      <div className="rounded-xl p-6" style={{ backgroundColor: 'var(--th-bg-card)', border: '1px solid var(--th-border)', boxShadow: 'var(--th-shadow-card)' }}>
        <h3 className="text-sm font-bold mb-4" style={{ color: 'var(--th-text)' }}>Your Environment Today</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg flex flex-col gap-1" style={{ backgroundColor: 'var(--th-bg-sidebar)' }}>
            <Thermometer size={16} style={{ color: 'var(--th-text-muted)' }} />
            <span className="text-lg font-bold" style={{ color: 'var(--th-text)' }}>24°C</span>
            <span className="text-[10px] uppercase font-bold" style={{ color: 'var(--th-text-muted)' }}>Temp</span>
          </div>
          <div className="p-3 rounded-lg flex flex-col gap-1" style={{ backgroundColor: 'var(--th-bg-sidebar)' }}>
            <Sun size={16} style={{ color: 'var(--th-text-muted)' }} />
            <span className="text-lg font-bold" style={{ color: 'var(--th-text)' }}>Clear</span>
            <span className="text-[10px] uppercase font-bold" style={{ color: 'var(--th-text-muted)' }}>Weather</span>
          </div>
          <div className="col-span-2 bg-red-50 border border-red-100 p-3 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Wind size={16} className="text-red-600" />
                <span className="text-sm font-bold text-red-950">AQI 150</span>
              </div>
              <AlertCircle size={14} className="text-red-500" />
            </div>
            <p className="text-[11px] text-red-900 leading-snug">Poor air quality. Consider wearing a mask outdoors.</p>
          </div>
          <div className="col-span-2 p-3 rounded-lg flex items-center justify-between" style={{ backgroundColor: 'var(--th-bg-sidebar)' }}>
            <div className="flex items-center gap-2">
              <Droplets size={16} style={{ color: 'var(--th-text-secondary)' }} />
              <span className="text-sm font-bold" style={{ color: 'var(--th-text)' }}>65%</span>
            </div>
            <span className="text-[10px] uppercase font-bold px-2" style={{ color: 'var(--th-text-muted)' }}>Humidity</span>
          </div>
        </div>
      </div>
    </aside>
  </div>
  );
};

const MyConditionsView = () => (
  <div className="flex-1 flex flex-col h-full min-h-0 w-full overflow-hidden p-6 lg:p-10">
    <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar pb-20">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2 text-black">My Conditions</h1>
            <p className="text-gray-500 max-w-2xl">A personal overview of your diagnosed health conditions and ongoing management plans.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                className="w-full bg-[#F5F5F4] border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-black/10 placeholder:text-gray-400 font-medium" 
                placeholder="Filter conditions..." 
                type="text"
              />
            </div>
            <button className="flex items-center justify-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap hover:bg-gray-800 transition-all shadow-lg shadow-black/5 active:scale-95">
              <Plus size={18} />
              Add Condition
            </button>
          </div>
        </div>

        {/* Active Conditions Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-xl font-bold text-black">Active Conditions</h2>
            <span className="bg-[#F0F0EF] text-gray-500 px-2.5 py-0.5 rounded-full text-xs font-bold">2</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Condition 1 */}
            <div className="bg-white border border-[#F0F0EF] rounded-3xl p-8 flex flex-col h-full hover:shadow-xl hover:shadow-black/5 transition-all group">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-black mb-1">Migraine with Aura</h3>
                  <p className="text-[13px] text-gray-400 font-medium tracking-tight">Diagnosed: Oct 2021</p>
                </div>
                <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest">Moderate</span>
              </div>
              <div className="space-y-6 flex-1">
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-[0.1em]">Key Symptoms</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Visual disturbances", "Throbbing pain", "Light sensitivity"].map((tag, i) => (
                      <span key={i} className="bg-[#F5F5F4] text-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold leading-none">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-[0.1em]">Primary Treatment</h4>
                  <p className="text-sm text-gray-900 font-bold">Sumatriptan 50mg (as needed)</p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-[#F0F0EF] flex items-center gap-3 text-gray-500">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                  <Activity size={16} />
                </div>
                <span className="text-[13px] font-medium">Next follow-up: Neurologist appt in 2 weeks</span>
              </div>
            </div>

            {/* Condition 2 */}
            <div className="bg-white border border-[#F0F0EF] rounded-3xl p-8 flex flex-col h-full hover:shadow-xl hover:shadow-black/5 transition-all group">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-black mb-1">Seasonal Allergies</h3>
                  <p className="text-[13px] text-gray-400 font-medium tracking-tight">Diagnosed: Mar 2018</p>
                </div>
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest">Mild</span>
              </div>
              <div className="space-y-6 flex-1">
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-[0.1em]">Key Symptoms</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Sneezing", "Itchy eyes", "Congestion"].map((tag, i) => (
                      <span key={i} className="bg-[#F5F5F4] text-gray-600 px-3 py-1.5 rounded-lg text-xs font-bold leading-none">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-[0.1em]">Primary Treatment</h4>
                  <p className="text-sm text-gray-900 font-bold">Cetirizine 10mg (daily during spring/fall)</p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-[#F0F0EF] flex items-center gap-3 text-gray-500">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                  <CheckCircle size={16} />
                </div>
                <span className="text-[13px] font-medium">Action item: Refill prescription before March</span>
              </div>
            </div>
          </div>
        </section>

        {/* Resolved Conditions Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-xl font-bold text-black">Resolved Conditions</h2>
            <span className="bg-[#F0F0EF] text-gray-500 px-2.5 py-0.5 rounded-full text-xs font-bold">1</span>
          </div>
          <div className="bg-white border border-[#F0F0EF] rounded-2xl overflow-hidden shadow-sm shadow-black/5">
            <div className="grid grid-cols-4 gap-4 px-8 py-4 border-b border-[#F0F0EF] bg-[#FBFBFA] text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <div className="col-span-2">Condition</div>
              <div>Diagnosed</div>
              <div>Resolved</div>
            </div>
            <div className="grid grid-cols-4 gap-4 px-8 py-6 items-center hover:bg-[#FBFBFA] transition-colors group">
              <div className="col-span-2 text-sm font-bold text-black group-hover:translate-x-1 transition-transform">Acute Bronchitis</div>
              <div className="text-sm text-gray-500 font-medium">Jan 2023</div>
              <div className="text-sm text-gray-500 font-medium">Feb 2023</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
);

const MyHealthHistoryView = () => (
  <div className="flex-1 flex flex-col h-full min-h-0 w-full overflow-hidden p-6 lg:p-10">
    <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar pb-20">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2 text-black">My Health History</h1>
            <p className="text-gray-500 max-w-2xl">A comprehensive overview of your medical journey, lab results, and immunization records.</p>
          </div>
          <button className="shrink-0 bg-black text-white px-5 py-2.5 rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm font-semibold shadow-lg shadow-black/5">
            <Upload size={18} />
            Request Records
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-gray-100 mb-10 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <button className="pb-4 text-sm font-bold text-black border-b-2 border-black">Medical Records</button>
          <button className="pb-4 text-sm font-medium text-gray-400 hover:text-black transition-colors">Lab Results</button>
          <button className="pb-4 text-sm font-medium text-gray-400 hover:text-black transition-colors">Vaccinations</button>
        </div>

        {/* Conditions Section */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-black mb-6 flex items-center gap-3">
            <Activity className="text-gray-400" size={22} />
            Conditions & Diagnoses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Condition 1 */}
            <div className="bg-white border border-[#F0F0EF] rounded-2xl p-6 hover:shadow-xl hover:shadow-black/5 transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#F5F5F4] flex items-center justify-center text-gray-600 group-hover:scale-110 transition-transform">
                  <AlertCircle size={24} />
                </div>
                <span className="bg-[#F0F0EF] text-gray-600 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">Active</span>
              </div>
              <h3 className="text-lg font-bold text-black mb-1">Seasonal Allergies</h3>
              <p className="text-[13px] text-gray-400 mb-4 font-medium">Diagnosed: May 2018</p>
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">Pollen and dust mite sensitivity. Managed with over-the-counter antihistamines as needed during spring season.</p>
            </div>

            {/* Condition 2 */}
            <div className="bg-white border border-[#F0F0EF] rounded-2xl p-6 hover:shadow-xl hover:shadow-black/5 transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#F5F5F4] flex items-center justify-center text-gray-600 group-hover:scale-110 transition-transform">
                  <BrainCircuit size={24} />
                </div>
                <span className="bg-[#F0F0EF] text-gray-600 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">Managed</span>
              </div>
              <h3 className="text-lg font-bold text-black mb-1">Migraine with Aura</h3>
              <p className="text-[13px] text-gray-400 mb-4 font-medium">Diagnosed: Nov 2020</p>
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">Occasional episodes triggered by stress. Prescribed Sumatriptan 50mg for acute symptom management.</p>
            </div>

            {/* Condition 3 */}
            <div className="bg-white border border-[#F0F0EF] rounded-2xl p-6 hover:shadow-xl hover:shadow-black/5 transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#F5F5F4] flex items-center justify-center text-gray-600 group-hover:scale-110 transition-transform">
                  <Stethoscope size={24} />
                </div>
                <span className="bg-green-50 text-green-700 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-widest">Resolved</span>
              </div>
              <h3 className="text-lg font-bold text-black mb-1">Appendicitis</h3>
              <p className="text-[13px] text-gray-400 mb-4 font-medium">Diagnosed: Aug 2015</p>
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">Acute appendicitis treated with laparoscopic appendectomy. Full recovery with no complications.</p>
            </div>
          </div>
        </section>

        {/* Labs Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-black flex items-center gap-3">
              <FileText className="text-gray-400" size={22} />
              Recent Lab Results
            </h2>
            <button className="text-[13px] font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-widest">View All</button>
          </div>
          <div className="bg-white border border-[#F0F0EF] rounded-2xl overflow-hidden shadow-sm shadow-black/5">
            {[
              { title: "Comprehensive Metabolic Panel", clinician: "Dr. Sarah Jenkins", date: "Oct 12", label: "Normal", status: "success" },
              { title: "Vitamin D (25-Hydroxy)", clinician: "Dr. Sarah Jenkins", date: "Sep 28", label: "Slightly Low", status: "warning" },
              { title: "Lipid Panel", clinician: "Dr. Robert Chen", date: "Mar 04", label: "Normal", status: "success" }
            ].map((lab, i) => (
              <div key={i} className={`flex items-center justify-between p-6 hover:bg-[#FBFBFA] transition-colors group ${i !== 2 ? 'border-b border-[#F0F0EF]' : ''}`}>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-xl bg-white border border-[#F0F0EF] flex flex-col items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{lab.date.split(' ')[0]}</span>
                    <span className="text-xl font-bold text-black leading-none">{lab.date.split(' ')[1]}</span>
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-black mb-1">{lab.title}</h4>
                    <p className="text-[12px] text-gray-400 font-medium">Ordered by {lab.clinician} • Quest Diagnostics</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <span className={`flex items-center gap-2 text-[11px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-widest ${
                    lab.status === 'success' ? 'text-emerald-700 bg-emerald-50/50' : 'text-amber-700 bg-amber-50/50'
                  }`}>
                    {lab.status === 'success' ? <ClipboardCheck size={14} /> : <AlertCircle size={14} />}
                    {lab.label}
                  </span>
                  <button className="w-10 h-10 rounded-xl hover:bg-white hover:shadow-md flex items-center justify-center text-gray-400 transition-all active:scale-90">
                    <Download size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  </div>
);

const TalkToAIView = () => {
  const [messages] = useState([
    { 
      type: 'ai', 
      content: "Hello. I'm your MedSys AI companion. How can I assist you with your health or medical records today?" 
    },
    { 
      type: 'user', 
      content: "I've been feeling unusually tired the past few afternoons. Could this be related to my recent blood work?" 
    },
    { 
      type: 'ai', 
      content: "Looking at your recent Comprehensive Metabolic Panel from October 12th, your Vitamin D levels were on the lower end of the normal range (31 ng/mL). While not strictly deficient, some individuals experience fatigue at these levels.",
      subContent: "However, afternoon fatigue can also be related to sleep quality, stress, or diet. Have you noticed any changes in your sleep patterns recently?",
      attachment: { title: "Lab Results: CMP", date: "Oct 12, 2023" }
    }
  ]);

  return (
    <div className="flex-1 flex flex-col relative h-full min-h-0 p-6 lg:p-10" style={{ backgroundColor: 'var(--th-bg-chat)' }}>
      <div className="flex-1 overflow-y-auto px-6 lg:px-20 pb-40 pt-8 flex flex-col items-center custom-scrollbar">
        <div className="w-full max-w-3xl flex flex-col gap-8">
          <div className="text-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Today</span>
          </div>

          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex gap-4 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.type === 'ai' && (
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--th-accent)' }}>
                  <Bot size={18} className="text-white" />
                </div>
              )}
              
              <div className={`
                max-w-[85%] p-6 rounded-2xl text-[15px] leading-relaxed relative
                ${msg.type === 'ai' 
                  ? 'rounded-tl-none shadow-sm' 
                  : 'rounded-tr-none shadow-xl'}
              `}
              style={msg.type === 'ai' 
                ? { backgroundColor: 'var(--th-bg-ai-msg)', border: '1px solid var(--th-border)', color: 'var(--th-text)' }
                : { backgroundColor: 'var(--th-bg-user-msg)', color: 'var(--th-text-inverted)' }
              }>
                <p style={{ color: msg.type === 'ai' ? 'var(--th-text-primary)' : 'var(--th-text-inverted)' }}>{msg.content}</p>
                {msg.subContent && <p className="mt-4" style={{ color: msg.type === 'ai' ? 'var(--th-text-primary)' : 'var(--th-text-inverted)' }}>{msg.subContent}</p>}
                
                {msg.attachment && (
                  <div className="mt-6 p-4 rounded-xl flex items-center gap-4 cursor-pointer transition-all w-fit group/attach" style={{ backgroundColor: 'var(--th-bg-sidebar)', border: '1px solid var(--th-border)' }}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shadow-sm group-hover/attach:scale-105 transition-transform" style={{ backgroundColor: 'var(--th-bg-card)' }}>
                      <FileText size={20} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-gray-900">{msg.attachment.title}</div>
                      <div className="text-[11px] text-gray-400 font-medium uppercase tracking-widest mt-1">{msg.attachment.date}</div>
                    </div>
                  </div>
                )}
              </div>

              {msg.type === 'user' && (
                <div className="shrink-0">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmIAl8wNtoENAQr6mnKbFhEUiQKIE64_vSe4pLk7WgbGJj6P0CZOtyqLONO_k1jTVJFO6bqrMnDe0oS0sytbxHhFdb9xiYvwt1aRFuO7MTJgVK0zA5ztD-l2eOYTIZTDzwHfG_NLwQsYXtwhMT0lBvRZOZXtjZc2Elf2EZKTW4N98DFg46iXBnnoW--cuOAxD9Ycw2TwdsLhZOo5ovdI-LPSe_0tOqmrIOwPZSY7T_nOymFkpNBOj9rdppAaNdkvSQ8Jh8DKhjkTj7" 
                    alt="User" 
                    className="w-8 h-8 rounded-lg border border-surface-container-highest"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fixed Bottom Input Area */}
      <div className="absolute bottom-0 left-0 w-full pt-12 pb-8 px-6 lg:px-20 flex flex-col items-center" style={{ background: `linear-gradient(to top, var(--th-bg-chat), var(--th-bg-chat), transparent)` }}>
        <div className="w-full max-w-3xl">
          <div className="flex flex-wrap gap-2 mb-4">
            {["What are common symptoms of fatigue?", "How can I improve my sleep?"].map((q, i) => (
              <button key={i} className="backdrop-blur-md transition-all px-4 py-2 rounded-full text-[12px] font-semibold shadow-sm active:scale-95" style={{ backgroundColor: 'var(--th-bg-card)', border: '1px solid var(--th-border)', color: 'var(--th-text-secondary)' }}>
                {q}
              </button>
            ))}
          </div>

          <div className="relative backdrop-blur-xl rounded-3xl shadow-2xl p-2 flex items-end transition-all" style={{ backgroundColor: 'var(--th-bg-overlay)', border: '1px solid var(--th-border)' }}>
            <button className="p-3.5 text-gray-400 hover:text-black transition-colors rounded-2xl hover:bg-gray-50">
              <Upload size={22} />
            </button>
            <textarea 
              placeholder="Message MedSys AI..."
              className="w-full bg-transparent border-none focus:ring-0 text-[15px] p-3 min-h-[52px] max-h-48 resize-none font-medium"
              style={{ color: 'var(--th-text)' }}
              rows={1}
            />
            <div className="flex items-center gap-1 pb-1.5 pr-1.5">
              <button className="p-3 text-gray-400 hover:text-black transition-colors rounded-2xl hover:bg-gray-50">
                <Sun size={22} />
              </button>
              <button className="w-12 h-12 text-white rounded-2xl flex items-center justify-center transition-all active:scale-90 shadow-xl" style={{ backgroundColor: 'var(--th-accent)' }}>
                <ChevronRight size={26} className="-rotate-90" />
              </button>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 text-center mt-4 tracking-wide font-medium">
            MedSys AI can make mistakes. Consider verifying medical information.
          </p>
        </div>
      </div>
    </div>
  );
};

const MyReportsView = () => {
  const reports = [
    { title: "Comprehensive Metabolic Panel", date: "Oct 15, 2023", provider: "Quest Diagnostics", type: "Lab Result", icon: FlaskConical, color: "bg-blue-50 text-blue-600" },
    { title: "Annual Physical Examination", date: "Sep 28, 2023", provider: "City General Hospital", type: "Clinical Note", icon: Stethoscope, color: "bg-amber-50 text-amber-600" },
    { title: "MRI - Lumbar Spine", date: "Aug 12, 2023", provider: "Apex Imaging Center", type: "Imaging", icon: Activity, color: "bg-purple-50 text-purple-600" },
  ];

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 w-full overflow-hidden p-6 lg:p-10">
      <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold tracking-tight mb-2 text-black">My Reports</h1>
            <p className="text-gray-500 max-w-2xl">View and download your official medical documents and AI-generated health summaries.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Content */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              {/* Featured AI Summary Card */}
              <div className="bg-white border border-surface-container-highest rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-sm">
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white">
                        <Bot size={16} />
                      </div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Latest AI Summary</span>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Quarterly Health Summary</h2>
                    <p className="text-sm text-gray-500 leading-relaxed mb-6">Synthesized from 4 recent visits, 12 lab results, and wearable data points spanning July to October 2023.</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="bg-black text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-800 transition-all">
                      View Insights
                    </button>
                    <span className="text-xs text-gray-400">Generated Oct 24, 2023</span>
                  </div>
                </div>
                <div className="hidden md:block w-48 bg-surface-container-low relative border-l border-surface-container-highest">
                  <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <FileCheck size={120} className="-rotate-12" />
                  </div>
                </div>
              </div>

              {/* All Documents Section */}
              <section>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-surface-container-highest">
                  <h3 className="text-lg font-bold">All Documents</h3>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-surface-container-highest text-[13px] font-medium hover:bg-surface-container-low transition-colors">
                      Date Range <ChevronDown size={14} />
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-surface-container-highest text-[13px] font-medium hover:bg-surface-container-low transition-colors">
                      Document Type <ChevronDown size={14} />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {reports.map((report, i) => (
                    <div key={i} className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-transparent hover:border-surface-container-highest hover:bg-surface-container-low transition-all">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-white border border-surface-container-highest flex items-center justify-center text-gray-400 shrink-0">
                          <report.icon size={20} />
                        </div>
                        <div>
                          <h4 className="text-[15px] font-bold text-gray-900 group-hover:text-black transition-colors cursor-pointer">{report.title}</h4>
                          <p className="text-[12px] text-gray-400 font-medium">
                            {report.date} • {report.provider}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-4 sm:mt-0">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${report.color}`}>
                          {report.type}
                        </span>
                        <div className="flex items-center gap-1">
                          <button className="text-sm font-bold text-black px-4 py-2 hover:bg-white rounded-lg transition-all">View</button>
                          <button className="p-2 text-gray-400 hover:text-black transition-colors">
                            <Download size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex justify-center">
                  <button className="text-sm font-bold text-gray-400 hover:text-black transition-colors flex items-center gap-2">
                    Load older reports <ChevronDown size={16} />
                  </button>
                </div>
              </section>
            </div>

            {/* Right Sidebar Widgets */}
            <aside className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-white border border-surface-container-highest rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-bold mb-4">Categories</h3>
                <div className="space-y-1">
                  {[
                    { label: "AI Summaries", count: 4, icon: Bot },
                    { label: "Lab Results", count: 12, icon: FlaskConical, active: true },
                    { label: "Clinical Notes", count: 8, icon: Stethoscope },
                    { label: "Imaging", count: 3, icon: Activity },
                  ].map((cat, i) => (
                    <button 
                      key={i} 
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all ${
                        cat.active ? 'bg-surface-container-highest font-bold' : 'hover:bg-surface-container-low text-gray-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <cat.icon size={16} className={cat.active ? 'text-black' : 'text-gray-400'} />
                        <span className="text-[13px]">{cat.label}</span>
                      </div>
                      <span className="text-xs text-gray-400">{cat.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-surface-container-highest rounded-2xl p-6 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-gray-600 shrink-0">
                    <Share2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold">Secure Sharing</h3>
                    <p className="text-[13px] text-gray-500 mt-1 leading-relaxed">Generate a secure, time-limited link to share specific reports with external specialists.</p>
                  </div>
                </div>
                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-surface-container-highest text-sm font-bold hover:bg-surface-container-low transition-all">
                  <Plus size={16} /> Create Share Link
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

const HealthLibraryView = () => (
  <div className="flex-1 flex flex-col h-full min-h-0 w-full overflow-hidden p-6 lg:p-10">
    <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar pb-20">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-2 text-black">Health Library</h2>
          <p className="text-lg text-gray-500 max-w-2xl">Explore curated resources for your wellness journey, vetted by the MedSys clinical team.</p>
        </div>

        {/* Bento Layout Wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Column */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* Featured Collection */}
            <section>
              <h3 className="text-lg font-bold mb-4">Featured Collection</h3>
              <div className="relative w-full h-[320px] rounded-2xl overflow-hidden border border-surface-container-highest bg-surface-container-low group cursor-pointer flex flex-col justify-end">
                {/* Background Image */}
                <div className="absolute inset-0 w-full h-full">
                  <img 
                    alt="Holistic Sleep Hygiene" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCts9zcERVY3q9hpqGn27nLhi1n-DVik5iyOCRwvCEO5rNrnRsIVVHdMUykFol9N2cnOsB7_35TBW3y8upGIK1U--twz2OgLEznboUBO77M_K3x7z3ZL_5evT778uVtRwvF3em52vJptsnSB14ED6nNlO5FM-qugOeLSW1vMX-9GiT1FpK5B6WcQHDldX-FV2A1dBOVt9H2r9ICLeaplWx6n001WUXRSLEGIKPEs-ygK0B2pFhCYcH7uuXp8R8_iLA0_3GylL5rtVhW"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                </div>
                {/* Content */}
                <div className="relative p-6 z-10 text-white">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white/20 backdrop-blur-md border border-white/30 mb-3">
                    <Moon size={14} />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Sleep Health</span>
                  </div>
                  <h4 className="text-2xl font-bold mb-1">Holistic Sleep Hygiene</h4>
                  <p className="text-sm text-white/80 line-clamp-2 max-w-xl font-medium">Discover science-backed protocols to reset your circadian rhythm and achieve deep, restorative rest.</p>
                </div>
              </div>
            </section>

            {/* Categories Grid */}
            <section>
              <h3 className="text-lg font-bold mb-4">Browse by Category</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Heart, label: "Cardiology", color: "bg-red-50 text-red-600" },
                  { icon: Utensils, label: "Nutrition", color: "bg-amber-50 text-amber-600" },
                  { icon: Brain, label: "Mental Health", color: "bg-blue-50 text-blue-600" },
                  { icon: Shield, label: "Preventative", color: "bg-emerald-50 text-emerald-600" },
                ].map((cat, i) => (
                  <button key={i} className="flex flex-col items-center justify-center p-6 h-32 bg-white border border-surface-container-highest rounded-2xl hover:bg-surface-container-low transition-all group">
                    <div className={`w-12 h-12 rounded-full ${cat.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <cat.icon size={20} />
                    </div>
                    <span className="text-sm font-bold text-gray-900">{cat.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Recent Articles */}
            <section>
              <div className="flex justify-between items-end mb-6">
                <h3 className="text-lg font-bold">Recent Articles</h3>
                <button className="text-sm font-bold text-gray-400 hover:text-black transition-colors flex items-center gap-2">
                  View all <ArrowRight size={16} />
                </button>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  {
                    title: "Understanding Anti-Inflammatory Diets",
                    category: "Nutrition",
                    readTime: "5 min read",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCe-YWSd0pvppOzk4CLR9JuvNSG-w36bW-qamSn6ZduatFo402y-5Gkj_hx02Ghpqrra70QttMGLXczhlLhFxlo3aYaJiFqFExH68y8UJO7ij01IEYPrm2dcOXvG8jiwgqX6W2LbP3KXtOZQUms6WrFzUyjTPEOQ0jYIOxrqNjoef3sOLwWD7xNHZOweI3nhao_tAHspAgIL8oYUEnaw6so53OV1zjtFSme3nLDtl5E43SWWCg1qUfRelgvdxEmy86-qH1gz8z0NNgk",
                    desc: "A comprehensive guide to foods that reduce systemic inflammation and promote long-term vitality."
                  },
                  {
                    title: "Cognitive Reframing Techniques",
                    category: "Mental Health",
                    readTime: "8 min read",
                    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuANZKj4e1lUUkNjO9JTjLMUBWDCUtOZb5zPisxi6FiQ6DC4rdX5bO8HMJxgnT9GpqTjKhwREg0chZuUgJQYB9Whtw4yPIcyY_EIGlEcbJ2LShm8VkVzQaa0gAXfiuO5F8SQPUZLbs78OH3HtPv0pDBY6e2cp9gl0mSsUOsz6m-D1RSIoEacrNGPoQNsE2BSMfNDedMGvD7-Y2KV6_FKt_r6ASiOjQcG2aIhbBlBxPN5P0cMWQKDFoTYBueCWMfv73Tz5lAkpz7gYXV7",
                    desc: "Practical psychological tools to identify and shift negative thought patterns in daily life."
                  }
                ].map((article, i) => (
                  <div key={i} className="flex items-start gap-6 p-4 bg-white border border-surface-container-highest rounded-2xl hover:bg-surface-container-low transition-all cursor-pointer group">
                    <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                      <img 
                        src={article.img} 
                        alt={article.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex flex-col py-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{article.category}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock size={12} /> {article.readTime}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-black transition-colors">{article.title}</h4>
                      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{article.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Column */}
          <aside className="lg:col-span-4 flex flex-col gap-8">
            {/* Saved for Later */}
            <div className="bg-white border border-surface-container-highest rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-surface-container-highest">
                <Bookmark size={18} className="text-gray-400" />
                <h3 className="text-base font-bold">Saved for Later</h3>
              </div>
              <div className="space-y-4">
                {[
                  { title: "The Impact of Cortisol on Metabolic Health", meta: "Endocrinology • 12 min read" },
                  { title: "Guide to Zone 2 Cardio Training", meta: "Physical Therapy • 6 min read" },
                  { title: "Understanding Your Annual Blood Panel", meta: "Preventative • 15 min read" }
                ].map((item, i) => (
                  <button key={i} className="w-full text-left group">
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-black transition-colors line-clamp-2 leading-snug mb-1">{item.title}</h4>
                    <p className="text-[11px] text-gray-400 font-medium">{item.meta}</p>
                  </button>
                ))}
              </div>
              <button className="w-full mt-8 py-2.5 rounded-lg border border-surface-container-highest text-[13px] font-bold hover:bg-surface-container-low transition-all">
                View All Bookmarks
              </button>
            </div>

            {/* Quick Tools */}
            <div className="bg-white border border-surface-container-highest rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-bold mb-4">Quick Tools</h3>
              <div className="space-y-1">
                {[
                  { icon: Scale, label: "BMI Calculator" },
                  { icon: Droplets, label: "Hydration Tracker" },
                  { icon: Pill, label: "Supplement Guide" }
                ].map((tool, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-container-low transition-all group">
                    <div className="flex items-center gap-3">
                      <tool.icon size={18} className="text-gray-400" />
                      <span className="text-[13px] font-bold text-gray-900">{tool.label}</span>
                    </div>
                    <ChevronRight size={14} className="text-gray-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('medsys_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData) localStorage.setItem('medsys_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('medsys_user');
    setCurrentView('dashboard');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="h-screen flex flex-col font-sans overflow-hidden" style={{ backgroundColor: 'var(--th-bg-page)', color: 'var(--th-text-primary)', transition: 'background-color 0.35s ease, color 0.35s ease' }}>
      {/* Header */}
      <header className="h-[64px] border-b flex items-center justify-between px-6 sticky top-0 z-50" style={{ backgroundColor: 'var(--th-header-bg)', borderColor: 'var(--th-border)', transition: 'background-color 0.35s ease, border-color 0.35s ease' }}>
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="md:hidden p-2 rounded-full" style={{ color: 'var(--th-text-secondary)' }}>
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm" style={{ backgroundColor: 'var(--th-logo-bg)', color: 'var(--th-logo-text)' }}>M</div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold leading-tight" style={{ color: 'var(--th-text)' }}>MedSys AI</h1>
              <span className="text-[10px] uppercase tracking-widest font-bold" style={{ color: 'var(--th-text-muted)' }}>Clinical Triage</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* 🌙☀️ Theme Toggle */}
          <ThemeToggle />

          <button className="p-2 rounded-full" style={{ color: 'var(--th-text-secondary)' }}>
            <Bell size={20} />
          </button>
          <div className="flex items-center gap-3 ml-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-bold text-xs" style={{ border: '1px solid var(--th-border)' }}>
              {user?.fullName?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
            </div>
            <span className="text-[13px] font-medium hidden lg:block" style={{ color: 'var(--th-text-secondary)' }}>{user?.fullName || 'User'}</span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 relative h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <aside className={`fixed md:sticky top-0 h-[calc(100vh-64px)] w-[260px] border-r px-3 py-6 flex flex-col z-40 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`} style={{ backgroundColor: 'var(--th-bg-sidebar)', borderColor: 'var(--th-border)', transition: 'transform 0.3s ease, background-color 0.35s ease, border-color 0.35s ease' }}>
          <nav className="flex-1 space-y-1 overflow-y-auto">
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Dashboard" 
              active={currentView === 'dashboard'} 
              onClick={() => { setCurrentView('dashboard'); setIsSidebarOpen(false); }}
            />
            <SidebarItem 
              icon={Bot} 
              label="Talk to AI" 
              active={currentView === 'ai'} 
              onClick={() => { setCurrentView('ai'); setIsSidebarOpen(false); }}
            />
            <SidebarItem 
              icon={History} 
              label="My Health History" 
              active={currentView === 'history'}
              onClick={() => { setCurrentView('history'); setIsSidebarOpen(false); }}
            />
            <SidebarItem 
              icon={Stethoscope} 
              label="My Conditions" 
              active={currentView === 'conditions'}
              onClick={() => { setCurrentView('conditions'); setIsSidebarOpen(false); }}
            />
            <SidebarItem 
              icon={Library} 
              label="Health Library" 
              active={currentView === 'library'}
              onClick={() => { setCurrentView('library'); setIsSidebarOpen(false); }}
            />
            <SidebarItem 
              icon={FileText} 
              label="My Reports" 
              active={currentView === 'reports'}
              onClick={() => { setCurrentView('reports'); setIsSidebarOpen(false); }}
            />
          </nav>

          <footer className="mt-auto pt-6 border-t" style={{ borderColor: 'var(--th-divider)' }}>
            <nav className="space-y-1">
              <SidebarItem icon={Settings} label="Settings" />
              <SidebarItem icon={LogOut} label="Sign Out" onClick={handleLogout} />
            </nav>
          </footer>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-full overflow-hidden min-h-0" style={{ backgroundColor: 'var(--th-bg-card)', transition: 'background-color 0.35s ease' }}>
           <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`flex-1 flex flex-col h-full overflow-hidden min-h-0`}
            >
              {currentView === 'dashboard' ? <DashboardView user={user} /> : currentView === 'history' ? <MyHealthHistoryView /> : currentView === 'conditions' ? <MyConditionsView /> : currentView === 'reports' ? <MyReportsView /> : currentView === 'library' ? <HealthLibraryView /> : (
                <div className="flex-1 h-full min-h-0">
                  <TalkToAIView />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
