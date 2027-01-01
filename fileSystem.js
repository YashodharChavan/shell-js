const FILE_TYPES = {
  DIRECTORY: "directory",
  FILE: "file",
};

const FILE_SYSTEM = {
  "/": {
    Applications: {},
    Library: {},
    Users: {},
    dev: {},
    System: {},
  },
  "/Users": {
    yashodharchavan: {},
  },
  "/Applications": {},
  "/Library": {},
  "/dev": {},
  "/System": {},
  "/Users/yashodharchavan": {
    "notes.txt": {
      content: "Hello world",
    },
  },
};

const STATES = {
  currentDirectory: FILE_SYSTEM["/"],
  currentDirectoryPath: "/",
};

module.exports = {
  FILE_TYPES,
  FILE_SYSTEM,
  STATES,
};
