import React, { useEffect } from 'react';
import { Shield, Server, Database, Cookie, MessageSquare, UserCheck, Lock, Clock, Info, Instagram } from 'lucide-react';

const DatenschutzPage: React.FC = () => {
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
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-light text-white brand-font tracking-tight">
                Datenschutzerklärung
              </h1>
              <p className="text-sm text-slate-500">Informationen über die Verarbeitung Ihrer personenbezogenen Daten</p>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          
          {/* Allgemeine Hinweise */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Allgemeine Hinweise</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
            </p>
          </section>

          {/* Verantwortliche Stelle */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <h2 className="text-lg text-white font-medium mb-4">Verantwortliche Stelle</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist Serhat Özden. Die vollständigen Kontaktdaten finden Sie im Impressum.
            </p>
          </section>

          {/* Datenerfassung auf dieser Website */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-6">
              <Database className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Datenerfassung auf dieser Website</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-white text-sm font-medium mb-2">Wer ist verantwortlich für die Datenerfassung?</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber Serhat Özden. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
                </p>
              </div>
              
              <div>
                <h3 className="text-white text-sm font-medium mb-2">Wie erfassen wir Ihre Daten?</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
                </p>
              </div>
              
              <div>
                <h3 className="text-white text-sm font-medium mb-2">Wofür nutzen wir Ihre Daten?</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten und die Sicherheit unserer IT-Systeme zu gewährleisten.
                </p>
              </div>
            </div>
          </section>

          {/* Social-Media-Links */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Instagram className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Hinweis zu Social-Media-Links</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Das Instagram-Icon auf dieser Website ist lediglich eine Verlinkung zu unserem Instagram-Profil. Es handelt sich dabei nicht um ein eingebettetes Plugin oder Widget von Instagram und es werden durch das Icon selbst keine Daten an Instagram übertragen oder externe Skripte/Cookies geladen. Erst wenn Sie dem Link folgen und die Instagram-Seite besuchen, gelten die Datenschutzbestimmungen von Instagram.
            </p>
          </section>

          {/* Hosting und CDN */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Server className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Hosting und Content Delivery Networks (CDN)</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Diese Website wird bei STRATO AG (Otto-Lilienthal-Straße 1, 31135 Hildesheim, Deutschland) gehostet. Der Hoster verarbeitet in unserem Auftrag alle Daten, die auf dieser Website verarbeitet werden oder über die Website erhoben werden. Dies ist insbesondere zur Bereitstellung der Website, Gewährleistung von Stabilität und Sicherheit erforderlich.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Die Nutzung von STRATO erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse an einer technisch einwandfreien und optimierten Bereitstellung unserer Website. Wir haben mit der STRATO AG einen Vertrag über Auftragsverarbeitung (AVV) abgeschlossen, der sicherstellt, dass die Daten unserer Website-Besucher nur nach unseren Weisungen und unter Einhaltung der DSGVO verarbeitet werden.
            </p>
          </section>

          {/* Server-Log-Dateien */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <h2 className="text-lg text-white font-medium mb-4">Server-Log-Dateien</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Der Provider der Seiten (STRATO) erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind unter anderem Browsertyp und -version, verwendetes Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und die IP-Adresse. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO zur Gewährleistung der technischen Sicherheit und Optimierung unserer Dienste.
            </p>
          </section>

          {/* Cookies */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Cookie className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Cookies</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Diese Website verwendet keine Cookies. Wir setzen weder technisch notwendige Cookies noch Cookies zu Analyse-, Marketing- oder Trackingzwecken ein. Es werden keine Informationen in Ihrem Browser gespeichert, und es erfolgt keine Nachverfolgung Ihres Nutzerverhaltens über Cookies oder ähnliche Technologien. Die Website funktioniert vollständig ohne den Einsatz von Cookies. Ihre Privatsphäre wird somit maximal geschützt.
            </p>
          </section>

          {/* Kontaktformular */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Kontaktformular</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist.
            </p>
          </section>

          {/* Ihre Rechte */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-6">
              <UserCheck className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Ihre Rechte</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung oder Löschung dieser Daten.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-white/30 mt-1.5 flex-shrink-0"></div>
                <p className="text-slate-400 text-sm"><span className="text-white">Auskunftsrecht:</span> Sie können Auskunft über Ihre bei uns gespeicherten Daten verlangen</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-white/30 mt-1.5 flex-shrink-0"></div>
                <p className="text-slate-400 text-sm"><span className="text-white">Berichtigungsrecht:</span> Sie können die Berichtigung unrichtiger Daten verlangen</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-white/30 mt-1.5 flex-shrink-0"></div>
                <p className="text-slate-400 text-sm"><span className="text-white">Löschungsrecht:</span> Sie können die Löschung Ihrer Daten verlangen</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-white/30 mt-1.5 flex-shrink-0"></div>
                <p className="text-slate-400 text-sm"><span className="text-white">Einschränkung der Verarbeitung:</span> Sie können die Einschränkung der Verarbeitung verlangen</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-white/30 mt-1.5 flex-shrink-0"></div>
                <p className="text-slate-400 text-sm"><span className="text-white">Datenübertragbarkeit:</span> Sie haben das Recht auf Datenübertragbarkeit</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-white/30 mt-1.5 flex-shrink-0"></div>
                <p className="text-slate-400 text-sm"><span className="text-white">Widerspruchsrecht:</span> Sie können der Verarbeitung Ihrer Daten widersprechen</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-white/30 mt-1.5 flex-shrink-0"></div>
                <p className="text-slate-400 text-sm"><span className="text-white">Beschwerderecht:</span> Sie können sich bei einer Aufsichtsbehörde beschweren, insbesondere bei der für uns zuständigen Aufsichtsbehörde: Der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg (zuständig für Mannheim).</p>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-slate-400 text-sm">
                <span className="text-white">Kontakt:</span> Für Fragen zum Datenschutz wenden Sie sich bitte an:{' '}
                <a href="mailto:gutachten.uruc@web.de" className="text-white underline underline-offset-4 hover:text-slate-300 transition-colors">
                  gutachten.uruc@web.de
                </a>
              </p>
            </div>
          </section>

          {/* SSL/TLS-Verschlüsselung */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Lock className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">SSL- bzw. TLS-Verschlüsselung</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://" auf „https://" wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
            </p>
          </section>

          {/* Speicherdauer */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-slate-500" />
              <h2 className="text-lg text-white font-medium">Speicherdauer</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer personenbezogenen Daten haben.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
};

export default DatenschutzPage;
