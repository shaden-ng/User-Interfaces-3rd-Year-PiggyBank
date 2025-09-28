import axios from 'axios';
import type {Account} from "../model/Account.ts";

export async function getAccount(id: string){
    const {data: account} = await axios.get<Account>(`/accounts/${id}`);
    return account;
}

export async function getAllAccounts(){
    const {data: accounts} = await axios.get<Account[]>("/accounts");
    return accounts;
}

export async function updateAccount(account: Account) {
    const {data: updatedAccount} = await axios.put<Account>(`/accounts/${account.id}`, account)
    return updatedAccount
}