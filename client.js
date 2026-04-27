import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [data, setData] = useState({ caloriesConsumed: 0, gymMinutes: 0 });
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    axios.get(`http://localhost:5000/api/log/${today}`)
      .then(res => setData(res.data));
  }, [today]);

  const addData = (type, val) => {
    const payload = type === 'cal' ? { date: today, calories: val } : { date: today, gym: val };
    axios.post('http://localhost:5000/api/update', payload)
      .then(res => setData(res.data));
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans p-6">
      <header className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-pcos-red">AuraHealth</h1>
        <p className="text-pcos-pink font-medium">PCOD Fitness Companion</p>
      </header>

      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Calories Card */}
        <div className="bg-pcos-light p-8 rounded-3xl shadow-sm border border-pcos-pink/20">
          <h2 className="text-2xl font-bold text-pcos-red mb-4">Daily Food</h2>
          <div className="text-5xl font-black text-pcos-pink mb-2">{data.caloriesConsumed} <span className="text-lg font-normal">kcal</span></div>
          <div className="w-full bg-white rounded-full h-3 mb-6">
            <div className="bg-pcos-red h-3 rounded-full" style={{ width: `${Math.min((data.caloriesConsumed / 2000) * 100, 100)}%` }}></div>
          </div>
          <button onClick={() => addData('cal', 250)} className="w-full bg-pcos-red text-white py-3 rounded-xl font-bold hover:opacity-90 transition">+ Add 250 kcal</button>
        </div>

        {/* Gym Card */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-pcos-pink">
          <h2 className="text-2xl font-bold text-pcos-pink mb-4">Gym Time</h2>
          <div className="text-5xl font-black text-pcos-red mb-2">{data.gymMinutes} <span className="text-lg font-normal">mins</span></div>
          <p className="text-sm text-gray-500 mb-6 italic">Suggested: 30-45 mins of low-impact strength</p>
          <button onClick={() => addData('gym', 15)} className="w-full bg-pcos-pink text-white py-3 rounded-xl font-bold hover:opacity-90 transition">+ Add 15 Mins</button>
        </div>
      </main>

      <footer className="max-w-4xl mx-auto mt-12 text-center text-gray-400 text-sm">
        Stay consistent, stay healthy.
      </footer>
    </div>
  );
}

export default App;