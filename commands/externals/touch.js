const { usageError } = require("../../utils");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const { resolvePath } = require("../../file-system/helper");
const { STATES } = require("../../shell/states");

const touch = (args) => {
  if (!args.length) return usageError("touch");

  for (const arg of args) {
    const segments = arg.split("/");
    const directoryPath = segments.slice(0, segments.length - 1).join("/");
    const fileName = segments.at(-1);
    const targetPath = resolvePath(directoryPath, STATES.currentDirectoryPath);
    const parentDirectory = FILE_SYSTEM[targetPath];
    
    parentDirectory[fileName] = {
      content: parentDirectory[fileName]?.content ?? "",
    };
  }

  return {
    stdout: "",
    stderr: "",
  };
};

module.exports = {
  touch,
};
