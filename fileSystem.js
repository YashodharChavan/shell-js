const FILE_TYPES = {
  DIRECTORY: "directory",
  FILE: "file",
};

const FILE_SYSTEM = {
  "/": {
    Applications: { type: "directory" },
    Library: { type: "directory" },
    Users: { type: "directory" },
    dev: { type: "directory" },
    System: { type: "directory" },
  },
  "/Users": {
    yashodharchavan: { type: "directory" },
  },
  "/Applications": {},
  "/Library": {},
  "/dev": {},
  "/System": {},
  "/Users/yashodharchavan": {
    "notes.txt": {
      type: "file",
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
