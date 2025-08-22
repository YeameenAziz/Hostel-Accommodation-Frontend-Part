import Layout from "../components/layout";

export default function Contact() {
  return (
    <Layout>
      <div
        className="flex min-h-screen bg-gray-900 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/dormitory-facilities-bedroom-professional-photography_925376-46618.jpg?w=1380')",
        }}
      >
        <div className="max-w-3xl mx-auto text-center mt-12 bg-gray-900 bg-opacity-75 p-8 rounded-lg font-sans">
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-lg text-gray-300">
            For any inquiries or assistance, feel free to reach us at:
          </p>
          <div className="mt-6 text-left text-lg text-gray-400">
            <h2 className="text-3xl font-semibold text-gray-200 mb-4">📞 Phone:</h2>
            <ul className="space-y-2">
              <li>☎ +880 1234-567890</li>
            </ul>
            <h2 className="text-3xl font-semibold text-gray-200 mt-8 mb-4">📧 Email:</h2>
            <ul className="space-y-2">
              <li>✉ info@hostelbooking.com</li>
              <li>✉ contact@bayhostel.com</li>
            </ul>
            <h2 className="text-3xl font-semibold text-gray-200 mt-8 mb-4">💸 Payment Methods:</h2>
            <ul className="space-y-2">
              <li>bKash: +880 9876-543210</li>
              <li>Nagad: +880 8765-432109</li>
            </ul>
            <h2 className="text-3xl font-semibold text-gray-200 mt-8 mb-4">🌐 Social Media:</h2>
            <ul className="space-y-2">
              <li>
                <a href="https://www.facebook.com" className="text-blue-400">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.twitter.com" className="text-blue-400">
                  Twitter
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com" className="text-blue-400">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
