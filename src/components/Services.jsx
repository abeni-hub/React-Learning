function Services() {
  const services = [
    { id: 1, name: "Residential Design", desc: "Custom homes tailored to your lifestyle." },
    { id: 2, name: "Commercial Projects", desc: "Innovative spaces for businesses." },
    { id: 3, name: "Interior Design", desc: "Beautiful and functional interiors." },
  ];

  return (
    <section className="px-6 py-20 bg-gray-50 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-2"
          >
            <h3 className="text-xl font-semibold mb-3 text-blue-600">{service.name}</h3>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
