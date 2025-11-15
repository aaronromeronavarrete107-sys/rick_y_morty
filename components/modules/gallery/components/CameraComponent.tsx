//Camera component.tsx
//visualizar la cámara 
// y tomar la foto
import { Ionicons } from "@expo/vector-icons";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

/* props:
    -onCancel
    _onTakedPicture (uri: string)
*/

type Props ={
    onCancel: () => void,
    onTakedPicture: (uri: string) => void,
}


export function CameraComponent({
    onCancel,
    onTakedPicture
}: Props
){
    const [permission, requestPermission]= useCameraPermissions ();
    const [facing, setFacing] = useState<CameraType>('back');

        // referencia para acceso a la cámara
    const ref= useRef <CameraView> (null);


    // si esta cargando!!
    if (!permission){
        return <View/>
    }

    if (!permission.granted){
        //mostrar opcion para  autorizar permiso a camara
          return (
      <View style={styles.container} >
        <Text style={styles.message} >Se requiere acceso a la camara</Text>
        <Button
         onPress={requestPermission} 
         title="Autorizar camara" 
         />
      </View>
    );
    
  }
    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }
     const takePicture = async () => {
        const photo= await ref.current?.takePictureAsync();
        
        //enviar al componente padre, la uri del archivo
        if (photo){
            onTakedPicture (photo?.uri);
        } 
    }
    return(
           <View style={styles.container}>
      <CameraView 
      ref={ref}
      style={styles.camera}
      facing={facing}
      />
      <View style={styles.buttonContainer}>

        <TouchableOpacity 
        style={styles.button} 
        onPress={toggleCameraFacing}
        >
            
        </TouchableOpacity>
        <TouchableOpacity
        onPress={takePicture}
        >
            <Ionicons
            name= "camera-outline"
            size = {32}
            color="green"
            />
        </TouchableOpacity>
         
      </View>
    </View>
  
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
});