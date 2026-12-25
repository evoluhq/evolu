import { createServer } from "http";
import type { AddressInfo } from "net";
import { describe, it } from "node:test";
import {
  assertEqual,
  assertErr,
} from "../../../../packages/common/src/Assert.ts";
import { fetch } from "../../../../packages/common/src/Http.ts";
import { err } from "../../../../packages/common/src/Result.ts";
import {
  createRun,
  testAbortError,
  testAbortReason,
  testCreateReportDefect,
  timeout,
  timeoutError,
} from "../../../../packages/common/src/Task.ts";

describe("fetch with native fetch of Node.js", () => {
  it("returns TimeoutError when the server does not respond in time", async () => {
    await using setup = await setupSilentServer();
    const reportDefect = testCreateReportDefect();

    {
      await using run = createRun({ reportDefect });

      const result = await run(timeout(fetch(setup.url, "text"), "50ms"));

      assertErr(result, timeoutError);
    }

    assertEqual(reportDefect.getDefectsSnapshot(), []);
  });

  it("run.abortable returns AbortError when aborted before a response", async () => {
    await using setup = await setupSilentServer();
    await using run = createRun();

    const fiber = run.abortable(fetch(setup.url, "text"));

    await setup.requested;
    fiber.abort(testAbortReason);

    assertEqual(await fiber, err(testAbortError));
  });
});

const setupSilentServer = async () => {
  const requested = Promise.withResolvers<void>();
  const server = createServer(() => {
    requested.resolve();
  });

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });

  const { port } = server.address() as AddressInfo;

  return {
    url: `http://127.0.0.1:${port}/`,
    requested: requested.promise,
    [Symbol.asyncDispose]: async () => {
      server.closeAllConnections();
      await new Promise<void>((resolve) => {
        server.close(() => resolve());
      });
    },
  };
};
