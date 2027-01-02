const { usageError, basename } = require("../../utils");
const { cat } = require("./cat");

const wc = (args) => {
  if (!args.length) return usageError("wc", "file_name");
  const output = [];
  const errors = [];

  let totalLines = 0;
  let totalWords = 0;
  let totalBytes = 0;

  for (const arg of args) {
    const { stdout, stderr } = cat([arg]);
    if (stderr) {
      errors.push(stderr.replace("cat", "wc"));
      continue;
    }

    const lines = stdout.match(/\n/g)?.length || 0;
    const words = stdout.match(/\b\w+\b/g)?.length || 0;
    const bytes = stdout.length;

    totalLines += lines;
    totalWords += words;
    totalBytes += bytes;

    output.push(`\t${lines}\t${words}\t${bytes}\t${basename(args[0])}`);
  }
  output.push(`\t${totalLines}\t${totalWords}\t${totalBytes}\tTotal`);

  return {
    stdout: output.join("\n"),
    stderr: errors.join("\n"),
  };
};

module.exports = {
  wc,
};
