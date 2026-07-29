import { Poder } from "./poderes/poder";
import { Ritual } from "./rituais/ritual";
import { Tracos } from "./tracos/tracos";

export interface Habilidades{
    poderes: Poder[];
    rituais: Ritual[];
    tracos: Tracos[];
}