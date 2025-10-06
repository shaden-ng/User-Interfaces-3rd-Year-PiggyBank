import {Button, Dialog, DialogActions, DialogContent,} from "@mui/material"
import {FormProvider, useForm, useWatch} from "react-hook-form"
import {useContext} from "react"
import {zodResolver} from "@hookform/resolvers/zod"
import {DonationFormFields} from "./DonationFormFields"
import CurrencyContext from "../contexts/CurrencyContext.ts";
import {z} from "zod";

const MIN_SHORT_MESSAGE_LENGTH = 2
const MAX_SHORT_MESSAGE_LENGTH = 40
const MAX_LONG_MESSAGE_LENGTH = 200

const DEFAULTS = {
    amount: 10,
    shortMessage: "This is for you ❤️",
    longMessage: "",
}

const donateSchema = z.object({
    amount: z.number().min(1, "Amount must be at least 1"),
    shortMessage: z
        .string()
        .min(MIN_SHORT_MESSAGE_LENGTH, `Min ${MIN_SHORT_MESSAGE_LENGTH} characters`)
        .max(MAX_SHORT_MESSAGE_LENGTH, `Max ${MAX_SHORT_MESSAGE_LENGTH} characters`),
    longMessage: z
        .string()
        .max(MAX_LONG_MESSAGE_LENGTH, `Max ${MAX_LONG_MESSAGE_LENGTH} characters`)
        .default(""),
})

export type DonationFormValues = z.infer<typeof donateSchema>;

interface DonationDialogProps {
    isOpen: boolean;
    onAddDonation: (values: DonationFormValues) => void;
    onClose: () => void;
}

function AddDonationDialog({isOpen, onAddDonation, onClose}: DonationDialogProps) {
    const methods = useForm({
        resolver: zodResolver(donateSchema),
        defaultValues: DEFAULTS
    })

    const {
        handleSubmit,
        reset,
        control,
        formState: {isSubmitting},
    } = methods

    const {selectedCurrency} = useContext(CurrencyContext)
    const amount = useWatch({
        control,
        name: "amount",
        defaultValue: DEFAULTS.amount,
    })

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onAddDonation)} noValidate>
                    <DialogContent>
                        <DonationFormFields/>
                    </DialogContent>

                    <DialogActions>
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                            disabled={isSubmitting}
                        >
                            Donate {amount}
                            {selectedCurrency.symbol}
                        </Button>

                        <Button
                            onClick={() => reset({...DEFAULTS, shortMessage: ""})}
                        >
                            Clear
                        </Button>

                        <Button onClick={onClose}>
                            Cancel
                        </Button>
                    </DialogActions>
                </form>
            </FormProvider>
        </Dialog>
    )
}

export default AddDonationDialog
