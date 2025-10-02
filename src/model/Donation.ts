export type Donation = {
    id: string
    amount: number
    timestamp: Date
    piggybankId: number
    shortMessage: string
    longMessage: string
    sponsor: {
        id: string
        name: string
        image: string
    }
}