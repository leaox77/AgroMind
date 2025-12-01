import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import logo from '../assets/logo.png';

function Identity() {
  const lemaTexto = "Cultiva con inteligencia.";
  const [lema, setLema] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLema(lemaTexto.slice(0, index));
      index++;
      if (index > lemaTexto.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const cardClasses =
    "bg-white/90 backdrop-blur-xl border border-green-light/30 shadow-lg rounded-3xl p-8 transition-all hover:shadow-2xl hover:scale-[1.02] hover:border-accent/40";

  return (
    <section
      id="mision-vision"
      className="py-20 px-4 bg-gradient-to-b from-green-lightest/50 to-light-gray"
    >
      {/* Título */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-secondary"
        >
          Misión, Visión e Identidad
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center mt-6"
        >
          <div className="w-28 h-28 md:w-72 md:h-56 bg-white/90 backdrop-blur-sm border border-brown-light/30 rounded-2xl p-4 shadow-md flex items-center justify-center hover:border-accent/50 transition-colors">
            <img src={logo} alt="AgroMind Logo" className="object-contain w-full h-full" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-text-light mt-4 max-w-2xl mx-auto"
        >
          Los pilares que guían el propósito y futuro de nuestra startup.
        </motion.p>
      </div>

      {/* Lema con efecto typing */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center mb-20"
      >
        <div className="text-3xl md:text-4xl font-bold text-accent">
          {lema}
          <span className="animate-pulse text-brown-primary">|</span>
        </div>
      </motion.div>

      {/* Grid principal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {/* Misión */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={cardClasses}
        >
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-secondary">Misión</h3>
          </div>
          <p className="text-text-dark leading-relaxed mb-4 text-xl italic border-l-4 border-accent pl-4">
            "Impulsar la productividad agrícola mediante inteligencia artificial, 
            ofreciendo soluciones inteligentes accesibles para agricultores de todo tamaño."
          </p>
        </motion.div>

        {/* Visión */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={cardClasses}
        >
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mr-4">
              <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-secondary">Visión</h3>
          </div>
          <p className="text-text-dark leading-relaxed mb-4 text-xl italic border-l-4 border-secondary pl-4">
            "Convertirnos en la plataforma agrícola inteligente líder en Latinoamérica, 
            integrando conocimiento, innovación y sostenibilidad."
          </p>
        </motion.div>
      </div>

      {/* Principios y valores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto mt-16">

        {/* Principios */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={cardClasses}
        >
          <h3 className="text-2xl font-bold text-brown-primary mb-6 flex items-center">
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
            </svg>
            Principios Fundamentales
          </h3>

          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-green-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-accent font-bold">✓</span>
              </div>
              <span className="text-text-dark">Accesibilidad tecnológica para zonas de baja conectividad</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-green-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-accent font-bold">✓</span>
              </div>
              <span className="text-text-dark">Diseño centrado en el agricultor</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-green-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-accent font-bold">✓</span>
              </div>
              <span className="text-text-dark">Transparencia y confiabilidad de datos</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-green-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-accent font-bold">✓</span>
              </div>
              <span className="text-text-dark">Impacto social real sobre comunidades rurales</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-green-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-accent font-bold">✓</span>
              </div>
              <span className="text-text-dark">Innovación continua y mejora permanente</span>
            </li>
          </ul>
        </motion.div>

        {/* Valores */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={cardClasses}
        >
          <h3 className="text-2xl font-bold text-brown-primary mb-6 flex items-center">
            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
            </svg>
            Nuestros Valores
          </h3>

          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-brown-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-brown-primary font-bold">•</span>
              </div>
              <span className="text-text-dark">Simplicidad para que lo complejo se vuelva fácil</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-brown-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-brown-primary font-bold">•</span>
              </div>
              <span className="text-text-dark">Empatía con el contexto del agricultor real</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-brown-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-brown-primary font-bold">•</span>
              </div>
              <span className="text-text-dark">Eficiencia en decisiones rápidas y precisas</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-brown-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-brown-primary font-bold">•</span>
              </div>
              <span className="text-text-dark">Sostenibilidad ambiental y económica</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-brown-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-brown-primary font-bold">•</span>
              </div>
              <span className="text-text-dark">Cercanía mediante soporte humano y educativo</span>
            </li>
            <li className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-brown-lightest flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-brown-primary font-bold">•</span>
              </div>
              <span className="text-text-dark">Transparencia en el origen de datos y predicciones</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default Identity;