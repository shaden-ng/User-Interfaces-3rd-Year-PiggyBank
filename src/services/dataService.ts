import axios from 'axios';
import type {PiggyBank} from "../model/PiggyBank.ts";
import type {Donation, NewDonation} from "../model/Donation.ts";
import type {Currency} from "../model/Currency.ts";

export async function getPiggyBank(id: string){
    const {data: piggyBank} = await axios.get<PiggyBank>(`/piggyBanks/${id}? embed=donations`);
    return piggyBank;
}

export async function getAllPiggyBanks(){
    const {data: piggyBanks} = await axios.get<PiggyBank[]>("/piggyBanks");
    return piggyBanks;
}

export async function updatePiggyBank(piggyBank: PiggyBank) {
    const {data: updatedPiggyBank} = await axios.put<PiggyBank>(`/piggyBanks/${piggyBank.id}`, piggyBank)
    return updatedPiggyBank
}

export async function addDonation(donation: NewDonation){
    const {data: newDonation} = await axios.post<Donation>("/donations", donation)
    return newDonation
}

export async function getDonationsByPiggyBank(piggyBank: PiggyBank){
    const {data: donations} = await axios.get<Donation[]>(`/donations?piggyBankId=${piggyBank.id}`);
    return donations;
}

export async function getCurrency(symbol: string){
    const {data: donation} = await axios.get<Currency>(`/currencies?symbol=${symbol}`);
    return donation;
}

export async function getAllCurrencies(){
    const {data: donations} = await axios.get<Currency[]>(`/currencies`);
    return donations;
}