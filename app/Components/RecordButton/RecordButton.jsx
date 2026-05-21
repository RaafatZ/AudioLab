import { Text, Pressable, StyleSheet, Image, View } from "react-native";

const RecordButton = ({ onPress, isRecording }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isRecording && styles.recordingButton,
        pressed && styles.buttonPressed,
      ]}
    >
      <View style={styles.content}>
        <Image
          source={
            isRecording
              ? require("../../../assets/images/icons8-stop-50.png")
              : require("../../../assets/images/icons8-record-50.png")
          }
          style={[styles.icon, { tintColor: "#fff" }]}
        />

        <Text
          style={[styles.buttonText, isRecording && styles.recordingButtonText]}
        >
          {isRecording ? " Stop Recording" : " Start Recording"}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#7032e1",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 30,
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  recordingButton: {
    backgroundColor: "#e11d48",
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
    resizeMode: "contain",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  recordingButtonText: {
    color: "#FFFFFF",
  },
});

export default RecordButton;
