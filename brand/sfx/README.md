# EMULLAX SFX library (original, isolated)

Source: the reference video Ebrahim sent on 2026-12-29. Each sound was isolated as follows:
1. The voice was removed with an MDX-Net vocal-separation model.
2. The residual voice was spectrally gated out.
3. Each hit was cut on its own, keeping only hits with a clean onset and no speech overlap.

Background music and speech are excluded. Hits that could not be separated cleanly were skipped.

All files are 44.1 kHz, 24-bit stereo, normalized to −1 dBFS. `sfx.json` lists what each file is for and its time in the source video.
Mandatory for all reels (see CLAUDE.md). Example of cueing: `reels/liquidity-vip/project/mix.py`.
