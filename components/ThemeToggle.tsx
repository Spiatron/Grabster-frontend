// ThemeToggle.tsx
import { Button, Icon } from "@ui-kitten/components";
import React from "react";
import { useThemeSwitcher } from "../providers/ThemeProvider";

// define once outside
const SunIcon = (props: any) => <Icon {...props} name="sun" />;
const MoonIcon = (props: any) => <Icon {...props} name="moon" />;

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeSwitcher();

  return (
    <Button
      onPress={toggleTheme}
      accessoryLeft={theme === "light" ? MoonIcon : SunIcon} // use stable component
      appearance="outline"
      style={{ width: 50, borderRadius: 30 }}
    />
  );
}
