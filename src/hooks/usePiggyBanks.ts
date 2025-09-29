import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getPiggyBank, getAllPiggyBanks, updatePiggyBank} from "../services/dataService.ts";
import type {PiggyBank} from "../model/PiggyBank.ts";


export function usePiggyBanks() {
    const { isLoading, isError, data: piggyBanks } = useQuery<PiggyBank[]>({
        queryKey: ["piggyBanks"],
        queryFn: getAllPiggyBanks,
    });

    return {
        isLoading,
        isError,
        piggyBanks: piggyBanks
    };
}

export function usePiggyBank(id: string){
    const {isLoading, isError, data: piggyBank} = useQuery({
        queryKey: ['piggyBanks', id],
        queryFn: () => getPiggyBank(id),
    })

    return {
        isLoading,
        isError,
        piggyBank: piggyBank
    }
}

export function useUpdatePiggyBank() {
    const queryClient = useQueryClient()

    const {mutate: updatePiggyBankMutation, isPending, isError, error} = useMutation({
        mutationFn: (piggyBank: PiggyBank) => updatePiggyBank(piggyBank),
        onSuccess: async (piggyBank: PiggyBank) => {
            await queryClient.invalidateQueries({queryKey: ["piggyBanks"]})
            await queryClient.invalidateQueries({queryKey: ["piggyBank", piggyBank.id]})
        }
    })
    return {updatePiggyBankMutation: updatePiggyBankMutation, isPending, isError, error}
}
