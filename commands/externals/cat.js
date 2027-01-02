const { usageError, basename } = require("../../utils");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const {
  resolvePath,
  directoryExists,
  fileExists,
  parentDirectoryPath,
} = require("../../file-system/helper");
const { STATES } = require("../../shell/states");

const cat = (args) => {
  if (!args.length) return usageError("cat");
  const showAnnotations = args.length > 1;
  const output = [];
  const errors = [];

  for (const arg of args) {
    const fileName = basename(arg);
    const targetPath = resolvePath(arg, STATES.currentDirectoryPath);

    if (directoryExists(targetPath)) {
      errors.push(`cat: ${fileName}: Is a directory`);
      continue;
    }

    if (!fileExists(targetPath)) {
      errors.push(`cat: ${fileName}: No such file`);
      continue;
    }

    const parentDirectory = FILE_SYSTEM[parentDirectoryPath(targetPath)];
    const fileContent = parentDirectory[fileName].content;

    output.push(
      showAnnotations
        ? `${arg}:${fileContent ? `\n${fileContent}` : ""}`
        : fileContent,
    );
  }
  return {
    stdout: output.join("\n\n"),
    stderr: errors.join("\n"),
  };
};

module.exports = {
  cat,
};
