import "./Technologie.scss";
import Technologie from "./Technologie";
import Section from "../Section";
import { useTranslation } from "react-i18next";

export default function Technologies() {
    const { t } = useTranslation();
    return <>
        <a className="lien-section" id="technologies"></a>
        <Section classe="technologies">
            <h1>{t('main.technologies.titre')}</h1>
            <div>
                <div className="liste-technologies">
                    <h2>{t('main.technologies.langages_programmation.applications.titre')}</h2>
                    <div>
                        <Technologie
                            nom={"Python"}
                            texte={"Python"}
                            type={"application"}
                            icone={"py"}
                            maitrise={90}
                            couleur={"rgb(255, 226, 36)"}
                        />
                        <Technologie
                            nom={"C"}
                            type={"application"}
                            icone={"c"}
                            maitrise={55}
                            couleur={"rgb(0, 89, 157)"}
                        />
                        <Technologie
                            nom={"C++"}
                            type={"application"}
                            icone={"cpp"}
                            maitrise={40}
                            couleur={"rgb(0, 89, 157)"}
                        />
                        <Technologie
                            nom={"C# (Copyright Microsoft)"}
                            texte={"C#"}
                            type={"application"}
                            maitrise={20}
                            couleur={"rgb(129, 48, 132)"}
                        />
                        <Technologie
                            nom={"Java"}
                            type={"application"}
                            icone={"java"}
                            maitrise={60}
                            couleur={"rgb(249, 183, 60)"}
                        />
                        <Technologie
                            nom={"Microsoft Visual Basic (Copyright Microsoft)"}
                            texte={"Visual Basic"}
                            type={"application"}
                            maitrise={70}
                            couleur={""}
                        />
                        <Technologie
                            nom={"Android Java/Kotlin (Copyright Google)"}
                            texte={"Android Java et Kotlin"}
                            type={"mobile"}
                            maitrise={70}
                            couleur={"rgb(61, 220, 132)"}
                        />
                    </div>
                </div>
                <div className="liste-technologies">
                    <h2>{t('main.technologies.langages_programmation.web.titre')}</h2>
                    <div>
                        <Technologie
                            nom={"HTML"}
                            type={"web"}
                            icone={"html"}
                            maitrise={85}
                            couleur={"rgb(241, 101, 41)"}
                        />
                        <Technologie
                            nom={"CSS"}
                            type={"web"}
                            icone={"css"}
                            maitrise={80}
                            couleur={"rgb(38, 77, 228)"}
                        />
                        <Technologie
                            nom={"JavaScript"}
                            type={"web"}
                            icone={"js"}
                            maitrise={80}
                            couleur={"rgb(247, 223, 30)"}
                        />
                        <Technologie
                            nom={"TypeScript (Copyright Microsoft)"}
                            texte={"TypeScript"}
                            type={"web"}
                            maitrise={70}
                            couleur={"rgb(45, 121, 199)"}
                        />
                        <Technologie
                            nom={"PHP"}
                            type={"web"}
                            icone={"php"}
                            maitrise={65}
                            couleur={"rgb(122, 134, 184)"}
                        />
                        <Technologie
                            nom={"Symfony"}
                            texte={"Symfony"}
                            type={"web"}
                            icone={"symfony"}
                            maitrise={40}
                            couleur={"rgb(255, 255, 255)"}
                        />
                        <Technologie
                            nom={"React"}
                            texte={"React"}
                            type={"web-front"}
                            icone={"react"}
                            maitrise={80}
                            couleur={"rgb(155, 233, 255)"}
                        />
                        <Technologie
                            nom={"Vue"}
                            texte={"Vue"}
                            type={"web-front"}
                            icone={"vue"}
                            maitrise={70}
                            couleur={"rgb(18, 184, 109)"}
                        />
                        <Technologie
                            nom={"Angular"}
                            texte={"Angular"}
                            type={"web-front"}
                            icone={"angular"}
                            maitrise={70}
                            couleur={"rgb(255, 151, 174)"}
                        />
                        <Technologie
                            nom={"Spring (Copyright Broadcom)"}
                            texte={"Spring"}
                            icone={"spring"}
                            type={"web-back"}
                            maitrise={50}
                            couleur={"rgb(152, 225, 93)"}
                        />
                        <Technologie
                            nom={"Spring Boot (Copyright Broadcom)"}
                            texte={"Spring Boot"}
                            icone={"springboot"}
                            type={"web-back"}
                            maitrise={50}
                            couleur={"rgb(152, 225, 93)"}
                        />
                        <Technologie
                            nom={"Django"}
                            texte={"Django"}
                            type={"web-back"}
                            icone={"django"}
                            maitrise={75}
                            couleur={"rgb(18, 94, 65)"}
                        />
                        <Technologie
                            nom={"FastAPI"}
                            texte={"FastAPI"}
                            type={"web-back"}
                            icone={"fastapi"}
                            maitrise={60}
                            couleur={"rgb(15, 181, 167)"}
                        />
                        <Technologie
                            nom={"Express"}
                            type={"web-back"}
                            icone={"express"}
                            maitrise={40}
                            couleur={"rgb(240, 241, 243)"}
                        />
                        <Technologie
                            nom={"Node JS"}
                            type={"web"}
                            icone={"nodejs"}
                            maitrise={60}
                            couleur={"rgb(175, 247, 186)"}
                        />
                        <Technologie
                            nom={"Nest JS"}
                            type={"web-back"}
                            icone={"nestjs"}
                            maitrise={50}
                            couleur={"rgb(248, 133, 160)"}
                        />
                        <Technologie
                            nom={"Next JS"}
                            texte={"Next JS"}
                            type={"web-front"}
                            icone={"nextjs"}
                            maitrise={50}
                            couleur={"rgb(50, 50, 50)"}
                        />
                        <Technologie
                            nom={"ThreeJS"}
                            texte={"ThreeJS"}
                            type={"web-front"}
                            icone={"threejs"}
                            maitrise={60}
                            couleur={"rgb(255, 255, 255)"}
                        />
                        <Technologie
                            nom={"Tailwind CSS"}
                            texte={"Tailwind CSS"}
                            type={"web-front"}
                            icone={"tailwindcss"}
                            maitrise={50}
                            couleur={"rgb(97, 227, 249)"}
                        />
                        <Technologie
                            nom={"SCSS"}
                            texte={"SCSS"}
                            type={"web-front"}
                            icone={"scss"}
                            maitrise={60}
                            couleur={"rgb(244, 153, 197)"}
                        />
                    </div>
                </div>
                <div className="liste-technologies">
                    <h2>{t('main.technologies.bdd.titre')}</h2>
                    <div>
                        <Technologie
                            nom={"MySQL"}
                            type={"baseDeDonnees"}
                            icone={"mysql"}
                            maitrise={90}
                            couleur={"rgb(253, 183, 70)"}
                        />
                        <Technologie
                            nom={"PostgreSQL (Copyright Postgres)"}
                            texte={"PostgreSQL"}
                            type={"baseDeDonnees"}
                            icone={"postgresql"}
                            maitrise={70}
                            couleur={"rgb(87, 129, 164)"}
                        />
                        <Technologie
                            nom={"Oracle Database (Copyright Oracle)"}
                            texte={"Oracle Database"}
                            type={"baseDeDonnees"}
                            maitrise={90}
                            couleur={"rgb(255, 0, 0)"}
                        />
                        <Technologie
                            nom={"Microsoft SQL Server (Copyright Microsoft)"}
                            texte={"Microsoft SQL Server"}
                            type={"baseDeDonnees"}
                            maitrise={80}
                            couleur={"rgb(255, 44, 44)"}
                        />
                        <Technologie
                            nom={"SQLite"}
                            type={"baseDeDonnees"}
                            icone={"sqlite"}
                            maitrise={70}
                            couleur={"rgb(55, 181, 237)"}
                        />
                        <Technologie
                            nom={"MongoDB (Copyright MongoDB)"}
                            texte={"MongoDB"}
                            type={"baseDeDonnees"}
                            maitrise={70}
                            couleur={"rgb(108, 172, 72)"}
                        />
                        <Technologie
                            nom={"Neo4j (Copyright Neo4J)"}
                            texte={"Neo4j"}
                            type={"baseDeDonnees"}
                            maitrise={60}
                            couleur={"rgb(1, 139, 255)"}
                        />
                        <Technologie
                            nom={"Prisma"}
                            texte={"Prisma"}
                            type={"baseDeDonnees"}
                            icone={"prisma"}
                            maitrise={30}
                            couleur={"rgb(72, 98, 113)"}
                        />
                    </div>
                </div>
                <div className="liste-technologies">
                    <h2>{t('main.technologies.autres.titre')}</h2>
                    <div>
                        <Technologie
                            nom={"Docker"}
                            texte={"Docker"}
                            icone={"docker"}
                            maitrise={60}
                            couleur={"rgb(66, 157, 255)"}
                        />
                        <Technologie
                            nom={"Git"}
                            texte={"Git"}
                            icone={"git"}
                            maitrise={60}
                            couleur={"rgb(255, 116, 94)"}
                        />
                        <Technologie
                            nom={"WinCC (Copyright Siemens)"}
                            texte={"WinCC"}
                            type={"application de supervision"}
                            maitrise={90}
                            couleur={"#26bfc6"}
                        />
                        <Technologie
                            nom={"AVEVA Plant Scada + Cicode (Copyright Schneider)"}
                            texte={"AVEVA Plant Scada"}
                            type={"application de supervision"}
                            maitrise={80}
                            couleur={"#3b1952"}
                        />
                    </div>
                </div>
                {/* <div className="liste-technologies">
                    <h2></h2>
                    <div>
                        
                    </div>
                </div> */}
            </div>
        </Section>
    </>
}