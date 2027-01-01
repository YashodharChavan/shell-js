const { FILE_SYSTEM, STATES } = require("./fileSystem");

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
  if (path === ".") return STATES.currentDirectoryPath;
  if (path.startsWith("/")) return path;
  const segments = path.split("/").filter(Boolean);

  return segments.reduce((currentDirectory, segment) => {
    return resolvePathSegment(currentDirectory, segment);
  }, STATES.currentDirectoryPath);
};

const directoryExists = (directory) => {
  return Object.keys(FILE_SYSTEM).includes(directory);
};

const fileExists = (path, file) => {
  const directoryPath = resolvePath(path);
  const searchDirectory = FILE_SYSTEM[directoryPath];

  return Object.keys(searchDirectory).includes(file);
};

const isDirectoryEmpty = (directoryPath) => {
  const directory = FILE_SYSTEM[directoryPath];

  return Object.keys(directory).length === 0;
};

const usageError = (command, desired = "file_name") => {
  return {
    stdout: "",
    stderr: `usage: ${command} ${desired}`,
  };
};

const extractCommandFlags = (command) => command.match(/\s-\w+\s*/g)[0].trim();

const basename = (path) => path.split("/").at(-1);

module.exports = {
  resolvePath,
  resolvePathSegment,
  directoryExists,
  fileExists,
  isDirectoryEmpty,
  usageError,
  basename,
  extractCommandFlags,
};
