function Portfolio() {
  const projects = [
    { title: "Project Hotel Apps", img: "https://via.placeholder.com/300" },
    { title: "POS System", img: "https://via.placeholder.com/300" },
    { title: "Company Website", img: "https://via.placeholder.com/300" },
  ];

  return (
    <div className="text-center p-10">
      <h1 className="text-3xl font-bold mb-6">Portfolio Project</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-4">
            <img src={p.img} alt={p.title} className="rounded-md mb-2"/>
            <h3 className="font-semibold">{p.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
