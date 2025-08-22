import Link from "next/link";

export default function UserNavbar() {
  return (
    <nav className="bg-gray-800 border-gray-700 px-4 lg:px-6 py-2.5">
      <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
        {/* Logo and Text */}
        <a href="/" className="flex items-center">
          <img
            src="logo2.png"
            alt="Bay-Hostel"
            className="h-10 w-auto" // Adjust the size as needed
          />
          <span className="self-center text-xl font-semibold whitespace-nowrap text-white ml-2">
          BAY-Hostel
          </span>
        </a>

        {/* Nav Links */}
        <div className="flex items-center lg:order-2">
          <Link href="/login" legacyBehavior>
            <a className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
              Login
            </a>
          </Link>
          <Link href="/register" legacyBehavior>
  <a className="ml-4 text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
    Register
  </a>
</Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1">
          <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
            <li>
              <Link href="/user-home" legacyBehavior>
                <a className="block py-2 pr-4 pl-3 text-white rounded lg:bg-transparent lg:p-0" aria-current="page">
                  UserHome
                </a>
              </Link>
            </li>
            <li>
              <Link href="/about" legacyBehavior>
                <a className="block py-2 pr-4 pl-3 text-gray-300 border-b border-gray-700 hover:bg-gray-700 lg:hover:bg-transparent lg:border-0 lg:hover:text-white lg:p-0">
                  About
                </a>
              </Link>
            </li>
            <li>
              <Link href="/meal-info" legacyBehavior>
                <a className="block py-2 pr-4 pl-3 text-gray-300 border-b border-gray-700 hover:bg-gray-700 lg:hover:bg-transparent lg:border-0 lg:hover:text-white lg:p-0">
                  Meal Info
                </a>
              </Link>
            </li>
            <li>
              <Link href="/contact" legacyBehavior>
                <a className="block py-2 pr-4 pl-3 text-gray-300 border-b border-gray-700 hover:bg-gray-700 lg:hover:bg-transparent lg:border-0 lg:hover:text-white lg:p-0">
                  Contact
                </a>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
