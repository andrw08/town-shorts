# Finished videos waiting to be posted

| Date | Slot | Theme | Slug | Title | Description | Link |
|---|---|---|---|---|---|---|
| 2027-01-02 | 10am | sports legend | wheel-cristiano-ronaldo | You Spin the Wheel and Wake Up as Cristiano Ronaldo | Who should the wheel pick next? #shorts #soccer #ronaldo | https://raw.githubusercontent.com/andrw08/town-shorts/1e22227d90b2979c32d34b57e3bd8e096c2766e8/wheel-cristiano-ronaldo.mp4 |

If today's date and your slot are not in the table, nothing is waiting: make a new video.

The shell can't open raw.githubusercontent.com links (blocked by network settings). That is normal and not a failed check: Zapier opens the link itself. To check the file, run `git fetch origin outbox && git show FETCH_HEAD:<slug>.mp4 > /tmp/v.mp4` and look at that; the link is right if it contains the commit id from `git rev-parse FETCH_HEAD`.
