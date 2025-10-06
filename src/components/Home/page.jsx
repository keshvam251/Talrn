import RotatingCardCarousel from "../RotatingCardCarousel";

const Home = () => {
  return (
    // Adjusted padding for mobile screens
    <div className="max-w-7xl mx-auto py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      {/* ===== HERO SECTION ===== */}
      <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
        {/* LEFT — TEXT CONTENT */}
        <div>
          {/* Responsive font sizes for the main heading */}
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            <span className="block">Find & Hire iOS Developers with ease</span>
          </h1>
          <h3 className="text-xl sm:text-2xl py-3 text-gray-400">
            Bring the right talent to your team effortlessly with Talrn
          </h3>
          <h3 className="text-lg text-gray-400">
            Hire pre-vetted remote iOS developers with strong technical &
            communication skills within 48 hours.
          </h3>

          {/* Email Form */}
          <div className="mt-8">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Ready to hire?
            </h2>
            <p className="mt-3 text-lg text-gray-500">
              Enter your email below and we'll be in touch.
            </p>

            {/* Form is inherently quite responsive, but ensuring it doesn't overflow */}
            <form className="mt-6 flex shadow-lg rounded-lg overflow-hidden max-w-md">
              <input
                type="email"
                name="email"
                id="email"
                className="block w-full border-gray-300 py-4 px-5 text-gray-900 placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Your work email"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Hire iOS Dev
              </button>
            </form>

            <p className="mt-4 text-sm text-gray-700">
              Looking for remote iOS dev jobs?{" "}
              <a
                href="#"
                className="font-medium text-blue-600 hover:text-blue-500 underline"
              >
                Apply here
              </a>
              .
            </p>
          </div>
        </div>

        {/* RIGHT — ROTATING CAROUSEL */}
        <div className="relative flex justify-center items-center">
          <RotatingCardCarousel />
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <div className="mt-16">
        {/* Removed <br/> to allow for natural text wrapping on all screen sizes */}
        <p className="text-center text-gray-600 leading-relaxed font-semibold">
          Explore 411+ iOS developers from 71+ countries, delivering 2516+
          projects. Discover 102+ industry experts in Ecommerce, Health and
          Fitness & more with 326+ technology specialists in Swift,
          Objective-C & more.
        </p>
      </div>

      {/* ===== CTA BANNER (RESPONSIVE) ===== */}
      {/* Stacks vertically on mobile, horizontally on medium screens and up */}
      <div className="my-10 py-10 px-6 border border-blue-950 bg-blue-950 text-white rounded-lg shadow-md flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6 md:py-14 md:px-10">
        {/* Adjusted text size for mobile */}
        <p className="text-2xl md:text-3xl font-medium">
          Augment your team with <br className="hidden sm:block" />
          highly-skilled iOS Developers
        </p>
        {/* Button takes full width on mobile for better touch interaction */}
        <button className="px-6 py-3 border border-white bg-white text-black rounded-md hover:bg-gray-200 transition-colors w-full md:w-auto font-semibold">
          View Profile
        </button>
      </div>

      {/* ===== INDUSTRY SECTION ===== */}
      {/* This section was already responsive by stacking grid columns */}
      <div className="bg-white p-6 sm:p-12 rounded-2xl shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          {/* LEFT SIDE — CONTENT & BUTTONS */}
          <div className="flex flex-col items-start gap-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Scale your team with Talrn's immediately available resources
            </h2>
            <p className="text-gray-600">
              Select an industry below to see how our platform can be
              customized to meet your specific needs and challenges.
            </p>

            {/* flex-wrap makes the buttons responsive automatically */}
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                "Healthcare",
                "Automotive",
                "Banking",
                "Travel",
                "Picnic",
                "Business",
                "Capital Marketing",
              ].map((industry) => (
                <button
                  key={industry}
                  className="px-5 py-2 text-sm font-semibold bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-colors duration-200"
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE — IMAGE */}
          <div className="w-full h-auto aspect-square rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out">
            <img
              src="/image.png"
              alt="Industry professional"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;