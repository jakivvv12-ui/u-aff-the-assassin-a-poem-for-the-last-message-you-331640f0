import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const poem = `The Draft

It is still in my phone,
the message I wrote at 2 a.m.
with my thumbs shaking over the light —
three lines, then your name,
then nothing I could send.

I read it the way you read weather:
for what it would do to the room.
Outside, the street was empty.
Inside, every word stood up
and waited to be chosen.

I chose the silence instead.
It fit in my pocket better.
It never asked you to answer.

But some nights the draft glows
like a window left lit in an empty house,
and I stand in the dark below it,
still holding the key I never used,
still not knocking.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), poem, "utf8");
