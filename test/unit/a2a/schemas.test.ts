import { describe, expect, expectTypeOf, it } from "vitest";
import {
  a2aTaskSchema,
  agentCardSchema,
  type A2ATask,
  type AgentCard,
} from "../../../src/a2a/index.js";
import { makeAgentCard, makeTask } from "../../helpers/mock-fetch.js";

describe("A2A input records", () => {
  it("preserves nested JSON values and the public record types", () => {
    const input = { flags: [true, null], metadata: { "x-custom": 1 } };
    const card = makeAgentCard();
    const skill = { ...card.skills[0]!, inputSchema: input };
    const parsedCard = agentCardSchema.parse({ ...card, skills: [skill] });
    const task = a2aTaskSchema.parse(makeTask({ input }));

    expectTypeOf(parsedCard).toExtend<AgentCard>();
    expectTypeOf(task).toExtend<A2ATask>();
    expectTypeOf(parsedCard.skills[0]!.inputSchema).toEqualTypeOf<Record<string, unknown>>();
    expectTypeOf(task.input).toEqualTypeOf<Record<string, unknown>>();
    expect(parsedCard.skills[0]!.inputSchema).toEqual(input);
    expect(task.input).toEqual(input);
  });

  it("rejects non-record inputs for both skills and tasks", () => {
    const card = makeAgentCard();
    for (const input of [undefined, null, [], "text", 42]) {
      const skill = { ...card.skills[0]!, inputSchema: input };
      expect(agentCardSchema.safeParse({ ...card, skills: [skill] }).success).toBe(false);
      expect(a2aTaskSchema.safeParse({ ...makeTask(), input }).success).toBe(false);
    }
  });
});
