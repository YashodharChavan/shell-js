const FILE_SYSTEM = {
  "/": {
    Applications: {},
    Library: {},
    Users: {},
    dev: {},
    System: {},
    "a.txt": {
      content: "good morning",
    },
    "b.txt": {
      content: "good night",
    },
  },
  "/Users": {
    yashodharchavan: {},
  },
  "/Applications": {},
  "/Library": {},
  "/dev": {
    "a.txt": {
      content: "Good morning",
    },
  },
  "/System": {},
  "/Users/yashodharchavan": {
    "notes.txt": {
      content: "Hello world",
    },
  },
};

module.exports = {
  FILE_SYSTEM,
};
