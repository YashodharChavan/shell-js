const { usageError, basename } = require("../../utils");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const { STATES } = require("../../shell/states");
const {
  resolvePath,
  directoryExists,
  parentDirectoryPath,
  fileExists,
} = require("../../file-system/helper");

const cp = (args) => {
  if (args.length < 2) return usageError("cp", "source_file target_file");
  const errors = [];

  const sourceFiles = args.slice(0, args.length - 1);
  const target = args.at(-1);
  const hasMultipleSourceFiles = sourceFiles.length > 1;
  const targetPath = resolvePath(target, STATES.currentDirectoryPath);

  if (hasMultipleSourceFiles && !directoryExists(targetPath))
    return {
      stdout: "",
      stderr: `cp: ${target}: Not a directory`,
    };

  for (const file of sourceFiles) {
    const filePath = resolvePath(file, STATES.currentDirectoryPath);
    const baseFileName = basename(file);

    const parentDirectoryPath = parentDirectoryPath(filePath);

    if (!fileExists(filePath)) {
      errors.push(`cp: ${file}: No such file or directory`);
      continue;
    }

    if (hasMultipleSourceFiles || directoryExists(targetPath)) {
      const targetDirectory = FILE_SYSTEM[targetPath];

      targetDirectory[baseFileName] = {
        content: FILE_SYSTEM[parentDirectoryPath][baseFileName].content,
      };
    } else {
      const targetDirectoryPath = parentDirectoryPath(targetPath);
      const targetDirectory = FILE_SYSTEM[targetDirectoryPath];

      targetDirectory[target] = {
        content: FILE_SYSTEM[parentDirectoryPath][baseFileName].content,
      };
    }
  }

  return {
    stdout: "",
    stderr: errors.join("\n"),
  };
};

module.exports = {
  cp,
};
