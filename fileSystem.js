const FILE_TYPES = {
  DIRECTORY: "directory",
  FILE: "file",
};

const FILE_SYSTEM = {
  "/": {
    type: FILE_TYPES.DIRECTORY,
    children: {
      Applicaitons: { type: FILE_TYPES.DIRECTORY, children: {} },
      Library: { type: FILE_TYPES.DIRECTORY, children: {} },
      bin: { type: FILE_TYPES.DIRECTORY, children: {} },
      Users: {
        type: FILE_TYPES.DIRECTORY,
        children: {
          yashodharchavan: { type: FILE_TYPES.DIRECTORY, children: {} },
        },
      },
      dev: { type: FILE_TYPES.DIRECTORY, children: {} },
      System: { type: FILE_TYPES.DIRECTORY, children: {} },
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
