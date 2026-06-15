import { useState } from 'react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('announcements');

  // Sample Data
  const announcements = [
    { id: 1, title: "MUMSA General Assembly Meeting", date: "June 10, 2026", category: "Urgent", content: "All members are invited to our general assembly happening at the main lecture theatre this Wednesday from 4:30 PM." },
    { id: 2, title: "Jummah Prayer Arrangements", date: "June 05, 2026", category: "General", content: "Please note the updated khutbah schedule for this week. Sheikh Haroon will be delivering the sermon." },
    { id: 3, title: "Exam Preparation Study Circles", date: "June 02, 2026", category: "Academic", content: "Peer-led study groups for ICT, Engineering, and Business courses are now open for registration." }
  ];

  const welfareData = {
    status: "Active Member",
    contributionStatus: "Up to Date",
    lastContribution: "K5,000 (Semester 1)",
    benefitsEligible: "Yes",
    welfareFunds: "K15,000"
  };

  const feeHistory = [
    { semester: "Year 2, Semester 1 (Current)", total: "K450,000", paid: "K450,000", balance: "K0", status: "Fully Paid" },
    { semester: "Year 1, Semester 2", total: "K400,000", paid: "K350,000", balance: "K50,000", status: "Arrears" },
    { semester: "Year 1, Semester 1", total: "K400,000", paid: "K400,000", balance: "K0", status: "Fully Paid" }
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      
      {/* Sidebar Layout */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex border-r border-slate-800">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold tracking-tight">MUMSA Portal</h1>
          <p className="text-xs text-slate-400 mt-1">Student Dashboard</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-1.5">
          <button 
            onClick={() => setActiveTab('announcements')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeTab === 'announcements' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
            Announcements
          </button>

          <button 
            onClick={() => setActiveTab('welfare')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeTab === 'welfare' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            Social Welfare
          </button>

          <button 
            onClick={() => setActiveTab('fees')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors ${activeTab === 'fees' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Semester Fee Balance
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-rose-400 hover:bg-rose-950/30 rounded-xl transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full">
        
        {/* Dynamic Section Rendering */}
        {activeTab === 'announcements' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Announcements Hub</h2>
              <p className="text-sm text-slate-500 mt-1">Stay updated with latest activities across campus.</p>
            </div>

            <div className="grid gap-4">
              {announcements.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      item.category === 'Urgent' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                      item.category === 'Academic' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                      'bg-blue-50 text-blue-600 border border-blue-100'
                    }`}>
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-400">{item.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'welfare' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Social Welfare Portfolio</h2>
              <p className="text-sm text-slate-500 mt-1">Your community contribution and welfare standing.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Account Status</span>
                <p className="text-xl font-bold text-emerald-600 mt-1">{welfareData.status}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Contribution Pool Balance</span>
                <p className="text-xl font-bold text-slate-900 mt-1">{welfareData.welfareFunds}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="font-semibold text-slate-900">Welfare Metrics</h3>
              </div>
              <div className="divide-y divide-slate-100 text-sm">
                <div className="flex justify-between p-4 px-6">
                  <span className="text-slate-500">Contribution Verification</span>
                  <span className="font-semibold text-slate-800">{welfareData.contributionStatus}</span>
                </div>
                <div className="flex justify-between p-4 px-6">
                  <span className="text-slate-500">Last Contribution Run</span>
                  <span className="font-semibold text-slate-800">{welfareData.lastContribution}</span>
                </div>
                <div className="flex justify-between p-4 px-6">
                  <span className="text-slate-500">Emergency Aid Eligibility</span>
                  <span className="font-semibold text-emerald-600">{welfareData.benefitsEligible}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fees' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Fee Statement & Balances</h2>
              <p className="text-sm text-slate-500 mt-1">Track current financial invoice statuses and previous records.</p>
            </div>

            {/* Current Balance Hero Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-2xl shadow-sm border border-slate-800 flex justify-between items-center">
              <div>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Active Outstanding Balance</span>
                <p className="text-3xl font-extrabold mt-1 text-white">{feeHistory[0].balance}</p>
                <p className="text-xs text-slate-400 mt-1.5">{feeHistory[0].semester}</p>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20 text-xs font-semibold">
                {feeHistory[0].status}
              </span>
            </div>

            {/* Ledger Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="font-semibold text-slate-900">All Semesters Ledger</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-medium">
                      <th className="p-4 px-6">Semester Session</th>
                      <th className="p-4">Total Due</th>
                      <th className="p-4">Paid</th>
                      <th className="p-4">Balance</th>
                      <th className="p-4 px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {feeHistory.map((row, index) => (
                      <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4 px-6 font-medium text-slate-900">{row.semester}</td>
                        <td className="p-4">{row.total}</td>
                        <td className="p-4 text-emerald-600">{row.paid}</td>
                        <td className={`p-4 font-semibold ${row.balance !== 'K0' ? 'text-rose-600' : 'text-slate-900'}`}>{row.balance}</td>
                        <td className="p-4 px-6">
                          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                            row.status === 'Fully Paid' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-rose-50 text-rose-700 border border-rose-100'
                          }`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}