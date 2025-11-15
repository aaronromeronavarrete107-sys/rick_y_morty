//implementar las vista
//de la panatalla principal
//donde lleva una imagen de fondo
//titulo de la app
//y los botones para acceder
//-personajes
//-episodios
//-ubicaciones

import { router } from "expo-router";
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function HomeView() {
    return (
        <ImageBackground
            source={{ uri: 'https://www.xtrafondos.com/wallpapers/vertical/rick-y-morty-fanart-2020-6344.jpg' }}
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <Text style={styles.title}>Rick & Morty</Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push('/characters')}
                >
                    <Text style={styles.buttonText}>Personajes</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push('/episodes')}
                >
                    <Text style={styles.buttonText}>Episodios</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.button}
                    onPress={() => router.push('/locations')}>
                    <Text style={styles.buttonText}>Ubicación</Text>
                </TouchableOpacity>


                <TouchableOpacity style={styles.button}
                    onPress={() => router.push('/index2')}>
                    <Text style={styles.buttonText}>Camara</Text>
                </TouchableOpacity>

                                <TouchableOpacity style={styles.button}
                    onPress={() => router.push('/index3')}>
                    <Text style={styles.buttonText}>Cuenta de usuario</Text>
                </TouchableOpacity>


            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    overlay: {
        flex: 1,
        width: "100%",
        paddingTop: 60,
        paddingHorizontal: 20,
        gap: 16,
        backgroundColor: "rgba(0, 0, 0, 0.5)", // oscurece la imagen para que el texto resalte
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        marginBottom: 20,
    },
    button: {
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
});
