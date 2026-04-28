import { extractText } from "unpdf";

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  const result = await extractText(new Uint8Array(buffer));
  return result.text.join("\n");
}
