import Image from 'next/image'

const advantages = [
  {
    icon: 'distance',
    title: 'Local Tricity Expertise',
    description:
      'Deep understanding of Chandigarh, Mohali & Panchkula architectural trends and requirements.',
  },
  {
    icon: 'straighten',
    title: 'Precision Cutting',
    description: 'State-of-the-art machinery ensuring millimeter-perfect accuracy for every project.',
  },
  {
    icon: 'custom_typography',
    title: 'Custom Sizing',
    description: 'Bespoke glass dimensions tailored exactly to your unique architectural blueprints.',
  },
  {
    icon: 'security',
    title: 'Guaranteed Longevity',
    description:
      'Installations built to withstand the elements and maintain clarity for decades.',
  },
]

export default function Advantage() {
  return (
    <section id="advantage" className="py-16 md:py-24 bg-surface-container-low overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text */}
        <div className="order-2 lg:order-1">
          <p className="font-label uppercase tracking-[0.2em] text-primary font-bold text-xs mb-4">
            Why Choose Us
          </p>
          <h2 className="font-headline font-extrabold text-3xl md:text-4xl text-primary tracking-tight mb-8">
            The A ONE Advantage
          </h2>
          <ul className="space-y-6">
            {advantages.map((item) => (
              <li key={item.title} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">{item.icon}</span>
                </div>
                <div>
                  <h4 className="font-headline font-bold text-lg text-primary">{item.title}</h4>
                  <p className="text-on-surface-variant text-sm mt-1">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="order-1 lg:order-2 relative">
          <div className="absolute -inset-4 bg-primary-container/10 rounded-2xl rotate-3" />
          <div className="relative z-10 rounded-xl shadow-2xl overflow-hidden w-full h-72 sm:h-96 lg:h-[600px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3dg-3wF4AQrfODVjueN-BLjB9Om8ji0xTGXcy1R7vufewZph2PdhT9VoNzpEQetk9mFgy24_4_6A1IARqFe3ygyobMJK5w8_jPEQqg3SM_EtPOp4tXMedcLLtjCEry6J9t8KoreX919qD8lv8YVTfrZLPUaGMhCzuD5aKlvKD16aHMPZghpKf8dRVIpx5O9Kycc41pblKb_kfpfBrXLfUEOxvjefJ7R_XCeNYTv0tSpOoAMkRp7LRvn4lTOd2c5eh7lQD6dyzUIc"
              alt="Professional glazier installing a massive tempered glass panel in a luxury villa"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  )
}
