import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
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
        className="pb-24 pt-16 px-6"
        style={{
          background: `radial-gradient(circle at 94.35384114583333% 89.61588541666666%, #F5B538 0%, 20%, rgba(245,181,56,0) 40%), radial-gradient(circle at 6.503906249999999% 88.037109375%, rgba(247,245,225,0.99) 0%, 25%, rgba(247,245,225,0) 50%), radial-gradient(circle at 6.165364583333333% 12.617187499999998%, #FFB466 0%, 42%, rgba(255,180,102,0) 70%), radial-gradient(circle at 93.6865234375% 11.42578125%, #F7F5E1 0%, 42%, rgba(247,245,225,0) 70%), radial-gradient(circle at 48.9013671875% 49.521484375%, #FFFFFF 0%, 100%, rgba(255,255,255,0) 100%)`
        }}
      >
        <div className="mx-auto relative" style={{ maxWidth: '1664px' }}>
          <div className="relative flex items-center">
            {/* Background Card */}
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-[45px] shadow-xl"
              style={{
                background: `radial-gradient(circle at 33.01510492960612% 49.73958651224772%, #F98600 0%, 17.5%, rgba(249,134,0,0) 35%), radial-gradient(circle at 90.83333333333333% 89.16666666666667%, #CFE1FF 0%, 20%, rgba(207,225,255,0) 40%), radial-gradient(circle at 6.503906249999999% 88.037109375%, rgba(200,72,105,0.99) 0%, 25%, rgba(200,72,105,0) 50%), radial-gradient(circle at 5.833333333333333% 13.333333333333334%, #FBDA02 0%, 42%, rgba(251,218,2,0) 70%), radial-gradient(circle at 93.6865234375% 11.42578125%, #FFD230 0%, 42%, rgba(255,210,48,0) 70%), radial-gradient(circle at 48.9013671875% 49.521484375%, #FFFFFF 0%, 100%, rgba(255,255,255,0) 100%)`,
                width: '100%',
                height: '500px',
                zIndex: 0
              }}
            ></div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center w-full relative z-10">
              {/* Text Part - Left, Aligned Right */}
              <div className="flex justify-end py-8 pl-12 pr-8">
                <div className="max-w-lg">
                  <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight text-white">
                    Education is a Right,<br />Not a Privilege
                  </h1>
                  <p className="text-base mb-8 text-white/95 leading-relaxed">
                    We are breaking down barriers so every child, regardless of background or circumstance, can access the education they deserve
                  </p>
                  <button className="bg-white text-gray-800 px-6 py-2.5 rounded text-sm font-semibold hover:bg-gray-100 transition-colors shadow-sm">
                    Join Our Mission
                  </button>
                </div>
              </div>
              
              {/* Image Part - Right, Overflowing Top and Bottom */}
              <div className="flex justify-start">
                <div className="relative">
                  <Image 
                    src="/images/hero-image.avif" 
                    alt="Teacher with children" 
                    width={650} 
                    height={500}
                    className="rounded-2xl shadow-xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="grid grid-cols-2 gap-8">
              {/* Stat 1 */}
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                  </svg>
                </div>
                <h3 className="text-5xl font-bold text-gray-800 mb-2">200</h3>
                <p className="text-gray-600 text-sm">Children provided<br />with school materials</p>
              </div>

              {/* Stat 2 */}
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/>
                  </svg>
                </div>
                <h3 className="text-5xl font-bold text-gray-800 mb-2">200</h3>
                <p className="text-gray-600 text-sm">Digital devices<br />distributed</p>
              </div>

              {/* Stat 3 */}
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                  </svg>
                </div>
                <h3 className="text-5xl font-bold text-gray-800 mb-2">200</h3>
                <p className="text-gray-600 text-sm">Scholarships<br />awarded</p>
              </div>

              {/* Stat 4 */}
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                </div>
                <h3 className="text-5xl font-bold text-gray-800 mb-2">326</h3>
                <p className="text-gray-600 text-sm">Communities<br />reached</p>
              </div>
            </div>

            {/* Making a Difference */}
            <div className="flex items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Making a Difference</h2>
                <p className="text-gray-600 leading-relaxed text-sm">
                  At Dawnlight, we believe every child deserves the chance to learn and thrive. Through our programs, we've provided school materials, distributed digital devices, awarded scholarships, and reached communities around the world, creating brighter futures, one step at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section 
        className="py-16 px-6 relative overflow-hidden"
        style={{
          background: `radial-gradient(circle at 15% 88%, #F7F5E1 10.102367401123047%, #F98600 24.211454391479492%, #FF5700 32.315850257873535%, #FAE2A8 54.30786609649658%, #FFFFFE 89.45533350894326%)`
        }}
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
          <div className="relative z-10">
            <h2 className="text-5xl font-bold text-white mb-8">About Us</h2>
            <div className="relative bg-white p-6 rounded-tl-[100px] rounded-br-[100px] shadow-xl max-w-md">
              <Image 
                src="/images/about-us.avif" 
                alt="Children learning outdoors" 
                width={400} 
                height={320}
                className="rounded-tl-[90px] rounded-br-[90px] object-cover w-full"
              />
            </div>
          </div>
          <div className="text-gray-800 relative z-10">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <p className="mb-6 leading-relaxed text-base">
                We exist to create equitable pathways to learning for children everywhere. Our mission is to remove barriers that prevent children from accessing education, ensuring that every child, regardless of geography, background, or circumstance, has the opportunity to learn, grow, and thrive.
              </p>
              <button className="bg-white border-2 border-orange-400 text-orange-500 px-6 py-2 rounded text-sm font-medium hover:bg-orange-50 transition-colors">
                Learn More
              </button>
              
              <div className="mt-8">
                <h3 className="text-lg font-bold mb-4">WHAT WE BELIEVE</h3>
                <div className="space-y-3 text-base">
                  <div className="flex items-start">
                    <span className="text-orange-400 mr-3 text-sm">■</span>
                    <p>Education empowers futures.</p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-400 mr-3 text-sm">■</span>
                    <p>Every child has potential, regardless of where they are born.</p>
                  </div>
                  <div className="flex items-start">
                    <span className="text-orange-400 mr-3 text-sm">■</span>
                    <p>Removing barriers today creates leaders tomorrow.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h3 className="text-orange-500 text-sm font-semibold mb-2">Our Programs</h3>
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold text-[#E8774D] mb-4">
                  Programs That Support Our<br />Communities & Shape the Future
                </h2>
                <p className="text-gray-600 max-w-2xl text-sm">
                  Through our initiatives, we work to break down barriers to education, expand opportunities, and empower communities. Each program is designed to create lasting impact and brighter futures.
                </p>
              </div>
              <button className="bg-[#0D47A1] text-white px-6 py-2 rounded text-sm font-medium hover:bg-[#0a3577] transition-colors">
                LEARN MORE
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Program 1 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <svg className="w-20 h-20 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Learning Access<br />Initiative</h4>
            </div>

            {/* Program 2 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <svg className="w-20 h-20 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Digital Equity<br />Program</h4>
            </div>

            {/* Program 3 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <svg className="w-20 h-20 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11 5c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2zm-2 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6-8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Girls' Education<br />Initiative</h4>
            </div>

            {/* Program 4 */}
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <svg className="w-20 h-20 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">Community<br />Empowerment</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-stretch">
          {/* Left Part - Text with Background */}
          <div 
            className="flex-1 py-16 px-12 flex items-center justify-center"
            style={{
              background: `radial-gradient(circle at 94.35384114583333% 89.61588541666666%, #F98600 0%, 20%, rgba(249,134,0,0) 40%), radial-gradient(circle at 6.503906249999999% 88.037109375%, rgba(255,210,48,0.99) 0%, 25%, rgba(255,210,48,0) 50%), radial-gradient(circle at 5.005815426508586% 14.554398854573567%, #FAE2A8 0%, 42%, rgba(250,226,168,0) 70%), radial-gradient(circle at 93.6865234375% 11.42578125%, #FF6631 0%, 42%, rgba(255,102,49,0) 70%), radial-gradient(circle at 48.9013671875% 49.521484375%, #FFFFFF 0%, 100%, rgba(255,255,255,0) 100%)`
            }}
          >
            <div className="max-w-lg">
              <h2 className="text-6xl font-bold text-white mb-6">Get Involved</h2>
              <p className="text-black text-2xl mb-8">
                Let's light up children's<br />futures together.
              </p>
              <button className="bg-[#E74673] text-white px-8 py-3 rounded text-base font-semibold hover:bg-[#d43d63] transition-colors">
                Support Us
              </button>
            </div>
          </div>
          
          {/* Right Part - Full Size Image */}
          <div className="relative flex-shrink-0">
            <Image 
              src="/images/hands-together.avif" 
              alt="Hands together" 
              width={1200} 
              height={800}
              className="object-cover w-full h-full min-h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-orange-500 text-center mb-12">UPCOMING EVENT</h2>
          
          <div className="space-y-6">
            {/* Event 1 */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-6">
              <div>
                <p className="text-gray-500 text-xs mb-1">Sun, Sep 23</p>
                <h3 className="text-lg font-semibold text-gray-800">10K Against Breast Cancer  /  San Francisco</h3>
              </div>
              <button className="bg-[#E74673] text-white px-5 py-2 rounded text-sm font-medium hover:bg-[#d43d63] transition-colors mt-4 md:mt-0">
                Register Now
              </button>
            </div>

            {/* Event 2 */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-6">
              <div>
                <p className="text-gray-500 text-xs mb-1">Tue, Nov 20</p>
                <h3 className="text-lg font-semibold text-gray-800">Women Engineers Teach Javascript  /  San Francisco</h3>
              </div>
              <button className="bg-[#E74673] text-white px-5 py-2 rounded text-sm font-medium hover:bg-[#d43d63] transition-colors mt-4 md:mt-0">
                Register Now
              </button>
            </div>

            {/* Event 3 */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6">
              <div>
                <p className="text-gray-500 text-xs mb-1">Wed, Dec 19</p>
                <h3 className="text-lg font-semibold text-gray-800">Lecture: The Gender Pay Gap  /  San Francisco</h3>
              </div>
              <button className="bg-[#E74673] text-white px-5 py-2 rounded text-sm font-medium hover:bg-[#d43d63] transition-colors mt-4 md:mt-0">
                Register Now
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
              <strong>Email:</strong> info@daunlightfoundation.com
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
              <li><a href="#" className="hover:text-orange-500">News</a></li>
              <li><a href="#" className="hover:text-orange-500">Events</a></li>
              <li><Link href="/contact" className="hover:text-orange-500">Contact</Link></li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <div className="fixed right-6 bottom-6 flex flex-col space-y-2">
        <button className="bg-orange-500 text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition-colors">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
          </svg>
        </button>
        <button className="bg-orange-500 text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition-colors">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
        </button>
      </div>
    </main>
  )
}


