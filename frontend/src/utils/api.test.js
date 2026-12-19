import { API_BASE_URL, getVideoUrl } from './api';

test('preserves the stored extension for local video previews', () => {
  expect(getVideoUrl('recording.webm', true)).toBe(
    `${API_BASE_URL}/uploads/recording.webm#t=0.001`
  );
});

test('leaves cloud video URLs unchanged', () => {
  const cloudUrl = 'https://res.cloudinary.com/example/video/upload/recording.mp4';

  expect(getVideoUrl(cloudUrl, true)).toBe(cloudUrl);
});

test('returns no URL when a session has no video', () => {
  expect(getVideoUrl(null, true)).toBeNull();
});
