import type IForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const ForkTsCheckerWebpackPlugin: typeof IForkTsCheckerWebpackPlugin = require("fork-ts-checker-webpack-plugin");

import fs from "fs-extra";
import path from "path";

// Plugin to copy migration files to the build output
class MigrationCopyPlugin {
  apply(compiler: any) {
    compiler.hooks.afterEmit.tap("MigrationCopyPlugin", (compilation: any) => {
      const sourceDir = path.resolve(__dirname, "src/main/database/migrations");
      const targetDir = path.resolve(__dirname, ".webpack/main/migrations");

      if (fs.existsSync(sourceDir)) {
        fs.copySync(sourceDir, targetDir, { overwrite: true });
        console.log("✅ Migration files copied to build directory");
      }
    });
  }
}

export const plugins = [
  new ForkTsCheckerWebpackPlugin({
    logger: "webpack-infrastructure",
  }),
  new MigrationCopyPlugin() as any,
];
