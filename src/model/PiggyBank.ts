import type {Owner} from "./Owner.ts";
import type {Background} from "./Background.ts";
import type {Donation} from "./Donation.ts";

export type PiggyBank = {
    id: number,
    owner: Owner,
    balance: number
    background: Background
    donations: Donation[]
}