import "@fontsource/baloo-bhaijaan-2/800.css";
import "@fontsource/cairo/700.css";
import "@fontsource/montserrat/700.css";
import { continueRender, delayRender } from "remotion";

const handle = delayRender("Loading fonts");
Promise.all([
  document.fonts.load("800 100px 'Baloo Bhaijaan 2'", "التطوّر بالتدريب"),
  document.fonts.load("700 40px 'Cairo'", "التطوّر مش بيحصل"),
  document.fonts.load("700 40px 'Montserrat'", "arabshenmo.com +218"),
])
  .then(() => document.fonts.ready)
  .then(() => continueRender(handle))
  .catch((e) => {
    console.error(e);
    continueRender(handle);
  });
