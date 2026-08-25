export default function HeroStats() {
  const features = [
    {
      title: "FREE",
      subtitle: "3-Day Demo",
      icon: "🎁",
    },
    {
      title: "Expert",
      subtitle: "Teachers",
      icon: "👨‍🏫",
    },
    {
      title: "Live",
      subtitle: "Interactive Classes",
      icon: "💻",
    },
  ];

  return (
    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">

      {features.map((item) => (

        <div
          key={item.title}
          className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
        >

          <div className="mb-3 text-4xl">
            {item.icon}
          </div>

          <h3 className="text-2xl font-bold text-blue-600">
            {item.title}
          </h3>

          <p className="mt-2 text-gray-600">
            {item.subtitle}
          </p>

        </div>

      ))}

    </div>
  );
}