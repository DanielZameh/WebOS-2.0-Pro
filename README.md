# WebOS 2.0 Pro

![WebOS desktop with the terminal and calculator open](docs/screenshot.png)

> [!NOTE]
> hey guys, so i wanted to share this project i put together called webos 2.0 pro. basically, it is a full desktop environment simulated right inside the browser, and i managed to build the whole thing from scratch in a frantic three-hour coding sprint.

---

## try it live

> [!TIP]
> you can check out the live deployment hosted directly on github pages without running anything locally:

[check out the live demo here](https://danielzameh.github.io/WebOS-2.0-Pro/)

---

## what's in here

| component | description |
| :--- | :--- |
| **window management** | drag windows around by their title bars, minimize, maximize, close, and dynamically stack them on top of each other. |
| **terminal** | interactive command interpreter handling commands like `help`, `neofetch`, `matrix`, `date`, and `clear`. |
| **file explorer** | clean system sidebar and a grid layout for files and folders. |
| **code editor** | a dark-themed sandbox text area for scripting. |
| **calculator** | fully operational arithmetic calculator with proper evaluation and error handling. |
| **settings** | instant background theme switcher (deep space, cyber sunset, emerald forest, pure obsidian). |
| **web browser** | mock browser frame complete with navigation icons and a static url bar. |
| **taskbar & start menu** | live-updating clock, system tray indicators for wifi/volume/battery, and an expandable start menu with search. |

---

## the 3-hour build breakdown

building a whole desktop os from scratch in three hours meant sticking to a strict rapid-prototyping schedule:

- [x] **hour 1:** knocked out the core css layout, custom properties, the desktop grid, taskbar, and the flat dark-mode ui styling.
- [x] **hour 2:** wrote the javascript window engine. handling pointer-based dragging, min/max states, and click-to-front z-index stacking synced with the taskbar.
- [x] **hour 3:** brought the apps to life. wrote the terminal command logic, the calculator math parser, the theme switcher, and hooked up the live clock.

