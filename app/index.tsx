//import ThemeToggle from "@/components/ThemeToggle";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Button, Card, Layout, Text } from "@ui-kitten/components";
import { Link } from "expo-router";
import { useThemeSwitcher } from "../providers/ThemeProvider";

export default function LandingPage() {
  const { theme } = useThemeSwitcher();
  const isDark = theme === "dark";

  return (
    <Layout
      style={{
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 40,
        backgroundColor: isDark ? "#0D0D0D" : "#FFFFFF",
      }}
    >
      {/* TOP RIGHT THEME SWITCHER */}
      <Layout
        style={{
          alignItems: "flex-end",
          backgroundColor: "transparent",
          marginBottom: 20,
        }}
      >
        {/* <ThemeToggle /> */}
      </Layout>

      <Layout style={{ alignItems: "center", backgroundColor: "transparent" }}>
        {/* LOGO */}
        <Layout
          style={{
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          <FontAwesome name="hand-grab-o" size={80} color="black" />
        </Layout>

        {/* TITLE */}
        <Text
          category="h3"
          style={{
            textAlign: "center",
            marginBottom: 10,
            color: isDark ? "white" : "black",
          }}
        >
          Welcome to Grabster
        </Text>

        {/* SUBTITLE */}
        <Text
          category="s1"
          appearance="hint"
          style={{
            textAlign: "center",
            color: isDark ? "#BBBBBB" : "#666666",
          }}
        >
          Download videos instantly from Instagram, Facebook, and more.
        </Text>

        {/* CTA BUTTON */}
        <Layout
          style={{
            marginTop: 30,
            alignItems: "center",
            backgroundColor: "transparent",
          }}
        >
          <Link href="/getStarted" asChild>
            <Button style={{ width: 200 }}>Get Started</Button>
          </Link>
        </Layout>
      </Layout>

      {/* FEATURES SECTION */}
      <Layout style={{ marginTop: 50, backgroundColor: "transparent" }}>
        <Text
          category="h5"
          style={{ marginBottom: 15, color: isDark ? "white" : "black" }}
        >
          Features
        </Text>

        <Card
          style={{
            marginBottom: 15,
            backgroundColor: isDark ? "#1A1A1A" : "#F7F7F7",
            borderColor: isDark ? "#2A2A2A" : "#E0E0E0",
          }}
        >
          <Text category="s1" style={{ color: isDark ? "white" : "black" }}>
            Fast Downloader
          </Text>
          <Text
            appearance="hint"
            style={{ color: isDark ? "#AAAAAA" : "#555555" }}
          >
            Download reels & videos with one tap.
          </Text>
        </Card>

        <Card
          style={{
            marginBottom: 15,
            backgroundColor: isDark ? "#1A1A1A" : "#F7F7F7",
            borderColor: isDark ? "#2A2A2A" : "#E0E0E0",
          }}
        >
          <Text category="s1" style={{ color: isDark ? "white" : "black" }}>
            Multi-Platform Support
          </Text>
          <Text
            appearance="hint"
            style={{ color: isDark ? "#AAAAAA" : "#555555" }}
          >
            Works with Instagram, Facebook, Twitter & more.
          </Text>
        </Card>

        <Card
          style={{
            marginBottom: 15,
            backgroundColor: isDark ? "#1A1A1A" : "#F7F7F7",
            borderColor: isDark ? "#2A2A2A" : "#E0E0E0",
          }}
        >
          <Text category="s1" style={{ color: isDark ? "white" : "black" }}>
            Privacy Safe
          </Text>
          <Text
            appearance="hint"
            style={{ color: isDark ? "#AAAAAA" : "#555555" }}
          >
            No login required. No data stored.
          </Text>
        </Card>

        <Card
          style={{
            marginBottom: 15,
            backgroundColor: isDark ? "#1A1A1A" : "#F7F7F7",
            borderColor: isDark ? "#2A2A2A" : "#E0E0E0",
          }}
        >
          <Text category="s1" style={{ color: isDark ? "white" : "black" }}>
            High Quality Downloads
          </Text>
          <Text
            appearance="hint"
            style={{ color: isDark ? "#AAAAAA" : "#555555" }}
          >
            Save videos in HD without losing quality.
          </Text>
        </Card>
      </Layout>
    </Layout>
  );
}
