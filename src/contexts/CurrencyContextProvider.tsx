import type {Currency} from "../model/Currency.ts";
import {Alert, CircularProgress} from "@mui/material";
import {useCurrencies} from "../hooks/useCurrencies.ts";
import {type PropsWithChildren, useState} from "react";
import CurrencyContext from "./CurrencyContext.ts";

export default function CurrencyContextProvider({children}: PropsWithChildren) {
    const [selectedCurrency , setSelectedCurrency] = useState<Currency | undefined>(undefined)
    const {isLoading, isError, currencies} = useCurrencies()

    if (isLoading) {
        return <CircularProgress/>
    }

    if (isError || !currencies || currencies.length === 0) {
        return <Alert severity="error"> Error loading currencies</Alert>
    }

    if (!selectedCurrency) {
        setSelectedCurrency(currencies[0])
        return <CircularProgress/>
    }

    return (
        <CurrencyContext.Provider
            value={{currencies, selectedCurrency, setSelectedCurrency}}>{children}
        </CurrencyContext.Provider>
    )

}