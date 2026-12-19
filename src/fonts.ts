import { loadFont } from "@remotion/google-fonts/Montserrat";

// Carga Montserrat una sola vez. Los estilos usan el nombre literal 'Montserrat'
// para que sigan siendo editables en Remotion Studio.
loadFont("normal", {
  weights: ["600", "800", "900"],
  subsets: ["latin", "latin-ext"],
});
