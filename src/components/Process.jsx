import React from "react";

function Process() {
  const steps = [
    "İlkin Əlaqə",
    "Tələblərinizi Anlamaq",
    "Uyğun Təkliflər",
    "Göstəriş və Qiymətləndirmə",
    "Sənədləşmə və Hüquqi Təhlükəsizlik",
    "Əmlaka Sahib Olmaq",
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">Process</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
          {steps.map((step, i) => (
            <div
              key={i}
              className="flex flex-col items-center p-4 bg-white rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-yellow-400 text-black font-bold mb-4">
                {i + 1}
              </div>
              <p className="text-gray-700">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
