import {
    defineConfig,
    presetWind3,
    transformerDirectives,
    transformerVariantGroup,
} from "unocss";

export default defineConfig({
    presets: [presetWind3()],
    transformers: [transformerDirectives(), transformerVariantGroup()],
    theme: {
        fontFamily: {
            mono: "Martian Mono",
        },
        colors: {
            themeBlack: "#121212",
            themeAccent: "#71e795",
        },
    },
});
