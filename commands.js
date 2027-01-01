const { COMMANDS, DAYS, MONTHS } = require("./constants");
const { FILE_SYSTEM, STATES } = require("./fileSystem");

const echo = (args) => {
  return {
    stdout: args.join(" "),
    stderr: "",
  };
};

const date = (args) => {
  const now = new Date();
  const day = DAYS[now.getDay()];
  const month = MONTHS[now.getMonth()];
  const year = now.getFullYear();

  const pad = (x) => x.toString().padStart(2, 0);

  const date = [
    pad(now.getHours()),
    pad(now.getMinutes()),
    pad(now.getSeconds()),
  ].join(":");

  return {
    stdout: `${day} ${month} ${now.getDate()} ${date} IST ${year}`,
    stderr: "",
  };
};

const pwd = (args) => {
  return {
    stdout: STATES.currentDirectoryPath,
    stderr: "",
  };
};

const ls = (args) => {
  const entrires = Object.keys(STATES.currentDirectory.children);
  const columnWidth = Math.max(...entrires.map((entry) => entry.length)) + 2;

  return {
    stdout: entrires.map((entry) => entry.padEnd(columnWidth)).join(""),
    stderr: "",
  };
};

const cd = (args) => {
  console.log(args);

  return {
    stdout: "",
    stderr: "",
  };
};

const PATH = {
  [COMMANDS.ECHO]: echo,
  [COMMANDS.DATE]: date,
  [COMMANDS.PWD]: pwd,
  [COMMANDS.LS]: ls,
  [COMMANDS.CD]: cd,
};

module.exports = {
  PATH,
};
