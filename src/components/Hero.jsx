import React from "react";

function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="./videos/luxury-property.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <source src="./videos/luxury-property.mp4" type="video/mp4" />
        Your browser does not support the video tag.

      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50" />

      {/* Content */}
      <div className="relative z-10 p-6">
        <h1 className="text-5xl md:text-6xl font-bold text-yellow-400">
          Sizin rahatlığınız üçün varıq.
        </h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Azərbaycanda daşınmaz əmlak bazarında ən etibarlı tərəfdaş. Hər bir müqavilə tam şəffaf, hər bir müştəri tam məmnun.
        </p>
        
        <a
  href="https://wa.me/994103934742?text=Hello%2C%20I%20am%20interested%20in%20buying%20a%20property"
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="mt-6 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow hover:bg-yellow-500">
    Keçid et
  </button>
</a>
      </div>
    </section>
  );
}

export default Hero;
