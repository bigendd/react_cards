import { useParams } from "react-router-dom";
import { cardData } from "../ui/cardData";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

export function CardDetails() {
  const { id } = useParams<{ id: string }>();
  const card = cardData.find((c) => c.id === Number(id));
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    // Vérifie si l'image est déjà chargée (back navigation)
    if (imgRef.current?.complete) {
      setImageLoaded(true);
    }
  }, [card]);

  if (!card) {
    return <div className="text-center text-white mt-10">Carte introuvable</div>;
  }

  return (
    <>
      {!imageLoaded && (
        <div className="flex items-center justify-center min-h-[600px]">
          <span className="loading loading-spinner loading-xl"></span>
        </div>
      )}

      <div className={` bg-gray-900 p-5 ${!imageLoaded ? "hidden" : ""}`}
      >
        
        <Link
          to="/"
          className="m-5 inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800"
        >
          Back to Home
          <svg className="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M7.707 14.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L4.414 8H17a1 1 0 110 2H4.414"
              clipRule="evenodd"
            />
          </svg>
        </Link>

        <div
          className={`max-w-3xl mx-auto mt-10 p-5 bg-gray-800 rounded-lg text-white ${
            imageLoaded ? "animate-fadeIn" : "opacity-0"
          }`}
        >
          <h1 className="text-3xl font-bold mb-5">{card.title}</h1>
          <img
            ref={imgRef}
            className="w-full h-96 object-cover rounded-lg mb-5"
            src={card.image}
            alt={card.title}
            onLoad={() => setImageLoaded(true)}
          />
          <p className="text-lg">{card.description}</p>
        </div>
      </div>
    </>
  );
}
