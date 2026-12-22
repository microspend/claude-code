// Reads what the user's own Vercel CLI printed and shows only what the settings check needs. A project's reply can also
// hold environment variables and access secrets, and a budget can hold a webhook address: neither is ever printed.
//
//   vercel api /v9/projects/<name> | node settings.mjs project
//   vercel billing budgets list    | node settings.mjs budgets
//
// It opens no file, makes no request and changes nothing.
import process from "node:process";

const MACHINES = ["basic", "standard", "enhanced", "turbo", "elastic"];
const NOT_GIVEN = "not given";

const isObject = (x) => typeof x === "object" && x !== null && !Array.isArray(x);

/** The four settings of one project, in fixed words. Never a value taken from the reply as it is. */
export function projectSettings(text) {
  let reply;
  try {
    reply = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isObject(reply) || !isObject(reply.resourceConfig)) return null;
  const r = reply.resourceConfig;

  const machine =
    r.buildMachineSelection === "elastic"
      ? "elastic"
      : (MACHINES.find((m) => m === r.buildMachineType) ?? NOT_GIVEN);

  const queue = isObject(r.buildQueue) ? r.buildQueue.configuration : undefined;
  const onDemand =
    r.elasticConcurrencyEnabled === false
      ? "off"
      : r.elasticConcurrencyEnabled !== true
        ? NOT_GIVEN
        : queue === "WAIT_FOR_NAMESPACE_QUEUE"
          ? "on, one build per branch"
          : queue === "SKIP_NAMESPACE_QUEUE"
            ? "on, every build at once"
            : "on, mode not given";

  const rule = reply.commandForIgnoringBuildStep;
  const branches =
    rule === undefined ? NOT_GIVEN : rule === null || rule === "" ? "no rule" : "a rule is set";

  const off = reply.previewDeploymentsDisabled;
  const previews = off === true ? "off" : off === false ? "on" : NOT_GIVEN;

  return [
    `Build machine: ${machine}`,
    `On-demand concurrent builds: ${onDemand}`,
    `Ignored Build Step: ${branches}`,
    `Preview deployments: ${previews}`,
  ].join("\n");
}

/** The list of budgets, with every web address taken out. */
export const budgets = (text) => text.replace(/[a-z][a-z0-9+.-]*:\/\/[^\s"'\\]+/gi, "(set)");

const mode = process.argv[2];
if (mode === "project" || mode === "budgets") {
  let text = "";
  for await (const part of process.stdin.setEncoding("utf8")) text += part;
  const out =
    text.trim() === "" ? null : mode === "project" ? projectSettings(text) : budgets(text);
  process.stdout.write(`${out ?? "Vercel's reply held no settings this can read."}\n`);
  if (out === null) process.exitCode = 1;
}
