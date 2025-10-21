import { useState } from "react";
import { Card } from "../page/Card";
import { cardData } from "./cardData";

export function Home() {
  return (
    <>
      <h1 className="text-center mt-10 text-white text-3xl">
        Bienvenue sur le tableau de bord des cartes
      </h1>

      <div className="flex md:flex-row flex-wrap gap-6 justify-center mt-10">
        {cardData.map((card, index) => {
          const [loaded, setLoaded] = useState(false);

          return (
            <div
              key={card.id}
              className={`opacity-0 ${loaded ? "animate-fadeIn" : ""}`}
              style={{
                animationDelay: `${index * 200}ms`,
                animationFillMode: "forwards",
              }}
            >
              <Card
                id={card.id}
                title={card.title}
                description={card.description}
                image={card.image}
                onLoad={() => setLoaded(true)}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
