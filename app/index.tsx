import { TrueSheet } from "@lodev09/react-native-true-sheet";
import { useRef } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

export default function Page() {
  const sheet = useRef<TrueSheet>(null);

  return (
    <>
      <Pressable
        onPress={() => {
          sheet.current?.present();
        }}
        style={{
          padding: 10,
          backgroundColor: "blue",
          borderRadius: 5,
        }}
      >
        <Text style={{ color: "white" }}>Open sheet</Text>
      </Pressable>
      <TrueSheet
        ref={sheet}
        detents={[0.5, 1]}
        scrollable
        backgroundColor="#ffffff"
      >
        <ScrollView nestedScrollEnabled>
          <View style={{ height: 100, backgroundColor: "red" }} />
          <View style={{ height: 100, backgroundColor: "green" }} />
          <View style={{ height: 100, backgroundColor: "blue" }} />
          <TextInput
            style={{
              height: 40,
              borderColor: "gray",
              borderWidth: 1,
              marginTop: 20,
              paddingHorizontal: 10,
            }}
            placeholder="Type something..."
          />
        </ScrollView>
      </TrueSheet>
    </>
  );
}
