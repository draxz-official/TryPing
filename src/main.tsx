import { render } from "preact";
import { frameBust } from "./security";
import { App } from "./ui/App";
import { watchOnline } from "./ui/connection";
import { registerServiceWorker } from "./ui/pwa";
import { startLocalization } from "./ui/i18n";

if (!frameBust()) {
  const root = document.getElementById("app");
  if (root) {
    render(<App />, root);
    startLocalization();
  }
  registerServiceWorker();
  watchOnline();
}
