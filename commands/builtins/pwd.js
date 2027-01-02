const { STATES } = require("../../file-system/fileSystem");

const pwd = (args) => {
  return {
    stdout: STATES.currentDirectoryPath,
    stderr: "",
  };
};

module.exports = {
  pwd,
};
