const { STATES } = require("../../fileSystem");

const pwd = (args) => {
  return {
    stdout: STATES.currentDirectoryPath,
    stderr: "",
  };
};

module.exports = {
  pwd,
};
