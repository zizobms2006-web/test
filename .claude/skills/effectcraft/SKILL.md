---
name: effectcraft
description: Make motion graphics, animated titles, lower thirds, logo reveals and short video edits with EffectCraft (an open-source, After Effects–style compositor) driven through its MCP server. Use when the user asks for motion graphics, a موشن جرافيك, animated text or logo, intro/outro, or wants Claude to build or edit an EffectCraft (.ecproj) project. Also use to set EffectCraft up on a machine.
---

# EffectCraft (motion graphics through MCP)

EffectCraft is a free, open-source (MIT/Apache-2.0) motion graphics and compositing app written in Rust, with no FFmpeg dependency. It ships an MCP server, so Claude can create compositions, layers, keyframes and effects, render preview frames and export video.
Source: https://github.com/storytold/effectcraft · agent docs: `docs/agents.md` in that repo.
Status: **alpha**. Use it for experiments and social content; check every export before delivering it.

## 1. Check it is connected

If tools named like `mcp__effectcraft__list_commands` are available, skip to step 3.
Otherwise it has to be installed on the machine that runs Claude Code (the user's computer — the cloud container cannot download the release binaries).

## 2. Set it up (user's computer)

1. Download the build for the OS from the latest release: https://github.com/storytold/effectcraft/releases
   Compare its SHA-256 with `SHA256SUMS.txt` from the same release before running it.
   - Windows: run the MSI. It installs the app and `effectcraft-cli`, but does **not** add the CLI to PATH: add its install folder to PATH.
     The MSI puts it at `C:\Program Files\ArtCraft\EffectCraft\effectcraft-cli.exe` (seen with v0.26.0).
   - macOS: also download the separate `effectcraft-cli` ZIP; the app alone has no CLI.
   - Linux: the deb/rpm put `effectcraft-cli` on PATH.
2. Check: `effectcraft-cli --version`
3. Register the MCP server for all projects:
   `claude mcp add --transport stdio --scope user effectcraft -- effectcraft-cli mcp --autosave`
   then `claude mcp list`. Start a new session so the tools load.
4. Optional, to watch it work in the app window (bridge mode, adds screenshots and UI tools):
   `effectcraft --control 9877`, then
   `claude mcp add --transport stdio --scope user effectcraft-app -- effectcraft-cli mcp --bridge 9877`.
   In bridge mode the app owns autosave; use only one of the two servers per session.

## 3. Work method

1. **Discover, don't guess.** Call `list_commands`, then `describe_command` for each command before using it. Never copy command names or parameters from After Effects tutorials. `execute_command` runs engine commands only; it is not a shell.
2. **Start small.** One composition first (e.g. 1080×1920, 30 fps for Reels/TikTok; 1920×1080 for YouTube), then add layers.
3. **Keyframe time.** `set_property` and `add_keyframe` use *layer* time by default; previews use *composition* time. Pass `"timeBase": "comp"` when giving composition timestamps. Use `easyEase` for natural motion.
4. **Look before going on.** Render preview frames at the start, middle and end of each move and view them. Check text placement, clipping, Arabic text direction and shaping, safe areas (keep text out of the top 15% and bottom 25% on vertical video), and brand colours.
5. **Save, then export.** `save_project` to a named `.ecproj` at each milestone (autosave is only a recovery checkpoint). Export the video, then check its size, duration and motion before calling it done.
6. Report the project path, the export path, and any warnings.

## Pairs with

- Brand colours/fonts: read the brand profile or the site's CSS before designing.
- Audio: licensed or original music only (see the ai-music-and-sound skill); EffectCraft decodes/encodes audio itself.
- For long edits or captioning of talking-head footage, a timeline editor (CapCut, Descript, Remotion) may suit better; use EffectCraft for the motion layer.
