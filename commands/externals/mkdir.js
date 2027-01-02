const { usageError, basename } = require("../../utils");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const {
  resolvePath,
  directoryExists,
  parentDirectoryPath,
} = require("../../file-system/helper");
const { STATES } = require("../../shell/states");

const mkdir = (args) => {
  if (!args.length) return usageError("mkdir", "directory_name");
  const errors = [];

  for (const arg of args) {
    const newDirectoryPath = resolvePath(arg, STATES.currentDirectoryPath);
    const parentDirectoryPath = parentDirectoryPath(newDirectoryPath);

    if (directoryExists(newDirectoryPath)) {
      errors.push(`mkdir: ${arg} already exists`);
      continue;
    }

    FILE_SYSTEM[parentDirectoryPath][basename(newDirectoryPath)] = {};
    FILE_SYSTEM[newDirectoryPath] = {};
  }

  return {
    stdout: "",
    stderr: errors.join("\n"),
  };
};

module.exports = {
  mkdir,
};
