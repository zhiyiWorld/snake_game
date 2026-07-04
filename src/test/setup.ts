import "@testing-library/jest-dom/vitest";

const contextStub = {
  clearRect: () => {},
  createLinearGradient: () => ({
    addColorStop: () => {},
  }),
  createRadialGradient: () => ({
    addColorStop: () => {},
  }),
  fillRect: () => {},
  beginPath: () => {},
  moveTo: () => {},
  lineTo: () => {},
  stroke: () => {},
  roundRect: () => {},
  ellipse: () => {},
  fill: () => {},
  arc: () => {},
  shadowBlur: 0,
  shadowColor: "",
  fillStyle: "",
  strokeStyle: "",
  lineWidth: 0,
  lineCap: "butt",
};

Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  value: () => contextStub,
});
