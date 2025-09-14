export default function HeroSection() {
  return (
    <section className="w-full py-3 sm:py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="p-2 sm:p-4">
          <div
            className="relative h-[400px] sm:h-[450px] lg:h-[480px] rounded-lg overflow-hidden flex flex-col justify-center items-center"
            style={{
              background: `linear-gradient(90deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%), url('/images/home/hero-bg.jpg')`,
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center'
            }}
          >
            {/* Content container centered */}
            <div className="text-center space-y-4 sm:space-y-6 px-4 sm:px-8 max-w-4xl">
              <h1
                className="text-[#FFFFFF] font-bold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-tight tracking-[-0.04em]"
                style={{ fontFamily: 'Space Grotesk' }}
              >
                Drive Your Passion, Master Your Craft
              </h1>
              <p
                className="text-[#FFFFFF] font-normal text-sm sm:text-base leading-relaxed max-w-lg sm:max-w-2xl lg:max-w-3xl mx-auto"
                style={{ fontFamily: 'Space Grotesk' }}
              >
                Unlock the secrets of automotive excellence with our expert-led courses. From basic maintenance to advanced tuning, we've got you covered.
              </p>
              <button
                className="inline-flex justify-center items-center px-6 py-3 bg-[#1273D4] rounded-lg hover:bg-[#0f5ea8] transition-colors text-white font-bold text-sm sm:text-base mt-4"
                style={{ fontFamily: 'Space Grotesk' }}
              >
                Explore Courses
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}