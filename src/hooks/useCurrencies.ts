import {useQuery} from "@tanstack/react-query";
import {getAllCurrencies, getCurrency} from "../services/dataService.ts";
import type {Currency} from "../model/Currency.ts";

export function useCurrency(symbol: string) {
    const { isLoading, isError, data: currency } = useQuery<Currency>({
        queryKey: ["currencies", symbol],
        queryFn: () => getCurrency(symbol),
    });

    return {
        isLoading,
        isError,
        currency: currency
    };
}

export function useCurrencies() {
    const { isLoading, isError, data: currencies } = useQuery<Currency[]>({
        queryKey: ["currencies"],
        queryFn: getAllCurrencies,
    });

    return {
        isLoading,
        isError,
        currencies: currencies
    };
}