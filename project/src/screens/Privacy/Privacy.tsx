import React from "react";
import { Button } from "../../components/ui/button";

interface PrivacyProps {
  onNavigateToHome?: () => void;
  onNavigateBack?: () => void;
}

export const Privacy = ({ onNavigateToHome, onNavigateBack }: PrivacyProps): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full min-h-screen flex flex-col">
      <header className="w-full bg-[#ff0000] relative py-1.5 px-4">
        <div className="w-full flex items-center justify-center relative">
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer" onClick={onNavigateToHome}>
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

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-2xl md:text-3xl text-center mb-8">
          Politique de traitement des données
        </h2>

        <div className="flex flex-col gap-6">
          <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm md:text-base leading-relaxed">
            Le projet suit un principe de minimisation des données : nous ne collectons que (i) un identifiant anonymisé (distinct de toute adresse IP) et (ii) les réponses au questionnaire.
          </p>

          <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm md:text-base leading-relaxed">
            Nous ne collectons aucune information permettant de vous identifier : pas de nom, pas d'e-mail, et les adresses IP ne sont pas traitées ni conservées.
          </p>

          <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm md:text-base leading-relaxed">
            Enfin, toutes les données sont anonymisées puis analysées exclusivement sous forme agrégée.
          </p>
        </div>

        <div className="flex justify-center mt-8">
          <Button
            onClick={onNavigateBack || onNavigateToHome}
            className="h-auto px-6 py-3 bg-[#ff0000] hover:bg-[#cc0000] rounded-lg"
          >
            <span className="[font-family:'Inter',Helvetica] font-medium text-white text-base tracking-[0] leading-tight">
              Retour
            </span>
          </Button>
        </div>
      </main>

      <section className="w-full py-4 flex justify-center bg-[#ff0000]">
        <div className="flex flex-col items-center justify-center w-full text-center px-4">
          <p className="[font-family:'Inter',Helvetica] font-normal text-white text-xs md:text-sm">
            Ce concept est inspiré et adapté de <a href="https://8values.github.io/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80">8values</a> et <a href="https://politiscales.fr/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80">Politiscales</a>. Fait par Nathan, Ewen & Nicolas.
          </p>
          <p className="[font-family:'Inter',Helvetica] font-normal text-white text-xs md:text-sm mt-1">
            Notre compte X : @Footballitique | footballitique@gmail.com
          </p>
        </div>
      </section>
    </div>
  );
};
