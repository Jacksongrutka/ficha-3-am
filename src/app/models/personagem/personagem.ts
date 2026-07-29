import { InforcacoesDoPersonagem } from "./informacaoPersonagem/informacoesDoPersonagem";
import { Atributos } from "./atributos";
import { Status } from "./status/status";
import { Pericia } from "./pericia/pericia";
import { Ataques } from "./ataques";

export interface Personagem{
    informacaoPersonagem: InforcacoesDoPersonagem;
    atributos: Atributos;
    status: Status;
    pericias: Pericia[];
    ataques: Ataques[];
}