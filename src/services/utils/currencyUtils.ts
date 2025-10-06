import type {Currency} from "../../model/Currency.ts";

export function convertToCurrency(amount: number, to: Currency){
    return amount * to.conversionRate
}

export function convertFromCurrency(from: Currency, amount: number){
    return amount / from.conversionRate
}
