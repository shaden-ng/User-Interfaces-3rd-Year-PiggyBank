import {Card, CardActionArea, CardContent, CardMedia, Typography} from "@mui/material"
import type {Owner} from "../model/Owner.ts"

interface OwnerCardProps {
    owner: Owner
}

export function OwnerCard({owner}: OwnerCardProps) {
    return (
        <Card sx={{width: 200}} variant="outlined">
            <CardActionArea sx={{
                p: 1,
            }}>
                <CardMedia component="img" sx={{
                    height: 280,
                    objectFit: "cover",
                    objectPosition: "top",
                }}
                           image={owner.image}
                           alt="piggybank owner"/>
                <CardContent>
                    <Typography gutterBottom variant="h4" component="div" sx={{textAlign: 'center'}}>
                        {owner.name}
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    )
}
