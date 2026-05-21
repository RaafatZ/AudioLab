import { StyleSheet, Dimensions, Platform } from "react-native";

const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "#0a0f1a",
  },
  ImageContainer: {
    width: width * 0.62,
    height: width * 0.62,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: width * 0.31,
    backgroundColor: "#1e1d3a",
    shadowColor: "#4c33fb",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    elevation: 12,
  },
  Image: {
    width: width * 0.38,
    height: width * 0.38,
    alignSelf: "center",
  },
  text: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
    marginTop: 20,
    letterSpacing: 0.5,
    opacity: 0.9,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  recordingDot: {
    position: "absolute",
    bottom: -12,
    alignSelf: "center",
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ff3b30",
    shadowColor: "#ff3b30",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  gradientOverlay: {
    borderRadius: width * 0.31,
    overflow: "hidden",
  },
});
