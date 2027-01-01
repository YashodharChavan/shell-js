const { COMMANDS } = require("./constants");
const { process } = require("./commandProcessor");
const stdin = require("prompt-sync")();
const { STATES } = require("./fileSystem");

while (true) {
  const commandLine = stdin(`${STATES.currentDirectoryPath} % `);
  const split = commandLine.split(/\s+/);

  const command = split[0];
  if (!command) continue;
  const args = split.slice(1);

  switch (command) {
    case COMMANDS.EXIT:
      return;

    default:
      const { stdout, stderr } = process(command, args);
      if (stdout) console.log(stdout + "\n");
      if (stderr) console.log(stderr + "\n");
  }
}
