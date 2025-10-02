import type {PiggyBank} from "../model/PiggyBank.ts";
import {Stack} from "@mui/material";
import {DonationCard} from "./DonationCard.tsx";
import type {Donation} from "../model/Donation.ts";

interface DonationListProps {
    piggyBank: PiggyBank;
    donations: Donation[];
}

export function DonationList({piggyBank, donations}: DonationListProps) {
    const filteredDonations = donations.filter(
        donation => donation.piggybankId === piggyBank.id
    );

    return (
        <Stack spacing={2} sx={{mt: 1}}>
            {(filteredDonations ?? []).map((donation: Donation) => (
                <DonationCard donation={donation} key={donation.id}/>
            ))}
        </Stack>
    )
}