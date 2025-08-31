// uno.config.ts
import { defineConfig, presetUno } from "unocss";

export default defineConfig({
    presets: [presetUno()],
    theme: {
        colors: {
            primary: "#353839",
            sec: "#FFD700",
            accent: "#E5E4E2"
        }
    },
    fontFamily: {
        mont: ["Montserrat", "sans-serif"],
    },
});
