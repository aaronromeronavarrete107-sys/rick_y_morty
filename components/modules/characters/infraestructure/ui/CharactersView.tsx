import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CharactersResponse, fetchCharacters } from "../datasource/charactersDatasource";
import CharacterCard from "./CharacterCard";

// Datos de personajes
export function CharactersView() {
    const [page, setPage] = useState(1);
    const [data, setData] = useState<CharactersResponse | null>(null);

    // llamar a la API cuando cambie el numero de pagina
    useEffect(() => {
        fetchCharacters(page)
            .then((response) => {
                setData((response));
            })
            .catch(() => {
                Alert.alert("Opps! ,", "Algo salio mal ");
            });
    }, [page]);

    return (
        <View style={styles.container}>
            <View style={styles.textSection}>
                <Text style={styles.textTitle}>personajes: {data?.info.count}</Text>

                <View style={styles.buttonsContainer}>
                    <TouchableOpacity
                        onPress={() => setPage(page - 1)}
                        disabled={!data?.info.prev}
                    >
                        <Text style={styles.buttonText}>Anterior</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => setPage(page + 1)}
                        disabled={!data?.info.next}
                    >
                        <Text style={styles.buttonText}>Siguiente</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={data?.results}
                renderItem={({ item }) => <CharacterCard character={item} />}
                keyExtractor={item => item.id.toString()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        gap: 25,
        paddingTop: 60, // baja todo el contenido
    },
    textSection: {
        marginTop: 40, // baja la parte del texto y botones
        alignItems: "center", // centra horizontalmente
    },
    textTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
    },
    buttonsContainer: {
        flexDirection: "column", // uno debajo del otro
        alignItems: "center",
        marginTop: 10,
        gap: 10, // separación entre los textos
    },
    buttonText: {
        fontSize: 16,
        color: "#000", // texto negro simple
        fontWeight: "500",
    },
});


