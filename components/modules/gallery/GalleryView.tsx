//galeria
//boton para añadir imagen
import { useState } from "react";
import { FlatList, Image, StyleSheet, View } from "react-native";
import { ImagePicker } from "./components/ImagenPicker";
export function  GalleryView(){
    //coleccion de imagnes
    const[images, setImage] = useState<string[]>([]);
    //recibir nueva imagen
    const onAdded=(uri: string) => {
        //agregar la nueva imagen a la coleccion
        setImage([uri,...images]);

    }
    return (
        <View style={styles.container}>
            {
                //selector de imagen

            }
            <ImagePicker 
            onImageSelected={onAdded}
            />
            {/*
            implementar la galeria (flatlist)
            */}
            <FlatList
                 data={images}
                 numColumns={2}
                 keyExtractor={(item) => item}
                 renderItem={({item}) => (
                    <Image 
                    source={{uri:item}}
                    style={styles.image}
                    />
                 )}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container:{
        paddingTop:60,
        paddingHorizontal:16,
        flex:1,
    },
    image:{
        height:100,
        width:100,
        padding:10,
    },
    flat:{
        flex:1,
    },
})