import React from "react";
import { render, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import VideoAnalytics from "./VideoAnalytics";
import { apiJSON } from "../utils/api";

jest.mock("react-chartjs-2", () => ({ Bar: () => null }));
jest.mock("../utils/api", () => ({
  ...jest.requireActual("../utils/api"),
  apiJSON: jest.fn(),
}));

test("loads a signed-in session when its numeric ID overlaps a demo ID", async () => {
  const session = {
    id: 1,
    created_at: "2026-12-19T00:00:00Z",
    confidence_score: 80,
    confidence_level: "High",
    eye_contact_percentage: 75,
    face_visibility_percentage: 90,
    smile_percentage: 75,
    posture_percentage: 80,
    speech_score: 80,
    filler_word_count: 2,
    words_per_minute: 120,
    hand_movement_percentage: 70,
    video_path: "recording.webm",
  };
  localStorage.setItem("token", "test-token");
  apiJSON.mockImplementation((endpoint) => Promise.resolve({
    ok: true,
    status: 200,
    data: endpoint === "/video/1" ? session : [session],
  }));

  const { container } = render(
    <MemoryRouter initialEntries={["/video/1"]}>
      <Routes>
        <Route path="/video/:id" element={<VideoAnalytics />} />
      </Routes>
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(container.querySelector(".va-video-player")).toHaveAttribute(
      "src",
      expect.stringContaining("/uploads/recording.webm")
    );
  });
  expect(apiJSON).toHaveBeenCalledWith("/video/1");
  localStorage.removeItem("token");
});
