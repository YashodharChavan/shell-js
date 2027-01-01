const FILE_TYPES = {
  DIRECTORY: "directory",
  FILE: "file",
};

const FILE_SYSTEM = {
  "/": {
    Applications: { type: FILE_TYPES.DIRECTORY },
    Library: { type: FILE_TYPES.DIRECTORY },
    Users: { type: FILE_TYPES.DIRECTORY },
    dev: { type: FILE_TYPES.DIRECTORY },
    System: { type: FILE_TYPES.DIRECTORY },
  },
  "/Users": {
    yashodharchavan: { type: FILE_TYPES.DIRECTORY },
  },
  "/Applications": {},
  "/Library": {},
  "/dev": {},
  "/System": {},
  "/Users/yashodharchavan": {
    "notes.txt": {
      type: FILE_TYPES.FILE,
      content: "Hello world",
    },
  },
};

const STATES = {
  currentDirectory: FILE_SYSTEM["/"],
  currentDirectoryPath: "/",
};

module.exports = {
  FILE_SYSTEM,
  STATES,
};
