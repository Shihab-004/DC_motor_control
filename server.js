const express = require("express");
const { SerialPort } = require("serialport");
const path = require("path");

const app = express();
app.use(express.static("public"));
app.use(express.json());

// তোমার Arduino serial port path বসাও
const port = new SerialPort({ path: "/dev/ttyACM0", baudRate: 9600 });

app.post("/motor", (req, res) => {
  const { command } = req.body;
  port.write(command + "\n");
  console.log("Sent:", command);
  res.json({ status: "ok", command });
});

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
