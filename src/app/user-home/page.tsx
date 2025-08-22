import Link from "next/link";
import UserNavbar from "../components/userNavbar";
import UserSidebar from "../components/userSidebar";

export default function Home() {
  return (
    <div
      className="flex min-h-screen bg-gray-900 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/premium-photo/dormitory-facilities-bedroom-professional-photography_925376-46618.jpg?w=1380')",
      }}
    >
      
      <div className="flex-grow bg-gradient-to-b from-gray-900/50 to-gray-800/60">
        <UserNavbar />
        <UserSidebar/>
        {/* Hero Section */}
        <main className="flex flex-col items-center justify-center text-center p-8">
          <h1 className="text-6xl font-bold text-white mb-6">
            Welcome to BAY-Hostel.com!
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            The ultimate hostel accommodation platform for students and professionals.
          </p>
          <Link href="/RoomReserve">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition">
              Find Your Room
            </button>
          </Link>
        </main>

        {/* About Section */}
        <section className="p-8 text-white">
         
          <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto">
            We provide secure and affordable hostel accommodation with modern facilities, 
            including high-speed WiFi, 24/7 security, and a clean environment. 
          </p>
        </section>

        {/* Room Types */}
        <section className="p-8 bg-gray-800/80 text-white">
          <h2 className="text-4xl font-semibold mb-4 text-center">Our Rooms</h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg w-72 text-center">
              <h3 className="text-2xl font-semibold mb-2">Single Room</h3>
              <p className="text-gray-300">Ideal for students who need privacy.</p>
            </div>
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg w-72 text-center">
              <h3 className="text-2xl font-semibold mb-2">Shared Room</h3>
              <p className="text-gray-300">Perfect for budget-conscious students.</p>
            </div>
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg w-72 text-center">
              <h3 className="text-2xl font-semibold mb-2">VIP Suite</h3>
              <p className="text-gray-300">Luxury living with extra facilities.</p>
            </div>
          </div>
        </section>

   {/* Amenities Section */}
<section className="p-8 bg-gray-900 text-white">
  <h2 className="text-4xl font-bold mb-8 text-center text-blue-400">Hostel Amenities</h2>
  
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
    {/* Security */}
    <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors">
      <div className="text-center">
        <div className="mb-4 h-16 w-16 mx-auto bg-blue-500 rounded-full flex items-center justify-center">
          <img src="24-7.png" alt="24/7 Security" className="h-12 w-12 object-contain" />
        </div>
        <h3 className="text-xl font-semibold mb-2">24/7 Security</h3>
        <p className="text-gray-400">CCTV Surveillance & Security Staff</p>
      </div>
    </div>

    {/* WiFi */}
    <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors">
      <div className="text-center">
        <div className="mb-4 h-16 w-16 mx-auto bg-blue-500 rounded-full flex items-center justify-center">
          <img src="wi-fi.png" alt="High-Speed WiFi" className="h-12 w-12 object-contain" />
        </div>
        <h3 className="text-xl font-semibold mb-2">High-Speed WiFi</h3>
        <p className="text-gray-400">Uninterrupted Internet Access</p>
      </div>
    </div>

    {/* Laundry */}
    <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors">
      <div className="text-center">
        <div className="mb-4 h-16 w-16 mx-auto bg-blue-500 rounded-full flex items-center justify-center">
          <img src="laundry.png" alt="Laundry Service" className="h-12 w-12 object-contain" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Laundry Service</h3>
        <p className="text-gray-400">Daily Cleaning Facility</p>
      </div>
    </div>

    {/* In-House Dining */}
    <div className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors">
      <div className="text-center">
        <div className="mb-4 h-16 w-16 mx-auto bg-blue-500 rounded-full flex items-center justify-center">
          <img src="cutlery.png" alt="In-House Dining" className="h-12 w-12 object-contain" />
        </div>
        <h3 className="text-xl font-semibold mb-2">In-House Dining</h3>
        <p className="text-gray-400">Quality Dining Experience</p>
      </div>
    </div>
  </div>
</section>



        {/* Blog Section */}
        <section className="p-8 bg-gray-800/90 text-white">
          <h2 className="text-4xl font-semibold mb-6 text-center">Latest Blog Posts</h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg w-80">
              <h3 className="text-2xl font-semibold mb-2">5 Tips for a Comfortable Hostel Life</h3>
              <p className="text-gray-300 mb-3">
                Learn how to make the most of your hostel experience with these expert tips.
              </p>
              <a href="https://www.your-space.in/blogs/tips-to-make-your-hostel-life-easier/" className="text-blue-400 hover:underline">Read More →</a>
            </div>
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg w-80">
              <h3 className="text-2xl font-semibold mb-2">Best Study Habits for Hostel Students</h3>
              <p className="text-gray-300 mb-3">
                Discover effective study strategies that work in a shared living space.
              </p>
              <a href="https://medium.com/@waqasali_45900/hostel-living-hacks-5-habits-to-improve-focus-and-ace-your-studies-c2bf29eb6a5e" className="text-blue-400 hover:underline">Read More →</a>
            </div>
            <div className="bg-gray-700 p-6 rounded-lg shadow-lg w-80">
              <h3 className="text-2xl font-semibold mb-2">Budgeting Tips for Hostel Life</h3>
              <p className="text-gray-300 mb-3">
                Save money while enjoying a great hostel experience.
              </p>
              <a href="https://collegeforme.org/school/blog/details/Mastering-Money-Management:-A-Guide-for-Hostel-Students-308" className="text-blue-400 hover:underline">Read More →</a>
            </div>
          </div>
        </section>

        {/* Location & Contact */}
        <section className="p-8 bg-gray-800/80 text-white text-center">
          <h2 className="text-4xl font-semibold mb-4">Our Location</h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902354636612!2d90.391978!3d23.750866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b85e5c1dfdf3%3A0x9c2cf44a3a8392b8!2sDhaka!5e0!3m2!1sen!2sbd!4v1639123123456"
            width="100%"
            height="300"
            className="rounded-lg"
            allowFullScreen
            loading="lazy"
          ></iframe>
          <p className="text-lg text-gray-300 mt-4">
            📍 Dhaka, Bangladesh | ☎ +880 1234-567890 | ✉ info@hostelbooking.com
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-400 py-4">
          <p>© 2025 HostelBooking.com. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
