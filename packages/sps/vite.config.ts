import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
	plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
	// Its CommonJS entry breaks when Node imports it while prerendering the docs.
	ssr: { noExternal: ["react-syntax-highlighter"] },
});
