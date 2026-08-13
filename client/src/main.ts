import "@xterm/xterm/css/xterm.css";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "./style.css";

const terminal = new Terminal({
  cursorBlink: true,
  fontSize: 14,
});

const fitAddon = new FitAddon();
terminal.loadAddon(fitAddon);

terminal.open(document.getElementById("terminal")!);
fitAddon.fit();

const ws = new WebSocket("ws://localhost:3002");

ws.onopen = () => {
  terminal.write("\x1b[32mConnected\x1b[0m\r\n");
};

ws.onmessage = (event) => {
  terminal.write(event.data);
};

ws.onclose = () => {
  terminal.write("\r\n\x1b[31mDisconnected\x1b[0m\r\n");
};

terminal.onData((data) => {
  ws.send(data);
});

window.addEventListener("resize", () => {
  fitAddon.fit();

  ws.send(
    JSON.stringify({
      type: "resize",
      cols: terminal.cols,
      rows: terminal.rows,
    }),
  );
});
