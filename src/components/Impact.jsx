import { motion } from "framer-motion";

function Impact() {
  const testimonials = [
    {
      name: 'María González',
      role: 'Empresaria, La Paz',
      content: 'AgroMind transformó completamente mi forma de tomar decisiones empresariales. Los análisis son precisos y fáciles de entender.',
      rating: 5
    },
    {
      name: 'Carlos Mendoza',
      role: 'Agricultor, Cochabamba',
      content: 'La asistencia guiada me ayudó a optimizar mis cultivos. Ahora tengo mejores resultados con menos recursos.',
      rating: 5
    },
    {
      name: 'Ana Quispe',
      role: 'Consultora, Santa Cruz',
      content: 'Una herramienta indispensable. La plataforma es intuitiva y las soluciones son realmente aplicables a nuestra realidad.',
      rating: 5
    }
  ];

  const stats = [
    { value: '95%', label: 'Satisfacción', color: 'text-accent' },
    { value: '+200', label: 'Agricultores', color: 'text-secondary' },
    { value: '40%', label: 'Ahorro en recursos', color: 'text-brown-primary' },
    { value: '3x', label: 'Mayor productividad', color: 'text-accent' },
  ];

  return (
    <section id="impacto" className="py-16 md:py-24 bg-gradient-to-b from-white to-green-lightest/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary mb-4"
          >
            Impacto Real
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-text-light max-w-2xl mx-auto"
          >
            Historias de éxito de nuestra comunidad
          </motion.p>
        </div>

        {/* Estadísticas */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-green-light/20 hover:shadow-md hover:border-accent/30 transition-all"
            >
              <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="text-text-dark font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Testimonios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-green-light/30 hover:border-accent/40 group"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-text-light mb-6 leading-relaxed italic relative pl-4">
                <span className="absolute left-0 top-0 text-3xl text-brown-lightest leading-none">"</span>
                {testimonial.content}
                <span className="text-3xl text-brown-lightest leading-none ml-1">"</span>
              </p>
              <div className="pt-4 border-t border-green-lightest">
                <div className="font-semibold text-secondary">
                  {testimonial.name}
                </div>
                <div className="text-sm text-brown-light">
                  {testimonial.role}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl"
        >
          <div 
            className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-90"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%235D7D3C' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E")`
            }}
          ></div>
          <div className="relative z-10 rounded-3xl p-8 md:p-12 text-center text-secondary">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para transformar tu manera de trabajar tus cultivos?
            </h3>
            <p className="text-lg mb-8 opacity-95 max-w-2xl mx-auto">
              Únete a cientos de usuarios que ya están utilizando IA para mejorar sus resultados agrícolas.
            </p>
            <button className="bg-white text-secondary px-8 py-4 rounded-full hover:bg-green-lightest transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105">
              Comenzar ahora
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Impact;