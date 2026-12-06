# Keys

**Keys** lists the SSH keys in the current vault, with their type, fingerprint and how many hosts use them.

![Keys](/api/projects/detour/assets/keys.png)

## Create a key

Click **Create key**, give it a name, choose **Ed25519** (recommended) or **RSA 4096**, and optionally set a passphrase. Then copy the public key and add it to `~/.ssh/authorized_keys` on your servers, or to your Git hosting.

## Import a key

Click **Import**, then paste the private key, **Choose file**, or drop the file onto the dialog. Detour recognizes the format and fills in a name.

- If the key has a passphrase, enter it. With **Save passphrase to vault** checked, Detour won't ask for it again; otherwise it asks when the key is used.
- PuTTY `.ppk` files aren't supported. Export the key to OpenSSH format in PuTTYgen (**Conversions → Export OpenSSH key**) and import that.
- A public key (`ssh-ed25519 AAAA…`) isn't enough: Detour needs the private one.

## Key actions

The **⋯** menu on a key has:

- **Copy public key** and **Save public key**
- **Export private key**: saves an OpenSSH file, protected with the passphrase you choose
- **Set passphrase** or **Change passphrase**; leave the new one empty to remove it
- **Add certificate**, **Replace certificate**, **Remove certificate**: see [Certificates](#certificates)
- **Delete**: if hosts use the key, Detour says how many will stop connecting

## Certificates

If your servers trust a certificate authority (`TrustedUserCAKeys` in `sshd_config`), a key can carry the OpenSSH user certificate signed for it (`ssh-keygen -s`). While the certificate is valid, Detour logs in with it first, then with the key alone.

- **Importing** a key brings its certificate along: a `<key>-cert.pub` next to the key file, the certificate chosen or dropped together with the key, or `CertificateFile` in `~/.ssh/config`.
- **Add certificate** in a key's **⋯** menu takes the `-cert.pub` file. A certificate signed for another key is refused.
- The key shows who the certificate lets in, from and until when, its key ID and the CA's fingerprint, and whether it is valid, **expires soon** (within a week), is **not yet valid** or has **expired**.
- A host's panel shows until when the certificate of its login key is valid, and warns when it has expired or **doesn't let in** the host's user.
- With **ssh-agent** as the login, the agent's certificates are tried before its keys.
- [Exported](/projects/detour/wiki/getting-started/export) ssh configs write `CertificateFile` next to `IdentityFile`.

A certificate is public, like the public key: it syncs with the key and is shared in a team with everyone who sees the key.

## Where keys are kept

Private keys never leave the vault unencrypted: they are stored inside your [encrypted vault](/projects/detour/wiki/reference/data), not as files in `~/.ssh`. In a [team](/projects/detour/wiki/sync-and-teams/teams), a key's private part is only given to members with **Secret** access or higher.
