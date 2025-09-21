import React from "react";

function WhyAzerbaijan() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        <div>
          <h2 className="text-4xl font-bold mb-4">Niyə Biz?</h2>
          <ul class="space-y-4 max-w-3xl mx-auto">
            <li class="flex items-start space-x-3">
              <span class="text-green-500 text-xl">✅</span>
              <span>
                <strong class="text-gray-800">Eksklüziv Əmlak Portfeli:</strong>
                <span class="text-gray-600"> Bazarda görməyəcəyiniz unikal mənzillər və villalar.</span>
              </span>
            </li>

            <li class="flex items-start space-x-3">
              <span class="text-green-500 text-xl">✅</span>
              <span>
                <strong class="text-gray-800">Şəffaf Müqavilələr və Hüquqi Dəstək:</strong>
                <span class="text-gray-600"> Hər addım qanun çərçivəsində, heç bir gizli xərc olmadan.</span>
              </span>
            </li>

            <li class="flex items-start space-x-3">
              <span class="text-green-500 text-xl">✅</span>
              <span>
                <strong class="text-gray-800">Müştəri Məmnuniyyəti 1 Nömrəli Prioritetimizdir:</strong>
                <span class="text-gray-600"> 200+ müştəri bizə güvənib, hər biri tam razı qalıb.</span>
              </span>
            </li>

            <li class="flex items-start space-x-3">
              <span class="text-green-500 text-xl">✅</span>
              <span>
                <strong class="text-gray-800">Sürətli və Rahat Proses:</strong>
                <span class="text-gray-600"> Sənədləşmədən açar təhvilinə qədər hər şeyi biz idarə edirik.</span>
              </span>
            </li>

            <li class="flex items-start space-x-3">
              <span class="text-green-500 text-xl">✅</span>
              <span>
                <strong class="text-gray-800">Etibarlı Tərəfdaşlıq:</strong>
                <span class="text-gray-600"> Banklar, notariuslar və inşaat şirkətləri ilə sıx əməkdaşlıq.</span>
              </span>
            </li>
          </ul>
        </div>
        <img
          src="./images/day-baku.jpg"
          alt="Baku city view"
          className="rounded-2xl shadow-lg"
        />
      </div>
    </section>
  );
}

export default WhyAzerbaijan;
