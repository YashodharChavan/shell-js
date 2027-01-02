const { resolvePath, directoryExists } = require("../../file-system/helper");
const { FILE_SYSTEM } = require("../../file-system/fileSystem");
const { STATES } = require("../../shell/states");

const ls = (args) => {
  const targets = args.length === 0 ? ["."] : args;
  const showAnnotations = targets.length > 1;

  const output = [];
  const errors = [];

  for (const target of targets) {
    const targetDirectoryPath = resolvePath(
      target,
      STATES.currentDirectoryPath,
    );

    if (!directoryExists(targetDirectoryPath)) {
      errors.push(`ls: ${targetDirectoryPath}: No such file or directory`);
      continue;
    }
    const entries = Object.keys(FILE_SYSTEM[targetDirectoryPath]);
    const terminalWidth = process.stdout.columns || 80;

    const columnWidth = Math.max(...entries.map((entry) => entry.length)) + 2;
    const columnCount = Math.max(1, Math.floor(terminalWidth / columnWidth));
    const rowCount = Math.ceil(entries.length / columnCount);

    const listing = Array.from({ length: rowCount }, (_, row) =>
      Array.from({ length: columnCount }, (_, col) => {
        const index = col * rowCount + row;
        return entries[index]?.padEnd(columnWidth) ?? "";
      }).join(""),
    ).join("\n");

    output.push(
      showAnnotations ? `${target}:${listing ? `\n${listing}` : ""}` : listing,
    );
  }

  return {
    stdout: output.join("\n\n"),
    stderr: errors.join("\n"),
  };
};

module.exports = {
  ls,
};
