# Audio placeholders

The audio player components on `/listen` reference files in this folder. To
keep the repository small, no placeholder MP3s are committed — the player
gracefully falls back to a "sample coming soon" state if the file 404s.

To wire real audio:

1. Drop MP3 files into this folder using the filenames referenced in
   `src/content/audioChapters.ts` (e.g. `placeholder-intro.mp3`).
2. Update `audioChapters.ts` with the final chapter titles, descriptions,
   and durations.
3. If you rename files, update the `audioUrl` in the content file to match.
