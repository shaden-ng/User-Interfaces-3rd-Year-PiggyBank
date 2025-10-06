import {createContext} from 'react'
import type {Currency} from "../model/Currency.ts";

export interface CurrencyContext {
    currencies: Currency[]
    selectedCurrency: Currency
    setSelectedCurrency: (currency: Currency) => void
}

export default createContext<CurrencyContext>({
    currencies: [],
    selectedCurrency: {name: 'Euro', symbol: '€', conversionRate: 1},
    setSelectedCurrency: () => {
    },
})
