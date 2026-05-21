import React, { useRef, useState } from "react";
import { View, Button, Text, StyleSheet, Dimensions } from "react-native";
import { Audio } from "expo-av";
import { useLocalSearchParams } from "expo-router";
import SoundMeter from "../Components/SoundMeter/ٍSoundMeter";

const { width } = Dimensions.get("window");

export default function Echo() {
  const params = useLocalSearchParams();

  const uri = Array.isArray(params.uri) ? params.uri[0] : params.uri;

  const soundRef = useRef(null);
  const timerRef = useRef(null);

  const [waveform, setWaveform] = useState([]);

  if (!uri) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No audio file found</Text>
      </View>
    );
  }

  async function playOriginal() {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }

      const { sound } = await Audio.Sound.createAsync({ uri });
      soundRef.current = sound;

      startWaveformAnimation();

      await sound.playAsync();

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          stopWaveformAnimation();
        }
      });
    } catch (err) {
      console.log(err);
    }
  }

  // 🔊 ECHO
  async function playWithEcho() {
    if (!uri) return;

    startWaveformAnimation();

    const delay = 180;
    const feedback = 0.8;
    const repeats = 10;

    for (let i = 0; i < repeats; i++) {
      setTimeout(async () => {
        const { sound } = await Audio.Sound.createAsync({ uri });

        const volume = Math.pow(feedback, i);
        await sound.setVolumeAsync(volume);

        await sound.playAsync();

        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.didJustFinish && i === repeats - 1) {
            stopWaveformAnimation();
          }
        });
      }, i * delay);
    }
  }

  function startWaveformAnimation() {
    setWaveform([]);

    timerRef.current = setInterval(() => {
      setWaveform((prev) => {
        const next = [...prev, Math.random() * 0.8 + 0.2];
        return next.length > 120 ? next.slice(-120) : next;
      });
    }, 50);
  }

  function stopWaveformAnimation() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Echo Lab</Text>

        <SoundMeter waveform={waveform} />

        <View style={{ height: 20 }} />

        <Button title="Play Original" onPress={playOriginal} color="#22c55e" />
        <View style={styles.buttonSpacer} />
        <Button title="Play With Echo" onPress={playWithEcho} color="#06b6d4" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0f1a",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    overflow: "hidden",
  },
  errorContainer: {
    flex: 1,
    backgroundColor: "#0a0f1a",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 22,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
  },
  card: {
    width: width * 0.85,
    backgroundColor: "rgba(30, 29, 58, 0.7)",
    borderRadius: 32,
    paddingVertical: 40,
    paddingHorizontal: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 12,
    gap: 12,
    overflow: "hidden",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  buttonSpacer: {
    height: 12,
  },
});
