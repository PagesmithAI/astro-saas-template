interface Size {
  width: number;
  height: number;
}

const round = (n: number) => Number(n.toFixed(1));

function toPoints(values: readonly number[], { width, height }: Size) {
  const step = width / (values.length - 1);
  return values.map((value, i) => ({ x: round(i * step), y: round(height - value) }));
}

export function linePath(values: readonly number[], size: Size) {
  return toPoints(values, size)
    .map(({ x, y }, i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`)
    .join(' ');
}

export function smoothPath(values: readonly number[], size: Size) {
  return toPoints(values, size)
    .map(({ x, y }, i, all) => {
      const prev = all[i - 1];
      if (!prev) return `M${x} ${y}`;
      const mid = round((prev.x + x) / 2);
      return `C${mid} ${prev.y} ${mid} ${y} ${x} ${y}`;
    })
    .join(' ');
}

export function areaPath(values: readonly number[], size: Size) {
  return `${smoothPath(values, size)} L${size.width} ${size.height} L0 ${size.height} Z`;
}
