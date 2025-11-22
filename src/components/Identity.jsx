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
    "bg-white/80 backdrop-blur-xl border border-white/40 shadow-lg rounded-3xl p-8 transition-all hover:shadow-2xl hover:scale-[1.02]";

  return (
    <section
      id="mision-vision"
      className="py-20 px-4 bg-gradient-to-b from-[#E6EAF0] to-white"
    >
      {/* Título */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-[#003A8C]"
        >
          Misión, Visión y Identidad
        </motion.h2>

        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex justify-center mt-6"
        >
            <div className="w-28 h-28 md:w-72 md:h-56 bg-white/80 backdrop-blur-sm border border-white/30 rounded-2xl p-2 shadow-md flex items-center justify-center">
                {/* Reemplaza '/logo.png' por la ruta real de tu imagen */}
                <img src={logo} alt="Logo de la startup" className="object-contain w-full h-full" />
            </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto"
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
        <div className="text-3xl md:text-4xl font-bold text-[#1E6FFF]">
          {lema}
          <span className="animate-pulse">|</span>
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
          <h3 className="text-4xl font-bold text-[#003A8C] mb-4">Misión</h3>
          <p className="text-gray-700 leading-relaxed mb-4 text-2xl">
            “Impulsar la productividad agrícola mediante inteligencia artificial, 
            ofreciendo soluciones inteligentes accesibles para
            agricultores de todo tamaño.”
          </p>
{/*
          <ul className="list-disc ml-5 text-gray-600 space-y-2">
            <li><strong>Tecnología inclusiva:</strong> herramientas simples adaptadas al contexto rural boliviano.</li>
            <li><strong>Optimización agrícola:</strong> decisiones informadas sobre riego, clima, plagas y rendimiento.</li>
            <li><strong>Impacto social:</strong> mejorar la calidad de vida y estabilidad económica del agricultor.</li>
          </ul>
          */}
        </motion.div>

        {/* Visión */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={cardClasses}
        >
          <h3 className="text-4xl font-bold text-[#003A8C] mb-4">Visión</h3>
          <p className="text-gray-700 leading-relaxed mb-4 text-2xl">
            “Convertirnos en la plataforma agrícola inteligente líder en
            Latinoamérica, integrando conocimiento, innovación y sostenibilidad.”
          </p>
{/*
          <ul className="list-disc ml-5 text-gray-600 space-y-2">
            <li>Liderazgo continental en agricultura impulsada por IA.</li>
            <li>Ecosistema integral: sensores, datos, predicciones y microcréditos.</li>
            <li>Modelo escalable para Bolivia, Perú, Colombia, México y más.</li>
            <li>Sostenibilidad económica y ambiental.</li>
            <li>Centro educativo con microcursos agrícolas tecnológicos.</li>
          </ul>*/}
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
          <h3 className="text-2xl font-bold text-[#003A8C] mb-4">Principios</h3>

          <ul className="list-disc ml-5 text-gray-700 space-y-2">
            <li>Accesibilidad tecnológica para zonas de baja conectividad.</li>
            <li>Diseño centrado en el agricultor.</li>
            <li>Transparencia y confiabilidad de datos.</li>
            <li>Impacto social real sobre comunidades rurales.</li>
            <li>Innovación continua y mejora permanente.</li>
          </ul>
        </motion.div>

        {/* Valores */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={cardClasses}
        >
          <h3 className="text-2xl font-bold text-[#003A8C] mb-4">Valores</h3>

          <ul className="list-disc ml-5 text-gray-700 space-y-2">
            <li>Simplicidad para que lo complejo se vuelva fácil.</li>
            <li>Empatía con el contexto del agricultor real.</li>
            <li>Eficiencia en decisiones rápidas y precisas.</li>
            <li>Sostenibilidad ambiental y económica.</li>
            <li>Cercanía mediante soporte humano y educativo.</li>
            <li>Transparencia en el origen de datos y predicciones.</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default Identity;
