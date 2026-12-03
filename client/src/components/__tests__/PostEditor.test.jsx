import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { AuthProvider } from "../AuthProvider";
import { PostEditor } from "../PostEditor";
import { getToken, getUser, saveToken, saveUser } from "../../lib/auth";

beforeEach(() => {
  saveToken("test-token");
  saveUser({ id: "u1", displayName: "Alice" });
  vi.stubGlobal("fetch", vi.fn());
});

afterEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
});

function renderEditor() {
  render(
    <MemoryRouter initialEntries={["/write"]}>
      <AuthProvider>
        <Routes>
          <Route path="/write" element={<PostEditor />} />
          <Route path="/login" element={<h1>Login page</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

test("shows an error message anchored to the form when publish fails", async () => {
  globalThis.fetch.mockResolvedValue({
    ok: false,
    status: 400,
    json: async () => ({ error: { message: "Title is required." } }),
  });

  renderEditor();
  await userEvent.type(screen.getByLabelText(/body/i), "Some content");
  await userEvent.click(screen.getByRole("button", { name: /publish/i }));

  expect(await screen.findByRole("alert")).toHaveTextContent("Title is required.");
});

test("clears the session and redirects to login when publishing returns 401", async () => {
  globalThis.fetch.mockResolvedValue({ ok: false, status: 401 });

  renderEditor();
  await userEvent.type(screen.getByLabelText(/title/i), "My post");
  await userEvent.type(screen.getByLabelText(/body/i), "Some content");
  await userEvent.click(screen.getByRole("button", { name: /publish/i }));

  expect(await screen.findByRole("heading", { name: "Login page" })).toBeVisible();
  expect(getToken()).toBeNull();
  expect(getUser()).toBeNull();
});