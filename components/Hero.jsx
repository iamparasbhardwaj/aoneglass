import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUSDLl44_QSMb_mL1hmBnBjgYaPfglWGMmpvCBkVHaI-qJYNz50ViSWEbfOzCFrK6XPvqTS09_rvPNvOodn4SAsDahgI4n358JDlF4CEI49_8Xe3cinh5xXOicND7YBj5R4ErX8my0OSmu2qbMd7bOsp3nqUgnMxBXI-jvILg39Ur6H0K8SDT7U55pG5eCYz45CtHRohXg2LTgJw_5yvMhApw7IvpoYptf9MQ40fg3fMrB-pJ24aNnX0tQukgMRBF6OwgNSXPlCPI"
          alt="Modern glass-fronted home with sleek glass railings reflecting a golden sunset"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-8 w-full py-16 md:py-0">
        <div className="max-w-2xl text-white">
          <h1 className="font-headline font-extrabold text-4xl sm:text-5xl md:text-7xl tracking-tighter mb-6 leading-tight">
            Premium Glass Solutions for Modern Spaces in{' '}
            <span className="text-inverse-primary">Tricity.</span>
          </h1>
          <p className="font-body text-base md:text-xl text-slate-200 mb-10 leading-relaxed max-w-xl">
            From elegant residential glass to high-strength security and toughened glass. A ONE glass
            brings safety, style, and durability to your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="text-center bg-gradient-to-br from-primary to-primary-container text-white px-8 py-4 rounded-lg font-bold text-lg hover:scale-105 transition-all shadow-xl"
            >
              Get a Free Quote
            </a>
            <a
              href="tel:+918288835603"
              className="glass-card text-center text-white px-8 py-4 rounded-lg font-bold text-lg border border-white/20 hover:bg-white/10 transition-all"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
