const { usageError } = require("../../utils");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const {
  resolvePath,
  directoryExists,
  fileExists,
} = require("../../file-system/helper");

const cat = (args) => {
  if (!args.length) return usageError("cat");
  const showAnnotations = args.length > 1;
  const output = [];
  const errors = [];

  for (const arg of args) {
    const segments = arg.split("/");
    const directoryPath = segments.slice(0, segments.length - 1).join("/");
    const fileName = segments.at(-1);

    if (directoryExists(resolvePath(arg))) {
      errors.push(`cat: ${fileName}: Is a directory`);
      continue;
    }

    if (!fileExists(directoryPath, fileName)) {
      errors.push(`cat: ${fileName}: No such file`);
      continue;
    }

    const parentDirectory = FILE_SYSTEM[resolvePath(directoryPath)];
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
