import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Location } from "../../domain/location";

type Props = {
  location: Location;
}

export default function LocationCard({ location }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.locationCard}>
        <View style={styles.locationHeader}>
          <Text style={styles.locationName}>{location.name}</Text>
          <Text style={styles.locationType}>{location.type}</Text>
        </View>
        
        <View style={styles.locationDetails}>
          <Text style={styles.label}>Dimension:</Text>
          <Text style={styles.info}>{location.dimension}</Text>
          
          <Text style={styles.label}>Residents:</Text>
          <Text style={styles.info}>{location.residents.length} residents</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    marginBottom: 18,
  },
  locationCard: {
    backgroundColor: '#222935f3',
    borderRadius: 10,
    padding: 16,
  },
  locationHeader: {
    marginBottom: 12,
  },
  locationName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  locationType: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00b5cc',
  },
  locationDetails: {
    marginTop: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'gray',
    marginTop: 8,
  },
  info: {
    fontSize: 14,
    color: '#fff',
    marginTop: 2,
  },
});