import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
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
              <Link href="/about" className="text-gray-700 hover:text-gray-900 text-sm font-medium">About</Link>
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
        className="py-16 px-6 relative"
        style={{
          background: `linear-gradient(135deg, #F9A826 0%, #FFC671 50%, #FFE8C5 100%)`
        }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Image 
              src="/images/logo.avif" 
              alt="Dawnlight Foundation" 
              width={120} 
              height={120}
              className="w-auto h-24 object-contain"
            />
          </div>
          <h1 className="text-6xl font-bold text-white mb-4">ABOUT US</h1>
        </div>
      </section>

      {/* About Text Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-700 leading-relaxed mb-8 text-center">
            Founded in 2005, our organization was created from a vision of equitable learning opportunities for all. We exist to 
            create pathways to learning for every child, regardless of geography, background, or circumstance, the chance to learn, 
            grow, and thrive. Along the way, we have partnered with schools, nonprofits, and community groups to expand our 
            reach and build sustainable, collaborative solutions that ensure lasting impact.
          </p>
          
          <div className="bg-gray-50 p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">We Believe</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>Education empowers futures.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>Every child has potential, regardless of where they are born.</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-3">•</span>
                <span>Removing barriers can truly creates leaders tomorrow.</span>
              </li>
            </ul>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-700 leading-relaxed">
              At Dawnlight, we believe education empowers futures. Guided by this belief, we design initiatives that break down 
              barriers to learning and create lasting opportunities for children and communities worldwide. Through our 
              comprehensive support—from funding school materials to providing digital devices, offering scholarships, building 
              laptops, tablets, and internet access to bridge the digital divide; support girls and funding momentum; and safe 
              spaces for learning and partner with schools, educators, and parents to strengthen education systems and build 
              sustainable, long-term solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section 
        className="py-16 px-6"
        style={{
          background: `linear-gradient(to bottom, #FFFFFF 0%, #F5F5F5 100%)`
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-4" style={{ color: '#2C5F7C' }}>
            OUR TEAM
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="text-center">
              <div className="mb-4 h-64 rounded-lg overflow-hidden">
                <Image 
                  src="/images/team_member_1.avif" 
                  alt="Team Member 1" 
                  width={300} 
                  height={256}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">Meet our team</h3>
              <p className="text-gray-600 text-xs">View Dawnlight support</p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center">
              <div className="mb-4 h-64 rounded-lg overflow-hidden">
                <Image 
                  src="/images/team_member_2.avif" 
                  alt="Team Member 2" 
                  width={300} 
                  height={256}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">Team Member</h3>
              <p className="text-gray-600 text-xs">Role</p>
            </div>

            {/* Team Member 3 */}
            <div className="text-center">
              <div className="mb-4 h-64 rounded-lg overflow-hidden">
                <Image 
                  src="/images/team_member_3.avif" 
                  alt="Team Member 3" 
                  width={300} 
                  height={256}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">Team Member</h3>
              <p className="text-gray-600 text-xs">Role</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Programs Section */}
      <section 
        className="py-16 px-6"
        style={{
          background: `radial-gradient(circle at 94.35384114583333% 89.61588541666666%, #F98600 0%, 20%, rgba(249,134,0,0) 40%), radial-gradient(circle at 6.503906249999999% 88.037109375%, rgba(255,210,48,0.99) 0%, 25%, rgba(255,210,48,0) 50%), radial-gradient(circle at 5.005815426508586% 14.554398854573567%, #FAE2A8 0%, 42%, rgba(250,226,168,0) 70%), radial-gradient(circle at 93.6865234375% 11.42578125%, #FF6631 0%, 42%, rgba(255,102,49,0) 70%), radial-gradient(circle at 48.9013671875% 49.521484375%, #FFFFFF 0%, 100%, rgba(255,255,255,0) 100%)`
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-white text-center mb-12">Our Programs</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Program 1 */}
            <div className="relative rounded-lg overflow-hidden group">
              <Image 
                src="/images/Learning_Access_Initiative.avif" 
                alt="Learning Access Initiative" 
                width={600} 
                height={320}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="text-2xl font-bold text-white mb-2">Learning Access Initiative</h3>
                <p className="text-white/90 text-sm">
                  We provide school supplies, uniforms, and transportation support to students in underserved areas.
                </p>
              </div>
            </div>

            {/* Program 2 */}
            <div className="relative rounded-lg overflow-hidden group">
              <Image 
                src="/images/Digital_Equity_Program.avif" 
                alt="Digital Equity Program" 
                width={600} 
                height={320}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="text-2xl font-bold text-white mb-2">Digital Equity Program</h3>
                <p className="text-white/90 text-sm">
                  We distribute devices and internet access to bridge the digital divide and support 21st-century learning.
                </p>
              </div>
            </div>

            {/* Program 3 */}
            <div className="relative rounded-lg overflow-hidden group">
              <Image 
                src="/images/Girls_Education_Initiative.avif" 
                alt="Girls' Education Initiative" 
                width={600} 
                height={320}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="text-2xl font-bold text-white mb-2">Girls' Education Initiative</h3>
                <p className="text-white/90 text-sm">
                  We support girls with scholarships and mentorship to empower future leaders through education.
                </p>
              </div>
            </div>

            {/* Program 4 */}
            <div className="relative rounded-lg overflow-hidden group">
              <Image 
                src="/images/Community_Empowerment.avif" 
                alt="Community Empowerment" 
                width={600} 
                height={320}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="text-2xl font-bold text-white mb-2">Community Empowerment</h3>
                <p className="text-white/90 text-sm">
                  We train educators, parents, and community leaders to build sustainable education systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              To remove barriers that prevent children from accessing education, ensuring that every child, 
              regardless of geography, background, or circumstance, has the opportunity to learn, grow, 
              and thrive.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image 
              src="/images/volunteer.avif" 
              alt="Volunteer supporting education" 
              width={600} 
              height={384}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <Image 
              src="/images/children.avif" 
              alt="Children learning together" 
              width={600} 
              height={384}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              To create equitable pathways to learning for children everywhere, empowering futures, unlocking 
              every child's potential, and building tomorrow's leaders through education.
            </p>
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

