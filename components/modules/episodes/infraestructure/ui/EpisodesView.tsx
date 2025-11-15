import { useEffect, useState } from "react";
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { EpisodesResponse, fetchEpisodes } from "../datasource/episodesDatasource";
import EpisodeCard from "./EpisodeCard";

export function EpisodesView() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<EpisodesResponse | null>(null);

  useEffect(() => {
    fetchEpisodes(page)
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
        <Text style={styles.title}>Episodes</Text>
        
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
        renderItem={({ item }) => <EpisodeCard episode={item} />}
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