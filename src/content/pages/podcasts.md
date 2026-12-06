---
title: Podcasts
lede: Long-form conversations and solo notes, collected in one quiet feed. Every episode streams in place with a waveform you can scrub, a centered play control, and speed settings that remember the tempo you like.
description: Long-form audio episodes from the media archive, played in a glass Plyr transport.
eyebrow: MEDIA / PODCASTS

labels:
  episodes: Episodes
  newest: Newest
  source: Source

bar:
  label: Episodes
  note: Newest first · Audio only

empty:
  eyebrow: Feed empty
  title: The first episode is still on the cutting-room floor.
  copyBefore: This page reads
  copyCode: public/assets/podcasts
  copyAfter: at build time. Drop an audio file in, rebuild, and it shows up here with the full player — waveform seek, centered transport, speed control, and a direct link to the source file.
  linkLabel: Browse the video archive ↗
  linkHref: /videos
  steps:
    - n: "01"
      title: Drop a file
      copy: Add an .mp3, .wav, .m4a or .ogg to the podcast folder.
    - n: "02"
      title: Rebuild
      copy: The page reads the folder at build time — no CMS, no upload step.
    - n: "03"
      title: Hit play
      copy: Each episode gets a glass player with waveform seek and speed control.
---
