const { PATH, BUILT_INS } = require("./environment");

const processCommand = (command, args) => {
  if (!(command in BUILT_INS) && !(command in PATH))
    return {
      stdout: "",
      stderr: `shell: command not found: ${command}`,
    };

  return command in BUILT_INS ? BUILT_INS[command](args) : PATH[command](args);
};

module.exports = {
  processCommand,
};
