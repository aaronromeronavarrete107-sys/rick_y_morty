// un componente es una pieza de la interfaz de usuario reutilizable, pede tener su propia logica, puede recivir valores o proiedades, puede tener su propio manejo de estado, 

import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, } from "react-native";
import { Character } from "../../domain/character";

type Props = {
  character: Character,
}
/**
 * tarjeta de personaje
 * 
 */

export default function CharacterCard({ character }: Props) {
  //fucion estatus
  const getStatusEmoji = () => {
    switch (character.status.toLocaleLowerCase()) {
      case 'alive':
        return '🟢';
      case 'dead':
        return '🔴';
      default:
        return '🟠';
    }
  }

  //estructura de tarjeta
  return (
    <ScrollView style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.characterCard}>
          <Image
            source={{
              uri: character.image
            }}
            style={styles.characterImagen}
          />
        </View>
        <View style={styles.characterDetails}>
          <TouchableOpacity style={styles.optionsButton}>
            <Text style={styles.characterName}>{character.name}</Text>
          </TouchableOpacity>
          <Text style={styles.characterInfo}>{getStatusEmoji()}{character.status} - {character.species}</Text>
          <Text style={styles.characterText}>Last known location:</Text>
          <TouchableOpacity style={styles.optionsButton}>
            <Text style={styles.characterInfo}>{character.location.name}</Text>
          </TouchableOpacity>
          <Text style={styles.characterText}>First seen in:</Text>
          <TouchableOpacity style={styles.optionsButton}>
            <Text style={styles.characterInfo}>Close Rick-counters of the Rick Kind</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#222935f3',
    borderRadius: 10,
    paddingHorizontal: 'auto',
    marginBottom: 1,
  },
  characterCard: {
    width: 110,
    height: '100%',
    overflow: 'hidden',
    alignItems: 'flex-start',
  },
  characterImagen: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  characterDetails: {
    padding: 1,
    alignItems: 'flex-start'
  },
  characterName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  characterText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'gray',
  },
  characterInfo: {
    fontSize: 14,
    color: '#fff',
  },
  characterCareCard: {
    backgroundColor: '#58404080',
    borderRadius: 20,
    marginHorizontal: 5,
    padding: 10,
    marginBottom: 10,
  },
  characterCareHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  characterCareImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginRight: 10,
  },
  characterCareInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  characterCareName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  characterCareDistance: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  characterCareDistanceText: {
    color: '#fff',
    marginRight: 5,
    fontSize: 18,
  },
  characterCareRating: {
    color: '#fff',
    fontSize: 18,
  },
  characterCareButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceButton: {
    borderWidth: 1,
    borderColor: '#fff',
    backgroundColor: '#58404080',
    padding: 10,
    borderRadius: 20,
    marginHorizontal: 5,
    marginBottom: 5,
    paddingHorizontal: 25,
    paddingVertical: 12,
  },
  serviceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  optionsButton: {
    borderRadius: 20,
    top: 1,
    right: 1,
    padding: 5,
  },
  optionsIcon: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 2,
  },
});