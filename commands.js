const { COMMANDS, DAYS, MONTHS } = require("./constants");
const { FILE_SYSTEM, STATES } = require("./fileSystem");
const {
  resolvePath,
  directoryExists,
  fileExists,
  resolvePathSegment,
  isDirectoryEmpty,
  createUsageError,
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
  const error = [];

  for (const target of targets) {
    const targetDirectoryPath = resolvePath(target);

    if (!directoryExists(targetDirectoryPath)) {
      error.push(`ls: ${targetDirectoryPath}: No such file or directory`);
      continue;
    }
    const entries = Object.keys(FILE_SYSTEM[targetDirectoryPath]);
    const columnWidth = Math.max(...entries.map((entry) => entry.length)) + 2;
    const listing = entries.map((entry) => entry.padEnd(columnWidth)).join("");

    output.push(
      showAnnotations ? `${target}:${listing ? `\n${listing}` : ""}` : listing,
    );
  }

  return {
    stdout: output.join("\n\n"),
    stderr: error.join("\n"),
  };
};

const cd = (args) => {
  if (!args[0]) return createUsageError("cd", "directory");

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
  if (!args.length) return createUsageError("cat");
  const showAnnotations = args.length > 1;
  const output = [];
  const error = [];

  for (const arg of args) {
    const segments = arg.split("/");
    const directoryPath = segments.slice(0, segments.length - 1).join("/");
    const fileName = segments.at(-1);

    if (directoryExists(resolvePath(arg))) {
      error.push(`cat: ${fileName}: Is a directory`);
      continue;
    }

    if (!fileExists(directoryPath, fileName)) {
      error.push(`cat: ${fileName}: No such file`);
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
    stderr: error.join("\n"),
  };
};

const touch = (args) => {
  if (!args.length) return createUsageError("touch");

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
  if (!args.length) return createUsageError("rm");
  const error = [];

  for (const arg of args) {
    const segments = arg.split("/");
    const directoryPath = segments.slice(0, segments.length - 1).join("/");
    const fileName = segments.at(-1);

    if (directoryExists(resolvePath(arg))) {
      error.push(`rm: ${fileName}: Is a directory`);
      continue;
    }

    if (!fileExists(directoryPath, fileName)) {
      error.push(`rm: ${fileName}: No such file or directory`);
      continue;
    }

    const parentDirectory = FILE_SYSTEM[resolvePath(directoryPath)];
    delete parentDirectory[fileName];
  }

  return {
    stdout: "",
    stderr: error.join("\n"),
  };
};

const mkdir = (args) => {
  if (!args.length) return createUsageError("mkdir", "directory_name");
  const error = [];

  for (const arg of args) {
    const newDirectoryPath = resolvePath(arg);
    const parentDirectoryPath = resolvePathSegment(newDirectoryPath, "..");

    if (directoryExists(newDirectoryPath)) {
      error.push(`mkdir: ${arg} already exists`);
      continue;
    }

    FILE_SYSTEM[parentDirectoryPath][newDirectoryPath.split("/").at(-1)] = {};
    FILE_SYSTEM[newDirectoryPath] = {};
  }

  return {
    stdout: "",
    stderr: error.join("\n"),
  };
};

const rmdir = (args) => {
  if (!args.length) return createUsageError("rmdir", "directory_name");
  const error = [];

  for (const arg of args) {
    const directoryPath = resolvePath(arg);
    const parent = resolvePathSegment(directoryPath, "..");

    if (!directoryExists(directoryPath)) {
      error.push(`rmdir: ${args[0]}: No such file or directory`);
      continue;
    }

    if (!isDirectoryEmpty(directoryPath)) {
      error.push(`rmdir: ${args[0]}: Directory not empty`);
      continue;
    }

    delete FILE_SYSTEM[parent][directoryPath.split("/").at(-1)];
    delete FILE_SYSTEM[directoryPath];
  }

  return {
    stdout: "",
    stderr: error.join("\n"),
  };
};

const wc = (args) => {
  if (!args.length) return createUsageError("wc", "file_name");
  const output = [];
  const error = [];

  let totalLines = 0;
  let totalWords = 0;
  let totalBytes = 0;

  for (const arg of args) {
    const { stdout, stderr } = cat([arg]);
    if (stderr) {
      error.push(stderr.replace("cat", "wc"));
      continue;
    }

    const lines = stdout.match(/\n/g)?.length || 0;
    const words = stdout.match(/\b\w+\b/g)?.length || 0;
    const bytes = stdout.length;

    totalLines += lines;
    totalWords += words;
    totalBytes += bytes;

    output.push(`\t${lines}\t${words}\t${bytes}\t${args[0].split("/").at(-1)}`);
  }
  output.push(`\t${totalLines}\t${totalWords}\t${totalBytes}\tTotal`);

  return {
    stdout: output.join("\n"),
    stderr: error.join("\n"),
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
};

module.exports = {
  PATH,
};
