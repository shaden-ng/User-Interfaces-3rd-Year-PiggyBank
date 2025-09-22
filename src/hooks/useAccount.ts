import {useQuery} from "@tanstack/react-query";
import {getAccount, getAllAccounts} from "../services/dataService.ts";
import type {Account} from "../model/Account.ts";

export function useAccount(id: string){
    const {isLoading, isError, data: account} = useQuery({
        queryKey: ['account', id],
        queryFn: () => getAccount(id),
    })

    return {
        isLoading,
        isError,
        account
    }
}

export function useAccounts() {
    const { isError, error, data: accounts } = useQuery<Account[]>({
        queryKey: ["accounts"],
        queryFn: getAllAccounts,
    });

    return {
        isError,
        error,
        accounts: accounts ?? [], // safe fallback
    };
}