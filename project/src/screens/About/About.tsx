import React from "react";
import { Button } from "../../components/ui/button";

interface AboutProps {
  onNavigateToHome?: () => void;
  onNavigateToPrivacy?: () => void;
  backLabel?: string;
}

const AXIS_INFO = [
  {
    axisType: 1,
    title: "Style de jeu",
    leftLabel: "Joga bonito",
    rightLabel: "Pragmatique",
    leftAvatar: "/images/9.png",
    rightAvatar: "/images/5.png",
    leftDescription: "Tu vis pour le beau jeu ! Le spectacle, le panache et la créativité avant tout. Tu valorises l'expression individuelle et le plaisir visuel, quitte à perdre des ballons, voire … le match. Les émotions surpassent la froide efficacité. Le résultat, c'est bien. Te faire rêver, c'est mieux.",
    rightDescription: "Si tu obtiens un score élevé ici, c'est que tu privilégies le pragmatisme dans le jeu. L'efficacité et la solidité collective avant tout. Un dribble raté ? Ça t'exaspère au plus haut point. Il faut contrôler son match : possession, circulation du ballon, bloc compact, pressing bien huilé. Rien de mieux qu'une bonne victoire 1-0 au terme d'un match parfaitement maitrisé."
  },
  {
    axisType: 2,
    title: "Éthique du football",
    leftLabel: "Football engagé",
    rightLabel: "Football business",
    leftAvatar: "/images/8.png",
    rightAvatar: "/images/6.png",
    leftDescription: "Si tu obtiens un score élevé ici, c'est que tu estimes que le football doit jouer son rôle social. Droits humains, inclusion, climat : pour toi, ces principes doivent guider sponsors et compétitions, quitte à renoncer à des revenus ou à des trophées. Quoiqu'on en pense, pour toi, le football est inévitablement politique.",
    rightDescription: "Si tu obtiens un score élevé ici, c'est que pour toi le football est avant tout un business. On arrête de mélanger sport et politique : si un partenariat est légal et rentable, tu signes. La croissance d'abord : naming, tournées internationales, délocalisation des matchs… Le jeu sur le terrain, la rentabilité en dehors. Le football est une industrie à faire tourner, pas une ONG."
  },
  {
    axisType: 3,
    title: "Supportérisme",
    leftLabel: "L'Ultra",
    rightLabel: "Le Consommateur",
    leftAvatar: "/images/1.png",
    rightAvatar: "/images/1000006385.png",
    leftDescription: "Si tu obtiens un score élevé ici, c'est que tu as le profil de L'Ultra. Les déplacements, les tifos, les chants, la fidélité en tout circonstance à ton club : tu ne vis que pour la tribune. Tu détestes les sanctions collectives et les interdictions de déplacement. L'âme de ton club est dans la tribune, qui malgré l'odeur de tabac froid et de 8.6 en canette est un peu ta deuxième maison.",
    rightDescription: "Si tu obtiens un score élevé ici, tu as le profil du Consommateur. Tu préfères regarder un match au chaud sur ton canapé plutôt que dans un stade (sauf si la loge est disponible). Si un match est arrêté à cause d'un fumigène ou d'un chant, ça te dérange. Qu'on te laisse regarder le football en paix ! Aussi, tu ne comprends pas le délire de supporter son équipe locale. On peut supporter n'importe qui à n'importe quel moment. C'est qu'un sport hein."
  },
  {
    axisType: 4,
    title: "Modernité",
    leftLabel: "L'Ancien",
    rightLabel: "La New Gen",
    leftAvatar: "/images/10.png",
    rightAvatar: "/images/7.png",
    leftDescription: "Si tu obtiens un score élevé ici, c'est que tu es un Ancien. Le football, c'était mieux avant ! Tu es attaché à l'identité du football : des horaires classiques, un arbitrage plus humain, des maillots sans sponsor ou encore une Ligue des Champions qu'avec des … champions. Aussi, tu te méfies de la sur-technologisation du football : la data et la VAR ça ne te parle pas.",
    rightDescription: "Si tu obtiens un score élevé ici, c'est que t'es de la nouvelle génération. Le football, il a changé ! Donc … on l'adapte. Pour toi, il faut bousculer les règles et nos habitudes pour améliorer le spectacle et l'accessibilité du football. Des erreurs d'arbitrage ? On met la VAR ! Plus personne ne regarde les matchs ? On les met sur Twitch ! Le changement, c'est maintenant."
  },
  {
    axisType: 5,
    title: "Régulation du football",
    leftLabel: "Contrôle",
    rightLabel: "Liberté",
    leftAvatar: "/images/4.png",
    rightAvatar: "/images/3.png",
    leftDescription: "Si tu obtiens un score élevé ici, c'est que tu es pour la régulation. Pour toi, il faut encadrer le marché : quotas de joueurs, fair-play financier, salary cap, 50+1 et anti-multipropriété. Tu privilégies l'équité sportive, la formation et la soutenabilité du système. La dérive libérale menace l'esprit et les principes du jeu.",
    rightDescription: "Si tu obtiens un score élevé ici, c'est que tu es un partisan du libre-marché. Le football est un marché comme les autres où la circulation sans entraves des personnes et des capitaux doit primer. Tu estimes que contrats flexibles, les investissements étrangers et l'arrêt Bosman tirent le modèle du football vers le haut. Réguler, oui, mais le moins possible."
  }
];

export const About = ({ onNavigateToHome, onNavigateToPrivacy, backLabel = "Retour à l'accueil" }: AboutProps): JSX.Element => {

  return (
    <div className="bg-white overflow-hidden w-full min-h-screen relative">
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

      <main className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex flex-col gap-8">
          <div className="text-center">
            <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm md:text-base leading-relaxed">
              Inspiré de <a href="https://politiscales.fr/" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">PolitiScales</a> et <a href="https://8values.github.io/" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">8values</a>, Footballitique est un quiz qui vous permet de découvrir votre vision du football à travers cinq axes : Style de jeu, Éthique du football, Supportérisme, Modernité et Régulation du football.
            </p>
          </div>

          {AXIS_INFO.map((axis, index) => (
            <div key={axis.axisType} className="flex flex-col gap-4">
              <h2 className="[font-family:'Inter',Helvetica] font-bold text-black text-2xl md:text-3xl text-center">
                Axe {index + 1} : {axis.title}
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="border-2 border-black bg-white p-6 flex flex-col items-center gap-4">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-black">
                    <img
                      src={axis.leftAvatar}
                      alt={axis.leftLabel}
                      className="w-full h-full object-cover"
                      style={{ transform: 'scale(1.28)', objectPosition: 'center' }}
                    />
                  </div>
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-black text-xl text-center">
                    {axis.leftLabel}
                  </h3>
                  <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm text-center leading-relaxed">
                    {axis.leftDescription}
                  </p>
                </div>

                <div className="border-2 border-black bg-white p-6 flex flex-col items-center gap-4">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-black">
                    <img
                      src={axis.rightAvatar}
                      alt={axis.rightLabel}
                      className="w-full h-full object-cover"
                      style={{ transform: 'scale(1.28)', objectPosition: 'center' }}
                    />
                  </div>
                  <h3 className="[font-family:'Inter',Helvetica] font-bold text-black text-xl text-center">
                    {axis.rightLabel}
                  </h3>
                  <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm text-center leading-relaxed">
                    {axis.rightDescription}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="text-center mt-6">
            <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm md:text-base leading-relaxed mb-4">
              La relecture des questions et des axes a été effectuée en collaboration avec Valentin (chaîne YouTube : <a href="https://www.youtube.com/@_larena_" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">L'Arena</a>), Benjamin (chaîne YouTube : <a href="https://www.youtube.com/@En_Tribune" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">En Tribune</a>), <a href="https://www.linkedin.com/in/pierre-gast%C3%A9-553bb52a/" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">Pierre Gasté</a> (SLO à Angers SCO et fondateur de <a href="https://scaena.io/" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">SCAENA</a>), <a href="https://www.linkedin.com/in/evan-landais-7863a91a0/" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">Evan Landais</a> (Juriste au Paris Saint-Germain) et <a href="https://www.linkedin.com/in/rodric-versteeg-96a379295/" target="_blank" rel="noopener noreferrer" className="underline text-[#ff0000] hover:text-[#cc0000]">Rodric Versteeg</a> (assistant Juridique au Stade Brestois 29).
            </p>
            <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm md:text-base leading-relaxed mb-4">
              Les illustrations de ce projet ont été réalisées à l'aide de l'intelligence artificielle, faute de compétences et de moyens financiers (projet entièrement bénévole). Si quelqu'un possède des compétences dans le domaine et souhaite contribuer bénévolement au projet, nous sommes ouverts pour en discuter !
            </p>
            <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm md:text-base leading-relaxed mb-4">
              Vous souhaitez contribuer au projet (ajout de questions, design, illustration, UI/UX, déclinaisons dans d'autres sports) ? Écrivez-nous à : footballitique@gmail.com.
            </p>
            <p className="[font-family:'Inter',Helvetica] text-[#000000bf] text-sm md:text-base leading-relaxed">
              <a
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateToPrivacy?.();
                }}
                className="underline cursor-pointer text-[#ff0000] hover:text-[#cc0000]"
              >
                Politique de traitement des données
              </a>
            </p>
          </div>

          <div className="flex justify-center mt-6">
            <Button
              onClick={onNavigateToHome}
              className="h-auto px-6 py-3 bg-[#ff0000] hover:bg-[#cc0000] rounded-lg"
            >
              <span className="[font-family:'Inter',Helvetica] font-medium text-white text-base tracking-[0] leading-tight">
                {backLabel}
              </span>
            </Button>
          </div>
        </div>
      </main>

      <section className="mt-8 w-full py-4 flex justify-center bg-[#ff0000]">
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
