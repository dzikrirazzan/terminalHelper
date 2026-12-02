import path from "node:path";
import os from "node:os";
import { describe, expect, it, vi } from "vitest";
import { createProgram } from "../src/cli/program.js";
import { hasExecutable } from "../src/cli/shell.js";

describe("CLI", () => {
  it("detects available executables", () => {
    expect(hasExecutable("node")).toBe(true);
    expect(hasExecutable("terminal-help-command-that-does-not-exist")).toBe(false);
  });

  it("prints help", async () => {
    let output = "";
    const program = createProgram();
    program.exitOverride();
    program.configureOutput({
      writeOut: (value) => {
        output += value;
      },
      writeErr: (value) => {
        output += value;
      }
    });

    await expect(program.parseAsync(["node", "terminal-help", "--help"], { from: "node" })).rejects.toMatchObject({
      code: "commander.helpDisplayed"
    });
    expect(output).toContain("terminal-help");
    expect(output).toContain("window");
    expect(output).toContain("split");
  });

  it("prints a resolved config path", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);
    const configPath = path.join(process.cwd(), "tmp-notes.yaml");

    await createProgram().parseAsync(["node", "terminal-help", "config", "path", "--config", configPath], {
      from: "node"
    });

    expect(log).toHaveBeenCalledWith(path.resolve(configPath));
    log.mockRestore();
  });

  it("validates a notes file", async () => {
    let output = "";
    const log = vi.spyOn(console, "log").mockImplementation((value) => {
      output += String(value);
    });
    const configPath = path.join(os.tmpdir(), "terminal-help-cli-validate-notes.yaml");

    await createProgram().parseAsync(["node", "terminal-help", "config", "validate", "--config", configPath], { from: "node" });

    expect(output).toContain("Valid");
    log.mockRestore();
  });

  it("lists command ids and titles", async () => {
    let output = "";
    const log = vi.spyOn(console, "log").mockImplementation((value) => {
      output += `${String(value)}\n`;
    });
    const configPath = path.join(os.tmpdir(), "terminal-help-cli-list-notes.yaml");

    await createProgram().parseAsync(["node", "terminal-help", "config", "list", "--config", configPath], { from: "node" });

    expect(output).toContain("cd\tcd");
    log.mockRestore();
  });

  it("filters the command list by category", async () => {
    let output = "";
    const log = vi.spyOn(console, "log").mockImplementation((value) => {
      output += `${String(value)}\n`;
    });
    const configPath = path.join(os.tmpdir(), "terminal-help-cli-category-notes.yaml");

    await createProgram().parseAsync(["node", "terminal-help", "config", "list", "--category", "git", "--config", configPath], { from: "node" });

    expect(output).toContain("git status");
    expect(output).not.toContain("\tcd\n");
    log.mockRestore();
  });

  it("prints the command list as JSON", async () => {
    let output = "";
    const log = vi.spyOn(console, "log").mockImplementation((value) => {
      output += String(value);
    });
    const configPath = path.join(os.tmpdir(), "terminal-help-cli-json-notes.yaml");

    await createProgram().parseAsync(["node", "terminal-help", "config", "list", "--json", "--config", configPath], { from: "node" });

    expect(JSON.parse(output)).toEqual(expect.arrayContaining([expect.objectContaining({ id: "cd", title: "cd" })]));
    log.mockRestore();
  });

  it("matches list categories without case sensitivity", async () => {
    let output = "";
    const log = vi.spyOn(console, "log").mockImplementation((value) => {
      output += `${String(value)}\n`;
    });
    const configPath = path.join(os.tmpdir(), "terminal-help-cli-category-case-notes.yaml");

    await createProgram().parseAsync(["node", "terminal-help", "config", "list", "--category", "GIT", "--config", configPath], { from: "node" });

    expect(output).toContain("git status");
    expect(output).not.toContain("\tcd\n");
    log.mockRestore();
  });
});
