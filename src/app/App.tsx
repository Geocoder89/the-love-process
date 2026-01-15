import menuImage from "../assets/images/4f7acd6f2f1e1950741ee62adf02e424b3d952df.png";
import heroImage from "../assets/images/cde6edb5b6746909a59fb0f3be37ed4b76d88b7f.png";
export default function App() {
  return (
    <div className="min-h-screen w-full bg-background scroll-smooth">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#ffd9e1] py-4 px-6 text-center z-50 shadow-md">
        <div className="max-w-md mx-auto">
          <p className="text-lg md:text-xl text-primary font-bold tracking-wider italic">#TheLoveProcessIntroduction</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt="Celebration"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/50 to-primary/70"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Decorative Top Element */}
          <div className="mb-8 flex justify-center animate-fade-in">
            <div className="w-20 h-1 bg-secondary rounded-full shadow-lg"></div>
          </div>

          {/* Main Welcome Message */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-8 tracking-wide animate-fade-in-up drop-shadow-lg">
            Ekabo si<br />Mo Mi Mo e
          </h1>

          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4">
            Idile Lepe ati Idile Sowemimo
          </p>

          {/* Decorative Bottom Element */}
          <div className="mt-8 flex justify-center gap-2 animate-fade-in">
            <div className="w-8 h-8 border-2 border-secondary rotate-45 shadow-lg"></div>
            <div className="w-8 h-8 border-2 border-secondary rotate-45 shadow-lg"></div>
            <div className="w-8 h-8 border-2 border-secondary rotate-45 shadow-lg"></div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary-foreground/50 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Menu Card Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl text-primary mb-4">Menu Card</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="bg-card rounded-lg p-8 shadow-xl border border-border">
            <div className="max-w-2xl mx-auto">
              <img 
                src={menuImage} 
                alt="Mọmí n̄ mo é Menu - Olaide & Abayomi"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About the Ceremony Section */}
      <section className="py-20 px-6 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl text-primary mb-8">About the Ceremony</h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            We warmly welcome you to our special Introduction Ceremony as we celebrate the coming together of Lepe and Sowemimo families and the continuation of beautiful traditions.
          </p>
          <p className="text-lg text-foreground leading-relaxed">
            Your presence is a joy to our celebration that will last a lifetime. We are happy sharing this momentous occasion with you.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#e91e63] text-primary-foreground py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6">
            <div className="flex justify-center gap-2 mb-4">
              <div className="w-6 h-6 border-2 border-secondary rotate-45 shadow-lg"></div>
              <div className="w-6 h-6 border-2 border-secondary rotate-45 shadow-lg"></div>
              <div className="w-6 h-6 border-2 border-secondary rotate-45 shadow-lg"></div>
            </div>
            <p className="text-xl mb-2">Ekabo si Mo Mi Mo E</p>
          </div>
          <p className="text-lg text-secondary mb-4">
            #TheLoveProcessIntroduction26
          </p>
          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <p className="text-sm text-primary-foreground/60">© 2026 • Olaide&Abayomi</p>
          </div>
        </div>
      </footer>
    </div>
  );
}