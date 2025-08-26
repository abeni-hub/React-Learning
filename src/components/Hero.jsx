function Hero() {
  return (
    <section className="bg-transparent flex flex-col items-center justify-center text-center px-6 py-24 md:py-40">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-800">
        Welcome to <span className="text-blue-600">Elite Architects</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl">
        Designing your dream spaces with innovation and precision.
      </p>
      <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition transform hover:scale-105">
        Get Started
      </button>
    </section>
  );
}

export default Hero;
