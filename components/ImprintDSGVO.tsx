import React, { useEffect } from 'react';
import { Language, translations } from '../translations';

interface ImprintDSGVOProps {
    isDark?: boolean;
    language: Language;
    type: 'impressum' | 'privacy';
}

export const ImprintDSGVO: React.FC<ImprintDSGVOProps> = ({ language, type }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [type]);

    const ObfuscatedEmail = () => (
        <a 
            href={`mai${'lto:'}info${'@'}metaforma-ai.com`} 
            className="hover:underline"
        >
            info<span className="hidden">anti-spam</span>@<span className="hidden">ignore-this</span>metaforma-ai.com
        </a>
    );

    return (
        <section className="page wrap" style={{ paddingBottom: 'var(--section)' }}>
            <div>
                
                {/* Header */}
                <div>
                    <h1 className="display" style={{ margin: '20px 0 clamp(40px, 5vw, 72px)' }}>
                        {type === 'impressum' ? 
                            (language === 'de' ? <>Impressum <em>und Angaben</em></> : language === 'es' ? <>Aviso <em>legal</em></> : <>Imprint <em>& Legal Notice</em></>) 
                            : 
                            (language === 'de' ? <>Datenschutz<em>erklärung</em></> : language === 'es' ? <>Política de <em>privacidad</em></> : <>Privacy <em>Policy</em></>)
                        }
                    </h1>
                </div>

                <div className="legal">
                    
                    {type === 'impressum' && (
                        <div>
                            {language === 'de' ? (
                                <div className="space-y-12">
                                    <div className="border-b border-stone-500/20 pb-12">
                                        <h2 className="mt-0">Angaben gemäß § 5 DDG</h2>
                                        <p>
                                            <strong>Metaforma</strong><br />
                                            Daniel Boubet<br />
                                            Frank-Zappa-Straße 161, 3. OG<br />
                                            12681 Berlin, Germany
                                        </p>
                                        <p>
                                            <strong>Vertreten durch:</strong><br />
                                            Daniel Boubet
                                        </p>
                                    </div>
                                    <div className="border-b border-stone-500/20 pb-12">
                                        <h2 className="mt-0">Kontakt</h2>
                                        <p>
                                            E-Mail: <ObfuscatedEmail />
                                        </p>
                                    </div>
                                    <div className="border-b border-stone-500/20 pb-12">
                                        <h2 className="mt-0">Registereintrag</h2>
                                        <p>
                                            <strong>Steuernummer:</strong> 14/237/02651<br />
                                            <strong>Umsatzsteuer-Identifikationsnummer:</strong><br /> 
                                            Gemäß § 19 UStG wird keine Umsatzsteuer berechnet und nicht ausgewiesen (Kleinunternehmerstatus).
                                        </p>
                                    </div>
                                    <div className="border-b border-stone-500/20 pb-12">
                                        <h2 className="mt-0">Redaktionell verantwortlich</h2>
                                        <p>
                                            Daniel Boubet<br />
                                            Frank-Zappa-Straße 161, 3. OG<br />
                                            12681 Berlin
                                        </p>
                                    </div>
                                    <div className="pb-12">
                                        <h2 className="mt-0">EU-Streitschlichtung</h2>
                                        <p>
                                            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr/</a>.<br />
                                            Unsere E-Mail-Adresse finden Sie oben im Impressum.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-12">
                                    <div className="border-b border-stone-500/20 pb-12">
                                        <h2 className="mt-0">Information according to § 5 DDG</h2>
                                        <p>
                                            <strong>Metaforma</strong><br />
                                            Daniel Boubet<br />
                                            Frank-Zappa-Straße 161, 3rd floor<br />
                                            12681 Berlin, Germany
                                        </p>
                                        <p>
                                            <strong>Represented by:</strong><br />
                                            Daniel Boubet
                                        </p>
                                    </div>
                                    <div className="border-b border-stone-500/20 pb-12">
                                        <h2 className="mt-0">Contact</h2>
                                        <p>
                                            Email: <ObfuscatedEmail />
                                        </p>
                                    </div>
                                    <div className="border-b border-stone-500/20 pb-12">
                                        <h2 className="mt-0">Commercial Register</h2>
                                        <p>
                                            <strong>Tax ID (Steuernummer):</strong> 14/237/02651<br />
                                            <strong>VAT ID:</strong><br /> 
                                            According to § 19 UStG no sales tax is charged and not shown (small business status / Kleinunternehmerstatus).
                                        </p>
                                    </div>
                                    <div className="border-b border-stone-500/20 pb-12">
                                        <h2 className="mt-0">Responsible for content</h2>
                                        <p>
                                            Daniel Boubet<br />
                                            Frank-Zappa-Straße 161, 3rd floor<br />
                                            12681 Berlin
                                        </p>
                                    </div>
                                    <div className="pb-12">
                                        <h2 className="mt-0">EU Dispute Resolution</h2>
                                        <p>
                                            The European Commission provides a platform for online dispute resolution (OS): <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr/</a>.<br />
                                            Our email address can be found above in the imprint.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {type === 'privacy' && (
                        <div>
                            {language === 'de' ? (
                                <>
                                    <h2>1. Datenschutz auf einen Blick</h2>
                                    <h3>Allgemeine Hinweise</h3>
                                    <p>Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.</p>
                                    
                                    <h3>Datenerfassung auf unserer Website</h3>
                                    <p><strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
                                    Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.</p>

                                    <h2>2. Allgemeine Hinweise und Pflichtinformationen</h2>
                                    <h3>Datenschutz</h3>
                                    <p>Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften (DSGVO) sowie dieser Datenschutzerklärung.</p>

                                    <h3>Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
                                    <p>Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Dazu reicht eine formlose Mitteilung per E-Mail an uns. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.</p>

                                    <h3>Kontaktformular (Web3Forms)</h3>
                                    <p>Für unser Kontaktformular nutzen wir den Dienst Web3Forms. Beim Absenden werden die von Ihnen eingegebenen Daten (Name, E-Mail-Adresse, optional Unternehmen, Projektart und Nachricht) an Web3Forms übertragen und dort verarbeitet, um sie uns per E-Mail zuzustellen. Rechtsgrundlage ist Ihre Einwilligung bzw. die Anbahnung eines Vertrags (Art. 6 Abs. 1 lit. a und b DSGVO). Weitere Informationen finden Sie in der Datenschutzerklärung von Web3Forms.</p>

                                    <h3>Google Analytics</h3>
                                    <p>Nur wenn Sie im Cookie-Hinweis zustimmen, nutzen wir Google Analytics 4 (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland), um die Nutzung der Website statistisch auszuwerten. Vor Ihrer Zustimmung wird keine Verbindung zu Google aufgebaut. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Sie können Ihre Einwilligung jederzeit über „Cookie-Einstellungen“ im Footer widerrufen.</p>
                                </>
                            ) : (
                                <>
                                    <h2>1. Privacy at a glance</h2>
                                    <h3>General information</h3>
                                    <p>The following notes provide a simple overview of what happens to your personal data when you visit our website. Personal data is any data with which you could be personally identified. Detailed information on the subject of data protection can be found in our privacy policy found below.</p>
                                    
                                    <h3>Data collection on our website</h3>
                                    <p><strong>Who is responsible for the data collection on this website?</strong><br />
                                    The data processing on this website is carried out by the website operator. You can find their contact details in the imprint of this website.</p>

                                    <h2>2. General information and mandatory information</h2>
                                    <h3>Data protection</h3>
                                    <p>The operators of these pages take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with the statutory data protection regulations (GDPR) and this privacy policy.</p>

                                    <h3>Revocation of your consent to data processing</h3>
                                    <p>Many data processing operations are only possible with your express consent. You can revoke your consent at any time. An informal message by email to us is sufficient. The legality of the data processing carried out before the revocation remains unaffected by the revocation.</p>

                                    <h3>Contact form (Web3Forms)</h3>
                                    <p>Our contact form uses the service Web3Forms. When you submit it, the data you enter (name, email address, optionally company, project type and message) is transmitted to Web3Forms and processed there in order to deliver it to us by email. The legal basis is your consent or pre-contractual steps (Art. 6(1)(a) and (b) GDPR). Further information can be found in the Web3Forms privacy policy.</p>

                                    <h3>Google Analytics</h3>
                                    <p>Only if you agree in the cookie notice do we use Google Analytics 4 (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland) to analyse how the website is used. No connection to Google is made before you agree. The legal basis is your consent (Art. 6(1)(a) GDPR, § 25(1) TDDDG). You can withdraw your consent at any time via "Cookie settings" in the footer.</p>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
