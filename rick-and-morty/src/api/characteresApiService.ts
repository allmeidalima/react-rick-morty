import axios from "axios";
import type { ApiResponse } from "../types/ApiResults";
import type { Character } from "../types/Character";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL_CHARACTERS
});

export const getAllCharacteres = () : Promise<ApiResponse<Character>> => {
    return apiClient.get("").then((res: { data: ApiResponse<Character>; }) => res.data);
}

export const getAllCharacteresById = (id: number) : Promise<Character> => {
    return apiClient.get(`/${id}`).then((res: { data: Character; }) => res.data);
}

export const getAllCharacteresByName = (name: string) : Promise<ApiResponse<Character>> => {
    return apiClient.get(`/?name=${name}`).then((res: { data: ApiResponse<Character>; }) => res.data);
}

export const getAllCharacteresByGender = (gender: string) : Promise<ApiResponse<Character>> => {
    return apiClient.get(`/?gender=${gender}`).then((res: { data: ApiResponse<Character>; }) => res.data);
}

export const getAllCharacteresByStatus= (status: string) : Promise<ApiResponse<Character>> => {
    return apiClient.get(`/?status=${status}`).then((res: { data: ApiResponse<Character>; }) => res.data);
}