const { COMMANDS } = require("./constants");
const { STATES } = require("./fileSystem");
const { process } = require("./core/commandProcessor");
const stdin = require("prompt-sync")();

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
