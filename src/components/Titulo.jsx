import "./Titulo.css";
import inferior from "../assets/img/parte_delantera.png"; // 1920x607px
import medio from "../assets/img/parte_media.png";       // 1920x199px
import superior from "../assets/img/parte_final.png";    // 1920x192px

function Hero() {
  // Usaremos un enfoque más simple y funcional
  const alturaInferiorVh = 57;  // 40% de la pantalla
  const alturaMediaVh = 21;     // 15% de la pantalla  
  const alturaSuperiorVh = 20;  // 15% de la pantalla
  
  // Total: 70vh (deja 30vh para el contenido arriba)
  const translateMediaVh = alturaInferiorVh; // 40vh
  const translateSuperiorVh = alturaInferiorVh + alturaMediaVh; // 55vh

  return (
    <section className="min-h-screen pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-secondary/95 to-secondary/80 overflow-hidden relative">
      
      {/* Contenedor para las imágenes - SIN ANIMACIÓN CSS CONFLICTIVA */}
      <div className="absolute inset-0 w-full h-full">
        {/* Capa inferior */}
        <div 
          className="absolute bottom-0 left-0 w-full z-30"
          style={{ 
            height: `${alturaInferiorVh}vh`,
            opacity: 0,
            animation: 'fadeIn 0.8s ease-out 0.3s forwards'
          }}
        >
          <img
            src={inferior}
            alt="Campo agrícola - capa inferior"
            className="w-full h-full object-cover object-bottom"
          />
        </div>

        {/* Capa media */}
        <div 
          className="absolute left-0 w-full z-20"
          style={{ 
            height: `${alturaMediaVh}vh`,
            bottom: `${alturaInferiorVh}vh`,
            opacity: 0,
            animation: 'fadeIn 0.8s ease-out 0.6s forwards'
          }}
        >
          <img
            src={medio}
            alt="Campo agrícola - capa media"
            className="w-full h-full object-cover object-bottom"
          />
        </div>

        {/* Capa superior */}
        <div 
          className="absolute left-0 w-full z-10"
          style={{ 
            height: `${alturaSuperiorVh}vh`,
            bottom: `${alturaInferiorVh + alturaMediaVh}vh`,
            opacity: 0,
            animation: 'fadeIn 0.8s ease-out 0.9s forwards'
          }}
        >
          <img
            src={superior}
            alt="Campo agrícola - capa superior"
            className="w-full h-full object-cover object-bottom"
          />
        </div>

        {/* Overlay para mejor contraste del texto */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-secondary/70 z-35"></div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="text-center max-w-4xl mx-auto w-full py-12">
          
          {/* Título con animación */}
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            style={{
              opacity: 0,
              animation: 'fadeInUp 1s ease-out 1.2s forwards'
            }}
          >
            Agricultura más inteligente con{' '}
            <span className="text-accent [text-shadow:_0_2px_8px_rgba(93,125,60,0.4)]">IA</span> al alcance de todos
          </h1>
          
          {/* Descripción con animación */}
          <p 
            className="text-lg sm:text-xl md:text-2xl text-green-lightest mb-16 leading-relaxed max-w-3xl mx-auto font-medium"
            style={{
              opacity: 0,
              animation: 'fadeInUp 0.8s ease-out 1.5s forwards'
            }}
          >
            AgroMind combina inteligencia artificial, datos y asistencia guiada para ayudar a agricultores reales a producir más, gastar menos y anticipar riesgos.
          </p>

          {/* Botones con animación */}
          <div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            style={{
              opacity: 0,
              animation: 'fadeInUp 0.8s ease-out 1.8s forwards'
            }}
          >
            <button className="bg-accent text-white px-10 py-4 md:px-12 md:py-5 rounded-full hover:bg-white hover:text-secondary transition-all duration-300 font-semibold text-lg md:text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 w-full sm:w-auto border-2 border-accent hover:border-white">
              Comenzar ahora
              <svg className="w-5 h-5 ml-2 inline-block transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            <button className="group border-2 border-white/80 text-white px-10 py-4 md:px-12 md:py-5 rounded-full hover:bg-white/10 hover:border-white transition-all duration-300 font-semibold text-lg md:text-xl backdrop-blur-sm w-full sm:w-auto hover:shadow-xl">
              <div className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Ver demo
              </div>
            </button>
          </div>

          {/* Estadísticas con animación individual para cada item */}
          <div 
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
            style={{
              opacity: 0,
              animation: 'fadeInUp 0.6s ease-out 2.1s forwards'
            }}
          >
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-accent/50 transition-all duration-300 hover:bg-white/15">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-3">100+</div>
              <div className="text-base sm:text-lg text-green-lightest font-medium">Agricultores apoyados</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-accent/50 transition-all duration-300 hover:bg-white/15">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-3">95%</div>
              <div className="text-base sm:text-lg text-green-lightest font-medium">Satisfacción real</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-accent/50 transition-all duration-300 hover:bg-white/15">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-3">24/7</div>
              <div className="text-base sm:text-lg text-green-lightest font-medium">Asistencia disponible</div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Patrón decorativo sutil */}
      <div className="absolute inset-0 z-30 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-accent/30 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full bg-white/20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full bg-brown-primary/20 blur-3xl"></div>
      </div>
    </section>
  );
}

export default Hero;