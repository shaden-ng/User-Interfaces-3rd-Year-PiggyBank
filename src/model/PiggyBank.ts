import type {Owner} from "./Owner.ts";
import type {Background} from "./Background.ts";

export type PiggyBank = {
    id: string,
    owner: Owner,
    balance: number
    background: Background
}