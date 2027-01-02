const usageError = (command, desired = "file_name") => {
  return {
    stdout: "",
    stderr: `usage: ${command} ${desired}`,
  };
};

const extractCommandFlags = (command) => command.match(/\s-\w+\s*/g)[0].trim();

const basename = (path) => path.split("/").at(-1);

module.exports = {
  usageError,
  basename,
  extractCommandFlags,
};
