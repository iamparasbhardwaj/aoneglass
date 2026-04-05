import Image from 'next/image'

const quickLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Installation Guide', href: '#' },
  { label: 'Warranty', href: '#' },
]

const contactDetails = [
  { icon: 'call', text: '82888 35603', href: 'tel:+918288835603' },
  { icon: 'mail', text: 'contact@aoneglass.in', href: 'mailto:contact@aoneglass.in' },
  { icon: 'location_on', text: 'SCO-40, First Floor, Swastik Vihar, MDC 5, Sector 5, Panchkula, Haryana 134109', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-[#f2f4f6] border-t border-outline-variant/10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 px-6 md:px-12 py-14 md:py-20 max-w-screen-2xl mx-auto">
        {/* Brand */}
        <div>
          <Image src="/logo.jpg" alt="A ONE Glass logo" width={180} height={72} className="mb-4 object-contain" />
          <p className="text-slate-500 text-sm font-body leading-relaxed">
            Precision in Transparency. The leading provider of premium glass solutions across
            Chandigarh, Mohali, and Panchkula.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-headline font-bold text-primary mb-5">Quick Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-slate-500 text-sm hover:text-[#1B365D] transition-all"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-headline font-bold text-primary mb-5">Contact Us</h4>
          <ul className="space-y-4">
            {contactDetails.map((item) => (
              <li key={item.icon}>
                <a
                  href={item.href}
                  className="flex items-start gap-3 text-slate-500 text-sm hover:text-[#1B365D] transition-colors"
                >
                  <span className="material-symbols-outlined text-sm mt-0.5 flex-shrink-0">{item.icon}</span>
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Map */}
        <div>
          <h4 className="font-headline font-bold text-primary mb-4">Service Area</h4>
          <div className="w-full h-32 rounded-lg bg-surface-container-highest overflow-hidden grayscale opacity-70">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7nijDTuk0Rqwr4F2KAb8EXVYMKJiIS0g37nlN58l_Z5OGVpy7yRwyEUYpJIKMaBChFePcS5kEu9iHJN9btbMsL_OFICqkzAp7VRe3k17mWpxSElKLH8830jZgpu4eKl5B-OTtTPXS-H6Gi3oXjyBgkDkXix3TzMDviZtzlp_CwXCti4Lg4LRvV0V8gLdIK0Q_y_oTmISTKfm0Lvl3ArYnrm7ijjJRMkB8XKwMvW1sBYktyG6lDanvfQ7__I3i_pzaryvmTQ_RuT8"
              alt="Map showing Chandigarh and surrounding Tricity areas"
              width={400}
              height={128}
              className="w-full h-full object-cover"
              unoptimized
            />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-6 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-400 font-body text-center md:text-left">
          © {new Date().getFullYear()} A ONE glass. All rights reserved. Precision in Transparency.
        </p>
        <div className="flex gap-6">
          <span className="material-symbols-outlined text-slate-400 hover:text-primary cursor-pointer transition-colors">
            public
          </span>
          <span className="material-symbols-outlined text-slate-400 hover:text-primary cursor-pointer transition-colors">
            verified_user
          </span>
          <span className="material-symbols-outlined text-slate-400 hover:text-primary cursor-pointer transition-colors">
            support_agent
          </span>
        </div>
      </div>
    </footer>
  )
}
