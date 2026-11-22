import { useTranslation } from "react-i18next";
import Section from "../Section";

export default function Contact() {
    const { t } = useTranslation();
    return <>
        <a className="lien-section" id="contact"></a>
        <Section classe="contact">
            <div>
                <h1>{t('main.contact.titre')}</h1>
                <p>{t('main.contact.sous_titre')}</p>
                <ul>
                    <li>{t('main.contact.mail')}<a href="mailto:loricaudin@yahoo.fr">loricaudin@yahoo.fr</a></li>
                    <li>{t('main.contact.linkedin')}<a href="https://www.linkedin.com/in/loric-audin-1a1b29250/">https://www.linkedin.com/in/loric-audin-1a1b29250/</a></li>
                    { /* <li>Numéro de téléphone : <a href="tel:+33644764441">06 44 76 44 41</a></li> */ }
                </ul>
            </div>
        </Section>
    </>
}
