import {Link, useParams} from "react-router";
import {usePiggyBank, useUpdatePiggyBank} from "../hooks/usePiggyBanks.ts";
import {PiggyBankView} from "../components/PiggyBankView.tsx";
import {DonationList} from "../components/DonationList.tsx";
import {Button, Stack, Typography} from "@mui/material";
import {useState} from "react";
import {DonationDialog} from "../components/DonationDialog.tsx";
import {useDonationsByPiggyBank} from "../hooks/useDonations.ts";

function PiggyBankDetail() {
    const {id} = useParams<{ id: string }>()
    const {piggyBank, isLoading, isError: isErrorLoading} = usePiggyBank(id!)
    const {updatePiggyBankMutation, isPending, isError: isErrorUpdating} = useUpdatePiggyBank()
    const {donations} = useDonationsByPiggyBank(piggyBank!)

    const [openDialog, setOpenDialog] = useState(false);

    if (isLoading || isPending) {
        return <div>Operation in progress...</div>
    }

    if (isErrorLoading || isErrorUpdating || !piggyBank) {
        return <div>Error!</div>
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
                        onClick={() => setOpenDialog(true)}
                    >
                        DONATE
                    </Button>
                </Stack>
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
            <DonationDialog
                piggyBank={piggyBank}
                isOpen={openDialog}
                onClose={() => setOpenDialog(false)}
            />
        </div>
    );
}

export default PiggyBankDetail