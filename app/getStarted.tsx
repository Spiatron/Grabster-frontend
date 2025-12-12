import Entypo from "@expo/vector-icons/Entypo";
import { Button, Input, Spinner, Text } from "@ui-kitten/components";
import * as FileSystem from "expo-file-system/legacy";
import { LinearGradient } from "expo-linear-gradient";
import * as MediaLibrary from "expo-media-library";
import { useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import { useState } from "react";
import { Image, Platform, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

export default function GetStarted() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoData, setVideoData] = useState<any>(null);

  const handleContinue = async () => {
    if (!url.trim()) {
      Toast.show({
        type: "error",
        text1: "Invalid URL",
        text2: "Please enter a valid link.",
      });
      return;
    }
  
    try {
      setLoading(true);
  
      const response = await fetch(`https://grabster-backend.vercel.app/download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
  
      const data = await response.json();
      console.log("API Response:", data);
  
      // Check the API status explicitly
      // if (data.status !== "ok") {
      //   const msg = data.result?.message || "Something went wrong";
      //   Toast.show({
      //     type: "error",
      //     text1: "Limit Reached / Error",
      //     text2: msg,
      //   });
      //   setVideoData(null); // ensure no video info is displayed
      //   return;
      // }
  
      // Only valid data reaches here
      setVideoData(data);
      Toast.show({
        type: "success",
        text1: "Ready to Download",
        text2: "Video information fetched successfully.",
      });
  
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: err.message,
      });
      setVideoData(null);
    } finally {
      setLoading(false);
    }
  };
  

  
  const handleDownload = async () => {
    if (!videoData?.result?.download_url) return;

    try {
      setLoading(true);

      // Request permission for iOS / Android media library
      let finalStatus = "undetermined";
      if (Platform.OS === "ios") {
        const { status: existingStatus } = await MediaLibrary.getPermissionsAsync();
        if (existingStatus !== "granted") {
          const { status } = await MediaLibrary.requestPermissionsAsync();
          finalStatus = status;
        } else finalStatus = existingStatus;
      }

      // Android Expo Go: use temporary directory and sharing
      const sanitize = (name: string) => name.replace(/[^a-z0-9]/gi, "_").toLowerCase();
      const fileUri = `${FileSystem.cacheDirectory}${sanitize(videoData.result.title)}.mp4`;

      const downloadRes = await FileSystem.downloadAsync(videoData.result.download_url, fileUri);

      if (Platform.OS === "ios") {
        if (finalStatus !== "granted") {
          Toast.show({ type: "error", text1: "Permission Denied", text2: "Cannot save video." });
          return;
        }
        await MediaLibrary.saveToLibraryAsync(downloadRes.uri);
        Toast.show({ type: "success", text1: "Download Complete", text2: "Saved to gallery." });
      } else {
        // Android Expo Go: share file
        await Sharing.shareAsync(downloadRes.uri);
        Toast.show({ type: "success", text1: "Download Complete", text2: "Open/share video." });
      }
    } catch (err: any) {
      Toast.show({ type: "error", text1: "Download Failed", text2: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#6B0FBC", "#4B8BFF"]} style={{ flex: 1, padding: 20 }}>
      {/* LOADER OVERLAY */}
      {loading && (
        <View style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,0,0,0.7)", justifyContent: "center", alignItems: "center", zIndex: 999
        }}>
          <Spinner size="giant" status="control" />
          <Text style={{ color: "white", marginTop: 10 }}>Processing...</Text>
        </View>
      )}

      {/* BACK BUTTON */}
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 10 }}>
        <Button
          appearance="ghost"
          accessoryLeft={() => <Entypo name="chevron-left" size={26} color="white" />}
          onPress={() => router.back()}
        />
      </View>

      {/* CENTER CONTENT */}
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", width: "100%" }}>
        <Text category="h4" style={{ fontWeight: "bold", marginBottom: 8, color: "white" }}>
          Paste Your Link
        </Text>
        <Text category="s2" style={{ color: "white", opacity: 0.7, marginBottom: 25 }}>
          Enter any supported URL below
        </Text>

        <Input
          placeholder="Paste URL here..."
          size="large"
          value={url}
          onChangeText={setUrl}
          style={{
            width: "100%", borderRadius: 12, backgroundColor: "rgba(255,255,255,0.2)",
            borderColor: "rgba(255,255,255,0.3)"
          }}
          textStyle={{ color: "white" }}
          placeholderTextColor="#e5e5e5"
          accessoryLeft={() => <Entypo name="link" size={22} color="white" style={{ marginLeft: 10 }} />}
        />

        <TouchableOpacity
          onPress={handleContinue}
          style={{
            marginTop: 20, width: "100%", paddingVertical: 15,
            borderRadius: 12, backgroundColor: "black",
            justifyContent: "center", alignItems: "center"
          }}
        >
          <Text style={{ color: "white", fontWeight: "700", fontSize: 16 }}>Continue</Text>
        </TouchableOpacity>

        {/* SHOW VIDEO INFO */}
        {videoData && (
          <View style={{ marginTop: 25, width: "100%", alignItems: "center" }}>
            <Text style={{ color: "white", fontWeight: "700", fontSize: 16, marginBottom: 8 }}>
              {videoData.platform.toUpperCase()}
            </Text>
            <Text style={{ color: "white", fontSize: 14, marginBottom: 10 }}>
              {videoData.result.title}
            </Text>
            <Image source={{ uri: videoData.result.thumbnail }} style={{ width: 200, height: 200, borderRadius: 12, marginBottom: 15 }} />

            <TouchableOpacity
              onPress={handleDownload}
              style={{ paddingVertical: 12, paddingHorizontal: 25, borderRadius: 12, backgroundColor: "green" }}
            >
              <Text style={{ color: "white", fontWeight: "700", fontSize: 16 }}>Download Video</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </LinearGradient>
  );
}
