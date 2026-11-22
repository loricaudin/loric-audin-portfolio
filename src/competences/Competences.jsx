import { useTranslation } from 'react-i18next';
import Section from '../Section'
import Competence from './Competence'
import './Competence.scss'

export default function Competences() {
    const { t } = useTranslation();
    return <>
        <a className="lien-section" id="competences"></a>
        <Section classe="competences">
            <h1>{t('main.competences.titre')}</h1>
            <div>
                <div className="liste-competences">
                    <h2>{t('main.competences.techniques.titre')}</h2>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.101.titre')}
                        codeCompetence={"technique_101"}>
                        <p>{t('main.competences.techniques.101.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.102.titre')}
                        codeCompetence={"technique_102"}>
                        <p>{t('main.competences.techniques.102.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.103.titre')}
                        codeCompetence={"technique_103"}>
                        <p>{t('main.competences.techniques.103.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.104.titre')}
                        codeCompetence={"technique_104"}>
                        <p>{t('main.competences.techniques.104.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.105.titre')}
                        codeCompetence={"technique_105"}>
                        <p>{t('main.competences.techniques.105.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.106.titre')}
                        codeCompetence={"technique_106"}>
                        <p>{t('main.competences.techniques.106.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.107.titre')}
                        codeCompetence={"technique_107"}>
                        <p>{t('main.competences.techniques.107.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.151.titre')}
                        codeCompetence={"technique_151"}>
                        <p>{t('main.competences.techniques.151.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.techniques.161.titre')}
                        codeCompetence={"technique_161"}>
                        <p>{t('main.competences.techniques.161.description')}</p>
                    </Competence>
                </div>
                <div className="liste-competences">
                    <h2>{t('main.competences.transversales.titre')}</h2>
                    <Competence
                        intituleCompetence={t('main.competences.transversales.201.titre')}
                        codeCompetence={"technique_201"}>
                        <p>{t('main.competences.transversales.201.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.transversales.202.titre')}
                        codeCompetence={"technique_202"}>
                        <p>{t('main.competences.transversales.202.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.transversales.211.titre')}
                        codeCompetence={"technique_211"}>
                        <p>{t('main.competences.transversales.211.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.transversales.212.titre')}
                        codeCompetence={"technique_212"}>
                        <p>{t('main.competences.transversales.212.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.transversales.291.titre')}
                        codeCompetence={"technique_291"}>
                        <p>{t('main.competences.transversales.291.description')}</p>
                    </Competence>
                    <Competence
                        intituleCompetence={t('main.competences.transversales.292.titre')}
                        codeCompetence={"technique_292"}>
                        <p>{t('main.competences.transversales.292.description')}</p>
                    </Competence>
                </div>
                {/* <div className="liste-competences">
                    <h2>Compétences BUT</h2>
                    <Competence
                        intituleCompetence={"Réaliser un développement d’application"}
                        codeCompetence={"BUT C1"}
                        listeProjets={["Ramses", "PLATINE", "Codenames", "Pacman", "GogoItinero", "Racylist", "BRAP Education", "LS Santé", "Secret-R"]}>
                        <p>
                            Cette compétence consiste à développer, c’est-à-dire concevoir, coder,
                            tester et intégrer une solution informatique pour un client.
                        </p>
                        <h2>Niveaux validées :</h2>
                        <ul>
                            <li>Niveau 1 : Développer des applications informatiques simples</li>
                            <li>Niveau 2 : Partir des exigences et aller jusqu’à une application complète</li>
                            <li>Niveau 3 : Se spécialiser sur un ensemble de supports (embarqué, web, mobile, IOT...) avec un suivi qualitatif</li>
                        </ul>
                    </Competence>
                    <Competence
                        intituleCompetence={"Optimiser des applications informatiques"}
                        codeCompetence={"BUT C2"}
                        listeProjets={["Ramses", "PLATINE", "Codenames", "Pacman", "GogoItinero", "Racylist", "BRAP Education", "LS Santé"]}>
                        <p>
                            Cette compétence consiste à proposer des applications informatiques
                            optimisées en fonction du temps d’exécution, de la précision, de la
                            consommation de ressources...
                        </p>
                        <h2>Niveaux validées :</h2>
                        <ul>
                            <li>Niveau 1 : Appréhender et construire des algorithmes</li>
                            <li>Niveau 2 : Sélectionner les algorithmes adéquats pour répondre à un problème donné</li>
                            <li>Niveau 3 : Analyser et optimiser des applications</li>
                        </ul>
                    </Competence>
                    <Competence
                        intituleCompetence={"Administrer des systèmes informatiques communicants complexes"}
                        codeCompetence={"BUT C3"}
                        listeProjets={["Ramses", "PLATINE", "GogoItinero", "Racylist", "BRAP Education"]}>
                        <p>
                            Cette compétence consiste à installer, configurer, mettre à disposition,
                            maintenir en conditions opérationnelles des infrastructures, des services et
                            des réseaux et optimiser le système informatique d’une organisation.
                        </p>
                        <h2>Niveaux validées :</h2>
                        <ul>
                            <li>Niveau 1 : Installer et configurer un poste de travail</li>
                            <li>Niveau 2 : Déployer des services dans une architecture réseau</li>
                        </ul>
                    </Competence>
                    <Competence
                        intituleCompetence={"Gérer des données de l’information"}
                        codeCompetence={"BUT C4"}
                        listeProjets={["Ramses", "PLATINE", "GogoItinero", "Racylist", "BRAP Education"]}>
                        <p>
                            Cette compétence consiste à concevoir, gérer, administrer et exploiter les
                            données de l’entreprise et mettre à disposition toutes les informations pour
                            un bon pilotage de l’entreprise.
                        </p>
                        <h2>Niveaux validées :</h2>
                        <ul>
                            <li>Niveau 1 : Concevoir et mettre en place une base de données à partir d’un cahier des charges client</li>
                            <li>Niveau 2 : Optimiser une base de données, interagir avec une application et mettre en œuvre la sécurité</li>
                        </ul>
                        
                    </Competence>
                    <Competence
                        intituleCompetence={"Conduire un projet"}
                        codeCompetence={"BUT C5"}
                        listeProjets={["Ramses", "PLATINE", "GogoItinero", "Racylist", "BRAP Education", "LS Santé", "Yourfood"]}>
                        <p>
                            Cette compétence consiste à satisfaire les besoins des utilisateurs au
                            regard de la chaîne de valeur du client, organiser et piloter un projet
                            informatique avec des méthodes classiques ou agiles.
                        </p>
                        <h2>Niveaux validées :</h2>
                        <ul>
                            <li>Niveau 1 : Identifier les besoins métiers des clients et des utilisateurs</li>
                            <li>Niveau 2 : Appliquer une démarche de suivi de projet en fonction des besoins métiers des clients et des utilisateurs</li>
                        </ul>
                    </Competence>
                    <Competence
                        intituleCompetence={"Travailler dans une équipe informatique"}
                        codeCompetence={"BUT C6"}
                        listeProjets={["Ramses", "PLATINE", "Codenames", "Pacman", "Racylist", "BRAP Education"]}>
                        <p>
                            Cette compétence consiste à acquérir, développer et exploiter les aptitudes
                            nécessaires pour travailler efficacement dans une équipe informatique.
                        </p>
                        <h2>Niveaux validées :</h2>
                        <ul>
                            <li>Niveau 1 : Identifier ses aptitudes pour travailler dans une équipe</li>
                            <li>Niveau 2 : Situer son rôle et ses missions au sein d’une équipe informatique</li>
                            <li>Niveau 3 : Manager une équipe informatique</li>
                        </ul>
                    </Competence>
                </div> */}
            </div>
        </Section>
    </>
}