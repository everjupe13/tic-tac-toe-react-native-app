import { StyleSheet, View } from "react-native";

import { GameField } from "@/components/game/GameField";

export default function HomeScreen() {
  return (
    <View style={styles.root}>
      <div style={styles.wrapper}>
        <GameField />
      </div>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: "#fff",
    flexGrow: 1,
  },

  wrapper: {
    paddingInline: 15,
    paddingTop: 20,
  },
});
