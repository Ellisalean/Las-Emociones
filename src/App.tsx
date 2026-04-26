/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: "DE LA EMOCIÓN A LA CONVICCIÓN",
    subtitle: "El legado del Rey Saúl y el diseño de nuestras emociones.",
    author: "Por Eliseo Ortega",
    layout: "centered",
    header: "Liderazgo y Carácter Cristiano",
    imageUrl: "https://gaceta.cch.unam.mx/sites/default/files/styles/imagen_articulos_1920x1080/public/2021-09/get-in-touch-with-emotions.png?h=95862f14&itok=k-0STl_X"
  },
  {
    id: 2,
    title: "El Perfil de Saúl (La Emoción Reactiva)",
    header: "El Rey que dependía del entorno.",
    layout: "text-left-image-right",
    content: [
      "Carisma sin carácter: Saúl tenía la apariencia, pero no la raíz.",
      "Éxtasis temporal: Profetizó por influencia grupal, no por cambio interno (1 Sam 10:11).",
      "Miedo al hombre: Su desobediencia nació de 'temer al pueblo' (1 Sam 15:24)."
    ],
    imageUrl: "https://www.thelemontreeeducation.com/wp-content/uploads/2024/05/1-963x563.jpg"
  },
  {
    id: 3,
    title: "¿Cómo procesas tu entorno?",
    header: "Analogía del Termómetro vs. Termostato",
    layout: "image-left-text-right",
    content: [
      "El Termómetro: Solo registra la temperatura. Es esclavo de las circunstancias (Saúl).",
      "El Termostato: Establece la temperatura. Actúa bajo una configuración interna (Cristo).",
      "Cita: 'No permitas que tus emociones te gobiernen, edúcalas con la Verdad.'"
    ],
    imageUrl: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "La Anatomía de la Convicción",
    header: "Claves para el modelado correcto.",
    layout: "text-left-image-right",
    content: [
      "Metanoia: Cambio de mentalidad, no solo de sentimiento (Rom 12:2).",
      "Obediencia Radical: Hacer lo correcto incluso cuando 'no se siente bien'.",
      "Cita de autor: 'Las emociones son excelentes siervos, pero pésimos amos.' — C.S. Lewis."
    ],
    imageUrl: "https://www.tabascohoy.com/wp-content/uploads/2025/07/image-1-1-1024x682.png"
  },
  {
    id: 5,
    title: "El Cambio: De lo Externo a lo Interno",
    header: "Permitiendo la transformación real.",
    layout: "image-left-text-right",
    content: [
      "Identifica la brecha: ¿Dónde estás obedeciendo 'a medias' como Saúl?",
      "Respaldo Bíblico: 'El obedecer es mejor que los sacrificios' (1 Sam 15:22).",
      "Clave de cambio: Nutre tu convicción en el secreto, no solo en la multitud."
    ],
    imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Llamado a la Acción",
    header: "Conclusión y Desafío.",
    layout: "centered",
    content: [
      "Pregunta de reflexión: ¿Eres un termómetro o un termostato de la gloria de Dios?",
      "Desafío semanal: Toma una decisión de obediencia que contradiga un miedo o una emoción negativa.",
      "Oración final: 'Señor, fija mi configuración en Tu voluntad.'"
    ],
    imageUrl: "https://centresukha.com/wp-content/uploads/2023/06/copia-espacio-cerebro-papel-bombilla-scaled.jpg"
  }
];

export default function App() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[index];

  return (
    <div id="slideshow-container" className="h-screen w-full bg-white text-slate-900 flex flex-col font-sans">
      <header id="slide-header" className="p-6 bg-blue-600 text-white flex justify-between items-center">
        <h1 className="text-xl font-medium tracking-tight">{slide.header}</h1>
        <div id="slide-counter" className="text-sm text-blue-100">
          {index + 1} / {slides.length}
        </div>
      </header>

      <div id="slide-viewport" className="flex-grow flex items-center justify-center p-8 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className={`w-full max-w-5xl flex gap-12 ${slide.layout === 'centered' ? 'items-center justify-center text-center' : 'items-center'}`}
          >
            {slide.layout === 'text-left-image-right' && (
              <>
                <div id="slide-content-left" className="flex-1 space-y-4">
                  <h2 className="text-4xl font-bold mb-6 text-slate-950">{slide.title}</h2>
                  <ul className="space-y-3 text-lg text-slate-700">
                    {slide.content?.map((c, i) => <li key={i}>• {c}</li>)}
                  </ul>
                </div>
                <div id="slide-image-right" className="flex-1 h-64 rounded-xl overflow-hidden shadow-lg">
                  <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover" />
                </div>
              </>
            )}
            
            {slide.layout === 'image-left-text-right' && (
              <>
                <div id="slide-image-left" className="flex-1 h-64 rounded-xl overflow-hidden shadow-lg">
                  <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover" />
                </div>
                <div id="slide-content-right" className="flex-1 space-y-4">
                  <h2 className="text-4xl font-bold mb-6 text-slate-950">{slide.title}</h2>
                  <ul className="space-y-3 text-lg text-slate-700">
                    {slide.content?.map((c, i) => <li key={i}>• {c}</li>)}
                  </ul>
                </div>
              </>
            )}

            {slide.layout === 'centered' && (
              <div id="slide-content-center" className="space-y-6 max-w-2xl">
                <h2 className="text-5xl font-bold text-slate-950">{slide.title}</h2>
                {slide.subtitle && <p className="text-xl text-slate-600">{slide.subtitle}</p>}
                {slide.author && <p className="text-lg text-slate-500">{slide.author}</p>}
                {slide.content && (
                  <ul className="space-y-3 text-lg text-slate-700">
                    {slide.content?.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <footer id="slide-footer" className="p-6 bg-blue-600 text-white flex justify-between">
        <button id="btn-prev" onClick={prevSlide} className="p-2 bg-blue-500 rounded-full hover:bg-blue-400">
          <ChevronLeft />
        </button>
        <button id="btn-next" onClick={nextSlide} className="p-2 bg-white text-blue-600 rounded-full hover:bg-blue-50">
          <ChevronRight />
        </button>
      </footer>
    </div>
  );
}

