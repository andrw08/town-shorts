# Finished videos waiting to be posted

| Date | Slot | Theme | Slug | Title | Description | Link |
|---|---|---|---|---|---|---|
| 2026-12-31 | 2pm | funny | sleepwalk-town | In This Town, Everyone Sleepwalks. I Woke Them All Up. | Would you have squeaked the duck? #shorts #roblox #story | https://raw.githubusercontent.com/andrw08/town-shorts/57cc2a5ea687ef5e8c466ba93c4882d5cfd58416/sleepwalk-town.mp4 |

The user has seen this one. Don't use the outbox (publish_file.sh) for anything else until it is posted. After posting: move it to LOG.md and delete its row here.

The shell can't open raw.githubusercontent.com links (blocked by network settings). That is normal and not a failed check: Zapier opens the link itself. To check the file, run `git fetch origin outbox && git show FETCH_HEAD:<slug>.mp4 > /tmp/v.mp4` and look at that; the link is right if it contains the commit id from `git rev-parse FETCH_HEAD`.
