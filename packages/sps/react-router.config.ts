import { readFileSync } from "node:fs";
import type { Config } from "@react-router/dev/config";

const prompts: { id: string }[] = JSON.parse(
	readFileSync(new URL("./app/.server/prompts.json", import.meta.url), "utf8"),
);

// Fully static: every page is rendered to HTML at build time.
export default {
	ssr: false,
	prerender: ({ getStaticPaths }) => [
		...getStaticPaths(),
		...prompts.map(({ id }) => `/prompt/${id}`),
	],
} satisfies Config;
