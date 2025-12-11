import Entypo from '@expo/vector-icons/Entypo';
import { Button, Layout, Text } from "@ui-kitten/components";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function GetStarted() {
  const router = useRouter();

  return (
    <Layout style={{ flex: 1, padding: 20, backgroundColor: "#FFFFFF" }}>
      {/* BACK BUTTON TOP LEFT */}
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
        <Button
          appearance="ghost"
          accessoryLeft={() => <Entypo name="back" size={24} color="black" />}
          onPress={() => router.back()}
        >
        </Button>
      </View>

      {/* PAGE CONTENT */}
      <Layout style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
        <Text category="h3">Get Started Page</Text>
        <Text category="s1" style={{ marginTop: 10 }}>
          Welcome to the Get Started page!
        </Text>
      </Layout>
    </Layout>
  );
}
