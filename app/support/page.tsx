'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function SupportPage() {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time')
  const [amount, setAmount] = useState<number>(50)
  const [customAmount, setCustomAmount] = useState<string>('')

  const handleDonate = () => {
    const donationAmount = customAmount ? parseFloat(customAmount) : amount
    alert(`Thank you for your ${frequency} donation of $${donationAmount}!`)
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
              <Link href="/support" className="text-gray-700 hover:text-gray-900 text-sm font-medium">Support Us</Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900 text-sm">Contact</Link>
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
            <h1 className="text-6xl font-bold text-white">GET INVOLVED</h1>
          </div>
        </div>
      </section>

      {/* Integrity Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">
            We are committed to<br />integrity and trust.
          </h2>
          
          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 bg-orange-500 flex-shrink-0 mt-1"></div>
              <p className="text-gray-700 text-lg">90% of every donation goes directly to programs.</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 bg-orange-500 flex-shrink-0 mt-1"></div>
              <p className="text-gray-700 text-lg">Annual financial reports and independent audits available</p>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-6 h-6 bg-orange-500 flex-shrink-0 mt-1"></div>
              <p className="text-gray-700 text-lg">Impact metrics published quarterly for full transparency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="relative overflow-hidden">
        <Image 
          src="/images/childre_1.avif" 
          alt="Children learning together" 
          width={1200} 
          height={800}
          className="w-full h-auto"
        />
      </section>

      {/* Impact Text Section */}
      <section className="bg-white py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-2xl font-semibold text-gray-800 mb-2">
            Every $20 can provide a child with essential school supplies.
          </p>
          <p className="text-2xl font-semibold text-gray-800">
            Every $100 funds digital access for a student for a full year.
          </p>
          
          <p className="text-gray-600 mt-8 text-sm">
            Here are some ways you can donate:
          </p>
        </div>
      </section>

      {/* Donation Options Section */}
      <section className="bg-white pb-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-0 shadow-xl rounded-lg overflow-hidden">
          {/* Left Side - In Person & Phone */}
          <div className="bg-[#FF6B47] text-white p-12 flex flex-col justify-center">
            <div className="mb-12">
              <div className="flex justify-center mb-4">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">In Person</h3>
              <p className="text-center text-white/90">335 Renfrew Dr. Markham,</p>
              <p className="text-center text-white/90">ON L3R 9S8, Canada</p>
            </div>

            <div>
              <div className="flex justify-center mb-4">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">Over the Phone</h3>
              <p className="text-center text-white/90 text-sm">It's easy to donate offline too.</p>
              <p className="text-center text-white/90">+1 (905) 475-6566</p>
            </div>
          </div>

          {/* Right Side - Online Donation Form */}
          <div className="bg-[#D6E4F5] p-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-2">Donate Online</h3>
            <p className="text-gray-600 text-sm mb-8">
              This is your campaign description. It's a great place to tell visitors what this campaign is about, connect with your donors and draw attention to your cause.
            </p>

            <div className="space-y-6">
              {/* Frequency Selection */}
              <div>
                <label className="block text-gray-700 font-medium mb-3 text-sm">Frequency</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setFrequency('one-time')}
                    className={`py-3 px-4 rounded border-2 transition-colors ${
                      frequency === 'one-time'
                        ? 'bg-white border-gray-400 text-gray-800 font-medium'
                        : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    One time
                  </button>
                  <button
                    onClick={() => setFrequency('monthly')}
                    className={`py-3 px-4 rounded border-2 transition-colors ${
                      frequency === 'monthly'
                        ? 'bg-white border-gray-400 text-gray-800 font-medium'
                        : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    Monthly
                  </button>
                </div>
              </div>

              {/* Amount Selection */}
              <div>
                <label className="block text-gray-700 font-medium mb-3 text-sm">Amount</label>
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <button
                    onClick={() => {
                      setAmount(10)
                      setCustomAmount('')
                    }}
                    className={`py-3 px-4 rounded border-2 transition-colors ${
                      amount === 10 && !customAmount
                        ? 'bg-white border-gray-400 text-gray-800 font-medium'
                        : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    $10
                  </button>
                  <button
                    onClick={() => {
                      setAmount(50)
                      setCustomAmount('')
                    }}
                    className={`py-3 px-4 rounded border-2 transition-colors ${
                      amount === 50 && !customAmount
                        ? 'bg-white border-gray-400 text-gray-800 font-medium'
                        : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    $50
                  </button>
                  <button
                    onClick={() => {
                      setAmount(100)
                      setCustomAmount('')
                    }}
                    className={`py-3 px-4 rounded border-2 transition-colors ${
                      amount === 100 && !customAmount
                        ? 'bg-white border-gray-400 text-gray-800 font-medium'
                        : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    $100
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setAmount(200)
                      setCustomAmount('')
                    }}
                    className={`py-3 px-4 rounded border-2 transition-colors ${
                      amount === 200 && !customAmount
                        ? 'bg-white border-gray-400 text-gray-800 font-medium'
                        : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    $200
                  </button>
                  <input
                    type="number"
                    placeholder="Other"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value)
                      setAmount(0)
                    }}
                    className="py-3 px-4 rounded border-2 border-gray-300 focus:border-gray-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Donate Button */}
              <button
                onClick={handleDonate}
                className="w-full bg-[#B84669] text-white py-4 rounded font-semibold hover:bg-[#a03d5c] transition-colors text-lg"
              >
                Donate ${customAmount || amount} {frequency === 'monthly' ? 'Monthly' : ''}
              </button>
            </div>
          </div>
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

