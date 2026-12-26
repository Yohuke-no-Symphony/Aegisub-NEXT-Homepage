---
title: Desktop quick start
description: Open a video, time your first subtitle, and export an SRT on Windows or macOS.
---

Pick a short video with a line of dialogue. You'll start a project, add one subtitle, and save an SRT you can load in a video player.

## Open a video

1. Choose **New project** in the welcome window. Give your project a name, choose a parent folder, and create it.
2. Choose **File → Open video** and select your video. The picture appears in the preview while the app analyzes the audio in the background.

![AegiNext desktop workbench with the video preview on the left, the subtitle list in the middle, and the multitrack timeline and spectrogram below.](../../../../../assets/docs/desktop-workbench.jpg)

## Time your first subtitle

1. Click the heading of a subtitle track in the timeline to select it. Use **Add track** if you need a new one.
2. Press Space to play. Press `F8` when the line starts and `F9` when it ends. A subtitle clip appears on the timeline.
3. In the **Subtitles** panel, type the line in **Subtitle text**. Drag the clip's left edge to adjust the start and its right edge to adjust the end. Play the line again to check the timing against the audio.

## Save and export

1. Press `Cmd + S` on macOS or `Ctrl + S` on Windows to save the `.aeginext` project. Keep the original video so you can reopen the project and carry on editing.
2. Choose **Format → SRT → Export** and save the `.srt` file. If you see a warning about styles, continue if all you need is the text and timing.
3. Open the original video in a player, load the exported SRT, and check that the subtitle appears and disappears as the line starts and ends.

To put subtitles directly on the picture, choose **Burn in subtitles** in the **Encoding** panel. See the full guides to [subtitle editing](https://github.com/Yohuke-no-Symphony/Aegisub-NEXT/blob/dev/1.0/docs/en/subtitle-editing.md) and [video export](https://github.com/Yohuke-no-Symphony/Aegisub-NEXT/blob/dev/1.0/docs/en/export.md).
