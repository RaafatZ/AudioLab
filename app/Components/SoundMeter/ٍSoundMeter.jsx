import React from "react";
import { View } from "react-native";

export default function SoundMeter({ waveform }) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "flex-end",
        height: 120,
        marginTop: 25,
        overflow: "hidden",
      }}
    >
      {waveform.map((value, i) => (
        <View
          key={i}
          style={{
            width: 3,
            height: value * 70,
            marginRight: 2,
            backgroundColor: "#b9469c",
          }}
        />
      ))}
    </View>
  );
}
