const { PATH } = require("./commands");

const processCommand = (command, args) => {
  if (!(command in PATH))
    return {
      stdout: "",
      stderr: `shell: command not found: ${command}`,
    };

  return PATH[command](args);
};

module.exports = {
  processCommand,
};
