const { FILE_SYSTEM } = require("../file-system/fileSystem");
const { basename } = require("../utils");

const resolvePath = (path, currentDirectory) => {
  const segments = path.startsWith("/")
    ? []
    : currentDirectory.split("/").filter(Boolean);

  for (const segment of path.split("/")) {
    if (!segment || segment === ".") continue;

    if (segment === "..") segments.pop();
    else segments.push(segment);
  }

  return "/" + segments.join("/");
};

const parentDirectoryPath = (currentDirectoryPath) => {
  return resolvePath("..", currentDirectoryPath);
};

const directoryExists = (directory) => {
  return Object.keys(FILE_SYSTEM).includes(directory);
};

const fileExists = (file) => {
  const directoryPath = parentDirectoryPath(file);
  const fileName = basename(file);
  const searchDirectory = FILE_SYSTEM[directoryPath];

  return Object.keys(searchDirectory).includes(fileName);
};

const isDirectoryEmpty = (directoryPath) => {
  const directory = FILE_SYSTEM[directoryPath];

  return Object.keys(directory).length === 0;
};

module.exports = {
  resolvePath,
  parentDirectoryPath,
  directoryExists,
  fileExists,
  isDirectoryEmpty,
};
