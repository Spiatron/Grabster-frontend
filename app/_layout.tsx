import { Stack } from "expo-router";
import ThemeProvider from "../providers/ThemeProvider";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}/>
    </ThemeProvider>
  );
}


// import Entypo from "@expo/vector-icons/Entypo";
// import { Tabs } from "expo-router";
// import ThemeProvider from "../providers/ThemeProvider";

// export default function RootLayout() {
//   return (
//     <ThemeProvider>
//       <Tabs>
//         <Tabs.Screen
//           name="index"
//           options={{
//             title: "Home",
//             tabBarIcon: ({ color }) => (
//               <Entypo name="link" size={24} color="black" />
//             ),
//           }}
//         />
//       </Tabs>
//     </ThemeProvider>
//   );
// }
