const { COMMANDS, DAYS, MONTHS } = require("./constants");
const { FILE_SYSTEM, STATES } = require("./fileSystem");
const { resolvePath, directoryExists } = require("./utils");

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
  const searchDirectory = !args[0]
    ? STATES.currentDirectoryPath
    : resolvePath(args[0]);
    
  if (!directoryExists(searchDirectory)) {
    return {
      stdout: "",
      stderr: `ls: ${searchDirectory}: No such file or directory`,
    };
  }
  const entries = Object.keys(FILE_SYSTEM[searchDirectory]);
  const columnWidth = Math.max(...entries.map((entry) => entry.length)) + 2;

  return {
    stdout: entries.map((entry) => entry.padEnd(columnWidth)).join(""),
    stderr: "",
  };
};

const cd = (args) => {
  const newPath = resolvePath(args[0]);

  if (!directoryExists(newPath))
    return {
      stdout: "",
      stderr: `cd: no such file or directory: ${args}`,
    };

  STATES.currentDirectory = FILE_SYSTEM[newPath];
  STATES.currentDirectoryPath = newPath;

  return {
    stdout: "",
    stderr: "",
  };
};

const PATH = {
  [COMMANDS.ECHO]: echo,
  [COMMANDS.DATE]: date,
  [COMMANDS.PWD]: pwd,
  [COMMANDS.LS]: ls,
  [COMMANDS.CD]: cd,
};

module.exports = {
  PATH,
};
