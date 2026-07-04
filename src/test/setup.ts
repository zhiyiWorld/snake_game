import "@testing-library/jest-dom/vitest";

const contextStub = {
  clearRect: () => {},
  createLinearGradient: () => ({
    addColorStop: () => {},
  }),
  fillRect: () => {},
  beginPath: () => {},
  moveTo: () => {},
  lineTo: () => {},
  stroke: () => {},
  roundRect: () => {},
  fill: () => {},
  arc: () => {},
  shadowBlur: 0,
  shadowColor: "",
  fillStyle: "",
  strokeStyle: "",
};

Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  value: () => contextStub,
});
