import React, { useState } from 'react';
import LogActivity from './LogActivity';

const App = () => {
  const [view, setView] = useState('dashboard');

  if (view === 'log-activity') {
    return <LogActivity onBack={() => setView('dashboard')} />;
  }

  return (
    <div className="bg-surface text-on-surface min-h-[max(884px,100dvh)]">
      <header className="bg-[#f8fafb] dark:bg-slate-950 flex justify-between items-center px-6 py-4 w-full max-w-screen-2xl mx-auto top-0 z-40 sticky">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200">
            <img
              alt="Athlete Profile Photo"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC17ha3nWn9I19E8LyRIyg6wNwtjfdlnBOfG0tEnDd_FsqNr_lmSDvo4hV4q9aMtdU1z4Icuy3zrVRjkFRsOHcwVatiu8TOSoMXpDjwoC1VSBLVg6nO0aks3YuMQtlUwGcHFoTI5H2VffbLBgjs9asNGO7w9TaS_vFFfEZlXEpi4ErvR2qbaxtTjpLKSjkgUBOMiQ31nAQ3JlviMLNNGtBk6B_sjIRm-Cee8oRiJjcSWi9Z2o0f0pe4KWesR7kcBj1ikUgf-dDsvsc"
            />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-blue-700 dark:text-blue-500">Runabl</h1>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8">
            <a className="text-blue-700 dark:text-blue-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded" href="#">Dashboard</a>
            <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded" href="#">Training</a>
            <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded" href="#">Athletes</a>
            <a className="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors px-2 py-1 rounded" href="#">Profile</a>
          </nav>
          <button className="text-blue-700 dark:text-blue-400 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-6 py-8 pb-32">
        <section className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <p className="text-secondary font-bold tracking-widest text-xs uppercase mb-2">Weekly Insight</p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface">Precision Momentum</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm text-outline font-medium">Training Stress Score</p>
              <p className="text-2xl font-bold text-primary">342 / 450</p>
            </div>
            <div className="h-12 w-[2px] bg-outline-variant/30 hidden sm:block"></div>
            <button
              onClick={() => setView('log-activity')}
              className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-md font-bold flex items-center gap-2 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined">add</span>
              Log Workout
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">calendar_today</span>
                  Weekly Plan
                </h3>
                <span className="text-sm font-semibold text-outline">Oct 23 - Oct 29</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {[
                  { day: 'Mon', date: 23, completed: true },
                  { day: 'Tue', date: 24, completed: true },
                  { day: 'Wed', date: 25, active: true },
                  { day: 'Thu', date: 26 },
                  { day: 'Fri', date: 27 },
                  { day: 'Sat', date: 28 },
                  { day: 'Sun', date: 29 },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`${item.active ? 'bg-primary/5 border-2 border-primary shadow-lg scale-105' : 'bg-surface-container-low opacity-60'} ${item.active ? '' : item.completed ? 'opacity-60' : ''} p-4 rounded-lg flex flex-col items-center justify-center`}
                  >
                    <p className={`text-[10px] uppercase font-bold tracking-tighter ${item.active ? 'text-primary' : 'text-outline'} mb-1`}>{item.day}</p>
                    <p className={`${item.active ? 'text-xl font-black text-primary' : 'text-lg font-bold'} mb-2`}>{item.date}</p>
                    {item.completed && <span className="material-symbols-outlined text-tertiary" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>}
                    {item.active && <div className="h-1.5 w-1.5 rounded-full bg-secondary"></div>}
                  </div>
                ))}
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 p-5 bg-primary/5 rounded-xl border-l-4 border-primary">
                  <div className="mt-1 bg-primary text-on-primary p-2 rounded-lg">
                    <span className="material-symbols-outlined">directions_run</span>
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-lg">Intervals: 4x400m</h4>
                      <span className="text-xs font-bold px-2 py-1 bg-secondary-fixed text-on-secondary-fixed rounded uppercase">Target: Zone 5</span>
                    </div>
                    <p className="text-on-surface-variant text-sm mt-1">15m Warmup, 4x400m at 5k pace (90s rest), 10m Cooldown.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 bg-surface-container rounded-xl">
                  <div className="mt-1 bg-outline text-on-surface-variant p-2 rounded-lg">
                    <span className="material-symbols-outlined">event_note</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg opacity-70">Tomorrow: 6km Easy Run</h4>
                    <p className="text-outline text-sm mt-1">Keep HR below 145bpm. Focus on form and recovery.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">history</span>
                Recent Activity
              </h3>
              <div className="space-y-4">
                <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-wrap md:flex-nowrap items-center gap-6">
                  <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden bg-slate-200">
                    <img alt="Run route map" className="w-full h-full object-cover grayscale brightness-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOJZRLJcikFZKUHS8roizch0Vr0pAIGhux0Dh5g9PEiFBVYultAz-GH_S7q4-fYqkz0bYGhMhwUjPCPbgNxmZJ2K_2H5K7_wQUalgH8esLcZU03Fq8AcNWI9iQLe1TgctAzJ6upcUBtdFLe8h2ysDzBn7UXa0TkrzR0SoGMwgfqDf8xE9Sn-WFm71EExpo6V-QnPybDpAORIbGQIESIdFjT8Si7g3cGoesXpoU7QlqlTydsn3XmHuyIXbJHz_UoCzDoCHVSgWYJLI" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <span className="text-[10px] font-black uppercase text-tertiary-container bg-tertiary/10 px-2 py-0.5 rounded">Completed</span>
                        <h4 className="font-bold text-xl mt-1">Morning Tempo Session</h4>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium text-outline">Yesterday</p>
                        <p className="text-sm font-bold text-on-surface-variant">RPE: 7/10</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-outline">Distance</p>
                        <p className="text-lg font-bold">10.2 <span className="text-xs font-normal text-outline">km</span></p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-outline">Duration</p>
                        <p className="text-lg font-bold">48:12</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-outline">Avg Pace</p>
                        <p className="text-lg font-bold">4:43 <span className="text-xs font-normal text-outline">/km</span></p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-outline">Calories</p>
                        <p className="text-lg font-bold">784 <span className="text-xs font-normal text-outline">kcal</span></p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-xl flex items-center justify-between border-l-4 border-error opacity-80">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-error-container flex items-center justify-center text-error">
                      <span className="material-symbols-outlined text-3xl">close</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase text-error-container bg-error/10 px-2 py-0.5 rounded">Missed</span>
                      <h4 className="font-bold text-lg mt-1 text-on-surface-variant">Strength & Mobility Alpha</h4>
                      <p className="text-sm text-outline">Monday, Oct 23</p>
                    </div>
                  </div>
                  <button className="text-primary font-bold text-sm hover:underline">Reschedule</button>
                </div>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-8">
            <div className="bg-inverse-surface text-inverse-on-surface rounded-xl p-8 relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary-fixed mb-4">Coach Insights</p>
              <h3 className="text-2xl font-bold mb-4">Performance Arc is Rising</h3>
              <p className="text-sm leading-relaxed mb-8 opacity-80 italic">"Your aerobic base is stabilizing. The interval session today will test your lactate threshold—focus on consistent breathing cycles."</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <img alt="Coach Peterson" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBhfh1LEEAHtodVgPLAirxfAnmjVQgBXA6uIA3Fci3tPkKoR5xgJXAD0dxA7-zto_6fTqpz5xOrqAtOcOB9kDB8jbS9EHF94WvoPe9c4iwcGHs2p8K4k7KxQPBKyNgMvN4WVekJ5mVS51_-SWlIuV7mll_MEv6SLE_qGTDrYA4i4buSjTTZfiZshlMrEHq79idw0r21nfQ8kK0gHotE0ejN6fEvtumnszxnJMph6dSx2tRyNoYLarswmOi01KHPPevBj6HMto2yoQ" />
                </div>
                <div>
                  <p className="text-xs font-bold">Coach Peterson</p>
                  <p className="text-[10px] opacity-60">Elite Performance Lab</p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/10 shadow-sm">
              <h3 className="text-lg font-bold mb-6">Volume Distribution</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span>Running</span>
                    <span>82%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '82%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span>Strength</span>
                    <span>12%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: '12%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span>Recovery</span>
                    <span>6%</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-tertiary" style={{ width: '6%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl border border-primary/10 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-tertiary-fixed to-tertiary-container flex items-center justify-center text-white mb-4">
                <span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>workspace_premium</span>
              </div>
              <h3 className="font-bold text-lg">Weekly Goal</h3>
              <p className="text-sm text-outline mt-1">Complete 45km total distance</p>
              <div className="mt-4 w-full bg-surface-container-low h-1 rounded-full overflow-hidden">
                <div className="bg-tertiary h-full" style={{ width: '44%' }}></div>
              </div>
              <p className="text-[10px] font-black text-tertiary mt-2 uppercase tracking-tighter">20.2km / 45km</p>
            </div>
          </aside>
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 shadow-xl z-50">
        <a className="flex flex-col items-center justify-center text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-xl px-3 py-1" href="#">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Dashboard</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600" href="#">
          <span className="material-symbols-outlined">directions_run</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Training</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600" href="#">
          <span className="material-symbols-outlined">group</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Athletes</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[11px] font-semibold uppercase tracking-widest mt-1">Profile</span>
        </a>
      </nav>

      <footer className="bg-slate-50 dark:bg-slate-950 w-full py-12 px-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-8 md:mb-0">
          <p className="font-bold text-blue-700 text-xl tracking-tighter mb-2">Runabl Kinetic Precision.</p>
          <p className="text-slate-500 text-sm">© 2024 Runabl Kinetic Precision. All rights reserved.</p>
        </div>
        <div className="flex gap-8 flex-wrap justify-center">
          <a className="text-slate-500 font-medium text-sm hover:text-blue-600 hover:underline" href="#">The Science</a>
          <a className="text-slate-500 font-medium text-sm hover:text-blue-600 hover:underline" href="#">Privacy Policy</a>
          <a className="text-slate-500 font-medium text-sm hover:text-blue-600 hover:underline" href="#">Coaching Terms</a>
          <a className="text-slate-500 font-medium text-sm hover:text-blue-600 hover:underline" href="#">API Documentation</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
