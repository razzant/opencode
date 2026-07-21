#!/usr/bin/env bun

import path from "path"

const args = process.argv.slice(2)
const hasOutdir = args.some((arg) => arg.startsWith("--outdir="))
const hasSkipInstall = args.includes("--skip-install")
const script = path.resolve(import.meta.dirname, "../../cli/script/build.ts")
const outdir = path.resolve(import.meta.dirname, "../dist")
const command = [
  "bun",
  script,
  ...(hasOutdir ? [] : [`--outdir=${outdir}`]),
  ...(hasSkipInstall ? [] : ["--skip-install"]),
  ...args,
]
const processResult = Bun.spawn(command, {
  stdio: ["inherit", "inherit", "inherit"],
})

process.exit(await processResult.exited)
