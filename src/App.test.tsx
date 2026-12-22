import { render } from "@testing-library/react";
import App from "./App";

test("renders the examples", () => {
  const { container } = render(<App />);
  expect(container.querySelectorAll(".slide-content").length).toBeGreaterThan(0);
});
