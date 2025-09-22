import type {Owner} from "./Owner.ts";

export type Account = {
    id: number,
    owner: Owner,
    balance: number
}