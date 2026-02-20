import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#1f262c] text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            PUB & LOUNGE
          </h2>
          <p className="text-sm leading-relaxed">
            It was the summer of 2009 when the doors first opened in the heart
            of New York City.
          </p>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-white font-semibold mb-4">HOURS</h3>
          <ul className="text-sm space-y-2">
            <li>Mon - Thu: 3pm - 12am</li>
            <li>Fri - Sat: 12pm - 3am</li>
            <li>Sun: 12pm - 12am</li>
          </ul>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-white font-semibold mb-4">LOCATION</h3>
          <p className="text-sm leading-relaxed">
            123 Demo Road (56th & 1st Avenue) <br />
            New York, NY 10017, USA
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">CONTACT</h3>
          <ul className="text-sm space-y-2">
            <li>(406) 555-0120</li>
            <li>(406) 555-0121</li>
            <li>mail@example.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© 2026 Pub & Lounge</p>

          <div className="flex gap-4 mt-3 md:mt-0">
            <Link to="#" className="hover:text-white">Facebook</Link>
            <Link to="#" className="hover:text-white">Twitter</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}