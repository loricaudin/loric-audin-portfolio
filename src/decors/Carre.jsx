import { memo } from "react";
import "../App.scss";

function Carre({ taille, x, y, couleur }) {
    const styleCarre = {
        position: "absolute",
        left: x,
        top: y,
        width: taille,
        height: taille,
        borderRadius: "15%",
        boxShadow: "16px 16px 30px rgba(0, 0, 0, 0.5), -8px -8px 20px rgba(0, 0, 0, 0.1)",
        zIndex: -1,
        background: couleur
            ? couleur
            : "linear-gradient(to bottom, var(--couleur-principale), var(--couleur-secondaire))",
    };

    return (
        <span className="carre">
            <span style={styleCarre} />
        </span>
    );
}

export default memo(Carre);
