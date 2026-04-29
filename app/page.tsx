import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen relative bg-gradient-to-br from-white via-slate-50/50 to-blue-50/30 overflow-hidden">
      {/* Global Enhanced Background System */}
      
      {/* Primary Background Gradient Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.08),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.08),transparent_60%),radial-gradient(circle_at_40%_80%,rgba(236,72,153,0.06),transparent_50%)]"></div>
      
      {/* Animated Floating Orbs - Global Distribution */}
      <div className="absolute top-[10vh] right-[10%] w-96 h-96 bg-gradient-to-br from-blue-300/30 to-purple-300/30 rounded-full blur-3xl animate-pulse pointer-events-none"></div>
      <div className="absolute top-[25vh] left-[5%] w-[400px] h-[400px] bg-gradient-to-tr from-pink-300/25 to-orange-300/25 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-[40vh] right-[20%] w-80 h-80 bg-gradient-to-bl from-indigo-200/20 to-cyan-200/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '2s'}}></div>
      
      <div className="absolute top-[60vh] left-[15%] w-[450px] h-[450px] bg-gradient-to-br from-violet-300/25 to-fuchsia-300/25 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '0.5s'}}></div>
      <div className="absolute top-[75vh] right-[8%] w-72 h-72 bg-gradient-to-tl from-emerald-200/20 to-teal-200/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '1.5s'}}></div>
      
      <div className="absolute top-[90vh] left-[25%] w-[500px] h-[500px] bg-gradient-to-br from-rose-300/20 to-pink-300/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '3s'}}></div>
      <div className="absolute top-[110vh] right-[12%] w-64 h-64 bg-gradient-to-bl from-amber-200/15 to-yellow-200/15 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '2.5s'}}></div>
      
      <div className="absolute top-[130vh] left-[8%] w-[350px] h-[350px] bg-gradient-to-tr from-sky-300/25 to-blue-300/25 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '0.8s'}}></div>
      <div className="absolute top-[150vh] right-[18%] w-[420px] h-[420px] bg-gradient-to-br from-purple-300/20 to-indigo-300/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '1.8s'}}></div>
      
      {/* Additional Floating Elements */}
      <div className="absolute top-[170vh] left-[20%] w-96 h-96 bg-gradient-to-tl from-cyan-300/20 to-emerald-300/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '2.2s'}}></div>
      <div className="absolute top-[190vh] right-[5%] w-[380px] h-[380px] bg-gradient-to-br from-pink-300/25 to-rose-300/25 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '0.3s'}}></div>
      
      <div className="absolute top-[210vh] left-[12%] w-80 h-80 bg-gradient-to-bl from-violet-300/20 to-purple-300/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '1.2s'}}></div>
      <div className="absolute top-[230vh] right-[22%] w-[440px] h-[440px] bg-gradient-to-tr from-blue-300/20 to-indigo-300/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{animationDelay: '2.8s'}}></div>
      
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}