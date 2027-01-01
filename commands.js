const { COMMANDS, DAYS, MONTHS } = require("./constants");
const { FILE_SYSTEM, STATES } = require("./fileSystem");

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
  const entries = Object.keys(STATES.currentDirectory);
  const columnWidth = Math.max(...entries.map((entry) => entry.length)) + 2;

  return {
    stdout: entries.map((entry) => entry.padEnd(columnWidth)).join(""),
    stderr: "",
  };
};

const resolvePathSegment = (currentDirectory, segment) => {
  if (segment.startsWith("..")) {
    const pathSegments = currentDirectory.split("/");
    const parentDirectory = pathSegments
      .slice(0, pathSegments.length - 1)
      .join("/");

    return !parentDirectory ? "/" : parentDirectory;
  }

  return currentDirectory === "/"
    ? currentDirectory + segment
    : currentDirectory + "/" + segment;
};

const resolvePath = (path) => {
  if (path.startsWith("/")) return path;
  const segments = path.split("/").filter(Boolean);

  return segments.reduce((currentDirectory, segment) => {
    return resolvePathSegment(currentDirectory, segment);
  }, STATES.currentDirectoryPath);
};

const cd = (args) => {
  const entries = Object.keys(FILE_SYSTEM);
  const newPath = resolvePath(args[0]);

  if (!entries.includes(newPath))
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
