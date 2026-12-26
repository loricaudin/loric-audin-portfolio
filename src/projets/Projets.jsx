import { useTranslation } from "react-i18next";
import Section from "../Section";
import Projet from "./Projet";
import './Projet.scss'

export default function Projets() {
    const { t } = useTranslation();
    return <>
        <a className="lien-section" id="projets"></a>
        <Section classe="projets">
            <h1>{t('main.projets.titre')}</h1>
            <div>
                <div className="liste-projets">
                    <h2>{t('main.projets.personnels.titre')}</h2>
                    <Projet
                        nomProjet={t('main.projets.personnels.2701.titre')}
                        dateSortie={t('main.projets.personnels.2701.date_sortie')}
                        description={t('main.projets.personnels.2701.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSource={""}
                        listeTechnologies={["Python", "Kotlin"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.personnels.2501.titre')}
                        dateSortie={t('main.projets.personnels.2501.date_sortie')}
                        description={t('main.projets.personnels.2501.description')}
                        lienTelechargement={""}
                        lienCodeSource={"https://github.com/loricaudin/loric-audin-portfolio"}
                        listeImages={["portfolio-01", "portfolio-02"]}
                        listeTechnologies={["ReactJS", "SCSS"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.personnels.2401.titre')}
                        dateSortie={t('main.projets.personnels.2401.date_sortie')}
                        description={t('main.projets.personnels.2401.description')}
                        lienTelechargement={""}
                        lienSite={"https://loricaudin.github.io/loric-informatique/"}
                        lienCodeSource={"https://github.com/loricaudin/loric-informatique"}
                        listeImages={["loric-informatique-01", "loric-informatique-02"]}
                        listeTechnologies={["HTML", "CSS", "JavaScript", "Python"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.personnels.2201.titre')}
                        dateSortie={t('main.projets.personnels.2201.date_sortie')}
                        description={t('main.projets.personnels.2201.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSource={""}
                        listeImages={["loric-revisions-01", "loric-revisions-02", "loric-revisions-03", "loric-revisions-04"]}
                        listeTechnologies={["HTML", "CSS", "JavaScript", "Python"]}
                    />
                </div>
                <div className="liste-projets">
                    <h2>{t('main.projets.academiques.titre')}</h2>
                    <Projet
                        nomProjet={t('main.projets.academiques.2502.titre')}
                        dateSortie={t('main.projets.academiques.2502.date_sortie')}
                        type={"Application web"}
                        description={t('main.projets.academiques.2502.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSourceFront={"https://github.com/loricaudin-projets-academiques/Ramses-Frontend"}
                        lienCodeSourceBack={"https://github.com/loricaudin-projets-academiques/Ramses-Backtend"}
                        listeImages={["iut-ramses-01"]}
                        listeCompetences={["BUT C1", "BUT C2", "BUT C3", "BUT C4", "BUT C5", "BUT C6"]}
                        listeTechnologies={["Angular", "Nest", "Prisma", "MySQL", "Docker"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2406.titre')}
                        dateSortie={t('main.projets.academiques.2406.date_sortie')}
                        type={"Application web"}
                        description={t('main.projets.academiques.2406.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSourceFront={"https://github.com/loricaudin-projets-academiques/Codenames-front-end"}
                        lienCodeSourceBack={"https://github.com/loricaudin-projets-academiques/Codenames-back-end"}
                        listeImages={[]}
                        listeCompetences={["BUT C1", "BUT C2", "BUT C6"]}
                        listeTechnologies={["Angular", "FastAPI"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2405.titre')}
                        dateSortie={t('main.projets.academiques.2405.date_sortie')}
                        type={"Application web"}
                        description={t('main.projets.academiques.2405.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSourceFront={"https://github.com/loricaudin-projets-academiques/PLATINE-Front-end"}
                        lienCodeSourceBack={"https://github.com/loricaudin-projets-academiques/PLATINE-Back-end"}
                        listeImages={["iut-platine-01"]}
                        listeCompetences={["BUT C1", "BUT C2", "BUT C3", "BUT C4", "BUT C5", "BUT C6"]}
                        listeTechnologies={["React", "Tailwind CSS", "Next", "Express", "TypeScript", "Prisma", "PostgreSQL", "Docker"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2404.titre')}
                        dateSortie={t('main.projets.academiques.2404.date_sortie')}
                        type={"Application Java"}
                        description={t('main.projets.academiques.2404.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSource={"https://github.com/loricaudin-projets-academiques/Pacman"}
                        listeImages={["iut-pacman-01", "iut-pacman-02", "iut-pacman-03"]}
                        listeCompetences={["BUT C1", "BUT C2", "BUT C6"]}
                        listeTechnologies={["Java"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2403.titre')}
                        dateSortie={t('main.projets.academiques.2403.date_sortie')}
                        type={"Application mobile"}
                        description={t('main.projets.academiques.2403.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSource={"https://github.com/loricaudin-projets-academiques/GogoItinero"}
                        listeImages={["iut-gogoitinero-01", "iut-gogoitinero-02", "iut-gogoitinero-03", "iut-gogoitinero-04", "iut-gogoitinero-05"]}
                        listeCompetences={["BUT C1", "BUT C2", "BUT C3", "BUT C4", "BUT C5"]}
                        listeTechnologies={["Kotlin"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2402.titre')}
                        dateSortie={t('main.projets.academiques.2402.date_sortie')}
                        type={"Site web"}
                        description={t('main.projets.academiques.2402.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSource={"https://github.com/loricaudin-projets-academiques/Racylist"}
                        listeImages={[]}
                        listeCompetences={["BUT C1", "BUT C2", "BUT C3", "BUT C4", "BUT C5", "BUT C6"]}
                        listeTechnologies={["Symfony", "HTML", "CSS", "MySQL"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2302.titre')}
                        dateSortie={t('main.projets.academiques.2302.date_sortie')}
                        type={"Site web"}
                        description={t('main.projets.academiques.2302.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSource={"https://github.com/loricaudin-projets-academiques/BRAP-Education"}
                        listeImages={["iut-brap-education-01", "iut-brap-education-02", "iut-brap-education-03", "iut-brap-education-04", "iut-brap-education-05"]}
                        listeCompetences={["BUT C1", "BUT C2", "BUT C3", "BUT C4", "BUT C5", "BUT C6"]}
                        listeTechnologies={["HTML", "CSS", "JavaScript", "PHP", "MySQL"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2301.titre')}
                        dateSortie={t('main.projets.academiques.2301.date_sortie')}
                        type={"Application Java"}
                        description={t('main.projets.academiques.2301.description')}
                        lienTelechargement={""}
                        lienSite={""}
                        lienCodeSource={"https://github.com/loricaudin-projets-academiques/LsSante"}
                        listeImages={["iut-ls-sante-01", "iut-ls-sante-02"]}
                        listeCompetences={["BUT C1", "BUT C2", "BUT C5"]}
                        listeTechnologies={["Java"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2203.titre')}
                        dateSortie={t('main.projets.academiques.2203.date_sortie')}
                        type={"Application console Windows"}
                        description={t('main.projets.academiques.2203.description')}
                        lienTelechargement={"/projets/Secret-R.exe"}
                        lienSite={""}
                        lienCodeSource={"https://github.com/loricaudin-projets-academiques/Secret-R"}
                        listeImages={["iut-secret-r-01", "iut-secret-r-02", "iut-secret-r-03"]}
                        listeCompetences={["BUT C1"]}
                        listeTechnologies={["C"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.academiques.2202.titre')}
                        dateSortie={t('main.projets.academiques.2202.date_sortie')}
                        type={"Site web"}
                        description={t('main.projets.academiques.2202.description')}
                        lienTelechargement={""}
                        lienSite={"http://p2200950.pages.univ-lyon1.fr/yourfood/"}
                        lienCodeSource={"https://github.com/loricaudin-projets-academiques/YourFood"}
                        listeImages={["iut-yourfood-01", "iut-yourfood-02"]}
                        listeCompetences={["BUT C5"]}
                        listeTechnologies={["HTML", "CSS"]}
                    />
                </div>
                <div className="liste-projets">
                   <h2>{t('main.projets.professionnels.titre')}</h2>
                    <Projet
                        nomProjet={t('main.projets.professionnels.2602.titre')}
                        dateSortie={t('main.projets.professionnels.2602.date_sortie')}
                        type={"Applications web"}
                        description={t('main.projets.professionnels.2602.description')}
                        /* listeImages={["kpi-projets-01", "kpi-projets-02"]} */
                        listeTechnologies={["Django", "ReactJS", "ExpressJS", "Docker", "Claude Code"]}
                    />
                    <Projet
                        nomProjet={t('main.projets.professionnels.2503.titre')}
                        dateSortie={t('main.projets.professionnels.2503.date_sortie')}
                        type={"Application Windows"}
                        description={t('main.projets.professionnels.2503.description')}
                        /* listeImages={["kpi-projets-01", "kpi-projets-02"]} */
                        listeCompetences={["BUT C1", "BUT C2", "BUT C3", "BUT C4", "BUT C5", "BUT C6"]}
                        listeTechnologies={["WinCC", "VBS", "VB6", "VBA", "C", "C++", "AVEVA Plant Scada", "Cicode", "JavaScript"]}
                    />
                </div>
            </div>
        </Section>
    </>
}