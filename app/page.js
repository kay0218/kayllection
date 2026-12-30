import DesktopIcons from "@/components/desktop-icons";
import KayLogo from "@/components/kay-logo";
import Nav from "@/components/nav-bg";
import "./stylesheet.scss";
import SolarSystem from "@/components/solar-system";

export default function Home() {
  return (
    <div className="App">
      {/* <header>
        <h1>Solar system</h1>
        <button id="pause">Pause</button>
        <label> Speed <input id="speed" type="range" min="0" max="5" step="0.1" /> </label>
      </header> */}
      {/* <canvas id="sky" aria-label="Planets orbiting the Sun"> */}
        <SolarSystem />
      {/* </canvas> */}
      {/* <DesktopIcons /> */}
      {/* <KayLogo /> */}
      <Nav /> 
    </div>
  );
}
