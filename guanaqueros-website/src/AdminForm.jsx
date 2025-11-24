import React, { useState } from 'react';
import { db, storage } from './firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';

const AdminForm = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description || !imageFile) {
      setMessage('Por favor, completa todos los campos.');
      setIsError(true);
      return;
    }
    setIsLoading(true);
    setIsError(false);
    setMessage('Subiendo datos, por favor espera...');

    try {
      const imageRef = ref(storage, `listings/${Date.now()}_${imageFile.name}`);
      await uploadBytes(imageRef, imageFile);
      const imageUrl = await getDownloadURL(imageRef);

      await addDoc(collection(db, 'listings'), {
        name,
        description,
        image: imageUrl,
        category: "Gastronomía", // Valor por defecto
        rating: 0,
        reviews: 0,
        tag: "Nuevo"
      });

      setMessage('¡Local añadido con éxito!');
      setName('');
      setDescription('');
      setImageFile(null);
      e.target.reset();

    } catch (error) {
      console.error("Error al añadir el local:", error);
      setMessage(`Error al subir el local: ${error.message}`);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-100 py-12">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
            Panel de Administrador
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
            <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                Nombre del Local
            </label>
            <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 transition"
                placeholder="Ej: El Pequeño Guanaqueros"
                disabled={isLoading}
            />
            </div>
            <div>
            <label htmlFor="description" className="block text-sm font-semibold text-slate-700 mb-2">
                Descripción
            </label>
            <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows="4"
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 transition"
                placeholder="Ej: Las mejores empanadas de mariscos..."
                disabled={isLoading}
            />
            </div>
            <div>
            <label htmlFor="image" className="block text-sm font-semibold text-slate-700 mb-2">
                Foto del Local
            </label>
            <input
                id="image"
                type="file"
                onChange={handleImageChange}
                required
                accept="image/*"
                className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100"
                disabled={isLoading}
            />
            </div>
            <button
            type="submit"
            className="w-full bg-sky-600 text-white p-4 rounded-lg font-bold text-lg hover:bg-sky-700 transition disabled:bg-sky-300 disabled:cursor-not-allowed"
            disabled={isLoading}
            >
            {isLoading ? 'Guardando...' : 'Guardar Local'}
            </button>
        </form>
        {message && (
            <p className={`mt-6 text-center font-medium ${isError ? 'text-red-600' : 'text-green-600'}`}>
            {message}
            </p>
        )}
        </div>
    </div>
  );
};

export default AdminForm;
