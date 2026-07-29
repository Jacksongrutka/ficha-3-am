import { Item } from "./item/item";

export interface Inventario{
    dinheiro: number;
    pontosThanatos: number;
    item: Item[];
}