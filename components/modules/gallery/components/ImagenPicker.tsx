// selector de imagen
/*
mostrar opciones de origen:
-desde la galeria
-desde la camara

si el origen es camara, lanzar el componente de camara
si el origen es galeria, seleccionar imagen

si se  tiene imagen selecconada/ capturada 
-- abrir el vizualizador de imagen

cuando se acepte (guardar), retornar la imagen al GalleryView
 */
import { Ionicons } from "@expo/vector-icons";
import * as ExpoImagePicker from 'expo-image-picker';
import { useState } from "react";
import { Alert, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CameraComponent } from "./CameraComponent";
import { ImagePreview } from "./ImagePreview";

type Props ={
    onImageSelected: (uri: string) => void,
}
// debe lanzar un modal
// tener un boton para lanzar el modal 
export function ImagePicker (
    {onImageSelected}:Props
){
    const [open, setOpen]= useState (false);
    const [cameraOpen,setCameraOpen]= useState (false);   
    
    // ruta de imagen
    const [image, setImage]= useState<string | null >(null);  
     const pickImage = async () => {

    let result = await ExpoImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const onNewImage = () =>{
    setImage(null);
    // abrir la camara
  }

  const onSave = (uri: string) => {
    onImageSelected(uri);
    
    
    // cerrar el modal

    Alert.alert('foto guardada');
    setOpen(false);
    setImage(null);
  }

  const onTakedPicture =(uri: string) =>{
    //cerrar la camara
    setCameraOpen(false)

    //visualizar la imagen tomada
    setImage(uri)
  }

    const renderMenu = (
        <View
        style ={styles.modalContainer}
        >
           
            <View style= {styles.ModalContent}
>
                <Text
                style={styles.title}
                > Origen de la imagen </Text>
                {/*contenedor de los botones */}
                <View
                style= {styles.buttonsContainer}
                >
                  <TouchableOpacity
                  onPress={()=> setCameraOpen(true)}
                  >

                <Text style={styles.button}>Cámara</Text>
            </TouchableOpacity>

             <TouchableOpacity
             onPress={pickImage}
             >
                <Text style={styles.button}>Galería</Text>
            </TouchableOpacity>

             <TouchableOpacity
             onPress={()=> setOpen (false)}>
                <Text style={styles.cancelButton}>Cancelar</Text>
            </TouchableOpacity>
                 </View>
            </View>
            </View>
        
    );

     return (
        <> 
        <TouchableOpacity
        onPress={()=> setOpen (true)}>
            <Ionicons
            name= "camera-outline"
            size = {32}
            color="green"
            />
        </TouchableOpacity>

            <Modal
            visible={open}
            transparent
            animationType="slide"
            >

                {/* si noy hay una imagen y camara abierta, mostrar menu */}
                {!image && !cameraOpen ? renderMenu : null}


                {/*si la camara esta abierta, mostrar CameraComponent */}

                {cameraOpen?(
                    <CameraComponent 
                    onCancel={()=> setCameraOpen(false)}
                    onTakedPicture={onTakedPicture}
                    />
                ): null}

                {/*si hay una imagen seleccionada seleccionar el pre-view */}
                {!!image?(
                    <ImagePreview
                        uri = {image}
                        onCancel={()=>setImage(null)}
                        onSave={(uri) => onSave (uri)}
                        onNewImage={()=> setCameraOpen(true)}
                    />
                ): null}
            </Modal>
        </>
     );
}

const styles = StyleSheet.create ({
    modalContainer : {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.15)',
        alignItems: 'center',
    },

    ModalContent: {
        backgroundColor: '#f0f0f0',
        width: '80%',
        padding: 20,
        display: 'flex',
        borderRadius: 16,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        
    },

    title: {
        fontWeight: 700,
        fontSize: 20,

    },

    buttonsContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap:16,
        
    },

    button:{
        color: 'darkblue',
        fontWeight:  700,
        fontSize: 22,
    },

    cancelButton: {
        color: 'red',
        fontWeight: 700,
        fontSize: 20,
    }
    
})