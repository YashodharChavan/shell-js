const { usageError } = require("../../utils");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const {
  resolvePath,
  directoryExists,
  fileExists,
} = require("../../file-system/helper");

const rm = (args) => {
  if (!args.length) return usageError("rm");
  const errors = [];

  for (const arg of args) {
    const segments = arg.split("/");
    const directoryPath = segments.slice(0, segments.length - 1).join("/");
    const fileName = segments.at(-1);

    if (directoryExists(resolvePath(arg))) {
      errors.push(`rm: ${fileName}: Is a directory`);
      continue;
    }

    if (!fileExists(directoryPath, fileName)) {
      errors.push(`rm: ${fileName}: No such file or directory`);
      continue;
    }

    const parentDirectory = FILE_SYSTEM[resolvePath(directoryPath)];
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
