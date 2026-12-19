// SPDX-License-Identifier: MIT

import { describe, expect, test } from "vitest";
import { MUtf8DecoderStream, MUtf8EncoderStream } from "./index.js";
import texts from "./texts.test-data.mjs";

describe("MUtf8DecoderStream", () => {
  async function readAll(stream: ReadableStream<string>): Promise<string> {
    const chunks: string[] = [];
    for await (const item of stream) {
      chunks.push(item);
    }
    return chunks.join("");
  }

  test("decode an empty stream", async () => {
    const decoder = new MUtf8DecoderStream();
    const decodingStream = new ReadableStream({
      start(controller) {
        controller.close();
      },
    }).pipeThrough(decoder);
    await expect(readAll(decodingStream)).resolves.toBe("");
  });

  test.each(texts)("decode a chunked byte sequence representing $text", async ({ text, binary }) => {
    const decoder = new MUtf8DecoderStream();
    const writer = decoder.writable.getWriter();
    // Split the binary into chunks of 5 bytes
    for (let i = 0; i < binary.length; i += 5) {
      writer.write(binary.slice(i, i + 5));
    }
    writer.close();
    await expect(readAll(decoder.readable)).resolves.toBe(text);
  });

  test("when fatal is true, an invalid byte sequence causes a TypeError", async () => {
    const decoder = new MUtf8DecoderStream("mutf-8", { fatal: true });
    expect(decoder.fatal).toBe(true);
    const decodingStream = new Blob([new Uint8Array([0x61, 0x80, 0x62])]).stream().pipeThrough(decoder);
    await expect(readAll(decodingStream)).rejects.toThrow(TypeError);
  });

  test("when fatal is false, an invalid byte sequence is replaced by U+FFFD", async () => {
    const decoder = new MUtf8DecoderStream("mutf-8", { fatal: false });
    expect(decoder.fatal).toBe(false);
    const decodingStream = new Blob([new Uint8Array([0x61, 0x80, 0x62])]).stream().pipeThrough(decoder);
    await expect(readAll(decodingStream)).resolves.toBe("a\ufffdb");
  });

  test("when ignoreBOM is false, the decoder ignores U+FEFF only at the beginning of the stream", async () => {
    const decoder = new MUtf8DecoderStream("mutf-8", { ignoreBOM: false });
    const writer = decoder.writable.getWriter();
    writer.write(new Uint8Array([0xef, 0xbb, 0xbf, 0x41]));
    writer.write(new Uint8Array([0xef, 0xbb, 0xbf, 0x42]));
    writer.close();
    await expect(readAll(decoder.readable)).resolves.toBe("A\ufeffB");
  });

  test("when ignoreBOM is true, the decoder retains U+FEFF", async () => {
    const decoder = new MUtf8DecoderStream("mutf-8", { ignoreBOM: true });
    const writer = decoder.writable.getWriter();
    writer.write(new Uint8Array([0xef, 0xbb, 0xbf, 0x41]));
    writer.write(new Uint8Array([0xef, 0xbb, 0xbf, 0x42]));
    writer.close();
    await expect(readAll(decoder.readable)).resolves.toBe("\ufeffA\ufeffB");
  });

  const incompleteEndings = [
    { input: [0x61, 0xc0], expected: "a\ufffd" },
    { input: [0x61, 0xe0], expected: "a\ufffd" },
    { input: [0x61, 0xe0, 0x80], expected: "a\ufffd\ufffd" },
  ];

  test.each(incompleteEndings)(
    "when fatal is true, an incomplete byte sequence at the end of the stream $input causes a TypeError",
    async ({ input }) => {
      const decoder = new MUtf8DecoderStream("mutf-8", { fatal: true });
      const decodingStream = new Blob([new Uint8Array(input)]).stream().pipeThrough(decoder);
      await expect(readAll(decodingStream)).rejects.toThrow(TypeError);
    },
  );

  test.each(incompleteEndings)(
    "when fatal is false, an incomplete byte sequence at the end of the stream $input is replaced by U+FFFD",
    async ({ input, expected }) => {
      const decoder = new MUtf8DecoderStream("mutf-8", { fatal: false });
      const decodingStream = new Blob([new Uint8Array(input)]).stream().pipeThrough(decoder);
      await expect(readAll(decodingStream)).resolves.toBe(expected);
    },
  );
});

describe("MUtf8EncoderStream", () => {
  async function readAll(stream: ReadableStream<Uint8Array>): Promise<Uint8Array> {
    const temp: Uint8Array[] = [];
    let length = 0;
    for await (const item of stream) {
      temp.push(item);
      length += item.length;
    }
    const result = new Uint8Array(length);
    let offset = 0;
    for (const chunk of temp) {
      result.set(chunk, offset);
      offset += chunk.length;
    }
    return result;
  }

  test("encode an empty stream", async () => {
    const encoder = new MUtf8EncoderStream();
    const encodingStream = new ReadableStream({
      start(controller) {
        controller.close();
      },
    }).pipeThrough(encoder);
    await expect(readAll(encodingStream)).resolves.toEqual(new Uint8Array(0));
  });

  test.each(texts)("encode $text", async ({ text, binary }) => {
    const encoder = new MUtf8EncoderStream();
    const writer = encoder.writable.getWriter();
    // Split the text into chunks of 3 characters
    for (let i = 0; i < text.length; i += 3) {
      writer.write(text.slice(i, i + 3));
    }
    writer.close();
    await expect(readAll(encoder.readable)).resolves.toEqual(binary);
  });
});
