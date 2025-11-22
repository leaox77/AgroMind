function Hero() {
  return (
    <section className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-light-gray to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-text-dark mb-6 leading-tight">
            Agricultura más inteligente con{' '}
            <span className="text-primary">IA</span> al alcance de todos
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
            AgroMind combina inteligencia artificial, datos y asistencia guiada para ayudar a agricultores reales a producir más, gastar menos y anticipar riesgos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-primary text-white px-8 py-4 rounded-full hover:bg-white transition-all font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 w-full sm:w-auto">
              Comenzar ahora
            </button>

            <button className="border-2 border-primary text-primary px-8 py-4 rounded-full hover:bg-primary hover:text-white transition-all font-semibold text-lg w-full sm:w-auto">
              Ver demo
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">100+</div>
              <div className="text-sm sm:text-base text-gray-600">Agricultores apoyados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm sm:text-base text-gray-600">Satisfacción real</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm sm:text-base text-gray-600">Asistencia disponible</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
