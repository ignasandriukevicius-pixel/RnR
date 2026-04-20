import React from 'react';

const App = () => {
  return (
    <div className="bg-surface text-on-surface selection:bg-primary selection:text-on-primary font-body">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#110923]/80 backdrop-blur-lg shadow-[0_10px_30px_rgba(143,245,255,0.06)]">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-screen-xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/30">
              <img
                alt="User profile"
                className="w-full h-full object-cover"
                data-alt="close-up portrait of a determined female athlete with soft cinematic lighting against a dark violet background"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo7Wa5ZbwEpep0irdjju7-UdgM-uFKtjGCNyrRJnr9ZrooZ-PXgU8MtRtOjs9WP9unPhWqOSr9B3ILD4CN1HEr-Gn03x2TjU1o69YJlsU6rSVjgn6BmZb_LVUj7NQBBF1s1kEcXH_uYJxjMAM5Em8adv0PTvh0191tnxotj5i6PU94jPuq5EfRzmjRuqvnhs7o0s7j5_MNzhwK0G-tQ9LxZJStQluCxnlBdDxxFuFX4Zt72Z_Au-g6XTQCMxQOKeHPlSYDpB5d9ZA"
              />
            </div>
            <span className="text-2xl font-extrabold tracking-tighter text-[#8ff5ff] italic">RUNABL</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-[#c3f400] font-bold tracking-tight uppercase transition-opacity hover:opacity-80" href="#">Feed</a>
            <a className="text-slate-400 font-bold tracking-tight uppercase transition-opacity hover:opacity-80" href="#">Train</a>
            <a className="text-slate-400 font-bold tracking-tight uppercase transition-opacity hover:opacity-80" href="#">Routes</a>
            <a className="text-slate-400 font-bold tracking-tight uppercase transition-opacity hover:opacity-80" href="#">Profile</a>
          </nav>
          <button className="active:scale-95 duration-200 text-[#8ff5ff]">
            <span className="material-symbols-outlined">bolt</span>
          </button>
        </div>
      </header>

      <main className="pt-16 pb-24 md:pb-0 min-h-screen kinetic-gradient overflow-hidden">
        {/* Hero Section */}
        <section className="relative px-6 pt-12 md:pt-24 max-w-screen-xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 z-10">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary/10 text-secondary mb-6 border border-secondary/20">
              <span className="text-[10px] font-bold uppercase tracking-widest">New Season 2024</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-extrabold tracking-[-0.04em] leading-none text-on-surface mb-8">
              THE KINETIC <br /> <span className="text-primary italic">PULSE</span>
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-xl mb-10 font-medium">
              Experience data that vibrates with potential. High-performance instruments for those who treat every second as a stadium event.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-gradient-to-b from-primary to-primary-dim text-on-primary font-extrabold uppercase tracking-tight rounded-md shadow-[0_0_20px_rgba(143,245,255,0.3)] active:scale-95 transition-transform">
                Join as Athlete
              </button>
              <button className="px-8 py-4 border-2 border-primary/30 bg-transparent text-on-surface font-extrabold uppercase tracking-tight rounded-md hover:bg-primary/5 active:scale-95 transition-transform">
                Coach Mode
              </button>
            </div>
          </div>
          {/* Asymmetric Hero Image */}
          <div className="flex-1 relative">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                alt="Running athlete"
                className="w-full h-full object-cover"
                data-alt="dynamic shot of a sprinter in motion at night with neon blue light trails reflecting off wet urban pavement"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIEjc51HAbyeY3f6brRnsAuQItejncGHmWdjAlNZBXQc6Czu6W9-K6VQXDfbamLJIaIfXJn5THTS0gYcw4Ib7zV5VwPLdCa2LmwUahYMRy-lkYGc2q-KeNKsq0YJV_sMZ4HKJ-8s7GSEyHlMOHvBFXxBLY9lF8DRn1cmjhemhyJafAL4oWyDcCDwFAmrMlkW2kQ95WhYf-0M_P6dKsJ-PpZcc4hs_mCWP4-kUtWCoW8Hdi5TfOMRbFy32-xOXo8moGsLV0i0RM6iU"
              />
              {/* Overlapping Glass Card */}
              <div className="absolute bottom-6 -left-6 glass-panel p-6 rounded-2xl border border-outline-variant/20 shadow-2xl max-w-[240px]">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                  <span className="text-secondary font-bold text-sm uppercase tracking-tighter">Peak Performance</span>
                </div>
                <div className="text-3xl font-extrabold text-on-surface tracking-tighter">184 <span className="text-sm font-medium text-on-surface-variant uppercase">BPM</span></div>
                <div className="w-full h-1 bg-surface-variant rounded-full mt-3 overflow-hidden">
                  <div className="w-3/4 h-full bg-secondary shadow-[0_0_8px_#c3f400]"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="px-6 py-24 max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Large Feature Card */}
            <div className="md:col-span-8 bg-surface-container-low rounded-3xl p-8 relative overflow-hidden group">
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-on-surface mb-4">Precision Timing</h2>
                <p className="text-on-surface-variant max-w-md mb-8">Millisecond accuracy synchronized across every device. Built for professional athletic circuits.</p>
                <div className="flex gap-4">
                  <div className="p-4 bg-surface-container-highest rounded-2xl">
                    <span className="text-secondary text-2xl font-black italic">0.01s</span>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-outline">Latency</p>
                  </div>
                  <div className="p-4 bg-surface-container-highest rounded-2xl">
                    <span className="text-primary text-2xl font-black italic">50Hz</span>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-outline">Polling</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 h-full w-1/2 opacity-40 group-hover:opacity-60 transition-opacity">
                <img
                  alt="Close up watch"
                  className="w-full h-full object-cover"
                  data-alt="close-up of a high-tech sleek digital fitness watch on an athlete wrist displaying neon cyan pulse data"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnXdnWEC7BXCy21vfvfx7IieeQRGPkzZZJIhY0uwC5C0LhgGtaei4soxl5xY0zNSrNc0oTlT2jlEeD_JsmOdPsrg4GCXQatvf-9901jTjlogElwMzjZpT80dEBqTjhvWnOx9lCplrB0jl279TMK6V8vnoOgep55nL_dHXHpzMOYvk5OrtJV5MMz7VvyOZ5-S12frjNSyxjTwkKMsKTa0NWVmCRKbXQjq4tCtL7SSG8Z5JpX2TyZq0UZ8hF0uwlwhWGd0emAhvyNzw"
                />
              </div>
            </div>
            {/* Small Vertical Card */}
            <div className="md:col-span-4 bg-surface-container-high rounded-3xl p-8 border-l-4 border-secondary">
              <span className="material-symbols-outlined text-secondary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>map</span>
              <h3 className="text-2xl font-bold text-on-surface mb-2">Live Heatmaps</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Visualize your territory with deep violet and electric cyan heat distributions across your city.</p>
              <div className="mt-8 rounded-xl overflow-hidden h-32 bg-surface-container-lowest">
                <img
                  alt="Map of Tokyo"
                  className="w-full h-full object-cover opacity-50 grayscale"
                  data-alt="abstract stylized city map grid in dark violet and glowing cyan neon lines representing activity routes"
                  data-location="Tokyo"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJIikYiOOTpKX7CV5sOm60osbzZqqezgj5dOoE5lPUVhNO91dlvhxrs9eRi6Bk8KCBq1mqVW2UILQMLi_HKT6kDvbQMxmsndiHbTvN0jp83ZuojhoV4RHm-0ADpxRex6aossyShj1WxTssQ007YjIjBHw6NzDN2ArGPxhazqCsQkuNR1uGGLnBmNwY2afKGDF1QqmhgY-qzYKNZw0EzH3cizSQzST5kcnhwEfoNli3KryMkpvzwzTqC2I_Tkk9eEe-zjf6Hn1V8yo"
                />
              </div>
            </div>
            {/* Info Cards */}
            <div className="md:col-span-4 bg-surface-container-low rounded-3xl p-8 hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">groups</span>
              <h3 className="text-xl font-bold text-on-surface mb-2">Social Pulse</h3>
              <p className="text-on-surface-variant text-sm">Real-time ghost-running with your global community.</p>
            </div>
            <div className="md:col-span-4 bg-surface-container-low rounded-3xl p-8 hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-tertiary text-4xl mb-4">fitness_center</span>
              <h3 className="text-xl font-bold text-on-surface mb-2">Neural Training</h3>
              <p className="text-on-surface-variant text-sm">AI-driven plans that adapt to your fatigue levels instantly.</p>
            </div>
            <div className="md:col-span-4 bg-surface-container-low rounded-3xl p-8 hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-secondary text-4xl mb-4">bolt</span>
              <h3 className="text-xl font-bold text-on-surface mb-2">Instant Recovery</h3>
              <p className="text-on-surface-variant text-sm">Bio-feedback metrics to optimize your downtime.</p>
            </div>
          </div>
        </section>

        {/* Stats Section (The Kinetic Glow) */}
        <section className="relative py-24 bg-surface-container-lowest/50">
          <div className="max-w-screen-xl mx-auto px-6 text-center">
            <h2 className="text-secondary text-sm font-black uppercase tracking-[0.4em] mb-12">System Momentum</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              <div>
                <div className="text-5xl md:text-7xl font-black text-on-surface tracking-tighter mb-2">12.4M</div>
                <p className="text-outline text-xs uppercase font-bold tracking-widest">Kms Tracked</p>
              </div>
              <div>
                <div className="text-5xl md:text-7xl font-black text-primary tracking-tighter mb-2">84K</div>
                <p className="text-outline text-xs uppercase font-bold tracking-widest">Active Athletes</p>
              </div>
              <div>
                <div className="text-5xl md:text-7xl font-black text-on-surface tracking-tighter mb-2">99.9</div>
                <p className="text-outline text-xs uppercase font-bold tracking-widest">Uptime Accuracy</p>
              </div>
              <div>
                <div className="text-5xl md:text-7xl font-black text-tertiary tracking-tighter mb-2">500+</div>
                <p className="text-outline text-xs uppercase font-bold tracking-widest">Elite Coaches</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pt-3 pb-6 bg-[#110923]/90 backdrop-blur-xl rounded-t-[32px] z-50 shadow-[0_-10px_40px_rgba(172,138,255,0.08)]">
        <button className="flex flex-col items-center justify-center text-slate-500 hover:text-[#8ff5ff] transition-colors active:scale-90 duration-150">
          <span className="material-symbols-outlined">explore</span>
          <span className="font-medium text-[10px] tracking-wider uppercase mt-1">Feed</span>
        </button>
        <button className="flex flex-col items-center justify-center text-[#c3f400] bg-[#c3f400]/10 rounded-2xl px-4 py-1 active:scale-90 duration-150">
          <span className="material-symbols-outlined">fitness_center</span>
          <span className="font-medium text-[10px] tracking-wider uppercase mt-1">Train</span>
        </button>
        <button className="flex flex-col items-center justify-center text-slate-500 hover:text-[#8ff5ff] transition-colors active:scale-90 duration-150">
          <span className="material-symbols-outlined">map</span>
          <span className="font-medium text-[10px] tracking-wider uppercase mt-1">Routes</span>
        </button>
        <button className="flex flex-col items-center justify-center text-slate-500 hover:text-[#8ff5ff] transition-colors active:scale-90 duration-150">
          <span className="material-symbols-outlined">person</span>
          <span className="font-medium text-[10px] tracking-wider uppercase mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
