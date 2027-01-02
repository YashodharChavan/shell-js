const { echo } = require("./builtins/echo");
const { cd } = require("./builtins/cd");
const { pwd } = require("./builtins/pwd");

const { cat } = require("./externals/cat");
const { cp } = require("./externals/cp");
const { date } = require("./externals/date");
const { ls } = require("./externals/ls");
const { mkdir } = require("./externals/mkdir");
const { rm } = require("./externals/rm");
const { rmdir } = require("./externals/rmdir");
const { touch } = require("./externals/touch");
const { wc } = require("./externals/wc");

module.exports = {
  builtins: {
    echo,
    cd,
    pwd,
  },
  externals: {
    cat,
    cp,
    date,
    ls,
    mkdir,
    rmdir,
    rm,
    touch,
    wc,
  },
};
