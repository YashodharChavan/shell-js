const { COMMANDS } = require("./constants");
const { STATES } = require("./shell/states");
const { processCommand } = require("./shell/commandProcessor");
const stdin = require("prompt-sync")();

process.on("SIGINT", () => {
  console.log("\n");
});

while (true) {
  const commandLine = stdin(`${STATES.currentDirectoryPath} % `);
  if (!commandLine) continue;

  const split = commandLine.split(/\s+/);
  const command = split[0];
  if (!command) continue;

  const args = split.slice(1);

  switch (command) {
    case COMMANDS.EXIT:
      return;

    default:
      const { stdout, stderr } = processCommand(command, args);
      if (stdout) console.log(stdout + "\n");
      if (stderr) console.log(stderr + "\n");
  }
}
