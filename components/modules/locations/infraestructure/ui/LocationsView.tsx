import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LocationsResponse, fetchLocations } from "../datasource/locationDatasource";
import LocationCard from "./LocationCard";

export function LocationsView() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<LocationsResponse | null>(null);

  useEffect(() => {
    fetchLocations(page)
      .then((response) => {
        setData(response);
      })
      .catch(() => {
        Alert.alert("Oops!", "Algo salió mal");
      });
  }, [page]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Locations</Text>
        
        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setPage(page - 1)}
            disabled={!data?.info.prev}
          >
            <Text style={styles.buttonText}>Anterior</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setPage(page + 1)}
            disabled={!data?.info.next}
          >
            <Text style={styles.buttonText}>Siguiente</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={data?.results}
        renderItem={({ item }) => <LocationCard location={item} />}
        keyExtractor={item => item.id.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e24",
  },
  header: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#3c3e44",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "#fff",
  },
});