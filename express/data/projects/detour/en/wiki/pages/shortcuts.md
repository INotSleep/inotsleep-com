# Keyboard shortcuts

Shortcuts work with any keyboard layout. On macOS use **Cmd** where it says **Ctrl**.

Every shortcut below can be changed: **Settings → Keyboard → Shortcuts → Change**. Click the keys of an action and press new ones; **Esc** cancels. If another action that works in the same place already has those keys, Detour says which one and keeps the old keys. The arrow next to a changed shortcut puts back its default, **Reset all** puts back every one (with **Undo**), and the cross leaves an action without keys. Menus and hints always show the keys you chose.

Actions of the terminal and of the whole app need **Ctrl** or **Alt**, so a plain letter still types. A changed shortcut of **Ctrl** and a single letter is marked: while a terminal has focus, programs on the server never get those keys (shells use Ctrl+W, Ctrl+L and others).

## Everywhere

| Keys | Action |
|---|---|
| **Ctrl+K** | Quick connect: find a host or a section, or lock |
| **Ctrl+,** | Settings |
| **Ctrl+Shift+L** | Lock |
| **Enter** | Submit a dialog |
| **Esc** | Close a dialog or menu |

## Tabs

| Keys | Action |
|---|---|
| **Ctrl+Tab** / **Ctrl+Shift+Tab** | Next / previous tab |
| **Ctrl+Shift+W** | Close the pane with focus; in a tab that isn't split, the tab |
| **Ctrl+Shift+PgUp** / **Ctrl+Shift+PgDn** | Move the tab left / right |

## Terminal

| Keys | Action |
|---|---|
| **Ctrl+Shift+C** | Copy the selection |
| **Ctrl+Shift+V** | Paste |
| **Ctrl+C** | Copy the selection, or interrupt if nothing is selected (system terminal mode only) |
| **Ctrl+V** | Paste (system terminal mode only) |
| **Ctrl+Shift+F** | Find in the scrollback |
| **Enter** / **Shift+Enter** | Next / previous match while finding |
| **Ctrl+Shift+D** | Split the pane right |
| **Ctrl+Shift+E** | Split the pane down |
| **Alt+←** **Alt+→** **Alt+↑** **Alt+↓** | Go to the pane on that side |
| **Ctrl+right click** | The terminal's menu, in either copy and paste mode |
| **Enter** | Reconnect after the connection closed |

See [Terminal](/projects/detour/wiki/everyday/terminal) for the two copy and paste modes and for split panes.

## Files

| Keys | Action |
|---|---|
| **Enter** | Open the folder; on a file, upload it (this computer's side) or download it (the server's side) |
| **Backspace** | Up one folder |
| **↑** / **↓**, **Home** / **End** | Move through the list |
| **Shift+↑** / **Shift+↓** | Extend the selection |
| **Ctrl+A** | Select all |
| **Esc** | Clear the selection |
| **F2** | Rename |
| **Del** | Delete (on this computer's side: to the trash) |
| **F5** | Refresh |
| **Ctrl+L** | Type a path |

## Lists

| Keys | Action |
|---|---|
| **Del** | Delete the selected host (with **Undo**) |
| **Ctrl+Enter** | Save a snippet while editing its command |
