import React, { useState, useRef } from "react";
import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Audio } from "expo-av";
import { styles } from "./HomeStyle";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";
import RecordButton from "./../RecordButton/RecordButton";
import SoundMeter from "../SoundMeter/ٍSoundMeter";
import { router } from "expo-router";
import * as MediaLibrary from "expo-media-library";

export default function Home() {
  const [recording, setRecording] = useState(null);
  const [permissionResponse, requestPermission] = Audio.usePermissions();
  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();

  const [soundLevel, setSoundLevel] = useState(0);
  const [waveform, setWaveform] = useState([]);
  const [recordTime, setRecordTime] = useState(0);

  const timerRef = useRef(null);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  async function startRecording() {
    try {
      if (!permissionResponse || permissionResponse.status !== "granted") {
        await requestPermission();
      }

      if (!mediaPermission || mediaPermission.status !== "granted") {
        await requestMediaPermission();
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync({
        ...Audio.RecordingOptionsPresets.HIGH_QUALITY,
        isMeteringEnabled: true,
      });

      recording.setOnRecordingStatusUpdate((status) => {
        if (status.metering !== undefined) {
          let level = (status.metering + 160) / 160;

          if (level < 0) level = 0;
          if (level > 1) level = 1;

          setSoundLevel(level);

          setWaveform((prev) => {
            const updated = [...prev, level];
            return updated.length > 120 ? updated.slice(-120) : updated;
          });
        }
      });

      setRecording(recording);

      setRecordTime(0);
      timerRef.current = setInterval(() => {
        setRecordTime((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Start error:", err);
    }
  }

  async function stopRecording() {
    try {
      if (!recording) return;

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();

      const asset = await MediaLibrary.createAssetAsync(uri);
      const finalUri = asset.uri;

      // stop timer
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      //  reset UI
      setRecording(null);
      setSoundLevel(0);
      setWaveform([]);
      setRecordTime(0);

      router.push({
        pathname: "/Echo",
        params: { uri: finalUri },
      });
    } catch (err) {
      console.error("Stop error:", err);
    }
  }

  const isRecording = recording !== null;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.ImageContainer}>
        <MaskedView
          maskElement={
            <Image
              style={styles.Image}
              source={require("../../../assets/images/microphone-solid-full.svg")}
              contentFit="cover"
            />
          }
        >
          <LinearGradient
            colors={
              isRecording ? ["#e11d48", "#7f1d1d"] : ["#4c33fb", "#c44da3"]
            }
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
            style={{ width: 180, height: 180 }}
          />
        </MaskedView>
      </View>

      <SoundMeter waveform={waveform} />

      <Text
        style={{
          color: "white",
          marginTop: 10,
          fontSize: 16,
          textAlign: "center",
        }}
      >
        {formatTime(recordTime)}
      </Text>

      {/* 🎙 Button */}
      <RecordButton
        onPress={isRecording ? stopRecording : startRecording}
        isRecording={isRecording}
      />
    </View>
  );
}
