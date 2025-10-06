import {MenuItem, Select} from '@mui/material'
import {useContext} from 'react'
import CurrencyContext from "../contexts/CurrencyContext.ts";

export function CurrencySelector() {
    const {currencies, selectedCurrency, setSelectedCurrency} = useContext(CurrencyContext)

    function handleChange(currencySymbol: string) {
        const chosenCurrency = currencies.find((obj) => obj.symbol === currencySymbol)
        if (chosenCurrency) setSelectedCurrency(chosenCurrency)
    }

    return currencies.length > 1 ? (
        <Select
            size="small"
            variant={"outlined"}
            value={selectedCurrency.symbol}
            label="Currency"
            onChange={(event) => handleChange(event.target.value)}
        >
            {currencies.map((currency) => (
                <MenuItem key={currency.symbol} value={currency.symbol}>
                    {currency.symbol}
                </MenuItem>
            ))}
        </Select>
    ) : (
        <></>
    )
}
