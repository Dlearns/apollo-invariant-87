import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MockedProvider } from "@apollo/client/testing";

import App from "./App";
import { mocks } from "./mocks";

test("typing triggers query and unmount causes Apollo Error 87", async () => {
  const user = userEvent.setup();

  render(
    <MockedProvider mocks={mocks} addTypename={false}>
      <App />
    </MockedProvider>
  );

  const input = screen.getByPlaceholderText("filter");

  await user.type(input, "abc");

  // Test intentionally ends before query resolves
  // Apollo Client will still have an in‑flight query when MockedProvider unmounts
});
