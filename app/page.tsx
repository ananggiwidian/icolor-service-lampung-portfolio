// app/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { 
  FaPhoneAlt, 
  FaWhatsapp, 
  FaApple, 
  FaLaptop, 
  FaShieldAlt,
  FaStar,
  FaArrowRight
} from 'react-icons/fa'
import { services, advantages, testimonials } from './components/Card'
export default function Home() {

  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0')
          entry.target.classList.remove('opacity-0', 'translate-y-10')
        }
      })
    }, { threshold: 0.1 })

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])


  return (
    <div className="overflow-x-hidden">
      
      {/* HIRO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* backgound animasi */}
        <div className="absolute inset-0 bg-linear-to-br from-purple-600 via-pink-600 to-blue-600 animate-gradient">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-overlay animate-pulse opacity-20"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full mix-blend-overlay animate-pulse opacity-20 delay-1000"></div>
        </div>

        {/* icon mengambang */}
        <div className="absolute top-20 left-10 text-white text-6xl opacity-30 animate-float">
          <FaApple />
        </div>
        <div className="absolute bottom-32 right-20 text-white text-6xl opacity-30 animate-float-delayed">
          <FaLaptop />
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-linear-to-r from-white to-gray-300">
              iColor Service
            </h1>
            <p className="text-2xl md:text-3xl mb-4 font-semibold">
              Apple Door to Door Service
            </p>
            <div className="flex justify-center gap-4 mb-8">
              <div className="bg-white/20 backdrop-blur-lg rounded-full px-6 py-2">
                iPhone 📱
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-full px-6 py-2">
                MacBook 💻
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-full px-6 py-2">
                iPad 📟
              </div>
            </div>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Kami datang ke rumah Anda! <span className="font-bold text-3xl">Gratis antar jemput</span> se-Lampung
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 group">
                <FaWhatsapp className="text-green-500" />
                Booking Sekarang
                <FaArrowRight className="group-hover:translate-x-1 transition" />
              </button>
              <button className="border-2 border-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                <FaPhoneAlt />
                Hubungi Kami
              </button>
            </div>

            {/* Trust Badge */}
            <div className="mt-12 flex justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <FaStar className="text-yellow-400" />
                <span>1000+ Customer Happy</span>
              </div>
              <div className="flex items-center gap-2">
                <FaShieldAlt />
                <span>Garansi Resmi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* SERVICE SECTION */}
      <section className="py-20 bg-linear-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Layanan Premium Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Service profesional dengan teknisi berpengalaman dan sparepart original
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-on-scroll opacity-0 translate-y-10 transition-all"
                style={{ transitionDelay: `${service.delay}ms` }}
              >
                <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${service.gradient}`}></div>
                <div className="p-8">
                  <div className={`text-5xl mb-4 text-transparent bg-gradient-to-r ${service.gradient} bg-clip-text`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-purple-600 font-bold text-xl">{service.price}</span>
                    <button className="text-purple-600 group-hover:translate-x-2 transition">
                      <FaArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARD */}
      <section className="py-20 bg-linear-to-r from-purple-600 via-pink-600 to-blue-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Kenapa Pilih Kami?
            </h2>
            <p className="text-xl text-white/90">
              Lebih dari sekedar service, kami berikan yang terbaik untuk Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((adv, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:bg-white/30 transition-all duration-300 transform hover:scale-105 animate-on-scroll opacity-0 translate-y-10 transition-all"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className={`text-5xl mb-4 text-white ${adv.color}`}>
                  {adv.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{adv.title}</h3>
                <p className="text-white/80">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATISTIC */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "1000+", label: "Customer Happy", icon: "😊" },
              { number: "99%", label: "Service Success", icon: "✅" },
              { number: "30+", label: "Teknisi Expert", icon: "👨‍🔧" },
              { number: "24/7", label: "Support Online", icon: "💬" }
            ].map((stat, index) => (
              <div 
                key={index}
                className="text-center animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-3">{stat.icon}</div>
                <div className="text-4xl font-bold text-purple-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Apa Kata Customer?
            </h2>
            <p className="text-xl text-gray-600">Dipercaya oleh ribuan pelanggan di Lampung</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-on-scroll opacity-0 translate-y-10 transition-all"
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    <div className="flex text-yellow-400 text-sm">
                      {'★'.repeat(testimonial.rating)}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-on-scroll opacity-0 translate-y-10 transition-all duration-1000">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Siap Service Apple Anda?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Gratis antar jemput area Lampung. Teknisi kami siap datang ke rumah Anda!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                <FaWhatsapp className="text-green-500 text-2xl" />
                Chat via WhatsApp
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all">
                Call Sekarang
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */
       <footer className="bg-gray-800 text-gray-400 py-6">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 iColor Service Lampung. All rights reserved.</p>
          <p>Jl. Contoh No.123, Bandar Lampung | 0812-3456-7890</p>
        </div>
      </footer>}
    </div>
  )
}