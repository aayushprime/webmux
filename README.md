# Running a terminal on the browser
Embedding the terminal in the browser, (to do something interactive on the browser itself).

# Demo
![DEMO](images/image.png)

# How it works
A websocket server listens on a port and spawns a `pty` on connection initiation then bridges the messages between the pty and the browser.
The pty connects to the `tmux` server in this case. 

# How to run
`pnpm run dev` on both client and server


# Known issues
 - couldn't get node to spawn the pty when using the `1.0.0+` version of `node-pty`.
