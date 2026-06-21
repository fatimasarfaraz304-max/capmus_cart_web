export const CATEGORY_META = {
  books:       { icon: '📚', bg: 'bg-cc-booksBg', text: 'text-cc-booksText', label: 'Book' },
  digital:     { icon: '📄', bg: 'bg-cc-digitalBg', text: 'text-cc-digitalText', label: 'Digital' },
  electronics: { icon: '💻', bg: 'bg-cc-gadgetBg', text: 'text-cc-gadgetText', label: 'Gadget' },
  clothing:    { icon: '👕', bg: 'bg-cc-clothingBg', text: 'text-cc-clothingText', label: 'Clothing' },
  accessories: { icon: '🎒', bg: 'bg-cc-otherBg', text: 'text-cc-otherText', label: 'Accessory' },
  other:       { icon: '📦', bg: 'bg-cc-otherBg', text: 'text-cc-otherText', label: 'Other' },
}

function timeAgo(date) {
  const diff = Date.now() - new Date(date)
  const hrs = Math.floor(diff / 3600000)
  if (hrs < 1) return 'Just now'
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export default function ListingCard({ listing, onClick }) {
  const meta = CATEGORY_META[listing.category] || CATEGORY_META.other

  return (
    <button
      onClick={onClick}
      className="flex flex-col text-left bg-cc-bgCard rounded-cclg overflow-hidden border-[1.5px] border-cc-border active:opacity-85 transition"
    >
      <div className={`h-[82px] flex items-center justify-center ${meta.bg}`}>
        <span className="text-4xl">{meta.icon}</span>
      </div>
      <div className="p-2">
        <p className="text-[13px] font-semibold text-cc-textDark leading-[17px] line-clamp-2">{listing.title}</p>
        <p className="text-[9px] text-cc-textMuted mt-[3px]">
          {listing.seller?.full_name?.split(' ')[0]} · {timeAgo(listing.created_at)}
        </p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-sm font-bold text-cc-primary">Rs {listing.price?.toLocaleString()}</span>
          <span className={`py-0.5 px-[6px] rounded-ccsm text-[9px] font-semibold ${meta.bg} ${meta.text}`}>
            {meta.label}
          </span>
        </div>
      </div>
    </button>
  )
}
