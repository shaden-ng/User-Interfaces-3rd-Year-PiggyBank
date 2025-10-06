// import type {Donation} from "../model/Donation.ts";
// import {Button, Paper, Stack, TextField} from "@mui/material";
// import { useForm } from "react-hook-form";
//
// export type DonationFormData = Omit<Donation, "id" | "timestamp" | "piggybankId" | "sponsor">
//
// interface DonationFormProps {
//     onSubmit: (data : DonationFormData) => void;
// }
//
// export function DonationForm({onSubmit}: DonationFormProps) {
//     const {
//         register, handleSubmit, formState: {errors, isSubmitting},
//     } = useForm<DonationFormData>({
//         defaultValues: {
//             amount: 10,
//             shortMessage: "This is for you❤️",
//             longMessage: "",
//         }
//     });
//
//     return (
//         <Paper elevation={3} sx={{p: 3, borderRadius: 2}}>
//             <form onSubmit={handleSubmit(onSubmit)}>
//                 <Stack spacing={2}>
//                     {/* Amount */}
//                     <TextField
//                         label="Amount (€)"
//                         type="number"
//                         {...register("amount", {required: true, min: 1})}
//                         error={!!errors.amount}
//                         helperText={errors.amount && "Please enter a valid amount"}
//                     />
//
//                     {/* Short Message */}
//                     <TextField
//                         label="Short Message"
//                         {...register("shortMessage", {required: true, maxLength: 50})}
//                         error={!!errors.shortMessage}
//                         helperText={
//                             errors.shortMessage?.type === "required"
//                                 ? "Short message is required"
//                                 : errors.shortMessage?.type === "maxLength"
//                                     ? "Max 50 characters"
//                                     : ""
//                         }
//                     />
//
//                     {/* Long Message */}
//                     <TextField
//                         label="Long Message"
//                         multiline
//                         rows={3}
//                         {...register("longMessage")}
//                     />
//
//                     {/* Submit Button */}
//                     <Button
//                         type="submit"
//                         variant="contained"
//                         color="primary"
//                         disabled={isSubmitting}
//                     >
//                         {isSubmitting ? "Sending..." : "Send Donation"}
//                     </Button>
//                 </Stack>
//             </form>
//         </Paper>
//     );
// }