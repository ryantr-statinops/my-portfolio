import { createRoot } from "react-dom/client";
import DesktopProjectHub from "../../app/views/desktop/sections/DesktopProjectHub";
import { fixtureProjects } from "./projects";
import "./styles.css";

const theme = localStorage.getItem("theme") ?? "dark";
document.documentElement.classList.toggle("dark", theme === "dark");
createRoot(document.getElementById("root")!).render(<DesktopProjectHub defaultExpanded={true} projects={new URLSearchParams(location.search).has("empty") ? [] : fixtureProjects} />);
