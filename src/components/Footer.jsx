import Logo from "../assets/Logo.png";

function Footer() {
  return (
    <footer className="w-full sticky  bg-light-green-theme border-t border-primary-text-green/10 px-6 md:px-12 py-12 text-primary-text-green font-normal border-y border-zinc-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        {/* Left Column: Brand & Tagline */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <img src={Logo} alt="BioQuest Logo" className="h-[32px]" />
          </div>
          <p className="text-primary-text-green/80 text-sm md:text-base">
            A little closer to the living world. Explore, discover, and journal
            Earth&apos;s biodiversity.
          </p>
        </div>

        {/* Right Column: Navigation Links */}
        <div className="flex flex-wrap gap-6 md:gap-10 text-sm md:text-base font-medium">
          <a href="#explore" className="hover:text-forest-green transition">
            Explore
          </a>
          <a href="#journal" className="hover:text-forest-green transition">
            My Journal
          </a>
          <a href="#about" className="hover:text-forest-green transition">
            About
          </a>
        </div>
      </div>

      {/* Bottom Attribution Bar */}
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-primary-text-green/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-primary-text-green/60">
        <p>© {new Date().getFullYear()} BioQuest. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Biodiversity data powered by{" "}
          <span className="font-semibold text-primary-text-green">GBIF</span>{" "}
          (Global Biodiversity Information Facility)
        </p>
      </div>
    </footer>
  );
}

export default Footer;
