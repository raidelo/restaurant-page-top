export default {
  mode: "development",
  entry: "./src/index.html",
  output: {
    module: true,
    clean: true,
  },
  devtool: "eval-source-map",
  devServer: {
    watchFiles: ["./src/index.html"],
  },
};
