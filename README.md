# TV-Media-Center-App
A simple media center web page. Acts as an aggregator of bookmarks to common streaming apps.
Made with the intent to allow a streaming stick style experience on a computer.

# TV Media Center Launcher

A 10-foot-UI launcher for a dedicated Firefox profile on a living-room PC.
Apple TV / Fire Stick style tile grid, with Firefox + uBlock Origin + Widevine DRM intact.
Runs on Linux, Windows, and macOS.

> Status: skeleton only. No features implemented yet.

## Structure

```
launcher/         Local start page (HTML/CSS/vanilla JS) + apps.json   [cross-platform]
extension/        Firefox WebExtension: return-to-launcher button       [cross-platform]
firefox-profile/  user.js and userChrome.css for the "MediaCenter" profile [cross-platform]
system/
  linux/          autostart (.desktop), bash scripts, input-remapper, hotkeys
  windows/        Startup/Task Scheduler, PowerShell scripts, AutoHotkey, JoyToKey/Steam Input
  macos/          LaunchAgent, bash scripts, Karabiner-Elements, Hammerspoon
docs/             Setup and design notes
```

## Platform notes

- launcher, extension, and firefox-profile are identical on every OS.
- system/<os>/ holds everything OS-specific: autostart, launch scripts, global Home hotkey, input mapping.
- Autostart is opt-in and disabled by default. Nothing is installed at boot unless you run system/<os>/scripts/enable-autostart.* yourself (and disable-autostart.* undoes it).
- DRM resolution caps vary by OS (Linux Firefox is often limited to 720p/1080p).

See docs/setup.md for details.

