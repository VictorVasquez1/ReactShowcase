// src/components/Header/Header.tsx
import { useI18n } from "../../context/I18nContext";
import esFlag from "../../images/es-flag.png";
import enFlag from "../../images/en-flag.png";

export function Header() {
  const { language, setLanguage, t } = useI18n();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-around", // menos pegado que space-between
        alignItems: "center",
        backgroundColor: "#007BFF", // azul
        padding: "10px 20px",
        color: "white",
      }}
    >
      {/* Sección izquierda: Texto fijo traducible */}
      <h1 style={{ margin: 0 }}>{t("title")}</h1>

      {/* Sección derecha: Banderas */}
      <div style={{ display: "flex", gap: "8px" }}>
        <img
          src={esFlag}
          alt="Español"
          style={{ width: "24px", cursor: "pointer" }}
          onClick={() => setLanguage("es")}
        />
        <img
          src={enFlag}
          alt="Inglés"
          style={{ width: "24px", cursor: "pointer" }}
          onClick={() => setLanguage("en")}
        />
      </div>
    </header>
  );
}
