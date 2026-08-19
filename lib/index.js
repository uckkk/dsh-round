import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "四舍五入";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "round",
    description: "四舍五入到指定小数位。",
    parameters: {"value":{"type":"number","required":true,"description":"数值"},"decimals":{"type":"integer","description":"小数位，默认 0。"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: Number(a.value.toFixed(a.decimals ?? 0)) }))(args),
  }));
}

export { apply, inject, name };
