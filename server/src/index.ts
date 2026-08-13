import { WebSocketServer } from "ws";
import { spawn } from "node-pty";

const wss = new WebSocketServer({
  port: 3002,
});

wss.on("connection", (ws) => {
  console.log("client connected");

  const pty = spawn(
    "/opt/homebrew/bin/tmux",
    ["new-session", "-A", "-s", "webmux"],
    {
      name: "xterm-256color",
      cols: 120,
      rows: 40,
      cwd: process.env.HOME!,
      env: process.env as Record<string, string>,
    },
  );

  pty.onData((data) => {
    ws.send(data);
  });

  ws.on("message", (data) => {
    const message = data.toString();

    try {
      const parsed = JSON.parse(message);

      if (parsed.type === "resize") {
        pty.resize(parsed.cols, parsed.rows);
        return;
      }
    } catch {
      // Not JSON → regular terminal input
    }

    pty.write(message);
  });

  ws.on("close", () => {
    console.log("client disconnected");
    pty.kill();
  });
});
