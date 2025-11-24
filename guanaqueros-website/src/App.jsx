import React, { useState, useEffect } from 'react';
import { Search, MapPin, Coffee, Home, Camera, ChevronRight, Star, Menu, X, Instagram, Facebook, Phone } from 'lucide-react';
import { db } from './firebase'; // Importar la configuración de Firebase
import { collection, getDocs } from 'firebase/firestore'; // Importar funciones de Firestore
import AdminForm from './AdminForm'; // Importar el componente del formulario de administrador

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [listings, setListings] = useState([]); // Estado para almacenar los datos de Firebase

  // useEffect para cargar los datos de Firebase al montar el componente
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "listings")); // 'listings' es el nombre de tu colección en Firestore
        const listingsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setListings(listingsData);
      } catch (error) {
        console.error("Error al obtener los datos de Firebase:", error);
      }
    };

    fetchListings();
  }, []); // El array vacío asegura que se ejecute solo una vez

  const categories = [
    { id: 'all', name: 'Todos', icon: null },
    { id: 'eat', name: 'Gastronomía', icon: <Coffee size={18} /> },
    { id: 'stay', name: 'Alojamientos', icon: <Home size={18} /> },
    { id: 'do', name: 'Panoramas', icon: <Camera size={18} /> },
  ];

  const filteredListings = activeCategory === 'Todos'
    ? listings
    : listings.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">

      {/* Navbar Transparente/Sticky */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-sky-900">Guanaqueros<span className="text-sky-500">Net</span></span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-slate-600 hover:text-sky-600 font-medium transition">Inicio</a>
              <a href="#" className="text-slate-600 hover:text-sky-600 font-medium transition">Directorio</a>
              <a href="#" className="text-slate-600 hover:text-sky-600 font-medium transition">Eventos</a>
              <a href="#" className="text-slate-600 hover:text-sky-600 font-medium transition">Noticias</a>
            </div>

             {/* Mobile Menu Button */}
             <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 hover:text-sky-600">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-sky-600 hover:bg-slate-50">Inicio</a>
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-sky-600 hover:bg-slate-50">Directorio</a>
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-sky-600 hover:bg-slate-50">Eventos</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative pt-16 pb-12 sm:pt-24 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-20"
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Playa Guanaqueros Fondo"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/0 to-slate-50"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Descubre la magia de <br/>
            <span className="text-sky-600">Guanaqueros</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Tu guía digital definitiva. Gastronomía, alojamientos y los secretos mejor guardados de nuestra bahía.
          </p>

          {/* Search Bar Visual */}
          <div className="mt-10 max-w-xl mx-auto bg-white p-2 rounded-full shadow-xl border border-slate-200 flex items-center">
            <MapPin className="ml-4 text-slate-400" size={24} />
            <input
              type="text"
              placeholder="¿Qué estás buscando? Ej: Empanadas, Cabaña..."
              className="flex-1 p-3 outline-none text-slate-700 placeholder-slate-400 bg-transparent"
            />
            <button className="bg-sky-600 hover:bg-sky-700 text-white p-3 rounded-full transition shadow-md">
              <Search size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Categories / Filter Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeCategory === cat.name
                  ? 'bg-sky-600 text-white border-sky-600 shadow-md transform scale-105'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:bg-sky-50'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Listings Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredListings.map((item) => (
            <div key={item.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-bold text-slate-800 px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.category}
                </div>
                <div className="absolute top-4 right-4 bg-sky-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Star size={12} fill="currentColor" /> {item.rating}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium text-sky-600 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                        {item.tag}
                    </span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-sky-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-slate-600 text-sm mb-4 flex-1">
                  {item.description}
                </p>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin size={14} /> Guanaqueros Centro
                  </div>
                  <button className="text-sky-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Ver Detalles <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-sky-900 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">¿Tienes un negocio en Guanaqueros?</h2>
          <p className="text-sky-100 mb-8 text-lg">
            Únete a GuanaquerosNet y llega a miles de turistas que buscan lo que tú ofreces.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="bg-white text-sky-900 px-8 py-3 rounded-full font-bold hover:bg-sky-50 transition shadow-lg">
              Registrar mi Negocio
            </button>
            <button className="border-2 border-sky-400 text-sky-100 px-8 py-3 rounded-full font-bold hover:bg-sky-800 transition">
              Saber más
            </button>
          </div>
        </div>
      </div>

      {/* Admin Section */}
      <AdminForm />

      {/* Footer Simple */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
                <span className="text-2xl font-bold text-white tracking-tight block mb-4">Guanaqueros<span className="text-sky-500">Net</span></span>
                <p className="text-sm max-w-xs">
                    El portal digital oficial de turismo y servicios de Guanaqueros. Conectando visitantes con lo mejor de nuestra tierra.
                </p>
            </div>
            <div>
                <h4 className="text-white font-semibold mb-4">Explora</h4>
                <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-white">Dónde Comer</a></li>
                    <li><a href="#" className="hover:text-white">Dónde Dormir</a></li>
                    <li><a href="#" className="hover:text-white">Actividades</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-semibold mb-4">Contacto</h4>
                 <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2"><Instagram size={16}/> @guanaquerosnet</li>
                    <li className="flex items-center gap-2"><Facebook size={16}/> Guanaqueros Net</li>
                    <li className="flex items-center gap-2"><Phone size={16}/> +56 9 XXXX XXXX</li>
                </ul>
            </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 text-center text-xs border-t border-slate-800 pt-8">
            &copy; 2024 GuanaquerosNet SPA. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
};

export default App;