import { Pressable, StyleSheet } from "react-native";

export type GameCellProps = {
  type: "x" | "o" | null;
  x: number;
  y: number;
  onClick: (event: { x: number; y: number }) => void;
};

export function GameCell({ x, y, type, onClick }: GameCellProps) {
  function handlePress(event: unknown) {
    onClick({ x, y });
  }

  return (
    <Pressable onPress={handlePress}>
      <div data-name="game-cell" style={styles.root}>
        <div style={styles.content}>{type ?? ""}</div>
      </div>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 100,
    height: 100,
    backgroundColor: "#848484",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  content: {
    color: "white",
    fontSize: 32,
    lineHeight: 1,
  },
});
