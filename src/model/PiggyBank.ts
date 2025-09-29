import type {Owner} from "./Owner.ts";
import type {Background} from "./Background.ts";

export type PiggyBank = {
    id: number,
    owner: Owner,
    balance: number
    background: Background
}