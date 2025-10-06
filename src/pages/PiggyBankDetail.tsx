import {Link, useParams} from "react-router";
import {usePiggyBank, useUpdatePiggyBank} from "../hooks/usePiggyBanks.ts";
import {PiggyBankView} from "../components/PiggyBankView.tsx";
import {DonationList} from "../components/DonationList.tsx";
import {
    Button, CircularProgress,
    Stack,
    Typography
} from "@mui/material";
import {useContext, useState} from "react";
import {useAddDonation, useDonationsByPiggyBank} from "../hooks/useDonations.ts";
import {CurrencySelector} from "../components/CurrencySelector.tsx";
import AddDonationDialog, {type DonationFormValues} from "../components/AddDonationDialog.tsx";
import {convertFromCurrency} from "../services/utils/currencyUtils.ts";
import CurrencyContext from "../contexts/CurrencyContext.ts";

const hardCodedSponsor = {
    id: '6',
    name: 'Diddy',
    image: "https://media.tenor.com/SKgvs1DwZ8QAAAAe/diddy.png",
}

function PiggyBankDetail() {
    const {id} = useParams<{ id: string }>()
    const {piggyBank, isLoading, isError: isErrorLoading} = usePiggyBank(id!)
    const {updatePiggyBankMutation, isPending, isError: isErrorUpdating} = useUpdatePiggyBank()
    const {donations} = useDonationsByPiggyBank(piggyBank!)
    const {isPending: isPendingAddDonation, isError: isErrorAddDonation, addNewDonation} = useAddDonation(id!)
    const {selectedCurrency} = useContext(CurrencyContext)

    // const [openDialog, setOpenDialog] = useState(false);

    const [isAddDonationDialogOpen, setAddDonationDialogOpen] = useState(false)

    if (isLoading || isPending|| isPendingAddDonation) {
        return <CircularProgress/>
    }

    if (isErrorLoading || isErrorUpdating || !piggyBank || isErrorAddDonation) {
        return <div>Error!</div>
    }

    function handleAddDonation(donation: DonationFormValues) {
        addNewDonation({
            ...donation,
            amount: convertFromCurrency(selectedCurrency, donation.amount),
            piggybankId: id!,
            sponsor: hardCodedSponsor,
            timestamp: new Date()
        })
        setAddDonationDialogOpen(false)
    }

    return (
        <div>
            <Link to={"/piggybanks"} className={"controls"}>
                <button>Home</button>
            </Link>
            <div>
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                >
                    {/* Heading */}
                    <Typography
                        variant="h5"
                        sx={{fontWeight: "bold", fontSize: "2.5rem"}}
                    >
                        Your donations to {piggyBank.owner.name}
                    </Typography>

                    {/* Donate button */}
                    <Button
                        variant="contained"
                        sx={{
                            m: 4, fontWeight: "bold",
                            // color: "black",
                            backgroundColor: "rgb(90, 0, 40)",
                            "&:hover": {
                                transform: "scale(1.30)"
                            }
                        }}
                        onClick={() => setAddDonationDialogOpen(true)}
                    >
                        DONATE
                    </Button>
                </Stack>
                <CurrencySelector/>
            </div>
            <div className={"piggy-bank-donation"}>
                <PiggyBankView piggyBank={piggyBank} onBackgroundUpdated={(background) => {
                    updatePiggyBankMutation({...piggyBank, background: background})
                }}/>
                <div>
                    <DonationList piggyBank={piggyBank} donations={donations}></DonationList>
                </div>
            </div>
            {/* Donation dialog */}
            {/*<DonationDialog*/}
            {/*    piggyBank={piggyBank}*/}
            {/*    isOpen={openDialog}*/}
            {/*    onClose={() => setOpenDialog(false)}*/}
            {/*/>*/}
            <AddDonationDialog
            isOpen={isAddDonationDialogOpen}
            onAddDonation={handleAddDonation}
            onClose={() => setAddDonationDialogOpen(false)}>
            </AddDonationDialog>
        </div>
    );
}

export default PiggyBankDetail