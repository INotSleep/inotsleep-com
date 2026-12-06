# Importing hosts

Detour takes your hosts from OpenSSH (`~/.ssh`), from PuTTY, KiTTY, MobaXterm, SecureCRT and Termius, from a CSV list, or from a Detour file.

Open **Hosts** and click **Import hosts** (when the list isn't empty, it's in the **⋯** menu next to **Add host**). Choose where from in **From**; Detour reads it and shows what it found. Pick the hosts you want and click **Import N hosts**.

From the command line: `detour hosts import` (OpenSSH), `detour hosts import --from putty` and the like (see [below](#from-other-ssh-clients)).

## From ~/.ssh: what is read

- **`~/.ssh/config`**, the way `ssh` reads it: the first value for an option wins, `Host *` defaults apply, patterns and negations (`!host`) work, and `Include` files (with wildcards) are followed. Wildcard-only blocks such as `Host *` aren't hosts themselves.
- **`HostName`, `Port`, `User`, `IdentityFile`** become the host's address, port, user and key.
- **`ProxyJump`**, including chains, becomes a [jump host](/projects/detour/wiki/everyday/proxies). Jump hosts that aren't in your config are imported too.
- **Keys** named by `IdentityFile` are imported into [Keys](/projects/detour/wiki/everyday/keys). A key with a passphrase is imported as is; Detour asks for the passphrase when it's first used.
- A host with no `IdentityFile` gets the key `ssh` itself would use: the first of `~/.ssh/id_rsa`, `id_ecdsa` and `id_ed25519` that exists. With none of them, or with `IdentityFile none`, it logs in with **ssh-agent**.
- **`~/.ssh/known_hosts`**: plain entries become trusted server keys, so you don't confirm them again. Hashed entries, wildcard patterns and `@cert-authority` or `@revoked` lines are skipped.

Imported hosts go into the group **SSH config**; rename or regroup them afterwards as you like.

## From ~/.ssh: what isn't

- **`ProxyCommand`** can't be imported; such hosts are marked. Set up a [jump host or proxy](/projects/detour/wiki/everyday/proxies) instead.
- If a key file is missing, the host is imported with **ssh-agent** as its login.
- Hosts already in Detour are marked **Already added** and skipped.

Nothing in `~/.ssh` is changed.

## From other SSH clients

Moving over from another client takes a minute. Detour finds most of them by itself; for the rest, or to read another copy, use **Other file** or **Choose folder** in the dialog. Hosts come into a group named after their folder there, or after the client.

| From | Where Detour looks | What you can point at instead |
|---|---|---|
| **PuTTY** | the registry (`HKCU\Software\SimonTatham\PuTTY\Sessions`) on Windows, `~/.putty/sessions` elsewhere | a `.reg` file (`reg export` of that key) or a sessions folder |
| **KiTTY** | the registry (`HKCU\Software\9bis.com\KiTTY\Sessions`) | the `Sessions` folder of a portable KiTTY, or a `.reg` file |
| **MobaXterm** | `MobaXterm.ini` in `%APPDATA%\MobaXterm` or `Documents\MobaXterm` | `MobaXterm.ini` of a portable copy, or a `.mxtsessions` export |
| **SecureCRT** | its `Config/Sessions` folder | another `Sessions` folder, or an XML export |
| **Termius** | | its export as CSV or as an SSH config file |
| **CSV** | | a list with a header row (Royal TS, Remote Desktop Manager and others) |

What comes along:

- **Address, port, user and folder** of each SSH session; telnet, serial, RDP and other kinds are skipped.
- **Keys** the session points at, OpenSSH or PuTTY `.ppk` (kept in Detour as OpenSSH). A `.ppk` with a passphrase can't be read this way: import it in [Keys](/projects/detour/wiki/everyday/keys), and the host logs in with ssh-agent until you pick it.
- **Jump hosts**: PuTTY's SSH proxy, MobaXterm's SSH gateway and `ProxyJump` come as [jump hosts](/projects/detour/wiki/everyday/proxies); a jump host that isn't in the list is added too.
- **SOCKS5 and HTTP proxies** of PuTTY and KiTTY sessions.
- **Port forwards** of PuTTY and KiTTY sessions become [tunnels](/projects/detour/wiki/everyday/tunnels) through that host.
- **Passwords** only from a CSV with a password column. MobaXterm and SecureCRT encrypt saved passwords with their own keys, so hosts from them come without passwords and ask when you connect.

A CSV needs a column with addresses (named like Host, Hostname, Address, IP or URI); Name, Port, User, Password and Folder or Group are read when there. `,` and `;` both work as separators.

On the command line:

```
detour hosts import --from putty
detour hosts import --from mobaxterm --file D:\portable\MobaXterm.ini
detour hosts import --from termius --file termius.csv
detour hosts import --from securecrt web-1 db-1
```

With no names, every new host comes in; names pick some by the name they have there.

## From a Detour file

Hosts from another Detour come in a [Detour file](/projects/detour/wiki/getting-started/export#as-a-detour-file): choose **Detour file** in **From**.
