const { usageError, basename } = require("../../utils");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const {
  resolvePath,
  directoryExists,
  parentDirectoryPath,
  isDirectoryEmpty,
} = require("../../file-system/helper");
const { STATES } = require("../../shell/states");

const rmdir = (args) => {
  if (!args.length) return usageError("rmdir", "directory_name");
  const errors = [];

  for (const arg of args) {
    const directoryPath = resolvePath(arg, STATES.currentDirectoryPath);
    const parent = parentDirectoryPath(directoryPath);

    if (!directoryExists(directoryPath)) {
      errors.push(`rmdir: ${args[0]}: No such file or directory`);
      continue;
    }

    if (!isDirectoryEmpty(directoryPath)) {
      errors.push(`rmdir: ${args[0]}: Directory not empty`);
      continue;
    }

    delete FILE_SYSTEM[parent][basename(directoryPath)];
    delete FILE_SYSTEM[directoryPath];
  }

  return {
    stdout: "",
    stderr: errors.join("\n"),
  };
};

module.exports = {
  rmdir,
};
