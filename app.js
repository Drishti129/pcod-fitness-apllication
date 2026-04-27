return (
  /* Main Wrapper: Centers everything horizontally and vertically */
  <div className="min-h-screen bg-white flex items-center justify-center p-4 font-sans">
    
    {/* Main Phone-style Container */}
    <div className="w-full max-w-md bg-pcos-light rounded-[3rem] p-8 shadow-2xl border-4 border-white overflow-hidden relative">
      
      {/* Decorative Background Blur */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-pcos-pink opacity-20 blur-3xl rounded-full"></div>

      {/* Header */}
      <header className="text-center mb-10 relative z-10">
        <h1 className="text-4xl font-black text-pcos-red tracking-tight">AuraHealth</h1>
        <div className="h-1 w-12 bg-pcos-pink mx-auto mt-1 rounded-full"></div>
        <p className="text-pcos-pink text-xs font-bold mt-2 uppercase tracking-[0.2em]">PCOD Companion</p>
      </header>

      {/* Interactive Cards Section */}
      <div className="space-y-6 relative z-10">
        
        {/* Calories Card: White background with Red accents */}
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-pcos-pink/10 transition-transform active:scale-95">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-sm font-black text-pcos-red uppercase">Daily Food</h2>
            <span className="text-xs font-bold text-gray-400">Goal: 2000</span>
          </div>
          <div className="flex items-baseline space-x-1">
            <span className="text-5xl font-black text-gray-900">{data.caloriesConsumed}</span>
            <span className="text-pcos-pink font-bold">kcal</span>
          </div>
          
          {/* Custom Progress Bar */}
          <div className="w-full bg-pcos-light h-3 rounded-full mt-4 overflow-hidden">
            <div 
              className="bg-pcos-red h-full transition-all duration-1000 ease-out" 
              style={{ width: `${Math.min((data.caloriesConsumed / 2000) * 100, 100)}%` }}
            ></div>
          </div>

          <button 
            onClick={() => addData('cal', 250)}
            className="w-full mt-6 bg-pcos-red text-white font-extrabold py-4 rounded-2xl hover:bg-red-700 shadow-lg shadow-red-200 transition-all"
          >
            + Add Meal (250 cals)
          </button>
        </div>

        {/* Gym Card: Vibrant Pink background with White text */}
        <div className="bg-pcos-pink p-6 rounded-[2rem] shadow-lg shadow-pink-100 transition-transform active:scale-95">
          <h2 className="text-sm font-black text-white/80 uppercase">Gym Timer</h2>
          <div className="flex items-baseline space-x-1 mt-1">
            <span className="text-5xl font-black text-white">{data.gymMinutes}</span>
            <span className="text-white/70 font-bold text-lg">mins</span>
          </div>
          <p className="text-[10px] text-white/80 mt-2 font-medium">Recommended: Low-impact strength training</p>
          
          <button 
            onClick={() => addData('gym', 15)}
            className="w-full mt-4 bg-white text-pcos-pink font-extrabold py-3 rounded-2xl hover:bg-pcos-light transition-colors"
          >
            + Log 15 Mins
          </button>
        </div>

      </div>

      {/* Footer Quote */}
      <footer className="mt-10 text-center">
        <p className="text-pcos-pink font-semibold italic text-sm">"Stay consistent, stay healthy."</p>
      </footer>
    </div>
  </div>
);