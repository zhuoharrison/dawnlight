'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thank you for your message, ${formData.firstName}! We'll get back to you soon.`)
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-[#F5DCC8] px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/">
              <Image 
                src="/images/logo.avif" 
                alt="Dawnlight Foundation" 
                width={200} 
                height={200}
                className="w-auto h-16 object-contain"
              />
            </Link>
          </div>
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/about" className="text-gray-700 hover:text-gray-900 text-sm">About</Link>
              <Link href="/support" className="text-gray-700 hover:text-gray-900 text-sm">Support Us</Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900 text-sm font-medium">Contact</Link>
            </nav>
            <button className="bg-[#0D5F7C] text-white px-5 py-2 text-sm font-medium hover:bg-[#0a4a5f] transition-colors">
              DONATE
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="py-16 px-6 relative"
        style={{
          background: `linear-gradient(135deg, #F9A826 0%, #FFC671 50%, #FFB8A3 100%)`
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Image 
              src="/images/logo.avif" 
              alt="Dawnlight Foundation" 
              width={150} 
              height={150}
              className="w-auto h-28 object-contain"
            />
            <h1 className="text-6xl font-bold text-white">Contact</h1>
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Left Side - Contact Form */}
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-8">Get in Touch</h2>
            
            <div className="mb-8 text-gray-700">
              <p className="mb-2">335 Renfrew Dr. Markham, OnL3R 9S8</p>
              <p className="mb-2">
                <a href="mailto:info@dawnlightfoundation.com" className="hover:text-orange-500">
                  info@daunlightfoundation.com
                </a>
              </p>
              <p>
                <a href="tel:+19054756566" className="hover:text-orange-500">
                  +1 (905) 475-6566
                </a>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-gray-700 text-sm mb-2">
                    First name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-0 py-2 border-b-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-gray-700 text-sm mb-2">
                    Last name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-0 py-2 border-b-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-0 py-2 border-b-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-gray-700 text-sm mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-0 py-2 border-b-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 text-sm mb-2">
                  Type Your Message Here
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-0 py-2 border-b-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-gray-800 text-white px-8 py-3 text-sm font-medium hover:bg-gray-700 transition-colors"
              >
                Send
              </button>
            </form>
          </div>

          {/* Right Side - Image */}
          <div className="relative">
            <Image 
              src="/images/childre_writing.avif" 
              alt="Teacher helping children" 
              width={1200} 
              height={800}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-[#2C5282] py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            We Need Your Support Today!
          </h2>
          <Link href="/support">
            <button className="bg-white text-gray-800 px-8 py-3 text-base font-semibold hover:bg-gray-100 transition-colors">
              Donate
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F5E8D5] py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4 text-base">Dawnlight Foundation</h3>
            <p className="text-gray-600 text-xs mb-4 leading-relaxed">
              Together, we can create a world where every child has the chance to learn, grow, and thrive.
            </p>
            <p className="text-gray-600 text-xs mb-1">
              <strong>Email:</strong> info@dawnlightfoundation.com
            </p>
            <p className="text-gray-600 text-xs mb-1">
              <strong>Phone:</strong> +1 (905) 475-6566
            </p>
            <p className="text-gray-600 text-xs">
              335 Renfrew Dr. Markham, On<br />L3R 9S8
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4 text-base">Get Monthly Updates</h3>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email here *" 
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-orange-400"
              />
              <label className="flex items-start text-xs text-gray-600">
                <input type="checkbox" className="mt-0.5 mr-2" />
                Yes, subscribe me to your newsletter. *
              </label>
              <button className="bg-gray-800 text-white px-6 py-2 rounded text-xs font-medium hover:bg-gray-700 transition-colors">
                Sign Up!
              </button>
            </form>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4 text-base">Quick Links</h3>
            <ul className="space-y-2 text-gray-600 text-xs">
              <li><Link href="/about" className="hover:text-orange-500">About</Link></li>
              <li><Link href="/support" className="hover:text-orange-500">Support Us</Link></li>
              <li><Link href="#" className="hover:text-orange-500">News</Link></li>
              <li><Link href="#" className="hover:text-orange-500">Events</Link></li>
              <li><Link href="/contact" className="hover:text-orange-500">Contact</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  )
}

