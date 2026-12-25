import type { Idioma } from "@/lib/rotas";
import { copy as pt, type Copy } from "./pt";
import { en } from "./en";
import { es } from "./es";

export const COPIAS: Record<Idioma, Copy> = { pt, en, es };
