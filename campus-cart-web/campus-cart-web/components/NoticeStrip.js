export default function NoticeStrip({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-cc-warningBg mx-4 mb-2 rounded-ccmd p-2 flex items-center gap-2 border-[1.5px] border-[#FFE082] text-left active:opacity-85"
    >
      <span className="text-lg">📢</span>
      <div className="flex-1">
        <p className="text-xs font-semibold text-cc-primaryDark">Mid-exam schedule released</p>
        <p className="text-[10px] text-cc-warning mt-px">Tap to view timetable</p>
      </div>
      <span className="text-xl text-cc-warning">›</span>
    </button>
  )
}
