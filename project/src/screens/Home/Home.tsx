import React from "react";
import { Button } from "../../components/ui/button";

interface HomeProps {
  onStart: (mode: 'normal' | 'rapid') => void;
  onNavigateToAbout?: () => void;
}

export const Home = ({ onStart, onNavigateToAbout }: HomeProps): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-h-screen flex flex-col">
      <header className="w-full bg-[#ff0000] relative py-1.5 px-4">
        <div className="w-full flex items-center justify-center relative">
          <div className="flex items-center gap-2 md:gap-3">
            <img
              src="/images/Sans_titre_(10).png"
              alt="Logo Footballitique"
              className="w-[44px] h-[44px] object-contain"
            />
            <h1 className="[font-family:'Inter',Helvetica] font-bold text-white text-2xl [text-shadow:2px_2px_4px_rgba(0,0,0,0.3)] tracking-wide whitespace-nowrap">
              Footballitique
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-4 max-w-4xl mx-auto w-full">
        <img
          src="/images/Sans_titre_(10).png"
          alt="Logo Footballitique"
          className="w-40 h-40 md:w-48 md:h-48 object-contain mb-2"
        />

        <h1 className="[font-family:'Inter',Helvetica] font-bold text-black text-2xl md:text-3xl lg:text-4xl text-center mb-3">
          Bienvenue sur Footballitique !
        </h1>

        <p className="[font-family:'Inter',Helvetica] font-normal text-[#000000bf] text-sm md:text-base text-center mb-3 max-w-3xl leading-relaxed">
          Inspiré de <a href="https://politiscales.fr/" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">PolitiScales</a> et <a href="https://8values.github.io/" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">8values</a>, Footballitique est un quizz qui vous permet de découvrir votre vision du football à travers cinq axes. Pour en savoir plus sur le projet, <a onClick={onNavigateToAbout} className="underline cursor-pointer text-[#ff0000] hover:text-[#cc0000]">cliquez ici</a>.
        </p>

        <p className="[font-family:'Inter',Helvetica] font-normal text-[#000000bf] text-sm md:text-base text-center mb-6 max-w-3xl leading-relaxed">
          Lors du quizz, une affirmation vous sera proposée à laquelle vous donnerez votre avis de « Tout à fait d'accord » à « Pas du tout d'accord ». Pour un résultat plus précis, privilégiez le Mode Normal.
        </p>

        <div className="w-full max-w-md space-y-4">
          <Button
            onClick={() => onStart('normal')}
            className="w-full h-auto py-5 md:py-6 rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98] bg-[#ff0000]"
          >
            <div className="flex flex-col items-center">
              <span className="[font-family:'Inter',Helvetica] font-bold text-white text-lg md:text-xl lg:text-2xl">
                Mode Normal
              </span>
              <span className="[font-family:'Inter',Helvetica] font-normal text-white text-sm md:text-base mt-1">
                90 questions - 10 à 15 minutes
              </span>
            </div>
          </Button>

          <Button
            onClick={() => onStart('rapid')}
            className="w-full h-auto py-5 md:py-6 rounded-lg transition-all hover:scale-[1.02] active:scale-[0.98] bg-[#0052cc]"
          >
            <div className="flex flex-col items-center">
              <span className="[font-family:'Inter',Helvetica] font-bold text-white text-lg md:text-xl lg:text-2xl">
                Mode Rapide
              </span>
              <span className="[font-family:'Inter',Helvetica] font-normal text-white text-sm md:text-base mt-1">
                45 questions - 5 à 8 minutes
              </span>
            </div>
          </Button>
        </div>
      </main>

      <footer className="w-full py-4 bg-[#ff0000] text-center">
        <p className="[font-family:'Inter',Helvetica] font-normal text-white text-xs md:text-sm">
          Ce concept est inspiré et adapté de <a href="https://8values.github.io/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80">8values</a> et <a href="https://politiscales.fr/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80">Politiscales</a>. Fait par Nathan, Ewen & Nicolas.
        </p>
        <p className="[font-family:'Inter',Helvetica] font-normal text-white text-xs md:text-sm mt-1">
          Notre compte X : @Footballitique | footballitique@gmail.com
        </p>
      </footer>
    </div>
  );
};
