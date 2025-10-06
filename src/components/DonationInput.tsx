import {useContext} from "react";
import CurrencyContext from "../contexts/CurrencyContext.ts";
import {InputAdornment, Stack, TextField, ToggleButton, ToggleButtonGroup} from "@mui/material";

export interface DonateInputProps {
    presets: number[]
    amount: number
    setAmount: (amount: number) => void
}

export function DonateInput({presets, amount, setAmount}: DonateInputProps) {
    const {selectedCurrency} = useContext(CurrencyContext)
    return (
        <Stack sx={{gap: 2, mx: "auto"}}>
            <ToggleButtonGroup value={amount} exclusive onChange={(_, value) => setAmount(Number(value))}>
                {presets.map((preset, index) => (
                    <ToggleButton key={index} value={preset} color="primary">
                        {preset}
                        {selectedCurrency.symbol}
                    </ToggleButton>
                ))}
            </ToggleButtonGroup>
            <TextField
                value={amount}
                slotProps={{
                    input: {
                        inputProps: {min: 1, step: 1},
                        endAdornment: <InputAdornment position="end">{selectedCurrency.symbol}</InputAdornment>,
                    },
                }}
                type="number"
                size="small"
                onChange={(event) => {
                    const value = Number(event.target.value)
                    setAmount(value < 1 ? 1 : value)
                }}
                label="Amount"
            ></TextField>
        </Stack>
    )
}