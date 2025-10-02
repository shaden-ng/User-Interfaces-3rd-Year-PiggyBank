import type {Donation} from "../model/Donation.ts";
import {Avatar, Box, Card, CardContent, Typography} from "@mui/material";

interface DonationCardProps {
    donation: Donation
}

export function DonationCard({donation}: DonationCardProps) {
    function getDaysAgo(timestamp: Date) {
        const donationDate = new Date(timestamp);
        const today = new Date();
        const diffMs = today.getTime() - donationDate.getTime();
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return "Today";
        if (diffDays === 1) return "1 day ago";
        return `${diffDays} days ago`;
    }
    
    return (
        <Card
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 2,
                borderRadius: 3,
                boxShadow: 2,
            }}
        >
            {/* Left side: Amount */}
            <Box
                sx={{
                    minWidth: 80,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    borderRight: "1px solid #e0e0e0",
                    pr: 2,
                }}
            >
                <Typography
                    variant="h4"
                    sx={{color: "rgb(90, 0, 40)", fontWeight: "bold"}}
                >
                    {donation.amount}
                </Typography>
                <Typography variant="subtitle1" sx={{color: "gray"}}>
                    €
                </Typography>
            </Box>

            {/* Middle content */}
            <CardContent sx={{flexGrow: 1}}>
                <Typography
                    variant="caption"
                    color="text.secondary"
                    gutterBottom
                >
                    {/*10 days ago*/}
                    {getDaysAgo(donation.timestamp)}
                </Typography>
                <Typography
                    variant="h6"
                    sx={{fontWeight: "bold", color: "rgb(90, 0, 40)"}}
                >
                    {donation.shortMessage}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {donation.longMessage}
                </Typography>
            </CardContent>

            {/* Right side: Avatar */}
            <Box sx={{pl: 2}}>
                <Avatar
                    alt={donation.sponsor.name}
                    src={donation.sponsor.image}
                    sx={{width: 56, height: 56}}
                />
            </Box>
        </Card>
    );
}