import axios from 'axios';
import type {PiggyBank} from "../model/PiggyBank.ts";

export async function getPiggyBank(id: string){
    const {data: piggyBank} = await axios.get<PiggyBank>(`/piggyBanks/${id}? embed=donations`);
    return piggyBank;
}

export async function getAllPiggyBanks(){
    const {data: piggyBank} = await axios.get<PiggyBank[]>("/piggyBanks");
    return piggyBank;
}

export async function updatePiggyBank(piggyBank: PiggyBank) {
    const {data: updatedPiggyBank} = await axios.put<PiggyBank>(`/piggyBanks/${piggyBank.id}`, piggyBank)
    return updatedPiggyBank
}