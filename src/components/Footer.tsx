export default function Footer() {
  const links = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Contact Us", href: "#" }
  ];

  return (
    <footer className="w-full">
      <div className="flex flex-col justify-stretch items-stretch">
        <div className="flex flex-col items-stretch gap-4 sm:gap-6 px-4 sm:px-5 py-6 sm:py-8 lg:py-10">
          <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center flex-wrap gap-4 sm:gap-6">
            {links.map((link) => (
              <div key={link.name} className="flex flex-col items-center w-full sm:w-auto lg:w-40">
                <a
                  href={link.href}
                  className="text-[#91ADC9] font-normal text-sm sm:text-base leading-[1.5] hover:text-white transition-colors cursor-pointer text-center"
                  style={{ fontFamily: 'Space Grotesk' }}
                >
                  {link.name}
                </a>
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            <p
              className="text-[#91ADC9] font-normal text-sm sm:text-base leading-[1.5] text-center"
              style={{ fontFamily: 'Space Grotesk' }}
            >
              © 2025 Anshu Academy. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}