function Header() {
  const navLinks = ["Home", "About", "Services", "Portfolio", "Contact"];

  return (
    <nav className="bg-transparent text-white px-6 py-4 fixed w-full z-50 shadow-md">
      <ul className="flex justify-center space-x-8 text-sm md:text-base">
        {navLinks.map((link) => (
          <li
            key={link}
            className="cursor-pointer hover:text-blue-400 transition-colors duration-300"
          >
            {link}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Header;
