import { useState } from 'react';
import logo from "../assets/logo.png"

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-green-lightest shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-40 h-10 flex items-center justify-center">
                <img src={logo} alt="AgroMind Logo" className='w-40' />
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#servicios" 
              className="text-text-dark hover:text-accent transition-colors duration-300 font-medium hover:scale-105"
            >
              Servicios
            </a>
            <a 
              href="#impacto" 
              className="text-text-dark hover:text-accent transition-colors duration-300 font-medium hover:scale-105"
            >
              Impacto
            </a>
            <a 
              href="#contacto" 
              className="text-text-dark hover:text-accent transition-colors duration-300 font-medium hover:scale-105"
            >
              Contacto
            </a>
            <button className="bg-accent text-white px-6 py-2.5 rounded-full hover:bg-secondary transition-colors duration-300 font-medium shadow-md hover:shadow-lg">
              Comenzar ahora
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-text-dark hover:text-accent transition-colors"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-fadeIn">
            <div className="flex flex-col space-y-3 pt-4 border-t border-light-gray">
              <a 
                href="#servicios" 
                className="text-text-dark hover:text-accent transition-colors duration-300 font-medium py-2 px-4 hover:bg-green-lightest rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Servicios
              </a>
              <a 
                href="#impacto" 
                className="text-text-dark hover:text-accent transition-colors duration-300 font-medium py-2 px-4 hover:bg-green-lightest rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Impacto
              </a>
              <a 
                href="#contacto" 
                className="text-text-dark hover:text-accent transition-colors duration-300 font-medium py-2 px-4 hover:bg-green-lightest rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </a>
              <button 
                className="bg-accent text-white px-6 py-3 rounded-full hover:bg-secondary transition-colors duration-300 font-medium w-full shadow-md mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Comenzar ahora
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;