const { COMMANDS } = require("../constants");
const { builtins, externals } = require("../commands");

const BUILT_INS = {
  [COMMANDS.ECHO]: builtins.echo,
  [COMMANDS.CD]: builtins.cd,
  [COMMANDS.PWD]: builtins.pwd,
};

const PATH = {
  [COMMANDS.DATE]: externals.date,
  [COMMANDS.LS]: externals.ls,
  [COMMANDS.CAT]: externals.cat,
  [COMMANDS.TOUCH]: externals.touch,
  [COMMANDS.RM]: externals.rm,
  [COMMANDS.WC]: externals.wc,
  [COMMANDS.MKDIR]: externals.mkdir,
  [COMMANDS.RMDIR]: externals.rmdir,
  [COMMANDS.CP]: externals.cp,
};

module.exports = {
  BUILT_INS,
  PATH,
};
