const { STATES } = require("../../fileSystem");
const { usageError, resolvePath, directoryExists } = require("../../utils");

const cd = (args) => {
  if (!args.length) return usageError("cd", "directory");

  const targetDirectoryPath = resolvePath(args[0]);
  if (!directoryExists(targetDirectoryPath))
    return {
      stdout: "",
      stderr: `cd: no such file or directory: ${args[0]}`,
    };

  STATES.currentDirectory = FILE_SYSTEM[targetDirectoryPath];
  STATES.currentDirectoryPath = targetDirectoryPath;

  return {
    stdout: "",
    stderr: "",
  };
};

module.exports = {
  cd,
};
