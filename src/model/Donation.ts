export type Donation = {
    id: string
    amount: number
    timestamp: Date
    piggybankId: string
    shortMessage: string
    longMessage: string
    sponsor: {
        id: string
        name: string
        image: string
    }
}

export type NewDonation = Omit<Donation, "id">
