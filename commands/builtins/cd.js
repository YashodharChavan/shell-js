const { STATES } = require("../../shell/states");
const { resolvePath, directoryExists } = require("../../file-system/helper");
const { usageError } = require("../../utils");

const cd = (args) => {
  if (!args.length) return usageError("cd", "directory");

  const targetDirectoryPath = resolvePath(args[0], STATES.currentDirectoryPath);
  if (!directoryExists(targetDirectoryPath))
    return {
      stdout: "",
      stderr: `cd: no such file or directory: ${args[0]}`,
    };

  STATES.currentDirectoryPath = targetDirectoryPath;

  return {
    stdout: "",
    stderr: "",
  };
};

module.exports = {
  cd,
};
