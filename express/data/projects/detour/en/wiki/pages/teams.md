# Teams

A team shares hosts, keys, snippets and tunnels between people. The team lives in a Git repository or a shared folder you control; there's no Detour server and no sign-up. Every change is encrypted to the members who may see it and signed by its author.

![Team members](/api/projects/detour/assets/team-members.png)

## Your Detour ID

Everyone has a **Detour ID**: a long string starting with `detour1`, the public half of your identity. Find it in **Teams → My Detour ID** (or **Copy my Detour ID**). It's safe to send over any chat; with it an admin can add you, and nothing else. Your identity is the same on all your [synced devices](/projects/detour/wiki/sync-and-teams/device-sync).

## Create a team

1. Open the vault switcher at the top of the sidebar and choose **Create team**.
2. Give it a **Name**, choose the storage (a **Git repository**, a **cloud drive** folder or an **empty folder**, see [Storage](/projects/detour/wiki/sync-and-teams/storage)) and **Your name in the team**.
3. Save the **recovery key** that Detour shows, then confirm its last 4 characters. Without it the team can't be recovered if every owner loses their devices.

You are the team's **Owner**.

## Add a member

1. The newcomer copies their Detour ID and sends it to you.
2. On the team page click **Add member**, paste the ID, and enter a **Name**, a **Role** and the **Access to all records** they start with.
3. Compare the **Fingerprint** shown with the one the newcomer sees on their side, over a call or another channel. If they differ, the ID was swapped on the way.

![Add member](/api/projects/detour/assets/add-member.png)

## Join a team

1. Vault switcher → **Join team**.
2. Choose the team's folder or repository.
3. Compare the **Vault creator** fingerprint with the team's creator, and enter **Your name in the team**.
4. Send your Detour ID to an admin. Until they add you, the team shows **Waiting to be added**.

## Working in a team

- Switch between your personal vault and teams with the vault switcher. Hosts, keys, snippets and tunnels belong to the vault that's open.
- On team hosts where you have only **View** access, use **Personal login** in the host panel to connect with your own user and key. Your personal login stays in your personal vault.
- **Sync** on the team page syncs right away; otherwise Detour syncs every 20 seconds and after every edit.

## History

A team keeps every value its records ever had, so an edit or a delete never loses anything.

- The **History** tab of a team lists every change: who made it, from which device and when, and what changed. A change the team didn't accept (made without the right to make it) is marked **Rejected**.
- **History** in the **⋯** menu of a host, key, snippet or tunnel shows its versions. **Restore this version** brings one back.
- **Deleted** at the top of the History tab lists deleted records; **Restore** brings one back.

Going back from a change's menu:

| Action | What it does |
|---|---|
| **Undo this change** | everything as if that change had never been made |
| **Go back to this point** | the whole team as it was right after that change |
| **Undo this device from here** | takes back every change of that device since then, for a lost or stolen device |

Detour first shows what **Comes back**, what **Gets deleted**, and what stays because you have no edit access to it; **Go back** applies it. Going back never rewrites history: it is saved as a new change of yours, which can be undone in turn. Only records you may edit go back; members, roles and access never do.

From the command line: `detour teams log`, `teams history`, `teams deleted` and `teams revert` (see [Command line](/projects/detour/wiki/command-line/cli)).

## Leaving and removing

- **⋯ → Remove from this device** or **Remove from all devices** takes the team off your devices. The team and your membership stay; you can reconnect anytime.
- An admin removes a member with **⋯ → Remove from team** next to them. The rest of the team moves to new keys, so nothing written afterwards is readable to the removed member. What they already saw, they keep: change shared passwords and keys they had access to.

Next: [Access and roles](/projects/detour/wiki/sync-and-teams/access).
