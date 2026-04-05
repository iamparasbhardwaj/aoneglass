import Image from 'next/image'

const services = [
  {
    title: 'Residential Glass',
    description: 'Elegant, custom solutions for windows, doors, and contemporary interiors.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuALlx40RzsoQjlzy-Xm3JWpwFBgBazHP-VKyMQHGk0oHVCELXO42BlgjqpQVQyo4TmMQRg057GZFabJWwIjcFs0tngZIuqoXtr1vMWyZzgVhuL588zI1AKg6VKGYx2LA9mWgKjfKC4bxWTtOYHVHn_ctW5KptM2p7Za68v7ErKvFMFOBGXFD1Zf7figVQ3gYL1DDh8A6ZVccTCydjc_ZIzO4gsw8z7U9qcw3q6SQR0ItP7o4X-76hmE-N6z3-IgWy2jO_HdNsYd3C4',
    alt: 'Minimalist modern interior with large glass sliding doors and floor-to-ceiling windows',
  },
  {
    title: 'Toughened Glass',
    description: 'Maximum durability and heat resistance for heavy-duty architectural use.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB3p7sApTSJiGkoTOSBMCiw_QaAWcU68QkcBd-HFUKqvX1xEiFm_yBph6Esi93n8SlCAtZg9G5hSNEOi2q6jteAijAGOuXF1JFYONSpeREBsOYTZYWZ2-ixnZ3G6QsSLQxFjw5FvUsTO_7RR10uv-79OxhHGrUTev7VqzckzitVzTOOj4UqAXahBEqoDp2YAHJTUngLkrsBTQDvAt2zZ1vDfM6Tbp0JDn9vU8R-v-MIfFOWU7e6Nva5tHnwSaaUc4uZwbdqvGdNtQ0',
    alt: 'Close-up of thick edge of crystal clear toughened glass panel showing its structural thickness',
  },
  {
    title: 'Security Glass',
    description: 'Uncompromised safety and impact resistance for your complete peace of mind.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC-HZsDEGKUN59uHhQxmOwCKcEmBuKIgXVDhjkN-feL5-4DkA1hoK6YmAPGjGOu9YV3zWMCjWm0c5u-DRi0AfX-7rf3QSI-sXkTxAje52aK6MkEfa5NQNA3TPs2XfrJaJO8o97jLRSyiH3gsw6NBe-65Cyi8qtRqAAvRLdXHe3Cl10Tqon5G4tA3-4GGim0Fhn9SFSZr1ef3ahcILx8nKh5IzjxBNEKKvzqTCIfgphmR9exWxaQ5LoNpAONxLqQxtpynhmWQja5urw',
    alt: 'Security glass installation in a high-end commercial building facade',
  },
  {
    title: 'Laminated Glass',
    description: 'Superior soundproofing, UV protection, and shatter-safe bonding technology.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD6aaqKWoRXPsqtIEsU-mWN1zokW4ViuFEz67PENZLIn1dFItMhVJsHQloTDUgtd86xFpYJlZX-9Ktfp2lzoMhJABaqD9KBvDAb8JJh9UJbUkajPJelInE-5hxH3Dux9deY5RCZSuX-n8MOF6jOc6JNq6wpKl4Nsc29zqaPkhCDA4v7W8-57YOxPQBbvSoSLm_qW4A_hd758dPc9S_HoJbSkwU6KeSlDh5TPj2IMH9jkB6JNK_n1OPwNME_qTKgzDr-y87NJY8ly1U',
    alt: 'Modern office meeting room with acoustic laminated glass partitions',
  },
]

export default function Services() {
  return (
    <section id="solutions" className="py-16 md:py-24 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-8">
        <div className="mb-12 md:mb-16 text-center">
          <p className="font-label uppercase tracking-[0.2em] text-primary font-bold text-xs mb-4">
            Our Expertise
          </p>
          <h2 className="font-headline font-extrabold text-3xl md:text-4xl text-primary tracking-tight">
            Our Glass Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.title} className="group">
              <div className="relative overflow-hidden rounded-xl mb-6">
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    unoptimized
                  />
                </div>
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
              </div>
              <div className="bg-surface-container-lowest p-6 -mt-12 relative z-10 mx-4 rounded-lg shadow-sm">
                <h3 className="font-headline font-bold text-xl text-primary mb-2">{service.title}</h3>
                <p className="text-sm text-secondary leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
