import { CheckCircle } from "lucide-react";

const CodeBlock = () => (
    <div className="relative font-code">
      <pre className="bg-black/80 backdrop-blur-sm rounded-lg p-4 xs:p-3 sm:p-6 text-xs xs:text-xs sm:text-sm text-white overflow-x-auto border border-primary/20">
        <code className="language-javascript">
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
        <div className="absolute top-8 xs:top-6 sm:top-11 left-5 xs:left-4 sm:left-7 w-0.5 h-3 xs:h-3 sm:h-4 bg-white animate-pulse"></div>
      </pre>
    </div>
  );

const AboutSection = () => {
    return (
      <section id="about" className="py-16 xs:py-12 sm:py-20 md:py-32 bg-card/50 relative overflow-hidden">
        <div className="container mx-auto px-3 xs:px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-4 xs:gap-3 sm:gap-6 md:gap-12 items-center max-w-6xl mx-auto">
            <div className="relative order-2 md:order-1">
              <CodeBlock />
            </div>
            <div className="order-1 md:order-2 text-center md:text-left">
              <h2 className="font-headline text-lg xs:text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight xs:leading-tight">
                <span className="text-primary">100%</span> Code<br/>
                <span className="text-primary">100%</span> Créativité
              </h2>
              <p className="mt-2 xs:mt-1.5 sm:mt-3 md:mt-4 text-xs xs:text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed xs:leading-relaxed max-w-md mx-auto md:mx-0">
                Le Hackathon 2026 n'est pas une simple compétition. C'est un creuset d'esprits brillants, une rampe de lancement pour des idées révolutionnaires et une célébration du pouvoir de la technologie.
              </p>
              <ul className="mt-3 xs:mt-2 sm:mt-4 md:mt-6 space-y-2 xs:space-y-1.5 sm:space-y-2 md:space-y-4">
                <li className="flex items-start gap-2 xs:gap-1.5 sm:gap-2 md:gap-3 text-left">
                  <CheckCircle className="w-4 h-4 xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-accent mt-0.5 xs:mt-0 shrink-0" />
                  <span className="text-xs xs:text-xs sm:text-sm md:text-base leading-snug xs:leading-snug">
                    <strong>Application Web ou Mobile :</strong> Choisissez votre plateforme, libérez votre créativité et construisez une application entièrement fonctionnelle.
                  </span>
                </li>
                <li className="flex items-start gap-2 xs:gap-1.5 sm:gap-2 md:gap-3 text-left">
                  <CheckCircle className="w-4 h-4 xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-accent mt-0.5 xs:mt-0 shrink-0" />
                  <span className="text-xs xs:text-xs sm:text-sm md:text-base leading-snug xs:leading-snug">
                    <strong>Un Défi, Une Idée, Une Solution :</strong> Relevez des défis passionnants, imaginez des solutions innovantes avec le soutien de mentors de l'industrie.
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
