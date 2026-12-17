# Campus Stationery: security checklist

 

| # | Check | Done? | Evidence |

|---|---|---|---|

| 1 | Firewall on; Python allowed on Private networks only |Yes |Firewall on in System Settings → Network → Firewall. Python allowed incoming connections only on my trusted home Wi-Fi. Phone on hotspot: http://192.168.43.7:8000 timed out. Phone on home Wi-Fi: page loads. |

| 2 | Server stopped (Ctrl+C) when not in use |Yes |Pressed Ctrl+C in Terminal. Prompt returned. http://localhost:8000 no longer opens. |

| 3 | Served folder holds only website files |Yes |ls -la of the served folder shows only index.html, style.css, script.js. No .git, no notes, no personal files. |

| 4 | I know my account type; UAC or password prompts left on |Yes |Account: Administrator (checked in System Settings → Users & Groups). Password prompts for admin actions left on; none disabled. |

| 5 | Repository visibility and collaborators checked |Yes |Myself |

| 6 | Strong passphrase on my Git account, not reused |Yes | |

| 7 | Laptop and browser up to date |Yes |macOS Software Update: no updates pending. Chrome: up to date (same for Safari). |

| 8 | Log read: the scan from my phone found |Yes |Server output for the phone request: GET / 200 for the page; favicon.ico 404. |

| 9 | Secret found in Git history; .gitignore added |Yes |Commit 9c4e2f1 ("Add notes") in history contains the fake password; secret removed from history, .gitignore added (ignores .env, *.key)
 |

| 10 | A real site would need HTTPS |Yes | n the lab, my shop was served over plain HTTP, so anyone on the same network could read or alter what travelled between the phone and my laptop; a real shop needs HTTPS because it encrypts the traffic and proves the site is really the one it claims to be, so customers' logins, addresses and payment details stay private.|

 

## Notes 
One thing I would still improve: enable two-factor authentication (2FA) on my GitHub account, so a stolen password alone would not be enough to access my repositories.