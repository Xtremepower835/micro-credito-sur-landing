import "./styles.css";

const version = import.meta.env.VITE_APP_VERSION || "dev";
const el = document.getElementById("version");
if (el) el.textContent = `Versión: ${version}`;
