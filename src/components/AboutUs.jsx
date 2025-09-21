import React from "react";

function AboutUs() {
  return (
    <section className="py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        <div>
          <h2 className="text-4xl font-bold text-yellow-400 mb-4">Haqqımızda</h2>
          <p className="leading-relaxed">
            Bizim təcrübəli və sadiq komandamız sizin üçün yalnız ən sərfəli daşınmaz əmlak və investisiya imkanlarını təqdim etmir, həm də hər addımda sizi dəstəkləyir və düzgün istiqamətləndirir. Biz sizin rahatlığınızı və təhlükəsizliyinizi ən yüksək səviyyədə təmin edirik.
          </p>
        </div>
        <ul className="bg-white text-black p-6 rounded-xl shadow">
          {["Daşınmaz əmlak seçimində ekspert məsləhəti",
           "Hüquqi və sənəd işlərinin tam təminatı",
            "Müştəri yönümlü, şəffaf proseslər",
             "Sizin investisiyanızın təhlükəsizliyi və rahatlığı",
              "Digər"].map((item, i) => (
            <li key={i} className="flex items-center mb-3">
              <span className="text-green-500 mr-2">✔</span> {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default AboutUs;
