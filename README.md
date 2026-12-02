# terminal-help

Terminal Help is a small reference for terminal commands.

Open it when you forget a command. Click a command to see what it does, how to use it, and some examples. You can also add and edit your own notes.

## Install on a new computer

You need Git and Node.js 20 or newer. If you do not have them, install them first:

- Git: https://git-scm.com/downloads
- Node.js: https://nodejs.org/

Then open Terminal and run these commands:

```bash
# Download the project
git clone https://github.com/dzikrirazzan/terminalHelper.git
cd terminalHelper

# Install the project packages
npm install

# Build the app
npm run build

# Make the terminal-help command available everywhere
npm install -g .
```

What the commands do:

- `git clone` downloads this project to your computer.
- `cd terminalHelper` moves Terminal into the project folder.
- `npm install` downloads the packages the project needs.
- `npm run build` prepares the app.
- `npm install -g .` lets you run `terminal-help` from any folder.

## Use it

Open the reference window:

```bash
terminal-help
```

The window opens on the right side of the screen. Click a command to read about it, or use the search box to find one.

To use it inside the current Terminal window instead:

```bash
terminal-help tui
```

Other commands:

```bash
terminal-help window
terminal-help split
terminal-help config path
terminal-help config open
terminal-help config reset
terminal-help config validate
terminal-help config list
terminal-help config list --json
terminal-help doctor
```

Your notes are saved in `~/.terminal-help/notes.yaml`.

To change them, use **Customize YAML** in the window or run:

```bash
terminal-help config open
```

You can use your own notes file with `--config <path>`.

In the reference window, press `/` or `Ctrl/Cmd+K` to jump to search. Press `Escape` to clear the search or close the editor. Changes are saved when you press **Save**, and a failed save keeps the editor open so you can try again.

Search accepts multiple words, and the collection summary shows how many notes match the active filters. In the window, `a` adds, `e` edits, `d` deletes after confirmation, and `r` reloads; `f` toggles the selected favorite. Use **Copy all** beside Syntax to copy every syntax line at once.

Use the **Favorite** button to keep high-value commands at the top of the list. The favorite state is stored locally on this computer; **Favorites only** filters the list, and **Sort** can switch between favorites, title, and category order. Press `f` while browsing to toggle the selected command.

Run `terminal-help config validate` in scripts or before sharing a notes file to confirm that the YAML is readable and report how many commands it contains.

Run `terminal-help config list` to print every saved command id and title.
Category filters are case-insensitive, so `--category GIT` works the same as `--category git`.
Add `--json` when another script needs the complete command entries as machine-readable output.
Reset backs up the config beside it as `notes.yaml.backup`. If that backup already exists, it uses the next available numbered name (for example, `notes.yaml.backup.1`) instead of overwriting an earlier backup.

## Terminal controls

- `/`: search
- `up/down` or `j/k`: move selection
- `Home` / `End`: jump to the first or last command
- `enter`: open command details
- `a`: add command
- `e`: edit selected command
- `d`: delete selected command after confirmation
- `r`: reload notes
- `o`: open the notes file
- `escape`: leave the current mode
- `q`: quit
