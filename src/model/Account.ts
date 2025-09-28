import type {Owner} from "./Owner.ts";
import type {Background} from "./Background.ts";

export type Account = {
    id: number,
    owner: Owner,
    balance: number
    background: Background
}