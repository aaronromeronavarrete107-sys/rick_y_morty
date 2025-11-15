import React from "react";
import { StyleSheet, Text, View, } from "react-native";
import { Episode } from "../../domain/episode";

type Props = {
  episode: Episode;
}

export default function EpisodeCard({ episode }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.episodeCard}>
        <View style={styles.episodeHeader}>
          <Text style={styles.episodeCode}>{episode.episode}</Text>
          <Text style={styles.episodeName}>{episode.name}</Text>
        </View>
        
        <View style={styles.episodeDetails}>
          <Text style={styles.label}>Air Date:</Text>
          <Text style={styles.info}>{episode.air_date}</Text>
          
          <Text style={styles.label}>Characters:</Text>
          <Text style={styles.info}>{episode.characters.length} characters</Text>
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
  episodeCard: {
    backgroundColor: '#222935f3',
    borderRadius: 10,
    padding: 16,
  },
  episodeHeader: {
    marginBottom: 12,
  },
  episodeCode: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00b5cc',
    marginBottom: 4,
  },
  episodeName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  episodeDetails: {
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