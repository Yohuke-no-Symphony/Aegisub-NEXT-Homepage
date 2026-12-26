---
title: 5.1. Create and edit subtitle clips
description: Set the timing of a subtitle clip on the timeline, check it against the audio, and enter the text.
slug: en/docs/desktop/subtitle/base
sidebar:
  order: 510
---

Use **Timeline** to set when each subtitle appears and disappears. Then enter the dialogue in **Subtitles**.

## Open the panels

Open **View** and choose **Timeline**. Open **View** again and choose **Subtitle list panel**.

![Timeline and Subtitle list panel in the View menu.](../../../../../../assets/docs/subtitles/base/open-timeline.jpg)

## Manage tracks

Right-click in the track controls on the left of the timeline to choose **Add track**, **Rename track**, or **Delete track**.

![Track controls to the left of the timeline editing area.](../../../../../../assets/docs/subtitles/base/track.jpg)

## Add a subtitle clip

1. Make sure there's at least one track. Click the track where you want the clip to appear.
2. Create an empty clip using either shortcut.

   - Press `Ctrl + Enter` (`Cmd + Enter` on macOS) for a two-second clip.
   - Press `F8` to mark the start with a 1 ms clip. Press `F9` when the line ends to set the end time.

3. Drag the left or right edge of the clip to adjust its start or end time.
4. Listen around the boundaries to check that the clip covers the whole line.

   - `Q` plays the audio just before the clip starts.
   - `W` plays the audio just after the clip ends.
   - `E` plays the beginning of the clip.
   - `R` plays the entire clip.

   > The short previews last **500 ms** by default. To change the duration, go to **Settings → Playback & preview → Subtitle audition**.

## Enter the subtitle text

1. In **Subtitles**, select the clip and type the line in **Subtitle text**.
2. Press `Enter` to commit the text and move to the next subtitle. Use `Shift + Enter` to insert a line break.

> To listen again while typing, hold the left and right `Shift` keys together. The current clip loops until you release either key. Playback then stops and the playhead returns to the start of the clip.
