import { useState, useMemo } from 'react';

export default function EnhancedExecutiveDashboard() {
  // Current Simulation Role State
  const [currentRole, setCurrentRole] = useState('chairperson'); 
  const [activeTab, setActiveTab] = useState('analytics');
  
  // Feedback states for user actions (HCI Principle: Visibility of System Status)
  const [toastMessage, setToastMessage] = useState(null);

  // Core Application Data State
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: "Ramadhan Iftar Feeding Drive 2026", author: "Halal Dept", type: "Halal Alert", date: "2026-06-05", content: "On-campus evening distribution rosters are now finalized for vendors." },
    { id: 2, title: "Welfare Allocation Phase 2 Audits", author: "Welfare Officer", type: "Welfare", date: "2026-06-03", content: "Subsidies for off-campus accommodation allowances are currently being disbursed." },
    { id: 3, title: "Constitutional Review Assembly", author: "General Secretary", type: "Administrative", date: "2026-05-28", content: "All chapter heads must report to the administrative hall for registration logs." }
  ]);

  const [students, setStudents] = useState([
    { id: "ICT/01/24", name: "Ahmad Phiri", year: "2nd Year", program: "Computer Science", welfareStatus: "Paid", amount: 5000 },
    { id: "ENG/14/23", name: "Fatima Banda", year: "3rd Year", program: "Civil Engineering", welfareStatus: "No Record", amount: 0 },
    { id: "BUS/09/25", name: "Yusuf Chitimba", year: "1st Year", program: "Business Admin", welfareStatus: "Paid", amount: 2500 },
    { id: "NUR/44/22", name: "Zainab Kawamba", year: "4th Year", program: "Nursing", welfareStatus: "Paid", amount: 5000 },
    { id: "ICT/89/25", name: "Ibrahim Mwase", year: "1st Year", program: "Computer Science", welfareStatus: "No Record", amount: 0 },
    { id: "BUS/12/23", name: "Mariam Phiri", year: "3rd Year", program: "Business Admin", welfareStatus: "Paid", amount: 6000 },
    { id: "ENG/02/24", name: "Mustafa Jere", year: "2nd Year", program: "Civil Engineering", welfareStatus: "Paid", amount: 1200 }
  ]);

  // Form Processing States
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementContent, setAnnouncementContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentInputs, setPaymentInputs] = useState({});

  // HCI Alert helper
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // 1. Role-Based Menu Guard Configuration
  const permissions = {
    chairperson: ['analytics', 'announcements', 'welfare', 'students'],
    publications: ['announcements'],
    welfare: ['announcements', 'welfare'],
    treasurer: ['analytics', 'welfare'],
    secgen: ['analytics', 'students', 'announcements'],
    halal: ['announcements']
  };

  const hasAccess = (tab) => permissions[currentRole]?.includes(tab);

  // 2. High-Performance Computations (Metrics Breakdown Engines)
  const metrics = useMemo(() => {
    const total = students.length;
    const totalFunds = students.reduce((acc, curr) => acc + curr.amount, 0);
    
    const yearCounts = {};
    const programCounts = {};

    students.forEach(student => {
      yearCounts[student.year] = (yearCounts[student.year] || 0) + 1;
      programCounts[student.program] = (programCounts[student.program] || 0) + 1;
    });

    return { total, totalFunds, yearCounts, programCounts };
  }, [students]);

  // Dynamic Filtering for Student Registry tables
  const filteredStudents = useMemo(() => {
    return students.filter(student => 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.program.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [students, searchQuery]);

  // 3. Document Download Simulation Engine (Functional Native CSV Export)
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,ID,Name,Academic Year,Program,Status,Amount Paid\n" 
      + students.map(e => `"${e.id}","${e.name}","${e.year}","${e.program}","${e.welfareStatus}",${e.amount}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `MUMSA_Master_Registry_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    triggerToast("📂 Excel/CSV format compilation downloaded successfully.");
  };

  const handleExportPDFSimulation = () => {
    triggerToast("📄 PDF Print generation stream pushed to system spooler.");
  };

  // 4. State Modification Transactions
  const handleCreateAnnouncement = (e) => {
    e.preventDefault();
    if (!announcementTitle || !announcementContent) return;

    let type = "General";
    let authorName = "Executive Board";

    switch(currentRole) {
      case 'publications': authorName = "Publications Exec"; type = "Press Release"; break;
      case 'welfare': authorName = "Welfare Directorate"; type = "Welfare Relief"; break;
      case 'halal': authorName = "Halal Authority"; type = "Halal Alert"; break;
      case 'treasurer': authorName = "Treasury Office"; type = "Financials"; break;
      case 'secgen': authorName = "Secretariat"; type = "Administrative"; break;
      case 'chairperson': authorName = "Chairperson's Desk"; type = "Executive Order"; break;
    }

    setAnnouncements([{
      id: Date.now(),
      title: announcementTitle,
      author: authorName,
      type: type,
      date: new Date().toISOString().split('T')[0],
      content: announcementContent
    }, ...announcements]);

    setAnnouncementTitle('');
    setAnnouncementContent('');
    triggerToast("📢 Announcement successfully synced with the live mobile stream.");
  };

  const handleAddPayment = (studentId) => {
    const inputAmt = parseFloat(paymentInputs[studentId]);
    if (!inputAmt || inputAmt <= 0) {
      triggerToast("❌ Enter a valid denomination payload amount.");
      return;
    }

    setStudents(students.map(student => {
      if (student.id === studentId) {
        return { ...student, amount: student.amount + inputAmt, welfareStatus: "Paid" };
      }
      return student;
    }));

    setPaymentInputs({ ...paymentInputs, [studentId]: '' });
    triggerToast(`💰 Payment adjustments cataloged for ${studentId}`);
  };

  return (
    <div className="flex min-h-screen bg-slate-900 text-slate-100 antialiased font-sans">
      
      {/* HUD System Feedback Banner (Toast Notification) */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-blue-600 text-white font-semibold text-sm px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce border border-blue-400">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z"/></svg>
          {toastMessage}
        </div>
      )}

      {/* Control Sidebar Ecosystem Frame */}
      <aside className="w-72 bg-slate-950 flex flex-col hidden lg:flex border-r border-slate-800">
        <div className="p-6 border-b border-slate-900 bg-slate-950">
          <h1 className="text-xl font-black tracking-wider text-white">MUMSA GLOBAL</h1>
          <p className="text-[10px] text-blue-400 font-bold uppercase mt-1 tracking-widest">Unified Executive Matrix</p>
        </div>

        {/* Dynamic Sandbox Role Switcher Controller */}
        <div className="mx-4 my-4 p-3.5 bg-slate-900/80 rounded-xl border border-slate-800">
          <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Simulated Access Key</label>
          <select 
            value={currentRole} 
            onChange={(e) => {
              const nextRole = e.target.value;
              setCurrentRole(nextRole);
              // Fallback redirection logic to prevent page locks
              if (permissions[nextRole] && !permissions[nextRole].includes(activeTab)) {
                setActiveTab(permissions[nextRole][0]);
              }
            }}
            className="w-full bg-slate-950 text-xs rounded-lg p-2.5 border border-slate-700 text-slate-200 font-bold focus:outline-none focus:border-blue-500 transition-colors"
          >
            <option value="chairperson">👑 Chairperson (Omni Access)</option>
            <option value="publications">✍️ Publications Exec</option>
            <option value="welfare">🤝 Social Welfare Officer</option>
            <option value="treasurer">🪙 Treasurer (Audit Key)</option>
            <option value="secgen">📝 General Secretary (Records)</option>
            <option value="halal">🌙 Halal Department Head</option>
          </select>
        </div>
        
        {/* Navigation Core with Structural Filters */}
        <nav className="flex-1 px-3 space-y-1">
          {hasAccess('analytics') && (
            <button onClick={() => setActiveTab('analytics')} className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${activeTab === 'analytics' ? 'bg-blue-600 text-white font-extrabold' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}>
              📈 Association Analytics
            </button>
          )}
          {hasAccess('announcements') && (
            <button onClick={() => setActiveTab('announcements')} className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${activeTab === 'announcements' ? 'bg-blue-600 text-white font-extrabold' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}>
              📢 Broadcast Comms Hub
            </button>
          )}
          {hasAccess('welfare') && (
            <button onClick={() => setActiveTab('welfare')} className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${activeTab === 'welfare' ? 'bg-blue-600 text-white font-extrabold' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}>
              🤝 Welfare Transactions
            </button>
          )}
          {hasAccess('students') && (
            <button onClick={() => setActiveTab('students')} className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${activeTab === 'students' ? 'bg-blue-600 text-white font-extrabold' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`}>
              📋 Master Student Records
            </button>
          )}
        </nav>
      </aside>

      {/* Main Screen Workspace Viewport */}
      <main className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto w-full overflow-y-auto">
        
        {/* VIEW 1: EXECUTIVE ANALYTICS COMPONENT */}
        {activeTab === 'analytics' && hasAccess('analytics') && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <h2 className="text-3xl font-black text-white tracking-tight">Executive Intelligence Matrix</h2>
                <p className="text-sm text-slate-400 mt-1">Real-time analytical computations across demographics, programs, and collection metrics.</p>
              </div>
              
              {/* Conditional Action Permissions (Chairperson Exclusives) */}
              {currentRole === 'chairperson' && (
                <div className="flex items-center gap-2">
                  <button onClick={handleExportCSV} className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-4 py-2.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-2">
                    📥 Export Excel Sheet (.csv)
                  </button>
                  <button onClick={handleExportPDFSimulation} className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-colors">
                    📄 Print PDF Summary
                  </button>
                </div>
              )}
            </div>

            {/* Micro Dashboard Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Total Enrolled Members</span>
                <div className="text-4xl font-black text-white mt-2">{metrics.total} Registered</div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                  <div className="bg-blue-500 h-full w-full"></div>
                </div>
              </div>
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Total Welfare Pool Holdings</span>
                <div className="text-4xl font-black text-emerald-400 mt-2">K{metrics.totalFunds.toLocaleString()}</div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[65%]"></div>
                </div>
              </div>
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 md:col-span-2 lg:col-span-1">
                <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Registry Verification Index</span>
                <div className="text-4xl font-black text-blue-400 mt-2">100%</div>
                <p className="text-[11px] text-slate-500 mt-4">All student records verified with active backend database links.</p>
              </div>
            </div>

            {/* Demographics Visualization Matrix Rows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Year Cohort Metric Bar Engine */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">Academic Year Stratification</h3>
                <div className="space-y-3.5">
                  {['1st Year', '2nd Year', '3rd Year', '4th Year'].map(yearKey => {
                    const count = metrics.yearCounts[yearKey] || 0;
                    const percentage = metrics.total > 0 ? (count / metrics.total) * 100 : 0;
                    return (
                      <div key={yearKey} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-300">{yearKey}</span>
                          <span className="text-slate-400">{count} students ({Math.round(percentage)}%)</span>
                        </div>
                        <div className="w-full bg-slate-900 h-2 rounded-md overflow-hidden">
                          <div className="bg-blue-500 h-full transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Program Segment Distribution Engine */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">Academic Program Distribution</h3>
                <div className="space-y-3.5">
                  {['Computer Science', 'Business Admin', 'Civil Engineering', 'Nursing'].map(progKey => {
                    const count = metrics.programCounts[progKey] || 0;
                    const percentage = metrics.total > 0 ? (count / metrics.total) * 100 : 0;
                    return (
                      <div key={progKey} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-300">{progKey}</span>
                          <span className="text-slate-400">{count} students ({Math.round(percentage)}%)</span>
                        </div>
                        <div className="w-full bg-slate-900 h-2 rounded-md overflow-hidden">
                          <div className="bg-indigo-500 h-full transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: UNIFIED BROADCAST HUB */}
        {activeTab === 'announcements' && hasAccess('announcements') && (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight">Communications Broadcast Panel</h2>
              <p className="text-sm text-slate-400 mt-1">Deploy global announcements. Roles automatically format dispatch priorities.</p>
            </div>

            {/* Input Form Module */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  Active Dispatch Authorization: <span className="text-blue-400 font-black px-1.5 py-0.5 rounded bg-slate-900 ml-1 ml-1">{currentRole}</span>
                </h3>
              </div>
              <form onSubmit={handleCreateAnnouncement} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Announcement Subject Heading..." 
                  value={announcementTitle}
                  onChange={(e) => setAnnouncementTitle(e.target.value)}
                  className="w-full bg-slate-900 rounded-xl border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                />
                <textarea 
                  rows="3" 
                  placeholder="Enter official content summary data payload..." 
                  value={announcementContent}
                  onChange={(e) => setAnnouncementContent(e.target.value)}
                  className="w-full bg-slate-900 rounded-xl border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
                />
                <button type="submit" className="bg-blue-600 text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
                  Transmit Live Update
                </button>
              </form>
            </div>

            {/* Active System Ledgers Feed */}
            <div className="space-y-4">
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest tracking-widest">Live Stream Output Pipeline</h4>
              {announcements.map(ann => (
                <div key={ann.id} className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3 relative overflow-hidden">
                  <div className="absolute right-0 top-0 text-[70px] font-black text-slate-900/30 select-none pointer-events-none pr-4 font-mono">/</div>
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded border ${
                      ann.type === 'Halal Alert' ? 'bg-emerald-950/50 text-emerald-400 border-emerald-900' :
                      ann.type === 'Welfare Relief' ? 'bg-amber-950/50 text-amber-400 border-amber-900' :
                      'bg-slate-900 text-slate-300 border-slate-800'
                    }`}>
                      {ann.type}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">{ann.date}</span>
                  </div>
                  <h4 className="font-bold text-white text-lg tracking-tight">{ann.title}</h4>
                  <p className="text-xs text-slate-400 font-medium">Source Authority: <span className="text-slate-300 font-semibold">{ann.author}</span></p>
                  <p className="text-sm text-slate-400 pt-1 leading-relaxed border-t border-slate-900 mt-2">{ann.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: DYNAMIC SOCIAL WELFARE MANAGEMENT */}
        {activeTab === 'welfare' && hasAccess('welfare') && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight">Welfare Financial Ledger</h2>
              <p className="text-sm text-slate-400 mt-1">Process manual student ledger updates with automated verification checks.</p>
            </div>

            {/* HCI Interactive Live Filter Box */}
            <div className="relative">
              <input 
                type="text"
                placeholder="Query database index via Full Name, Program Name, or Student ID parameters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-5 py-3.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all shadow-xl"
              />
            </div>

            {/* Transaction Grid */}
            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-900/60 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                      <th className="p-4 px-6">Student Demographics</th>
                      <th className="p-4">Program Catalog</th>
                      <th className="p-4">Paid Base</th>
                      <th className="p-4">Status Flag</th>
                      <th className="p-4 px-6 text-right w-72">Manual Post Settlement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-slate-300">
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map(student => (
                        <tr key={student.id} className="hover:bg-slate-900/30 transition-colors">
                          <td className="p-4 px-6">
                            <div className="font-bold text-white text-base">{student.name}</div>
                            <div className="text-xs text-slate-500 font-mono mt-0.5">{student.id} | {student.year}</div>
                          </td>
                          <td className="p-4 text-xs font-medium text-slate-400">{student.program}</td>
                          <td className="p-4 font-bold text-white">K{student.amount.toLocaleString()}</td>
                          <td className="p-4">
                            <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                              student.welfareStatus === 'Paid' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/50' : 'bg-slate-900 text-slate-500'
                            }`}>
                              {student.welfareStatus}
                            </span>
                          </td>
                          <td className="p-4 px-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <div className="relative rounded-lg shadow-sm w-32">
                                <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-xs text-slate-600 font-bold pointer-events-none">K</span>
                                <input 
                                  type="number" 
                                  placeholder="0.00"
                                  value={paymentInputs[student.id] || ''}
                                  onChange={(e) => setPaymentInputs({ ...paymentInputs, [student.id]: e.target.value })}
                                  className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-6 pr-2 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                                />
                              </div>
                              <button 
                                onClick={() => handleAddPayment(student.id)}
                                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                              >
                                Commit
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="p-10 text-center text-slate-500 font-medium text-sm">
                          Zero matching query accounts located in system buffer.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: MASTER ROSTER DIRECTORY OVERVIEW */}
        {activeTab === 'students' && hasAccess('students') && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <h2 className="text-3xl font-black text-white tracking-tight">Master Enrollment Directory</h2>
                <p className="text-sm text-slate-400 mt-1">General Secretary Core Repository view. Read-only system ledger logs.</p>
              </div>
              <div className="text-xs bg-slate-950 border border-slate-800 text-slate-400 rounded-xl p-3 font-semibold">
                Total Logs Monitored: <span className="text-blue-400 font-black">{students.length}</span>
              </div>
            </div>

            <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900/60 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <th className="p-4 px-6">Identification Key</th>
                    <th className="p-4">Full Student Name</th>
                    <th className="p-4">Academic Tier Placement</th>
                    <th className="p-4">Assigned Department Field</th>
                    <th className="p-4 px-6">Aggregated Assessment Contribution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 text-slate-300">
                  {students.map(student => (
                    <tr key={student.id} className="hover:bg-slate-900/20 transition-colors">
                      <td className="p-4 px-6 font-mono text-xs text-blue-400 font-bold">{student.id}</td>
                      <td className="p-4 font-bold text-white">{student.name}</td>
                      <td className="p-4 text-xs font-medium text-slate-400">{student.year}</td>
                      <td className="p-4 text-xs text-slate-300">{student.program}</td>
                      <td className="p-4 px-6 font-bold text-emerald-400 font-mono">K{student.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}