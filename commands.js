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
  const targetDirectoryPath = !args[0]
    ? STATES.currentDirectoryPath
    : resolvePath(args[0]);

  if (!directoryExists(targetDirectoryPath)) {
    return {
      stdout: "",
      stderr: `ls: ${targetDirectoryPath}: No such file or directory`,
    };
  }
  const entries = Object.keys(FILE_SYSTEM[targetDirectoryPath]);
  const columnWidth = Math.max(...entries.map((entry) => entry.length)) + 2;

  return {
    stdout: entries.map((entry) => entry.padEnd(columnWidth)).join(""),
    stderr: "",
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
  if (!args[0]) return createUsageError("cat");

  const segments = args[0].split("/");
  const directoryPath = segments.slice(0, segments.length - 1).join("/");
  const fileName = segments.at(-1);

  if (directoryExists(resolvePath(args[0])))
    return {
      stdout: "",
      stderr: `cat: ${fileName}: Is a directory`,
    };

  if (!fileExists(directoryPath, fileName))
    return {
      stdout: "",
      stderr: `cat: ${fileName}: No such file`,
    };

  const parentDirectory = FILE_SYSTEM[resolvePath(directoryPath)];
  const fileContent = parentDirectory[fileName].content;

  return {
    stdout: fileContent,
    stderr: "",
  };
};

const touch = (args) => {
  if (!args[0]) return createUsageError("touch");

  const segments = args[0].split("/");
  const directoryPath = segments.slice(0, segments.length - 1).join("/");
  const fileName = segments.at(-1);

  const parentDirectory = FILE_SYSTEM[resolvePath(directoryPath)];
  parentDirectory[fileName] = {
    content: parentDirectory[fileName]?.content ?? "",
  };

  return {
    stdout: "",
    stderr: "",
  };
};

const rm = (args) => {
  if (!args[0]) return createUsageError("rm");

  const segments = args[0].split("/");
  const directoryPath = segments.slice(0, segments.length - 1).join("/");
  const fileName = segments.at(-1);

  if (directoryExists(resolvePath(args[0])))
    return {
      stdout: "",
      stderr: `rm: ${fileName}: Is a directory`,
    };

  if (!fileExists(directoryPath, fileName))
    return {
      stdout: "",
      stderr: `rm: ${fileName}: No such file or directory`,
    };

  const parentDirectory = FILE_SYSTEM[resolvePath(directoryPath)];
  delete parentDirectory[fileName];

  return {
    stdout: "",
    stderr: "",
  };
};

const mkdir = (args) => {
  if (!args[0]) return createUsageError("mkdir", "directory_name");

  const newDirectoryPath = resolvePath(args[0]);
  const parentDirectoryPath = resolvePathSegment(newDirectoryPath, "..");

  if (directoryExists(newDirectoryPath)) {
    return {
      stdout: "",
      stderr: `mkdir: ${args[0]} already exists`,
    };
  }
  FILE_SYSTEM[parentDirectoryPath][newDirectoryPath.split("/").at(-1)] = {};
  FILE_SYSTEM[newDirectoryPath] = {};

  return {
    stdout: "",
    stderr: "",
  };
};

const rmdir = (args) => {
  if (!args[0]) return createUsageError("rmdir", "directory_name");

  const directoryPath = resolvePath(args[0]);
  const parent = resolvePathSegment(directoryPath, "..");

  if (!directoryExists(directoryPath))
    return {
      stdout: "",
      stderr: `rmdir: ${args[0]}: No such file or directory`,
    };

  if (!isDirectoryEmpty(directoryPath))
    return {
      stdout: "",
      stderr: `rmdir: ${args[0]}: Directory not empty`,
    };

  delete FILE_SYSTEM[parent][directoryPath.split("/").at(-1)];
  delete FILE_SYSTEM[directoryPath];

  return {
    stdout: "",
    stderr: "",
  };
};

const wc = (args) => {
  if (!args[0]) return createUsageError("wc", "file_name");

  const { stdout, stderr } = cat(args);

  if (stderr) {
    return {
      stdout: "",
      stderr: stderr.replace("cat", "wc"),
    };
  }

  const lines = stdout.match(/\n/g)?.length || 0;
  const words = stdout.match(/\b\w+\b/g)?.length || 0;
  const bytes = stdout.length;

  return {
    stdout: `\t${lines}\t${words}\t${bytes}\t${args[0]}`,
    stderr,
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
