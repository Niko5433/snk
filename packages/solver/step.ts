import {
  Color,
  getColor,
  Grid,
  isEmpty,
  isInside,
  setColorEmpty,
} from "@snk/types/grid";
import { getHeadX, getHeadY, Snake } from "@snk/types/snake";

export const step = (grid: Grid, stack: Color[], snake: Snake) => {
  const x = getHeadX(snake);
  const y = getHeadY(snake);
  if (!isInside(grid, x, y)) return;

  const color = getColor(grid, x, y);
  if (!isEmpty(color)) {
    stack.push(color);
    setColorEmpty(grid, x, y);
  }
};
