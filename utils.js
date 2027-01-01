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
  if (path.startsWith("/")) return path;
  const segments = path.split("/").filter(Boolean);

  return segments.reduce((currentDirectory, segment) => {
    return resolvePathSegment(currentDirectory, segment);
  }, STATES.currentDirectoryPath);
};

const directoryExists = (path) => {
  return Object.keys(FILE_SYSTEM).includes(path);
};

const fileExists = (directory, file) => {
  const directoryPath = resolvePath(directory);
  const searchDirectory = FILE_SYSTEM[directoryPath];

  return Object.keys(searchDirectory).includes(file);
};

module.exports = {
  resolvePath,
  directoryExists,
  fileExists,
};
