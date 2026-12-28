import type { Prompt } from "~/types/prompts";
import data from "./prompts.json";

// Snapshot of the retired API's database. Read at build time only, so this file
// never ends up in the client bundle.
export const prompts = data as Prompt[];

export const categories = [
	...new Set(prompts.flatMap((p) => p.metadata?.category ?? [])),
];
