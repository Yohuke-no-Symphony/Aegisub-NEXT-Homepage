---
title: 6. Encode a video
description: Choose an export method, configure video quality and audio, and save encoding presets in the Encoding panel.
sidebar:
  order: 600
---

You can burn subtitles into a video with the AegiNext desktop app or the command-line interface (CLI).

## Encoder support

### Video codecs

- H.264
- H.265 (HEVC)
- VP8
- VP9
- AV1

### Dynamic range

- SDR
- HDR

### Encoders

- Apple VideoToolbox (Apple silicon)
- AMD AMF (AMD GPUs)
- Intel QSV (Intel GPUs)
- NVIDIA NVENC (NVIDIA GPUs)
- Software encoding (available on all platforms, usually slower)

> - Some older GPUs, including NVIDIA's GeForce RTX 30 series and earlier models, cannot encode AV1.
> - Entry-level GPUs, such as older Intel UHD integrated graphics, may have limited encoding performance.

## Encode a video in the desktop app

1. Choose **View → Encode panel** from the menu bar.

   ![The Encode panel command outlined in red in the View menu.](../../../../../assets/docs/export-video/open-encoding-panel.png)

2. In **Encoding**, choose an **Export method**.

   - **Burn in subtitles** renders subtitles directly into the picture. Choose this to preserve styles and effects.
   - **Embed subtitles (stream copy)** adds a subtitle track without re-encoding the video. The track keeps the text and timing but loses styles and effects.
   - **Export audio track** saves just the audio.

   ![Export method offers Burn in subtitles, Embed subtitles (stream copy), and Export audio track.](../../../../../assets/docs/export-video/export-modes.png)

   The video settings below apply to **Burn in subtitles**.

3. Choose a **Video codec**. For SDR video on streaming platforms, H.264 is a common choice and the default for **Automatic**.
4. If you have a compatible GPU, you can turn on **Use GPU hardware video encoding**.
5. Under **Output format**, choose a container. For H.264, the default is MP4.
6. Set **Speed** to **Medium** for a starting point. Faster settings can reduce picture quality at the same bitrate.
7. Under **Quality mode**, choose **Constant quality (CRF)** or **Bitrate (Mbps)** and enter a value. With GPU encoding, choose a bitrate and select VBR or CBR under **Rate control**.
8. Under **Audio**, choose **Copy audio** if you want to keep the original audio without re-encoding it.

   > To reuse these settings, choose **Edit → Resource Library → Encoding Presets**. In older versions, open **Edit → Open settings → Encoding presets**.
   >
   > Click **Add**, name the preset, then click **Capture current settings** to copy the values from **Encoding**. Click **Save**. Next time, select the preset in **Encoding**.
   >
   > ![The Add, Capture current settings, and Save buttons in the encoding preset editor.](../../../../../assets/docs/export-video/save-encoding-preset.png)

9. Click **Encode** at the bottom of the panel and confirm the destination. For a saved project, the default destination is the `output` folder inside the project folder.

For an SDR video intended for streaming, try these settings. Use the GPU or software settings according to your encoder.

```yaml
Video codec: H.264
Output format: .mp4
Speed: Medium
GPU encoding:
  Use GPU hardware video encoding: On
  Quality mode: Bitrate (Mbps)
  Rate control: CBR
  Target video bitrate (Mbps): 4 # For 1080p60
Software encoding:
  Use GPU hardware video encoding: Off
  Quality mode: Constant quality (CRF)
  Quality: 20
Audio: Copy audio
```
