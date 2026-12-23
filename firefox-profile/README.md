# Firefox profile files

user.js and chrome/userChrome.css are identical on all platforms.
Only the profile folder location differs:

- Linux:   ~/.mozilla/firefox/<profile>/
- Windows: %APPDATA%\Mozilla\Firefox\Profiles\<profile>\
- macOS:   ~/Library/Application Support/Firefox/Profiles/<profile>/

Find yours via about:support -> "Profile Folder".

TODO: optional per-OS install helper scripts.