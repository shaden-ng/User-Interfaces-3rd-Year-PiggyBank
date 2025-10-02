import type {PiggyBank} from "../model/PiggyBank.ts";
import {Stack} from "@mui/material";
import {DonationCard} from "./DonationCard.tsx";
import type {Donation} from "../model/Donation.ts";

interface DonationListProps {
    piggyBank: PiggyBank;
}

export function DonationList({piggyBank}: DonationListProps) {
    return (
        <Stack spacing={2} sx={{mt: 1}}>
            {(piggyBank.donations ?? []).map((donation: Donation) => (
                <DonationCard donation={donation} key={donation.id}/>
            ))}
        </Stack>
    )
}