import { useState, type ReactNode } from "react";
import { StyleSheet } from "react-native";

import { GameCell } from "@/components/game/GameCell";

export type GameFieldProps = {
  children?: ReactNode;
};

const EMPTY_FIELD_STATE: ("x" | "o" | null)[][] = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export function GameField({ children }: GameFieldProps) {
  const [fieldState, setFieldState] = useState(EMPTY_FIELD_STATE);

  function handleCellClick(event: { x: number; y: number }) {
    console.log(event);

    setFieldState((state) => {
      const oldState = [...state];

      if (oldState[event.x][event.y] === "x") {
        oldState[event.x][event.y] = "o";
      } else {
        oldState[event.x][event.y] = "x";
      }

      return oldState;
    });
  }

  return (
    <div data-custom-name="game-field" style={styles.root}>
      <GameCell type={fieldState[0][0]} x={0} y={0} onClick={handleCellClick} />
      <GameCell type={fieldState[1][0]} x={1} y={0} onClick={handleCellClick} />
      <GameCell type={fieldState[2][0]} x={2} y={0} onClick={handleCellClick} />
      <GameCell type={fieldState[0][1]} x={0} y={1} onClick={handleCellClick} />
      <GameCell type={fieldState[1][1]} x={1} y={1} onClick={handleCellClick} />
      <GameCell type={fieldState[2][1]} x={2} y={1} onClick={handleCellClick} />
      <GameCell type={fieldState[0][2]} x={0} y={2} onClick={handleCellClick} />
      <GameCell type={fieldState[1][2]} x={1} y={2} onClick={handleCellClick} />
      <GameCell type={fieldState[2][2]} x={2} y={2} onClick={handleCellClick} />
    </div>
  );
}

const styles = StyleSheet.create({
  root: {
    display: "flex",
    flexWrap: "wrap",
    width: 304,
    gap: 2,

    marginInline: "auto",
  },
});
