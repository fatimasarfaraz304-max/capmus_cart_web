export default function AdBanner() {
  return (
    <div className="bg-cc-primaryDark mx-4 mb-2 rounded-ccmd p-2 flex items-center gap-2">
      <div className="w-[42px] h-[42px] rounded-ccmd bg-cc-primary flex items-center justify-center shrink-0">
        <span className="text-xl">🍽️</span>
      </div>
      <div className="flex-1">
        <p className="text-[13px] font-semibold text-white">Campus Canteen</p>
        <p className="text-[10px] text-white/55 mt-0.5">Eid special — 20% off today only</p>
      </div>
      <button className="bg-cc-primaryLight py-1 px-2 rounded-ccsm">
        <span className="text-[10px] font-semibold text-white">View</span>
      </button>
    </div>
  )
}
