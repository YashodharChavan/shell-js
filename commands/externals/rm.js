const { usageError, basename } = require("../../utils");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const {
  resolvePath,
  directoryExists,
  fileExists,
  parentDirectoryPath,
} = require("../../file-system/helper");
const { STATES } = require("../../shell/states");

const rm = (args) => {
  if (!args.length) return usageError("rm");
  const errors = [];

  for (const arg of args) {
    const fileName = basename(arg);
    const filePath = resolvePath(arg, STATES.currentDirectoryPath);
    const targetPath = parentDirectoryPath(filePath);

    if (directoryExists(filePath)) {
      errors.push(`rm: ${fileName}: Is a directory`);
      continue;
    }

    if (!fileExists(filePath)) {
      errors.push(`rm: ${fileName}: No such file or directory`);
      continue;
    }

    const parentDirectory = FILE_SYSTEM[targetPath];
    delete parentDirectory[fileName];
  }

  return {
    stdout: "",
    stderr: errors.join("\n"),
  };
};

module.exports = {
  rm,
};
