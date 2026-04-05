const items = [
  { icon: 'location_on', text: 'Serving Chandigarh, Mohali & Panchkula' },
  { icon: 'verified', text: 'Premium Quality Standards' },
  { icon: 'bolt', text: 'Fast & Secure Installation' },
]

export default function TrustBar() {
  return (
    <section className="bg-surface-container-low py-6 md:py-8 relative z-20 -mt-10 mx-4 md:mx-8 rounded-xl shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
        {items.map((item) => (
          <div key={item.icon} className="flex items-center gap-4 justify-center sm:justify-start">
            <span className="material-symbols-outlined text-primary text-3xl flex-shrink-0">{item.icon}</span>
            <span className="font-label uppercase text-[11px] tracking-widest font-bold text-on-surface-variant leading-none">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
