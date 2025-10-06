import {Controller, useFormContext, useWatch} from "react-hook-form";
import {Stack, TextField} from "@mui/material";
import {DonateInput} from "./DonationInput.tsx";
import type {DonationFormValues} from "./AddDonationDialog.tsx";

const MAX_SHORT_MESSAGE_LENGTH = 40
const MAX_LONG_MESSAGE_LENGTH = 200

export function DonationFormFields() {
    const {
        control,
        register,
        formState: {errors},
    } = useFormContext<DonationFormValues>()

    const watchedAmount = useWatch({control, name: "amount",});

    return (
        <Stack spacing={2}>
            <Controller
                name="amount"
                control={control}
                render={({field: {value, onChange}}) => (
                    <DonateInput
                        presets={[10, 20, 50,   100, 200]}
                        amount={watchedAmount ?? value ?? 0}
                        setAmount={onChange}
                    />
                )}
            />

            <TextField
                label="Short Message"
                fullWidth
                error={!!errors.shortMessage}
                helperText={errors.shortMessage?.message}
                slotProps={{input: {inputProps: {maxLength: MAX_SHORT_MESSAGE_LENGTH}}}}
                {...register("shortMessage")}
            />

            <TextField
                label="Long Message"
                fullWidth
                multiline
                sx={{minWidth: '25rem'}}
                rows={3}
                error={!!errors.longMessage}
                helperText={errors.longMessage?.message}
                slotProps={{input: {inputProps: {maxLength: MAX_LONG_MESSAGE_LENGTH}}}}
                {...register("longMessage")}
            />
        </Stack>
    )
}
