import React from "react";

function Confidentiality() {
  const points = [
    "Qəti məxfilik zəmanəti",
    "Sənədlərin təhlükəsiz idarəsi",
    "Yoxlanılmış hüquqi prosedurlar",
    "Qanunvericiliyə tam uyğunluq",
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-yellow-500 mb-6">
          Məxfilik
        </h2>
        <ul className="grid md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
          {points.map((point, i) => (
            <li key={i} className="flex items-center p-4 bg-white rounded-xl shadow">
              <span className="text-green-500 mr-3">✔</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Confidentiality;
