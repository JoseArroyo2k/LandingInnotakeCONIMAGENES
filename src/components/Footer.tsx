import logo from '../assets/unnamed-Photoroom.png';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="InnoTake Logo" className="h-10 w-auto brightness-0 invert" />
            <div>
              <h3 className="text-2xl font-bold font-poppins text-white">InnoTake</h3>
              <p className="text-slate-400 text-xs tracking-wider">TECH SOLUTIONS</p>
            </div>
          </div>
          
          <div className="flex gap-8 text-slate-400 text-sm font-medium">
            <a href="#servicios" className="hover:text-blue-400 transition-colors">Servicios</a>
            <a href="#proceso" className="hover:text-blue-400 transition-colors">Proceso</a>
            <a href="#contacto" className="hover:text-blue-400 transition-colors">Contacto</a>
          </div>

          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} InnoTake. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}