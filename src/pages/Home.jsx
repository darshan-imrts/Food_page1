import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="relative h-screen w-full">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('/bghero.png')] bg-cover bg-center" />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Content */}
        <div className="relative z-10 flex h-full items-center">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-xl text-white">
              {/* Small line */}
              <div className="mb-6 h-px w-10 bg-white" />

              {/* Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                UNFORGETTABLE NIGHTS AT THE
                <br />
                CITY OF NEW YORK
              </h1>

              {/* Subtitle */}
              <p className="text-gray-300 mb-10">
                Raise the glass and experience the best in craft beers and
                cocktails.
              </p>

              {/* Buttons */}
              <div className="flex items-center gap-6">
                <a
                  href="/booking"
                  className="bg-white text-black px-8 py-3 text-sm font-bold tracking-widest uppercase hover:bg-gray-200 transition"
                >
                  Book a Table
                </a>

                <span className="text-gray-400 text-sm">or</span>

                <a
                  href="tel:4065550120"
                  className="text-white font-semibold hover:text-gray-300 transition"
                >
                  (406) 555-0120
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#faf7f2] py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-widest text-red-400 mb-4">
              About Us
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-black">
              WHERE GOOD TIMES AND
              <br />
              GREAT DRINKS MEET
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Come to Pub & Lounge and unwind with your favorite drink while
              enjoying our vibrant decor and lively ambiance. Our talented
              bartenders craft the best cocktails in town, accompanied by a
              delicious menu to satisfy your appetite. Whether you're catching
              up with friends, having a date night, or just looking for a great
              time, you'll find it here at Pub & Lounge.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="https://websitedemos.net/pub-and-lounge-04/wp-content/uploads/sites/1478/2023/07/about-us.jpg"
              alt="Friends enjoying drinks"
              className="w-full max-w-lg object-cover rounded-sm"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#1f262c] min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* LEFT IMAGE */}
          <div>
            <img
              src="/hero.png"
              alt="Host"
              className="w-full h-full object-cover rounded-md"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="text-white">
            <p className="text-sm tracking-widest text-gray-400 mb-4">
              MEET THE HOST
            </p>

            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
              BROOKLYN SIMMONS
            </h1>

            <p className="text-gray-300 leading-relaxed mb-4">
              As a Pub & Lounge host, you are the first point of contact for our
              guests. Your warm and welcoming personality sets the tone for
              their entire experience with us. You are responsible for providing
              excellent customer service, ensuring that every guest feels valued
              and appreciated.
            </p>

            <p className="text-gray-300 leading-relaxed mb-8">
              In addition to greeting and seating guests, you will also take
              their orders and ensure that they are served promptly and
              correctly. You will be knowledgeable about our menu offerings and
              able to answer any questions that guests may have.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex gap-4">
              <Link
                to="/booking"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded text-sm font-semibold transition"
              >
                Book Now
              </Link>

              <Link
                to="/contact"
                className="bg-white text-black hover:bg-gray-200 px-6 py-3 rounded text-sm font-semibold transition"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

       <section
      className="relative w-full py-20 px-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1575037614876-c38a4d44f5b8?w=1600&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center text-white">

        {/* Quote icon */}
        <div className="text-4xl font-serif text-white mb-6 leading-none">"</div>

        {/* Quote text */}
        <p className="text-2xl md:text-3xl font-extrabold uppercase leading-snug tracking-wide mb-6">
          I had an amazing time at this Pub &amp; Lounge! The atmosphere was
          great, the drinks were top-notch, and the food was delicious.
        </p>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.95 2.878c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
            </svg>
          ))}
        </div>

        {/* Author */}
        <p className="text-sm font-semibold tracking-widest text-white">
          Guy Hawkins
        </p>
      </div>
    </section>
    </>
  );
}
