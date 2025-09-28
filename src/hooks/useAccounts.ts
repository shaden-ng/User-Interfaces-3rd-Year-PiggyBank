import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getAccount, getAllAccounts, updateAccount} from "../services/dataService.ts";
import type {Account} from "../model/Account.ts";


export function useAccounts() {
    const { isLoading, isError, data: accounts } = useQuery<Account[]>({
        queryKey: ["accounts"],
        queryFn: getAllAccounts,
    });

    return {
        isLoading,
        isError,
        accounts
    };
}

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

export function useUpdateAccount() {
    const queryClient = useQueryClient()

    const {mutate: updateAccountMutation, isPending, isError, error} = useMutation({
        mutationFn: (account: Account) => updateAccount(account),
        onSuccess: async (account: Account) => {
            await queryClient.invalidateQueries({queryKey: ["accounts"]})
            await queryClient.invalidateQueries({queryKey: ["account", account.id]})
        }
    })
    return {updateAccountMutation, isPending, isError, error}
}
