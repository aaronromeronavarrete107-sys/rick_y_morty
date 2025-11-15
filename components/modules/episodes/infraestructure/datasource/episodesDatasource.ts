import { EpisodesResponse } from "../../domain/episode";

const url = "https://rickandmortyapi.com/api";

export async function fetchEpisodes(page: number = 1): Promise<EpisodesResponse> {

    //generar url ue vamos a consumir
    // const url= 'https://rickandmortyapi.com/api/character/?page='+ page ; 
    //interpolacion de cadena
    const response = await fetch(`${url}/episode?page=${page}`);

    if (!response.ok) {
        throw new Error("Fallo en cargar episodios");
    }

    return response.json();
}

export type { EpisodesResponse };

