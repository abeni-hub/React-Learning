function Portfolio() {
  const projects = [
    { id: 1, name: "Project 1", img: "/images/N2.jpg" },
    { id: 2, name: "Project 2", img: "/images/n3.jpg" },
    { id: 3, name: "Project 3", img: "/images/n4.jpg" },
    { id: 4, name: "Project 4", img: "/images/image1.jpg" },
  ];

  return (
    <section className="px-6 py-20 bg-transparent max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Portfolio</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-transparent rounded-xl overflow-hidden shadow hover:shadow-lg transition transform hover:scale-105"
          >
            <img src={project.img} alt={project.name} className="w-full h-56 object-cover" />
            <div className="p-4 text-center">
              <p className="font-semibold text-gray-700">{project.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
