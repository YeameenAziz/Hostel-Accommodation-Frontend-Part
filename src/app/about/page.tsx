import Layout from "../components/layout";

export default function About() {
  return (
    <Layout>
      <div
        className="flex min-h-screen bg-gray-900 bg-cover bg-center items-center justify-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/dormitory-facilities-bedroom-professional-photography_925376-46618.jpg?w=1380')",
        }}
      >
        <div className="max-w-4xl mx-4 text-center bg-gray-900 bg-opacity-90 p-8 rounded-2xl shadow-2xl backdrop-blur-sm">
          <h1 className="text-5xl font-bold mb-8 text-blue-400 font-serif">
            About Bay Hostel
          </h1>

          {/* Hero Text */}
          <p className="text-xl text-gray-200 mb-10 leading-relaxed">
            <span className="text-3xl text-blue-300">⎯</span> Your Home Away From Home{" "}
            <span className="text-3xl text-blue-300">⎯</span>
          </p>

          {/* Main Content */}
          <div className="space-y-6 text-gray-300 text-lg mb-12">
            <p className="mb-6 font-medium">
              Established in 2023, Bay Hostel redefines student accommodation with 
              <span className="text-blue-300"> modern facilities</span>, 
              <span className="text-blue-300"> 24/7 security</span>, and 
              <span className="text-blue-300"> vibrant community spaces</span>.
            </p>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-white mb-2">🏠 Core Features</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Spacious AC Rooms</li>
                  <li>High-speed WiFi</li>
                  <li>Study Lounge</li>
                  <li>Laundry Service</li>
                </ul>
              </div>

              <div className="bg-gray-800 p-4 rounded-lg">
                <h3 className="text-xl font-bold text-white mb-2">🔒 Safety & Security</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li>CCTV Surveillance</li>
                  <li>Biometric Access</li>
                  <li>24/7 Security Staff</li>
                  <li>Fire Safety System</li>
                </ul>
              </div>
            </div>

            {/* Highlight Section */}
            <div className="mt-8 p-4 bg-blue-900 bg-opacity-50 rounded-xl">
              <h2 className="text-2xl font-bold text-white mb-3">Why Choose Us?</h2>
              <p className="text-gray-200">
                "Bay Hostel combines affordable pricing with premium amenities, offering 
                the perfect balance for students. Our central location and 
                community-focused environment make us the top choice."
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-blue-900 bg-opacity-50 p-4 rounded-xl">
              <div className="text-3xl font-bold text-blue-300">200+</div>
              <div className="text-sm">Happy Residents</div>
            </div>
            <div className="bg-blue-900 bg-opacity-50 p-4 rounded-xl">
              <div className="text-3xl font-bold text-blue-300">4.9★</div>
              <div className="text-sm">Rating</div>
            </div>
            <div className="bg-blue-900 bg-opacity-50 p-4 rounded-xl">
              <div className="text-3xl font-bold text-blue-300">5min</div>
              <div className="text-sm">City Center</div>
            </div>
            <div className="bg-blue-900 bg-opacity-50 p-4 rounded-xl">
              <div className="text-3xl font-bold text-blue-300">24/7</div>
              <div className="text-sm">Support</div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-8 border-t border-blue-800 pt-6">
            <h3 className="text-xl font-bold text-white mb-4">📬 Contact Us</h3>
            <p className="text-gray-300">
              Address: 123 Campus Road, Academic City<br/>
              Phone: +880 1234-567890<br/>
              Email: contact@bayhostel.com
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}