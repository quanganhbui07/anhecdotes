import { readFile, writeFile } from "node:fs/promises";

// Move the sample index in front of the media data in the two older MP4s.
// Only handle ordinary, unfragmented files with one mdat and 32-bit offsets.
function boxes(bytes, start = 0, end = bytes.length) {
  const result = [];
  while (start < end) {
    const name = bytes.toString("ascii", start + 4, start + 8);
    let size = bytes.readUInt32BE(start);
    if (size === 1) size = Number(bytes.readBigUInt64BE(start + 8));
    if (!size) size = end - start;
    if (size < 8 || start + size > end) throw Error("Invalid MP4 box");
    result.push({ name, start, end: start + size });
    start += size;
  }
  return result;
}
export async function fastStart(path) {
  const bytes = await readFile(path);
  const top = boxes(bytes);
  const last = top.at(-1),
    data = top.at(-2);
  if (
    last?.name !== "moov" ||
    data?.name !== "mdat" ||
    top.some(
      (b) => !["ftyp", "free", "wide", "mdat", "moov"].includes(b.name),
    ) ||
    top.filter((b) => b.name === "mdat").length !== 1
  )
    return;
  const length = last.end - last.start;
  let parents = [last];
  for (const name of ["trak", "mdia", "minf", "stbl"]) {
    parents = parents.flatMap((b) =>
      boxes(bytes, b.start + 8, b.end).filter((c) => c.name === name),
    );
  }
  if (!parents.length) return;
  for (const parent of parents) {
    const offset = boxes(bytes, parent.start + 8, parent.end).find(
      (c) => c.name === "stco",
    );
    if (
      !offset ||
      offset.end - offset.start !==
        16 + 4 * bytes.readUInt32BE(offset.start + 12)
    )
      return;
    for (let i = offset.start + 16; i < offset.end; i += 4) {
      const old = bytes.readUInt32BE(i);
      if (old < data.start || old >= data.end || old + length > 0xffffffff)
        return;
      bytes.writeUInt32BE(old + length, i);
    }
  }
  await writeFile(
    path,
    Buffer.concat([
      bytes.subarray(0, data.start),
      bytes.subarray(last.start),
      bytes.subarray(data.start, last.start),
    ]),
  );
}
