import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import type {Donation, NewDonation} from "../model/Donation.ts";
import {addDonation, getDonationsByPiggyBank} from "../services/dataService.ts";
import type {PiggyBank} from "../model/PiggyBank.ts";

export function useAddDonation(piggybankId: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (newDonation: NewDonation) => {
                return addDonation(newDonation)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['piggyBank', piggybankId]}),
        })

    return {
        isPending,
        isError,
        addNewDonation: mutate,
    }
}
export function useDonationsByPiggyBank(piggyBank: PiggyBank) {
    const { /*isLoading, isError, */data: donations } = useQuery<Donation[]>({
        queryKey: ["donations"],
        queryFn: () => getDonationsByPiggyBank(piggyBank),
    });

    return {
        // isLoading,
        // isError,
        donations: donations ?? []
    };
}
