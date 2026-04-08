import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-bold text-indigo-600" data-testid="logo">
              TestShop
            </Link>
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-indigo-600" data-testid="nav-home">
                Home
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-indigo-600" data-testid="nav-products">
                Products
              </Link>
              <Link href="/about" className="text-indigo-600 font-semibold" data-testid="nav-about">
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-indigo-600" data-testid="nav-contact">
                Contact
              </Link>
              <Link href="/login" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700" data-testid="nav-login">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center" data-testid="page-title">
          About TestShop
        </h1>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4" data-testid="our-story-title">
            Our Story
          </h2>
          <p className="text-gray-600 mb-4" data-testid="our-story-content">
            TestShop was founded in 2020 with a simple mission: to provide high-quality products 
            at affordable prices with exceptional customer service. What started as a small online 
            store has grown into a trusted destination for thousands of customers worldwide.
          </p>
          <p className="text-gray-600" data-testid="our-story-content-2">
            We believe that shopping should be easy, enjoyable, and reliable. That's why we've 
            built our platform with the latest technology to ensure a seamless experience from 
            browsing to delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6" data-testid="mission-card">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To make quality products accessible to everyone while providing an outstanding 
              shopping experience that exceeds expectations.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6" data-testid="vision-card">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600">
              To become the world's most trusted online marketplace, known for innovation, 
              reliability, and customer satisfaction.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center" data-testid="team-title">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center" data-testid="team-member-1">
              <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👨‍💼</span>
              </div>
              <h3 className="font-semibold text-gray-900">John Smith</h3>
              <p className="text-gray-600">CEO & Founder</p>
            </div>

            <div className="text-center" data-testid="team-member-2">
              <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👩‍💻</span>
              </div>
              <h3 className="font-semibold text-gray-900">Sarah Johnson</h3>
              <p className="text-gray-600">CTO</p>
            </div>

            <div className="text-center" data-testid="team-member-3">
              <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👨‍🎨</span>
              </div>
              <h3 className="font-semibold text-gray-900">Mike Davis</h3>
              <p className="text-gray-600">Head of Design</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" data-testid="values-title">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start" data-testid="value-quality">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-indigo-600">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Quality First</h3>
                <p className="text-gray-600">We never compromise on the quality of our products or services.</p>
              </div>
            </div>

            <div className="flex items-start" data-testid="value-customer">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-indigo-600">♥</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Customer-Centric</h3>
                <p className="text-gray-600">Our customers are at the heart of everything we do.</p>
              </div>
            </div>

            <div className="flex items-start" data-testid="value-innovation">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-indigo-600">⚡</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Innovation</h3>
                <p className="text-gray-600">We continuously improve and embrace new technologies.</p>
              </div>
            </div>

            <div className="flex items-start" data-testid="value-integrity">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 mt-1">
                <span className="text-indigo-600">⚖</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Integrity</h3>
                <p className="text-gray-600">We conduct business with honesty and transparency.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
