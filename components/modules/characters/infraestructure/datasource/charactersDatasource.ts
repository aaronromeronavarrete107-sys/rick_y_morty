import { Character } from "../../domain/character";

// tipo de respuesta de la api 
export type CharactersResponse ={
    info: {
        count: number,
        pages: number,
        next?: string,
        prev?: string,
    },
    results: Character[],

}

/**consumir la Api de personajes 
 * por numero de paginas  
 */
export async function fetchCharacters(page: number): Promise <CharactersResponse> {

    //generar url ue vamos a consumir
  // const url= 'https://rickandmortyapi.com/api/character/?page='+ page ; 
  //interpolacion de cadena
 const url= `https://rickandmortyapi.com/api/character/?page=${page}`; 

 //consumir api
 const response = await fetch(url);
 //convertir la respuesta a objeto js 
 const data = await response.json();

return data;
}