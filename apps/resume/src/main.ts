import { createApp, createSSRApp } from "vue";
import App from "./App.vue";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource-variable/noto-sans-tc";
import "./style.css";

const app = document.querySelector("#app")?.hasChildNodes()
  ? createSSRApp(App)
  : createApp(App);
app.mount("#app");
