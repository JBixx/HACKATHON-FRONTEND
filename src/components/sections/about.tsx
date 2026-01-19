import { CheckCircle } from "lucide-react";

const CodeBlock = () => (
    <div className="relative font-code w-full">
      <pre className="bg-black/80 backdrop-blur-sm rounded-lg p-3 xs:p-2 sm:p-4 md:p-6 text-xs xs:text-xs sm:text-sm text-white overflow-x-auto border border-primary/20 shadow-lg">
        <code className="language-javascript block">
          <span className="text-gray-500">// src/app/page.tsx</span><br/>
          <span className="text-purple-400">import</span> {"{"} <span className="text-blue-300">Hackathon</span> {"}"} <span className="text-purple-400">from</span> <span className="text-yellow-300">'@/events'</span>;<br/><br/>
          <span className="text-purple-400">export default function</span> <span className="text-green-300">Home</span>() {"{"}<br/>
          {"  "}<span className="text-purple-400">return</span> (<br/>
          {"    "}<span className="text-gray-500">&lt;</span><span className="text-green-400">main</span><span className="text-gray-500">&gt;</span><br/>
          {"      "}<span className="text-gray-500">&lt;</span><span className="text-red-400">Hackathon.Bienvenue</span><br/>
          {"        "}<span className="text-blue-300">annee</span>={"{"}<span className="text-yellow-300">2026</span>{"}"}<br/>
          {"        "}<span className="text-blue-300">devise</span>=<span className="text-yellow-300">"Innover. Créer. Collaborer."</span><br/>
          {"      "}<span className="text-gray-500">/&gt;</span><br/>
          {"    "}<span className="text-gray-500">&lt;/</span><span className="text-green-400">main</span><span className="text-gray-500">&gt;</span><br/>
          {"  "});<br/>
          {"}"}
        </code>
        <div className="absolute top-6 xs:top-4 sm:top-8 md:top-11 left-4 xs:left-3 sm:left-5 md:left-7 w-0.5 h-2 xs:h-2 sm:h-3 md:h-4 bg-white animate-pulse opacity-60"></div>
      </pre>
    </div>
  );

const AboutSection = () => {
    return (
      <section id="about" className="py-12 xs:py-8 sm:py-16 md:py-24 lg:py-32 bg-card/50 relative overflow-hidden">
        <div className="container mx-auto px-3 xs:px-2 sm:px-4 md:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 xs:gap-4 sm:gap-8 md:gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
            <div className="relative order-2 md:order-1 flex justify-center md:justify-start">
              <div className="w-full max-w-xs xs:max-w-xs sm:max-w-sm md:max-w-none transform hover:scale-105 transition-transform duration-300">
                <CodeBlock />
              </div>
            </div>
            <div className="order-1 md:order-2 text-center md:text-left px-2 xs:px-1 sm:px-0">
              <h2 className="font-headline text-base xs:text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold leading-tight xs:leading-tight mb-3 xs:mb-2 sm:mb-4">
                <span className="text-primary text-base xs:text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl block xs:inline">100%</span> <span className="block xs:inline">Code</span><br className="hidden xs:block sm:hidden"/>
                <span className="text-primary text-base xs:text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl block xs:inline">100%</span> <span>Créativité</span>
              </h2>
              <p className="mt-2 xs:mt-1.5 sm:mt-3 md:mt-4 text-xs xs:text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed xs:leading-relaxed max-w-sm xs:max-w-xs sm:max-w-md mx-auto md:mx-0">
                Le Hackathon 2026 n'est pas une simple compétition. C'est un creuset d'esprits brillants, une rampe de lancement pour des idées révolutionnaires.
              </p>
              <ul className="mt-4 xs:mt-3 sm:mt-4 md:mt-6 space-y-3 xs:space-y-2 sm:space-y-3 md:space-y-4">
                <li className="flex items-start gap-3 xs:gap-2 sm:gap-2.5 md:gap-3 text-left">
                  <CheckCircle className="w-4 h-4 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-accent mt-0.5 xs:mt-0 shrink-0 flex-shrink-0" />
                  <span className="text-xs xs:text-xs sm:text-sm md:text-base leading-relaxed xs:leading-relaxed">
                    <strong className="text-foreground">Application Web/Mobile :</strong> Choisissez votre plateforme et créez une application fonctionnelle.
                  </span>
                </li>
                <li className="flex items-start gap-3 xs:gap-2 sm:gap-2.5 md:gap-3 text-left">
                  <CheckCircle className="w-4 h-4 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-accent mt-0.5 xs:mt-0 shrink-0 flex-shrink-0" />
                  <span className="text-xs xs:text-xs sm:text-sm md:text-base leading-relaxed xs:leading-relaxed">
                    <strong className="text-foreground">Défis & Innovation :</strong> Relevez des défis avec le soutien de mentors experts.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default AboutSection;
