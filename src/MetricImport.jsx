import React from 'react';

const MetricImport = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <div className="mb-12">
        <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4">Metric Import</h1>
        <p className="text-outline text-lg max-w-2xl font-body">Bridge the gap between your legacy data and kinetic precision. Import CSVs or paste data tables to unify your training history.</p>
      </div>

      {/* Progress Indicator */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-4">
          <span className="text-sm font-semibold tracking-widest uppercase text-secondary">Step 2: Data Validation</span>
          <span className="text-sm font-medium text-outline">65% Complete</span>
        </div>
        <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
          <div className="h-full w-[65%] bg-gradient-to-r from-primary to-primary-container"></div>
        </div>
      </div>

      {/* Import Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Input Sources */}
        <div className="lg:col-span-1 space-y-8">
          {/* File Upload Zone */}
          <div className="bg-surface-container-lowest editorial-shadow p-8 rounded-xl border-2 border-dashed border-outline-variant hover:border-primary transition-colors flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-primary text-3xl">upload_file</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Upload CSV</h3>
            <p className="text-sm text-outline mb-6 font-body">Drag and drop your training log export or click to browse files.</p>
            <button className="bg-primary text-on-primary px-6 py-3 rounded-md font-semibold text-sm hover:opacity-90 transition-opacity">Select File</button>
          </div>

          {/* Pasted Data Area */}
          <div className="bg-surface-container-low p-8 rounded-xl">
            <div className="flex items-center gap-2 mb-4 text-primary">
              <span className="material-symbols-outlined">content_paste</span>
              <h3 className="font-bold tracking-tight">Paste Table Data</h3>
            </div>
            <textarea className="w-full h-48 bg-surface-container-lowest border-none rounded-lg p-4 text-sm font-mono focus:ring-2 focus:ring-primary placeholder-outline/50" placeholder="Date, Distance, Time, Heart Rate..."></textarea>
            <p className="mt-4 text-xs text-outline leading-relaxed">Ensure columns are tab or comma separated. Our parser will handle the rest.</p>
          </div>

          {/* Future Integrations Placeholder */}
          <div className="p-6 border border-outline-variant/15 rounded-xl opacity-60">
            <span className="text-xs font-bold uppercase tracking-widest text-outline block mb-4">Upcoming Sources</span>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center grayscale">
                <span className="material-symbols-outlined text-sm">watch</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center grayscale">
                <span className="material-symbols-outlined text-sm">cloud_sync</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center grayscale">
                <span className="material-symbols-outlined text-sm">api</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Data Preview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface-container-lowest editorial-shadow rounded-xl overflow-hidden">
            <div className="p-6 border-b border-surface-container-low flex justify-between items-center bg-white">
              <h3 className="text-xl font-bold tracking-tight">Data Preview</h3>
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium text-outline">Showing 12 discovered workouts</span>
                <div className="flex gap-1">
                  <button className="p-2 hover:bg-surface-container-low rounded-lg transition-colors">
                    <span className="material-symbols-outlined text-outline">filter_list</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Warning for Duplicates */}
            <div className="mx-6 mt-6 bg-secondary-fixed/30 p-4 rounded-lg flex gap-4 items-start border border-secondary-fixed-dim/20">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              <div>
                <p className="text-sm font-bold text-on-secondary-container">Duplicate Check Triggered</p>
                <p className="text-xs text-on-secondary-fixed-variant mt-1">3 workouts (marked in orange) appear to match existing entries in your Runabl history. Importing them may result in double metrics.</p>
              </div>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full min-w-[600px] text-left font-body text-sm">
                <thead>
                  <tr className="text-outline border-b border-surface-container-low">
                    <th className="pb-4 pt-2 px-2"><input defaultChecked className="rounded border-outline-variant text-primary focus:ring-primary" type="checkbox"/></th>
                    <th className="pb-4 pt-2 font-semibold uppercase tracking-wider text-[10px]">Date</th>
                    <th className="pb-4 pt-2 font-semibold uppercase tracking-wider text-[10px]">Type</th>
                    <th className="pb-4 pt-2 font-semibold uppercase tracking-wider text-[10px]">Distance</th>
                    <th className="pb-4 pt-2 font-semibold uppercase tracking-wider text-[10px]">Duration</th>
                    <th className="pb-4 pt-2 font-semibold uppercase tracking-wider text-[10px]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low/50">
                  <tr className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="py-4 px-2"><input defaultChecked className="rounded border-outline-variant text-primary" type="checkbox"/></td>
                    <td className="py-4 font-medium whitespace-nowrap">Oct 12, 2023</td>
                    <td className="py-4"><span className="bg-tertiary-container/10 text-tertiary px-2 py-1 rounded-sm text-xs font-bold">INTERVALS</span></td>
                    <td className="py-4 whitespace-nowrap">12.4 km</td>
                    <td className="py-4 whitespace-nowrap">00:54:12</td>
                    <td className="py-4 whitespace-nowrap"><span className="text-tertiary flex items-center gap-1 font-semibold text-xs"><span className="material-symbols-outlined text-sm">check_circle</span> Valid</span></td>
                  </tr>
                  <tr className="bg-secondary-fixed/10 hover:bg-secondary-fixed/20 transition-colors">
                    <td className="py-4 px-2"><input className="rounded border-outline-variant text-primary" type="checkbox"/></td>
                    <td className="py-4 font-medium whitespace-nowrap">Oct 10, 2023</td>
                    <td className="py-4"><span className="bg-primary-container/10 text-primary px-2 py-1 rounded-sm text-xs font-bold">LONG RUN</span></td>
                    <td className="py-4 whitespace-nowrap">24.0 km</td>
                    <td className="py-4 whitespace-nowrap">02:04:18</td>
                    <td className="py-4 whitespace-nowrap"><span className="text-secondary flex items-center gap-1 font-semibold text-xs"><span className="material-symbols-outlined text-sm">content_copy</span> Duplicate</span></td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="py-4 px-2"><input defaultChecked className="rounded border-outline-variant text-primary" type="checkbox"/></td>
                    <td className="py-4 font-medium whitespace-nowrap">Oct 08, 2023</td>
                    <td className="py-4"><span className="bg-primary-container/10 text-primary px-2 py-1 rounded-sm text-xs font-bold">TEMPO</span></td>
                    <td className="py-4 whitespace-nowrap">8.0 km</td>
                    <td className="py-4 whitespace-nowrap">00:32:05</td>
                    <td className="py-4 whitespace-nowrap"><span className="text-tertiary flex items-center gap-1 font-semibold text-xs"><span className="material-symbols-outlined text-sm">check_circle</span> Valid</span></td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="py-4 px-2"><input defaultChecked className="rounded border-outline-variant text-primary" type="checkbox"/></td>
                    <td className="py-4 font-medium whitespace-nowrap">Oct 05, 2023</td>
                    <td className="py-4"><span className="bg-tertiary-container/10 text-tertiary px-2 py-1 rounded-sm text-xs font-bold">EASY</span></td>
                    <td className="py-4 whitespace-nowrap">5.2 km</td>
                    <td className="py-4 whitespace-nowrap">00:28:30</td>
                    <td className="py-4 whitespace-nowrap"><span className="text-tertiary flex items-center gap-1 font-semibold text-xs"><span className="material-symbols-outlined text-sm">check_circle</span> Valid</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Start Import Action */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 p-8 bg-surface-container-lowest rounded-xl editorial-shadow">
            <div className="space-y-1">
              <p className="text-lg font-bold">Ready to synchronize?</p>
              <p className="text-sm text-outline">You have selected 11 workouts for a total volume of 102.4 km.</p>
            </div>
            <button className="w-full md:w-auto bg-gradient-to-r from-primary to-primary-container text-on-primary px-12 py-4 rounded-md font-bold text-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-3">
              <span className="material-symbols-outlined">sync_alt</span>
              Start Import
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricImport;
