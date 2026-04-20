import React, { useState } from 'react';

const LogActivity = ({ onBack }) => {
  const [rpe, setRpe] = useState(7);

  const getRpeLabel = (val) => {
    if (val <= 2) return 'Recovery';
    if (val <= 4) return 'Moderate';
    if (val <= 6) return 'Challenging';
    if (val <= 8) return 'Hard';
    return 'Max Effort';
  };

  return (
    <div className="bg-background text-on-surface font-body min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="bg-[#f8fafb] dark:bg-slate-950 fixed top-0 w-full z-50">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="material-symbols-outlined text-on-surface-variant hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors p-2 rounded-xl"
            >
              arrow_back
            </button>
            <h1 className="text-2xl font-black tracking-tighter text-blue-700 dark:text-blue-500 font-headline">Runabl</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-blue-700 dark:text-blue-400">notifications</span>
            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high border-2 border-primary-fixed">
              <img
                alt="Athlete Profile Photo"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhqZtVE0-Jpi70W5oKPgX9JYl7c8b_8RFaralGOnTMSdW0EIwMx0z0PdWSbE8rKH8TxcAZCFtM5Ro4Btjb9_pwQcNRvz2X0QcLaGgQpENMwaCfiOSksXxNcWnsH9FLRpt2gsxjxr05OTdch56iaDTQaS3-CduGvZxpmTbU3x13DhiauAHkBG6wsOLYjUNwLgXd-FonIkcgqSOJA2qMJ-IO67D1Oq1Cq4PCoLIM3P29Ot-JV5M6QLSS99fsGoUWXI9fXty3vDWUaao"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 px-4 max-w-2xl mx-auto">
        {/* Hero Section / Context */}
        <div className="mb-8 mt-4">
          <h2 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface leading-none mb-2">Log Activity</h2>
          <p className="text-on-surface-variant font-medium">Capture your performance data to refine your training precision.</p>
        </div>

        {/* Manual Entry Form */}
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          {/* Bento Section: Core Identity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date Input */}
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-widest text-outline">Date</label>
              <div className="flex items-center gap-3 text-primary">
                <span className="material-symbols-outlined">calendar_today</span>
                <input
                  className="bg-transparent border-none p-0 font-headline font-bold text-lg text-on-surface w-full focus:ring-0"
                  type="date"
                  defaultValue="2024-05-20"
                />
              </div>
            </div>

            {/* Workout Type */}
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-widest text-outline">Workout Type</label>
              <div className="flex items-center gap-3 text-secondary">
                <span className="material-symbols-outlined">sprint</span>
                <select
                  defaultValue="Tempo"
                  className="bg-transparent border-none p-0 font-headline font-bold text-lg text-on-surface w-full focus:ring-0 appearance-none"
                >
                  <option>Easy Run</option>
                  <option>Tempo</option>
                  <option>Intervals</option>
                  <option>Long Run</option>
                  <option>Recovery</option>
                </select>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-2">
            <label className="text-[11px] font-semibold uppercase tracking-widest text-outline">Description</label>
            <input
              className="bg-transparent border-none p-0 font-medium text-lg text-on-surface w-full focus:ring-0 placeholder:text-surface-dim"
              placeholder="Morning threshold session on the track"
              type="text"
            />
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Distance */}
            <div className="bg-surface-container-low p-5 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">Distance</span>
              <div className="flex items-baseline gap-1">
                <input
                  className="bg-transparent border-none p-0 font-headline font-black text-2xl text-on-surface w-16 text-center focus:ring-0"
                  step="0.1"
                  type="number"
                  defaultValue="10.5"
                />
                <span className="text-xs font-bold text-on-surface-variant">KM</span>
              </div>
            </div>

            {/* Duration */}
            <div className="bg-surface-container-low p-5 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">Duration</span>
              <div className="flex items-baseline gap-1">
                <input
                  className="bg-transparent border-none p-0 font-headline font-black text-2xl text-on-surface w-12 text-center focus:ring-0"
                  type="number"
                  defaultValue="48"
                />
                <span className="text-xs font-bold text-on-surface-variant">MIN</span>
              </div>
            </div>

            {/* Avg Pace */}
            <div className="bg-surface-container-low p-5 rounded-xl flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">Avg Pace</span>
              <div className="flex items-baseline gap-1">
                <input
                  className="bg-transparent border-none p-0 font-headline font-black text-2xl text-on-surface w-16 text-center focus:ring-0"
                  type="text"
                  defaultValue="4:35"
                />
                <span className="text-xs font-bold text-on-surface-variant">/KM</span>
              </div>
            </div>

            {/* Avg HR */}
            <div className="bg-surface-container-low p-5 rounded-xl flex flex-col items-center justify-center text-center border-b-2 border-secondary/20">
              <span className="text-[10px] font-bold uppercase tracking-tighter text-outline mb-1 text-secondary">Avg HR</span>
              <div className="flex items-baseline gap-1">
                <input
                  className="bg-transparent border-none p-0 font-headline font-black text-2xl text-on-surface w-12 text-center focus:ring-0"
                  type="number"
                  defaultValue="158"
                />
                <span className="text-xs font-bold text-on-surface-variant">BPM</span>
              </div>
            </div>
          </div>

          {/* RPE Slider Section */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15">
            <div className="flex justify-between items-center mb-6">
              <label className="text-[11px] font-semibold uppercase tracking-widest text-outline">Perceived Effort (RPE)</label>
              <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-sm font-bold">
                {getRpeLabel(rpe)} ({rpe})
              </span>
            </div>
            <div className="relative h-12 flex items-center">
              <input
                className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-secondary"
                max="10"
                min="1"
                type="range"
                value={rpe}
                onChange={(e) => setRpe(parseInt(e.target.value))}
              />
              <div className="absolute -bottom-2 w-full flex justify-between px-1">
                <span className="text-[10px] font-bold text-tertiary">Recovery</span>
                <span className="text-[10px] font-bold text-secondary">Max Effort</span>
              </div>
            </div>
          </div>

          {/* Notes Asymmetric Layout */}
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-grow bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-2">
              <label className="text-[11px] font-semibold uppercase tracking-widest text-outline">Session Notes</label>
              <textarea
                className="bg-transparent border-none p-0 font-medium text-on-surface w-full focus:ring-0 placeholder:text-surface-dim resize-none"
                placeholder="Felt strong during the 2km repeats. Weather was humid. Focus on cadence in final set..."
                rows="4"
              ></textarea>
            </div>
            <div className="md:w-48 shrink-0 flex flex-col gap-4">
              <div className="h-full rounded-xl overflow-hidden relative group cursor-pointer">
                <img
                  alt="Training Aesthetic"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw16tJ8ELHhnkV4fyc5LTlXoI3mUgigW6_qjiTaDQnAYz4EvqM25QQBl-yAOvrp2jNpQAtforv5hcqnL96iwFCFlhYdZ9wR2xo5afu9ecx5U7LgFL-4ZyXq-Jq2dp1AHS2vHwy9GPg5O5lYirGzm0P1QcMbvmG5SvuhBSh6aTPp3PPAtTY_QpqEiizB18ha6zCgE1jyOWI12Cz-FrS4Zu8_5qo0b2dhtXumjiUX_yYIwVcAwsGZdPdu9mLJMiEv74EkjzVGOejQ60"
                />
                <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-4xl">add_a_photo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-4">
            <button
              className="w-full py-5 rounded-xl bg-gradient-to-r from-primary to-primary-container text-white font-headline font-extrabold text-lg tracking-tight shadow-xl shadow-primary/20 active:scale-[0.98] transition-transform"
              type="submit"
            >
              Save Workout
            </button>
          </div>
        </form>

        {/* Footer */}
        <footer className="w-full py-12 px-0 mt-12 flex flex-col md:flex-row justify-between items-center bg-slate-50 dark:bg-slate-950">
          <div className="font-bold text-blue-700 font-headline mb-4 md:mb-0">Runabl Kinetic Precision.</div>
          <div className="flex flex-wrap justify-center gap-6">
            <a className="text-slate-500 hover:text-blue-600 hover:underline text-sm font-medium" href="#">The Science</a>
            <a className="text-slate-500 hover:text-blue-600 hover:underline text-sm font-medium" href="#">Privacy Policy</a>
            <a className="text-slate-500 hover:text-blue-600 hover:underline text-sm font-medium" href="#">Coaching Terms</a>
            <a className="text-slate-500 hover:text-blue-600 hover:underline text-sm font-medium" href="#">API Documentation</a>
          </div>
          <div className="mt-8 md:mt-0 text-slate-500 text-sm">© 2024 Runabl Kinetic Precision. All rights reserved.</div>
        </footer>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-t border-slate-100 dark:border-slate-800 md:hidden">
        <a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600 transition-colors" href="#">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Dashboard</span>
        </a>
        <a className="flex flex-col items-center justify-center text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-xl px-3 py-1 scale-[1.05]" href="#">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>directions_run</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Training</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600 transition-colors" href="#">
          <span className="material-symbols-outlined">group</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Athletes</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600 transition-colors" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Profile</span>
        </a>
      </nav>
    </div>
  );
};

export default LogActivity;
