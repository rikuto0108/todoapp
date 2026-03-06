import { App } from "./src/App.js";

console.log("index.js: loaded");
const app = new App();
app.mount();

window.addEventListener("beforeunload", () => {
  app.unmount();
})
