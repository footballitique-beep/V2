import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { AxisResults } from "../Quiz";
import { shareOnX } from "../../lib/shareUtils";
import { downloadCanvasAsImage } from "../../lib/canvasRenderer";

interface LandingPageProps {
  results?: AxisResults;
  onNavigateToAbout?: () => void;
  onNavigateToHome?: () => void;
}

const AXIS_INFO = [
  {
    axisType: 1,
    title: "Style de jeu",
    leftLabel: "Joga bonito",
    rightLabel: "Pragmatique",
    leftColor: "#FFE436",
    rightColor: "#1800ad",
    leftAvatar: "/images/9.png",
    rightAvatar: "/images/5.png",
  },
  {
    axisType: 2,
    title: "Ethique du football",
    leftLabel: "Football engagé",
    rightLabel: "Football business",
    leftColor: "#0056F6",
    rightColor: "#c20000",
    leftAvatar: "/images/8.png",
    rightAvatar: "/images/6.png",
  },
  {
    axisType: 3,
    title: "Supportérisme",
    leftLabel: "L'Ultra",
    rightLabel: "Le Consommateur",
    leftColor: "#ff751f",
    rightColor: "#dbbdab",
    leftAvatar: "/images/1.png",
    rightAvatar: "/images/1000006385.png",
  },
  {
    axisType: 4,
    title: "Modernité",
    leftLabel: "L'Ancien",
    rightLabel: "La New Gen",
    leftColor: "#00bf63",
    rightColor: "#f9d538",
    leftAvatar: "/images/10.png",
    rightAvatar: "/images/7.png",
  },
  {
    axisType: 5,
    title: "Régulation du football",
    leftLabel: "Contrôle",
    rightLabel: "Liberté",
    leftColor: "#e2a9f1",
    rightColor: "#7ed957",
    leftAvatar: "/images/4.png",
    rightAvatar: "/images/3.png",
  },
];

export const LandingPage = ({ results, onNavigateToAbout, onNavigateToHome }: LandingPageProps): JSX.Element => {
  const [downloadButtonText, setDownloadButtonText] = useState("Téléchargez vos résultats");

  const handleShareOnX = () => {
    if (!results) return;
    shareOnX(results);
  };

  const handleDownloadImage = async () => {
    if (!results) return;

    setDownloadButtonText("Téléchargement...");
    const success = await downloadCanvasAsImage(results);

    if (success) {
      setDownloadButtonText("Téléchargé !");
      setTimeout(() => setDownloadButtonText("Téléchargez vos résultats"), 2000);
    } else {
      setDownloadButtonText("Erreur");
      setTimeout(() => setDownloadButtonText("Téléchargez vos résultats"), 2000);
    }
  };

  const calculatePercentages = (axis: typeof AXIS_INFO[0]) => {
    if (!results) {
      return {
        leftPercent: 55,
        rightPercent: 35,
        neutralPercent: 15
      };
    }

    const axisResult = results[axis.axisType];
    const total = axisResult.left + axisResult.right + axisResult.neutral;

    if (total === 0) {
      return {
        leftPercent: 0,
        rightPercent: 0,
        neutralPercent: 100
      };
    }

    const leftPercent = Math.round((axisResult.left / total) * 100);
    const rightPercent = Math.round((axisResult.right / total) * 100);
    const neutralPercent = Math.round((axisResult.neutral / total) * 100);

    return {
      leftPercent,
      rightPercent,
      neutralPercent
    };
  };
  return (
    <div className="bg-white overflow-hidden w-full min-h-screen flex flex-col">
      <header className="w-full bg-[#ff0000] relative py-1.5 px-4 flex-shrink-0">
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

      <div className="flex-1 flex flex-col py-4">
        <section className="flex flex-col w-full max-w-7xl mx-auto px-4 md:px-6 flex-1 items-center justify-center">
          <div className="flex flex-col items-start gap-2 md:gap-3 w-full">
            <h1 className="w-full [font-family:'Inter',Helvetica] font-bold text-black text-base md:text-lg lg:text-xl text-center tracking-[-1.28px] leading-tight">
              Voici vos résultats.
            </h1>

            <p className="w-full font-normal text-[#000000bf] text-[9px] md:text-[10px] lg:text-xs leading-tight text-center [font-family:'Inter',Helvetica] tracking-[0]">
              Votre profil prend forme à travers cinq axes. Si vous voulez en savoir + sur les axes,{" "}
              <a
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToAbout?.();
                }}
                className="underline cursor-pointer"
              >
                consultez notre page « À propos »
              </a>
              .
            </p>
          </div>
        </section>

        <main className="px-2 md:px-4 w-full md:max-w-4xl mx-auto flex-1 flex flex-col justify-center">
        <Card className="w-full border-2 border-solid border-black bg-white shadow-lg">
          <div className="h-8 md:h-9 bg-[#ff0000] border-b-2 border-solid border-black flex items-center justify-between px-3 md:px-4">
            <div className="flex items-center justify-center [font-family:'Inter',Helvetica] font-extrabold text-white text-sm md:text-base lg:text-lg tracking-[0] leading-tight cursor-pointer" onClick={onNavigateToHome}>
              Footballitique
            </div>
            <div className="hidden md:flex items-center justify-center [font-family:'Inter',Helvetica] font-extrabold text-white text-[10px] md:text-xs lg:text-sm tracking-[0] leading-tight">
              Footballitique.fr
            </div>
          </div>

          <CardContent className="p-0">
            {AXIS_INFO.map((axis, index) => {
              const percentages = calculatePercentages(axis);
              return (
                <div
                  key={index}
                  className="relative border-b-2 last:border-b-0 border-black"
                >
                  <div className="flex flex-col gap-1 md:gap-1.5 bg-[#eeeeee] p-2 sm:p-2.5 md:p-2.5 lg:p-2.5">
                    <h3 className="[font-family:'Inter',Helvetica] font-extrabold text-black text-sm sm:text-base md:text-lg lg:text-base text-center leading-tight">
                      {axis.title}
                    </h3>

                    <div className="relative">
                      <div className="flex items-center">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-9 lg:h-9 rounded-full flex-shrink-0 relative z-10 border-2 md:border-2 border-white shadow-lg overflow-hidden">
                          <img
                            className="w-full h-full"
                            style={{ objectFit: 'cover', objectPosition: 'center', transform: 'scale(1.28)' }}
                            alt="Avatar gauche"
                            src={axis.leftAvatar}
                          />
                        </div>

                        <div className="flex-1 -mx-3 sm:-mx-4 md:-mx-4 lg:-mx-3">
                          <div className="relative w-full h-6 sm:h-7 md:h-8 lg:h-7 flex overflow-hidden">
                            <div
                              className="h-full flex items-center justify-end px-1 sm:px-2"
                              style={{
                                width: `${percentages.leftPercent}%`,
                                minWidth: percentages.leftPercent > 0 ? '40px' : '0',
                                backgroundColor: axis.leftColor
                              }}
                            >
                              {percentages.leftPercent >= 20 && (
                                <span className="[font-family:'Inter',Helvetica] font-normal text-white text-[8px] sm:text-[9px] md:text-[10px] lg:text-[9px] whitespace-nowrap">
                                  {percentages.leftPercent}%
                                </span>
                              )}
                            </div>
                            {percentages.neutralPercent > 0 && (
                              <div
                                className="h-full bg-white flex items-center justify-center px-1 sm:px-2"
                                style={{ width: `${percentages.neutralPercent}%`, minWidth: percentages.neutralPercent > 0 ? '40px' : '0' }}
                              >
                                {percentages.neutralPercent >= 20 && (
                                  <span className="[font-family:'Inter',Helvetica] font-normal text-black text-[8px] sm:text-[9px] md:text-[10px] lg:text-[9px] whitespace-nowrap">
                                    {percentages.neutralPercent}%
                                  </span>
                                )}
                              </div>
                            )}
                            <div
                              className="h-full flex items-center justify-start px-1 sm:px-2"
                              style={{
                                width: `${percentages.rightPercent}%`,
                                minWidth: percentages.rightPercent > 0 ? '40px' : '0',
                                backgroundColor: axis.rightColor
                              }}
                            >
                              {percentages.rightPercent >= 20 && (
                                <span className="[font-family:'Inter',Helvetica] font-normal text-white text-[8px] sm:text-[9px] md:text-[10px] lg:text-[9px] whitespace-nowrap">
                                  {percentages.rightPercent}%
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-9 lg:h-9 rounded-full flex-shrink-0 relative z-10 border-2 md:border-2 border-white shadow-lg overflow-hidden">
                          <img
                            className="w-full h-full"
                            style={{ objectFit: 'cover', objectPosition: 'center', transform: 'scale(1.28)' }}
                            alt="Avatar droit"
                            src={axis.rightAvatar}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 sm:gap-4">
                      <div className="flex-1 text-left">
                        <p className="[font-family:'Inter',Helvetica] font-medium italic text-black text-[9px] sm:text-[10px] md:text-xs lg:text-[10px] leading-tight">
                          {axis.leftLabel}
                        </p>
                      </div>
                      <div className="flex-1 text-right">
                        <p className="[font-family:'Inter',Helvetica] font-medium italic text-black text-[9px] sm:text-[10px] md:text-xs lg:text-[10px] leading-tight">
                          {axis.rightLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 md:gap-1 mt-2 md:mt-3">
            <Button
              onClick={handleDownloadImage}
              className="w-full sm:w-auto h-auto px-2 md:px-2.5 py-1 md:py-1 bg-black rounded-lg shadow-button-shadow"
            >
              <span className="[font-family:'Inter',Helvetica] font-medium text-white text-[9px] md:text-[10px] lg:text-xs tracking-[0] leading-tight">
                {downloadButtonText}
              </span>
            </Button>

            <Button
              onClick={handleShareOnX}
              className="w-full sm:w-auto h-auto px-2 md:px-2.5 py-1 md:py-1 bg-black rounded-lg shadow-button-shadow"
            >
              <span className="[font-family:'Inter',Helvetica] font-medium text-white text-[9px] md:text-[10px] lg:text-xs tracking-[0] leading-tight">
                Partager sur X
              </span>
            </Button>
          </div>
        </main>
      </div>

      <section className="w-full py-4 flex justify-center bg-[#ff0000] flex-shrink-0">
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
