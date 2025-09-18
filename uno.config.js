// uno.config.ts
import { defineConfig, presetUno } from "unocss";

export default defineConfig({
    presets: [presetUno()],
    theme: {
        colors: {
            primary: "#353839",
            sec: "#FFD700",
            accent: "#E5E4E2",
            thrd:"#2B2D2E"
        }
    },
    fontFamily: {
        mont: ["Montserrat", "sans-serif"],
    },
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
});
