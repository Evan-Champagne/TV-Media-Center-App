# Windows autostart (opt-in, disabled by default)

Nothing is installed automatically. To enable, run scripts/enable-autostart.ps1.
To disable, run scripts/disable-autostart.ps1.

The script creates a Startup folder shortcut (shell:startup) or a
Task Scheduler entry that runs launch-firefox.ps1 on login.

TODO: add shortcut/task XML template.
