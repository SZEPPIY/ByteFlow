# ByteFlow 1.1.1

**English** · [Magyar](README.hu.md)

ByteFlow is a portable disk space analyzer and cache cleaner for Windows 10 and 11 (x64). Explore a drive or folder, see what takes up space, and choose which supported caches to clear. Scans run locally.

> [!WARNING]
> Cleanup requires confirmation and permanently deletes selected cache files. It bypasses the Recycle Bin. Scanning alone never deletes files.

## Run the portable app

1. Download `ByteFlow-1.1.1-Windows-x64.zip` from the project's **Releases** section.
2. Extract the entire archive. Keep `runtime` and `qt.conf` alongside `ByteFlow.exe`.
3. Run `ByteFlow.exe` as a standard user. The package includes Python and Qt.

This build is unsigned. Windows startup and native file deletion could not be tested on Windows during release preparation.

## Explore your storage

- **Storage map** — Scan a local folder or drive. Click a tile to explore a folder, follow the breadcrumb path, or use Back and Forward. Switch between the map and list without rescanning.
- **Large files** — Adjust the size threshold without another scan. Search filters only the results currently displayed.
- **Recommendations** — ByteFlow prioritizes caches whose contents can be downloaded again. Within each group, it ranks sources by the amount of data at least 30 days old, then by total size. You choose which sources to clear.
- **Old downloads** — Recommendations can also show up to five installers or archives from the current large-file list. They must be directly inside a folder named `Downloads` or `Letöltések` and unchanged for at least 60 days. You can view them in File Explorer. ByteFlow cannot delete them.
- **English and Hungarian** — Switch languages without losing your selection. ByteFlow remembers your choice locally and supports settings and history from version 1.0. File names stay unchanged. Windows dialogs follow the system language.

## What cleanup covers

Quick Scan checks older `.tmp` files directly inside the current user's Windows Temp folder, default-profile caches for supported Chromium browsers, and known caches for Discord, Slack, VS Code, DirectX, NVIDIA, AMD, pip, npm, and certain Visual Studio projects. See `targets()` in [core/storage.py](core/storage.py) for the exact locations. Secondary drives may have no matches.

The NuGet package store, Windows updates, game saves, and downloads are excluded from cleanup.

You select entire cache sources. The interface sends selection IDs and cannot supply arbitrary paths for deletion. Before deleting a file, ByteFlow checks its scanned metadata and the identity of the file opened by Windows. It skips redirected paths, files with multiple hard links, files in use, and files that changed or failed verification.

## How to read the map

The scanner tracks subfolder totals separately from files stored directly in each folder. The map labels up to 24 of the largest direct files per folder, each at least 1 MB. It groups the rest into one tile. Small tiles may also merge as the window shrinks. Switch to List view to explore grouped items.

The large-file index records each folder's range in scan order so results stay within the selected subtree. The detailed view lists up to 200 large files per folder. A new scan starts at the last selected folder or the drive root. The in-memory index is discarded on exit.

Sizes use logical file lengths and units based on 1,024 bytes. Hard links may appear more than once. Compression, access restrictions, and other apps changing files can cause folder totals to differ from actual disk usage.

## Privacy and local data

ByteFlow stores settings and the last 50 summaries in a SQLite database under `%LOCALAPPDATA%\ByteFlow`. Local error logs may contain file paths. ByteFlow does not transmit scan data or open an HTTP port.

## Run from source

Open the source folder in PyCharm and select a 64-bit Python 3.13 virtual environment. From the project root, run these commands.

```powershell
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python main.py
```

Tests use temporary data. The native Windows deletion test removes one sample file it creates and is skipped on other platforms.

## Project structure

| File | Role |
| --- | --- |
| [main.py](main.py) | Creates the PySide6 window, private Qt WebEngine profile, and local QWebChannel connection. |
| [core/scanner.py](core/scanner.py) | Uses iterative `os.scandir` traversal and an in-memory index to power folder and large-file views from one scan. |
| [core/service.py](core/service.py) | Runs background scans and manages cancellation, selection validation, settings, and history. |
| [core/storage.py](core/storage.py) | Handles local drives, supported cache locations, and Windows file operations. |
| `layout.html`, `style.css`, `app.js`, `assets/` | Provide the local interface. `bridge.js` exchanges JSON messages with Python. |
| `map.js`, `map.css` | Render the interactive treemap and list. |
| `language.js`, `tips.js` | Handle translations and rank recommendations. |
| `demo.js` | Provides sample data for the demo only. The desktop app does not load it. |
| [launcher.c](launcher.c) | Starts the bundled Python DLL. The application logic runs in Python. Users need no compiler. |
| [build.py](build.py) | Packages the app and Windows dependencies into a portable ZIP. |

## Build the portable ZIP

Install Zig 0.14.1 with `zig cc` available, then run the following commands from the source folder.

```powershell
python -m pip install pefile
python build.py
```

The first build needs internet access to download embeddable CPython 3.13.12 x64 and PySide6 6.10.2 Windows wheels. Output goes into `build`. Before rebuilding, move the previous output folder or set `BYTEFLOW_WORK` to a different directory.

## Third-party components

The portable package includes the CPython license in `runtime/LICENSE.txt`. See [licenses](licenses/) for Inter, Qt, and PySide license texts. The dynamically loaded Qt components can be replaced individually. Source code is available in the [Qt 6.10.2 archive](https://download.qt.io/archive/qt/6.10/6.10.2/submodules/) and the [Qt for Python repository](https://code.qt.io/cgit/pyside/pyside-setup.git/?h=v6.10.2). Qt WebEngine also uses Chromium components.
