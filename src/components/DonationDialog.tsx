// import {useAddDonation} from "../hooks/useDonations.ts";
// import {DonationForm, type DonationFormData} from "./DonationForm.tsx";
// import {Dialog} from "@mui/material";
// import type {PiggyBank} from "../model/PiggyBank.ts";
//
// const hardCodedSponsor = {
//     id: '6',
//     name: 'Grandma',
//     image: "https://media.tenor.com/SKgvs1DwZ8QAAAAe/diddy.png",
// }
//
// interface DonationDialogProps {
//     piggyBank: PiggyBank
//     isOpen: boolean
//     onClose: () => void
// }
//
// export function DonationDialog({piggyBank, isOpen, onClose}: DonationDialogProps) {
//     const {isPending, isError, addNewDonation} = useAddDonation(piggyBank.id)
//
//     function handleSumbit(donation: DonationFormData) {
//         addNewDonation({
//             ...donation,
//             piggybankId: piggyBank.id,
//             sponsor: hardCodedSponsor,
//             timestamp: new Date()
//         })
//         onClose()
//     }
//
//     if (isPending) {
//         return <div>Creating donation...</div>
//     }
//     if (isError) {
//         return <div>Error creating donation!</div>
//     }
//
//     return (
//         <Dialog open={isOpen} onClose={onClose}>
//             <DonationForm onSubmit={handleSumbit}/>
//         </Dialog>
//     )
// }
