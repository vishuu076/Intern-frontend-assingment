import React from 'react';
import Gallery from './components/Gallery';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm py-6 mb-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center text-blue-600">Photo Gallery</h1>
          <p className="text-center text-gray-500 mt-2">Frontend Internship Assignment</p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 pb-12">
        <Gallery />
      </main>
      
      <footer className="py-6 text-center text-gray-400 text-sm border-t border-gray-200 mt-auto">
        &copy; {new Date().getFullYear()} Photo Gallery App
      </footer>
    </div>
  );
}

export default App;
