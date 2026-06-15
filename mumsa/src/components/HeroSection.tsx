import hero from '../assets/images/mostafa-meraji-rql24m2eO2s-unsplash.jpg';

export default function HeroSection() {
  return (
   
    <div className="relative h-[90vh] w-full overflow-hidden bg-slate-900">
      
      
      <div className="absolute inset-0 z-0">
        <img 
          src={hero} 
          alt="MUMSA Background" 
          className="h-full w-full object-cover object-center opacity-40" 
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-white via-slate-900/80 to-transparent" />
      </div>

      
      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col justify-center px-6 text-center md:px-12">
        

        <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm">
          Welcome to MUMSA
        </span>
        
        
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
          Mzuzu University <br className="hidden sm:inline" />
          <span className=" text-blue-400 ">
            Muslim Students Association
          </span>
        </h1>
        
        
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
          Fostering a vibrant community of faith, academic excellence, and mutual support 
          for students at Mzuzu University.
        </p>

        
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#about"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-blue-500 active:scale-98"
          >
            Learn More
          </a>
          <a
            href="#join"
            className="rounded-lg border border-slate-700 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-all hover:bg-slate-800 hover:text-white"
          >
            Get Involved
          </a>
        </div>

      </div>
      
    </div>
  );
}