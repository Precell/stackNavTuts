import { StyleSheet, Pressable, Text, Image } from "react-native";
import { Stack } from "expo-router";

function LogoTitle() {
  return (
    <Image
      style={{ width: 50, height: 50 }}
      source={{
        uri: "https://reactnative.dev/img/tiny_logo.png",
      }}
    />
  );
}

export default function RootLayout() {
  // return <Stack />;
  return (
    <Stack>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: "#ccc" },
          headerTintColor: "red",
        }}
      />
      <Stack.Screen
        name="about"
        options={{
          title: "About",
          headerTitle: (props) => <LogoTitle />,
          headerRight: () => (
            <Pressable onPress={() => alert("This is the about screen")}>
              <Text style={{ color: "blue", marginRight: 10 }}>Info</Text>
            </Pressable>
          ),
        }}
      />
    </Stack>
  );
}
