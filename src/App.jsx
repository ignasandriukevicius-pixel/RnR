import React from 'react';

const AthleteRoster = () => {
  const athletes = [
    {
      name: "Marcus Thorne",
      goal: "Marathon Prep • Sub-3 Target",
      latestActivity: "8 mi Tempo @ 6:20/mi",
      time: "Yesterday, 5:30 PM",
      compliance: 98,
      status: "On Track",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp962YGJ9e1focdAQxWtqTE9tZN1EnxvXBa20Itb0HVmRmHJ7nJx4uMDwdhClBBFAYOl-hriWV0_vzsj5FBZlJ8J85a_2bar5j-XOH5vkPo9UFUs233IfWZE2rR4LInbmLDlYC1yPxn6RYF9bjBORxwM4Jg2LU043gA2KVQJpKIw5OqCtWVZ_mtfpUa25l2gr1diqfCJDf-YVK6vZUjb6JqHqwfCmRc6FxibQSK3fKC9PzTq6voG_F__q5K-IFJ78fh41X50XRtms"
    },
    {
      name: "Elena Rodriguez",
      goal: "5K Foundation • Beginner",
      latestActivity: "Missed Session: Hill Sprints",
      time: "2 Days Ago",
      compliance: 72,
      status: "Attention",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5_cztyD1xptK8SlOxCm2_ZcoJ6y_kIbYf4J2zlU83IQ2g6xI2VNkurAX4KwWb7fiEftXh1VNwRijw3v5I-nGZy32sDe9u8sQWyIySNrc6QsiYKIGvEuZIHJFvIQP2oIfn4PaZ1EFlXxoxV_0UF0xJ2VOGW-j4aG_umM0gcwWOqyRENMzOXRWU7RWwlXd2teGZ0eFBspDLL34svLiSaCvKyCg6n0p8rF12TtITVIv2M_lgts63s--f19sE-GX76WWbf8g58RNMsbo"
    },
    {
      name: "Jordan Smyth",
      goal: "Ironman 70.3 Prep",
      latestActivity: "2100m Recovery Swim",
      time: "Today, 7:00 AM",
      compliance: 91,
      status: "On Track",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZB5Nl9uwFGn9HMKkrfl6Fr_Ts7DbuaZ-Y1_YxYgI0QRBm5f0_RHRCjLLOUcKwvyy7vAyaQlDs6hbR5kzFoy1-D1EA3fA81UeV_VT1gHw2eAxGi-Gq2Ji-DU0fWNjBKQqWhHpO8J_SOro0egd1Z4LERDNdRxHznw648hBV-RkmfeVfzNBKNTZViNzQlGGHhFBSNrrFivEvUVSqzNqHBAEiAULT_jUOvpXPJ5fBvOaADhk0-wNuIJaZhdYt0ZjXpzju-mYHD7VoVXw"
    }
  ];

  return (
    <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_16px_32px_rgba(25,28,29,0.04)]">
      <div className="px-8 py-6 flex items-center justify-between bg-surface-container-low/50">
        <h3 className="font-bold text-xl text-on-surface">Athlete Roster</h3>
        <div className="flex gap-4">
          <button className="text-sm font-bold text-primary flex items-center gap-1">
            <span className="material-symbols-outlined text-lg">filter_list</span>
            Filter
          </button>
          <button className="text-sm font-bold text-primary flex items-center gap-1">
            <span className="material-symbols-outlined text-lg">sort</span>
            Compliance
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-surface-container-high">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-outline uppercase tracking-widest">Athlete</th>
              <th className="px-8 py-4 text-xs font-bold text-outline uppercase tracking-widest">Latest Activity</th>
              <th className="px-8 py-4 text-xs font-bold text-outline uppercase tracking-widest text-center">Compliance</th>
              <th className="px-8 py-4 text-xs font-bold text-outline uppercase tracking-widest text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container">
            {athletes.map((athlete, idx) => (
              <tr key={idx} className="hover:bg-surface-container-low/30 transition-colors cursor-pointer">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <img className="w-10 h-10 rounded-full object-cover" src={athlete.image} alt={athlete.name} />
                    <div>
                      <p className="font-bold text-on-surface">{athlete.name}</p>
                      <p className="text-xs text-outline">{athlete.goal}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5 text-sm text-on-surface-variant font-medium">
                  <span className={athlete.status === 'Attention' ? 'text-secondary' : ''}>
                    {athlete.latestActivity}
                  </span>
                  <br />
                  <span className="text-xs text-outline">{athlete.time}</span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex flex-col items-center gap-1">
                    <span className={`text-sm font-black ${athlete.compliance > 80 ? 'text-tertiary' : 'text-secondary'}`}>{athlete.compliance}%</span>
                    <div className="w-16 h-1 bg-surface-container rounded-full overflow-hidden">
                      <div
                        className={`h-full ${athlete.compliance > 80 ? 'bg-tertiary' : 'bg-secondary'}`}
                        style={{ width: `${athlete.compliance}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5 text-right">
                  <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    athlete.status === 'On Track'
                      ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                      : 'bg-secondary-fixed text-on-secondary-fixed-variant'
                  }`}>
                    {athlete.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 bg-surface-container-low text-center">
        <button className="text-primary font-bold text-sm hover:underline">View All 24 Athletes</button>
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-background">
      {/* NavigationDrawer */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full z-[60] flex-col p-6 w-80 rounded-r-3xl bg-[#f8fafb] dark:bg-slate-950 shadow-2xl transition-transform duration-300">
        <div className="mb-10 left_align">
          <h2 className="text-blue-700 font-black text-xl mb-1">Coach Peterson</h2>
          <p className="text-slate-500 text-sm font-medium">Elite Performance Lab</p>
        </div>
        <nav className="flex-1 space-y-2">
          <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg group" href="#">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-medium">Overview</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg group" href="#">
            <span className="material-symbols-outlined">upload_file</span>
            <span className="font-medium">Metric Import</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg font-bold" href="#">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>sports</span>
            <span className="font-medium">Coach Portal</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg group" href="#">
            <span className="material-symbols-outlined">rule</span>
            <span className="font-medium">Compliance</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg group" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-medium">Settings</span>
          </a>
        </nav>
        <div className="mt-auto pt-6 border-t border-slate-100">
          <span className="text-xs text-slate-400 font-mono">v2.1.0</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-80 p-6 md:p-10 max-w-7xl">
        {/* Header Section */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface mb-2">Team Performance</h1>
            <p className="text-lg text-outline font-medium">Training Period: Aug 14 - Aug 21, 2024</p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-surface-container-highest text-on-surface font-semibold rounded-md hover:bg-surface-container-high transition-colors">
              Download Report
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-primary to-primary-container text-on-primary font-semibold rounded-md shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
              Add Athlete
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Team Summary Bento */}
          <div className="md:col-span-4 space-y-8">
            {/* Compliance Card */}
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_16px_32px_rgba(25,28,29,0.04)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-outline mb-6">Team Compliance</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black text-tertiary">92%</span>
                <span className="text-tertiary-container font-bold">+4% vs last week</span>
              </div>
              <div className="mt-8 h-2 bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary w-[92%]"></div>
              </div>
            </div>

            {/* Volume Chart Card */}
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_16px_32px_rgba(25,28,29,0.04)]">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-outline mb-6">Planned vs Completed</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span>Team Mileage</span>
                    <span className="text-primary">482 / 510 mi</span>
                  </div>
                  <div className="h-1.5 bg-surface-container rounded-full">
                    <div className="h-full bg-primary w-[94.5%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span>Total Vertical</span>
                    <span className="text-secondary">24.5k / 28k ft</span>
                  </div>
                  <div className="h-1.5 bg-surface-container rounded-full">
                    <div className="h-full bg-secondary w-[87%]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Latest Notes */}
            <div className="bg-surface-container-low p-8 rounded-xl">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-outline mb-6">Latest Notes</h3>
              <div className="space-y-6">
                <div className="bg-surface-container-lowest p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-primary-fixed"></div>
                    <span className="text-xs font-bold text-on-surface">Alex Rivera</span>
                    <span className="text-[10px] text-outline ml-auto">2H AGO</span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed italic">"Knee felt a bit stiff after the tempo intervals. I'll focus on mobility tonight."</p>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-secondary-fixed"></div>
                    <span className="text-xs font-bold text-on-surface">Sarah Chen</span>
                    <span className="text-[10px] text-outline ml-auto">5H AGO</span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed italic">"RPE felt lower than usual for this pace. Ready for the long run Sunday!"</p>
                </div>
              </div>
            </div>
          </div>

          {/* Athlete Roster */}
          <div className="md:col-span-8">
            <AthleteRoster />

            {/* Performance Heatmap Section */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_16px_32px_rgba(25,28,29,0.04)]">
                <h4 className="text-sm font-bold text-outline uppercase tracking-widest mb-4">Fatigue Index</h4>
                <div className="flex items-center gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span>Optimal Zone</span>
                      <span>18 Athletes</span>
                    </div>
                    <div className="h-4 bg-tertiary/20 rounded">
                      <div className="h-full bg-tertiary w-[75%] rounded"></div>
                    </div>
                    <div className="flex justify-between text-xs font-bold pt-2">
                      <span>High Risk</span>
                      <span>2 Athletes</span>
                    </div>
                    <div className="h-4 bg-secondary/20 rounded">
                      <div className="h-full bg-secondary w-[8%] rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_16px_32px_rgba(25,28,29,0.04)] overflow-hidden relative">
                <h4 className="text-sm font-bold text-outline uppercase tracking-widest mb-4">Training Distribution</h4>
                <div className="flex justify-between items-center">
                  <div className="w-24 h-24 rounded-full border-[10px] border-tertiary border-r-primary border-b-secondary relative flex items-center justify-center">
                    <span className="text-xs font-black">ZONES</span>
                  </div>
                  <div className="text-xs space-y-1 font-bold">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-tertiary"></span> Zone 2 (65%)
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span> Zone 4 (25%)
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span> Zone 5 (10%)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* TopAppBar */}
      <header className="bg-[#f8fafb] dark:bg-slate-950 sticky top-0 z-50">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high">
              <img
                alt="Coach Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGOlnHYG-9JoTcY5eVvdzVkrmgBHklzuo4S8E5uEJmtHUM2C6Uv7HUoKz--iw5f2ub6l0HuOLavrW5CkUkRdGP9ULdvgjwi92daD5J8iDzeUCsOOGisRdKp0qsjKQb3wREX6MRhdLxl6jvb113NgmSKFGqlez7In7tIEdWty58Guy1ReCkiKRQMHx4MChNIRpv5I4oNe2kAOjfzJTNxeZBHMjOyuI4uG5-nM7sETiKUHlD0A2Q6eM1Y8ZaJeETrbh_TVgNAbKgE4s"
              />
            </div>
            <span className="text-2xl font-black tracking-tighter text-blue-700 dark:text-blue-500">Runabl</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex gap-6">
              <a className="text-blue-700 dark:text-blue-400 font-bold" href="#">Coach Portal</a>
              <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors px-2 rounded" href="#">Athletes</a>
              <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors px-2 rounded" href="#">Plans</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="material-symbols-outlined text-slate-500 hover:bg-slate-100 p-2 rounded-full transition-colors">notifications</button>
              <button className="material-symbols-outlined text-slate-500 hover:bg-slate-100 p-2 rounded-full transition-colors">search</button>
            </div>
          </div>
        </div>
      </header>

      <Dashboard />

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 mt-20">
        <div className="bg-slate-200 dark:bg-slate-900 h-px w-full my-8"></div>
        <div className="w-full py-12 px-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="font-bold text-blue-700 text-lg">Runabl Kinetic Precision</span>
            <p className="text-slate-500 text-sm mt-1">© 2024 Runabl Kinetic Precision. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="text-slate-500 text-sm font-medium hover:text-blue-600 hover:underline" href="#">The Science</a>
            <a className="text-slate-500 text-sm font-medium hover:text-blue-600 hover:underline" href="#">Privacy Policy</a>
            <a className="text-slate-500 text-sm font-medium hover:text-blue-600 hover:underline" href="#">Coaching Terms</a>
            <a className="text-slate-500 text-sm font-medium hover:text-blue-600 hover:underline" href="#">API Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
