const { COMMANDS, DAYS, MONTHS } = require("./constants");
const { FILE_SYSTEM, STATES } = require("./fileSystem");
const {
  resolvePath,
  directoryExists,
  fileExists,
  resolvePathSegment,
  isDirectoryEmpty,
  usageError,
  basename,
} = require("./utils");

const echo = (args) => {
  return {
    stdout: args.join(" "),
    stderr: "",
  };
};

const date = (args) => {
  const now = new Date();
  const day = DAYS[now.getDay()];
  const month = MONTHS[now.getMonth()];
  const year = now.getFullYear();

  const pad = (x) => x.toString().padStart(2, 0);

  const date = [
    pad(now.getHours()),
    pad(now.getMinutes()),
    pad(now.getSeconds()),
  ].join(":");

  return {
    stdout: `${day} ${month} ${now.getDate()} ${date} IST ${year}`,
    stderr: "",
  };
};

const pwd = (args) => {
  return {
    stdout: STATES.currentDirectoryPath,
    stderr: "",
  };
};

const ls = (args) => {
  const targets = args.length === 0 ? ["."] : args;
  const showAnnotations = targets.length > 1;

  const output = [];
  const errors = [];

  for (const target of targets) {
    const targetDirectoryPath = resolvePath(target);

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

const touch = (args) => {
  if (!args.length) return usageError("touch");

  for (const arg of args) {
    const segments = arg.split("/");
    const directoryPath = segments.slice(0, segments.length - 1).join("/");
    const fileName = segments.at(-1);

    const parentDirectory = FILE_SYSTEM[resolvePath(directoryPath)];
    parentDirectory[fileName] = {
      content: parentDirectory[fileName]?.content ?? "",
    };
  }

  return {
    stdout: "",
    stderr: "",
  };
};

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

const mkdir = (args) => {
  if (!args.length) return usageError("mkdir", "directory_name");
  const errors = [];

  for (const arg of args) {
    const newDirectoryPath = resolvePath(arg);
    const parentDirectoryPath = resolvePathSegment(newDirectoryPath, "..");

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

const rmdir = (args) => {
  if (!args.length) return usageError("rmdir", "directory_name");
  const errors = [];

  for (const arg of args) {
    const directoryPath = resolvePath(arg);
    const parent = resolvePathSegment(directoryPath, "..");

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

const wc = (args) => {
  if (!args.length) return usageError("wc", "file_name");
  const output = [];
  const errors = [];

  let totalLines = 0;
  let totalWords = 0;
  let totalBytes = 0;

  for (const arg of args) {
    const { stdout, stderr } = cat([arg]);
    if (stderr) {
      errors.push(stderr.replace("cat", "wc"));
      continue;
    }

    const lines = stdout.match(/\n/g)?.length || 0;
    const words = stdout.match(/\b\w+\b/g)?.length || 0;
    const bytes = stdout.length;

    totalLines += lines;
    totalWords += words;
    totalBytes += bytes;

    output.push(`\t${lines}\t${words}\t${bytes}\t${basename(args[0])}`);
  }
  output.push(`\t${totalLines}\t${totalWords}\t${totalBytes}\tTotal`);

  return {
    stdout: output.join("\n"),
    stderr: errors.join("\n"),
  };
};

const cp = (args) => {
  if (args.length < 2) return usageError("cp", "source_file target_file");
  const errors = [];

  const sourceFiles = args.slice(0, args.length - 1);
  const target = args.at(-1);
  const hasMultipleSourceFiles = sourceFiles.length > 1;
  const targetPath = resolvePath(target);

  if (hasMultipleSourceFiles && !directoryExists(targetPath))
    return {
      stdout: "",
      stderr: `cp: ${target}: Not a directory`,
    };

  for (const file of sourceFiles) {
    const filePath = resolvePath(file);
    const baseFileName = basename(file);

    const parentDirectoryPath = resolvePathSegment(filePath, "..");

    if (!fileExists(parentDirectoryPath, baseFileName)) {
      errors.push(`cp: ${file}: No such file or directory`);
      continue;
    }

    if (hasMultipleSourceFiles || directoryExists(targetPath)) {
      const targetDirectory = FILE_SYSTEM[targetPath];

      targetDirectory[baseFileName] = {
        content: FILE_SYSTEM[parentDirectoryPath][baseFileName].content,
      };
    } else {
      const targetDirectoryPath = resolvePathSegment(targetPath, "..");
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

const PATH = {
  [COMMANDS.ECHO]: echo,
  [COMMANDS.DATE]: date,
  [COMMANDS.PWD]: pwd,
  [COMMANDS.LS]: ls,
  [COMMANDS.CD]: cd,
  [COMMANDS.CAT]: cat,
  [COMMANDS.TOUCH]: touch,
  [COMMANDS.RM]: rm,
  [COMMANDS.WC]: wc,
  [COMMANDS.MKDIR]: mkdir,
  [COMMANDS.RMDIR]: rmdir,
  [COMMANDS.CP]: cp,
};

module.exports = {
  PATH,
};
