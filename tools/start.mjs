const mode = process.argv[2] ?? "live";
if (mode === "mock") process.env.MOCK_MODE = "on";
if (mode === "record") {
  process.env.RECORD = "on";
  process.env.MOCK_MODE = "off";
}
await import("../server.js");
