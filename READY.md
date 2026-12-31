# Finished videos waiting to be posted

| Date | Slot | Theme | Slug | Title | Description | Link |
|---|---|---|---|---|---|---|

(None waiting. Make a new video.)

The shell can't open raw.githubusercontent.com links (blocked by network settings). That is normal and not a failed check: Zapier opens the link itself. To check the file, run `git fetch origin outbox && git show FETCH_HEAD:<slug>.mp4 > /tmp/v.mp4` and look at that; the link is right if it contains the commit id from `git rev-parse FETCH_HEAD`.
