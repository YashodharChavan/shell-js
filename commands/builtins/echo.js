const echo = (args) => {
  return {
    stdout: args.join(" "),
    stderr: "",
  };
};

module.exports = {
  echo,
};
