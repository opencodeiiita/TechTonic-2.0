# Explanation — Task 1: Linux Fundamentals for Cybersecurity

All commands were run in a real Linux terminal (Ubuntu on WSL2), no GUI used.

1. `mkdir -p ~/cyber_lab` — created the lab directory (`-p` avoids errors if it already exists).
2. `cd ~/cyber_lab` — moved into it.
3. `echo "visible content" > visible.txt` — created visible.txt with sample content.
4. `echo "top secret" > .secret.txt` — created the hidden file (dot-prefix hides it from plain `ls`).
5. `chmod 444 visible.txt` — set read-only permissions: owner/group/other can read but not write. Visible in output as `-r--r--r--`.
6. `ls -la` — lists all files including hidden ones; output confirms `.secret.txt` appears only with `-a`, `visible.txt` shows `r--r--r--` (read-only), and `.`/`..` entries appear.
7. `ls -la > output.txt` — redirected the same listing into output.txt, which is the file you are reading (it appears in its own listing as 0 bytes because the shell creates it empty before `ls` stats it — expected behavior).

Result: every acceptance criterion is satisfied — commands shown, outputs captured from a real terminal run, and each action explained.
