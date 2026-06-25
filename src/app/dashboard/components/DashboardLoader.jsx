export default function DashboardLoader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-[#0f0f0f] z-[9999]">
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Outer glowing ring */}
        <div className="absolute inset-0 rounded-full border-t-2 border-[#00f7ff] animate-spin drop-shadow-[0_0_10px_rgba(0,247,255,0.8)]"></div>
        {/* Inner reverse ring */}
        <div 
          className="absolute inset-2 rounded-full border-b-2 border-white/20 animate-spin" 
          style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}
        ></div>
        {/* Pulsing center */}
        <div className="w-3 h-3 bg-[#00f7ff] rounded-full animate-pulse shadow-[0_0_15px_#00f7ff]"></div>
      </div>
      <h2 className="mt-8 text-[#00f7ff] text-sm font-semibold tracking-[0.3em] uppercase animate-pulse">
        Loading Dashboard...
      </h2>
    </div>
  );
}
