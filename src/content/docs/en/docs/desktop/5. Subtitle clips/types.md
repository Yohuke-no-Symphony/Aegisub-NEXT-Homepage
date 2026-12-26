---
title: 5.2. Subtitle styles
description: Adjust font size, outlines, shadows, and placement, then save and apply style presets.
slug: en/docs/desktop/subtitle/types
sidebar:
  order: 520
---

Use **Styles** to change how subtitles look. Save settings you want to reuse as style presets.

## Open the panel

Choose **View → Subtitle style panel** from the menu bar.

![Subtitle style panel in the View menu.](../../../../../../assets/docs/subtitles/types/openview.jpg)

## Adjust the subtitle style

### Reference resolution

Set **Reference resolution** to scale the font size with the video. Use the **Match width or height** slider to control how much the video width and height each contribute to the scale.

> For example, set the reference resolution to **1920 × 1080** and the font size to **60**.
>
> - In a **1920 × 1080** video, the text appears at size 60.
> - In a **1080 × 960** video, AegiNext scales the text relative to the reference resolution. Match the width to keep the text the same proportion of the frame width, or match the height to keep its relative height.

### Font, outline, and shadow

1. Under **Typography**, choose a font and set the font size.
2. Under **Fill and outline**, adjust the colors and outline thickness.

   - Both the fill and outline support **RGBA** colors, including transparency.
   - **Outline width** controls how far the outline extends outward from each character.

3. Under **Shadow**, set the shadow offset. **X** moves it horizontally and **Y** moves it vertically.

### Subtitle placement

1. **Automatic** uses **Alignment** and **Margins (px)** to position the subtitle.
2. **Custom anchor** lets you set the **Anchor**, **Pivot**, and **Offset (pixels)** for precise placement.

   - For both the anchor and the pivot, `(0, 0)` is the upper-left corner and `(1, 1)` is the lower-right corner.

## Style presets

### Apply a style

1. Right-click the track and choose a preset under **Track subtitle style**. Make sure **Automatically apply track style** is checked so new clips use that preset.
2. To style existing clips, select them, choose a preset in **Styles**, and click **Apply**.

### Add or edit a style

1. Open the **Style Library** in either of two ways.

   - Choose **Edit → Resource Library → Style Library**.
   - In **Styles**, click **Manage presets**.

2. Click **Add** at the bottom left to create a style, or select an existing style to edit it.
3. Adjust the settings in the center and check the preview on the right.
4. To replace the current preset's settings with the style of the selected subtitle clip, click **Get from selected clip** in the top toolbar.
