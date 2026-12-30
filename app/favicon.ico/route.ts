import { renderIcon } from "@/lib/icon";

export const dynamic = "force-static";

const ICON_SIZES = [16, 32];
const HEADER_BYTES = 6;
const ENTRY_BYTES = 16;

/** Packs PNG images into an ICO container. */
function buildIco(images: { size: number; png: Buffer }[]): Uint8Array<ArrayBuffer> {
  const directory = Buffer.alloc(HEADER_BYTES + ENTRY_BYTES * images.length);
  directory.writeUInt16LE(0, 0); // Reserved
  directory.writeUInt16LE(1, 2); // Type: icon
  directory.writeUInt16LE(images.length, 4);

  let imageOffset = directory.length;
  images.forEach(({ size, png }, i) => {
    const entry = HEADER_BYTES + ENTRY_BYTES * i;
    directory.writeUInt8(size, entry);
    directory.writeUInt8(size, entry + 1);
    directory.writeUInt16LE(1, entry + 4); // Color planes
    directory.writeUInt16LE(32, entry + 6); // Bits per pixel
    directory.writeUInt32LE(png.length, entry + 8);
    directory.writeUInt32LE(imageOffset, entry + 12);
    imageOffset += png.length;
  });

  return new Uint8Array(Buffer.concat([directory, ...images.map(({ png }) => png)]));
}

export async function GET(): Promise<Response> {
  const images = await Promise.all(
    ICON_SIZES.map(async (size) => ({
      size,
      png: Buffer.from(await renderIcon(size).arrayBuffer()),
    }))
  );

  return new Response(buildIco(images), {
    headers: {
      "Content-Type": "image/x-icon",
      "Cache-Control": "public, max-age=86400",
    },
  });
}