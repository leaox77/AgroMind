import { motion } from "framer-motion";

function Services() {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Diagnóstico Agrícola Predictivo",
      description:
        "IA que analiza suelo, clima y cultivos para anticipar riesgos y oportunidades, ofreciendo recomendaciones precisas en segundos."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      ),
      title: "Asesor Virtual Personalizado",
      description:
        "Guías paso a paso para riego, control de plagas y manejo del cultivo, adaptadas al nivel de experiencia del agricultor."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Decisiones Basadas en Datos Reales",
      description:
        "Predicciones verificadas sobre clima, rendimiento y sanidad del cultivo, impulsadas por modelos entrenados con datos locales."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      title: "Tecnología Accesible Para Todos",
      description:
        "Funciona incluso con baja conectividad, en cualquier dispositivo, diseñada para pequeños y grandes productores."
    }
  ];

  return (
    <section id="servicios" className="py-16 md:py-24 bg-gradient-to-b from-light-gray to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-text-light max-w-2xl mx-auto">
            Inteligencia artificial diseñada para impulsar la agricultura boliviana
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 border border-green-light/30 hover:border-accent/50 group cursor-pointer"
            >
              <div className="relative">
                <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-accent/20"></div>
                <div className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full bg-secondary/20"></div>
                
                <div className="relative z-10 bg-gradient-to-br from-green-lightest/80 to-white rounded-xl w-16 h-16 flex items-center justify-center mb-6 text-accent group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-md overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    {service.icon}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-text-light leading-relaxed group-hover:text-text-dark transition-colors duration-300">
                {service.description}
              </p>

              {/* Indicador de hover */}
              <div className="mt-6 pt-4 border-t border-green-lightest group-hover:border-accent/30 transition-colors duration-300">
                <div className="flex items-center text-sm text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Más información</span>
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sección adicional de servicios */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-brown-primary/5 to-accent/5 rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-4">
              Beneficios Adicionales
            </h3>
            <p className="text-text-light max-w-3xl mx-auto">
              Más allá de los servicios principales, ofrecemos herramientas complementarias para maximizar tu éxito agrícola.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Soporte 24/7", desc: "Asistencia técnica y agrícola disponible cuando la necesites." },
              { title: "Actualizaciones Constantes", desc: "Mejoras continuas basadas en datos locales y feedback." },
              { title: "Comunidad de Agricultores", desc: "Conecta y aprende con otros productores de la región." }
            ].map((benefit, index) => (
              <div key={index} className="bg-white/80 rounded-xl p-6 border border-brown-light/20 hover:border-accent/40 transition-colors">
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 rounded-full bg-brown-lightest flex items-center justify-center mr-3">
                    <span className="text-accent font-bold">✓</span>
                  </div>
                  <h4 className="font-semibold text-secondary">{benefit.title}</h4>
                </div>
                <p className="text-text-light text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Services;