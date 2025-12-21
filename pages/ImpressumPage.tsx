import React, { useEffect } from 'react';
import { MapPin, Phone, Mail, FileText, Scale, Link2, Shield, Copyright } from 'lucide-react';

const ImpressumPage: React.FC = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c0c] via-[#0f1419] to-[#0c1220] -z-10"></div>
      
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-light text-white brand-font tracking-tight">
                Impressum
              </h1>
              <p className="text-sm text-slate-500">Angaben gemäß § 5 TMG</p>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          
          {/* Diensteanbieter / Betreiber */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <h2 className="text-lg text-white font-medium mb-6">Diensteanbieter / Betreiber</h2>
            <p className="text-white mb-1">Carpoint SVB Uruc</p>
            <p className="text-slate-400 text-sm mb-4">Inhaber: Muammer Uruc</p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-slate-400" />
                </div>
                <div className="text-slate-400 text-sm leading-relaxed">
                  Carl-Benz-Str. 50<br />
                  68167 Mannheim<br />
                  Deutschland
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-slate-400" />
                </div>
                <a href="tel:+4901726175571" className="text-slate-400 text-sm hover:text-white transition-colors">
                  +49 176 25141201
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-slate-400" />
                </div>
                <a href="mailto:gutachten.uruc@web.de" className="text-slate-400 text-sm hover:text-white transition-colors">
                  gutachten.uruc@web.de
                </a>
              </div>
            </div>
          </section>

          {/* Steuerliche Angaben */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <h2 className="text-lg text-white font-medium mb-4">Steuerliche Angaben</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              USt-IdNr.: Kleingewerbetreibend, keine USt-IdNr. vorhanden<br />
              Steuer-ID: DE234141535
            </p>
          </section>

          {/* Verantwortlich für den Inhalt */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <h2 className="text-lg text-white font-medium mb-4">Verantwortlich für den Inhalt</h2>
            <p className="text-slate-500 text-sm mb-4">Gemäß § 18 Abs. 2 Medienstaatsvertrag (MStV):</p>
            <div className="text-slate-400 text-sm leading-relaxed">
              Muammer Uruc<br />
              Carl-Benz-Str. 50<br />
              68167 Mannheim
            </div>
          </section>

          {/* EU-Streitschlichtung */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Link2 className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">EU-Streitschlichtung</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
            </p>
            <a 
              href="https://ec.europa.eu/consumers/odr/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white text-sm underline underline-offset-4 hover:text-slate-300 transition-colors"
            >
              https://ec.europa.eu/consumers/odr/
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mt-4">
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          {/* Verbraucherstreitbeilegung */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Scale className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Verbraucherstreitbeilegung / Universalschlichtungsstelle</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          {/* Haftungsausschluss */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Haftungsausschluss</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-white text-sm font-medium mb-2">Haftung für Inhalte</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Als Diensteanbieter sind wir gemäß § 5 Abs. 1 Digitale-Dienste-Gesetz (DDG) für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                </p>
              </div>
              
              <div>
                <h3 className="text-white text-sm font-medium mb-2">Haftung für Links</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                </p>
              </div>
            </div>
          </section>

          {/* Urheberrecht */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Copyright className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Urheberrecht</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
};

export default ImpressumPage;
