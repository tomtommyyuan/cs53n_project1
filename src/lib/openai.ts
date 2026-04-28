import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function extractTopics(text: string) {
  const truncated = text.slice(0, 12000);

  const response = await openai.chat.completions.create({
    model: "gpt-5.4",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are an academic content analyzer. Given lecture notes or course material, extract the key topics and concepts.

Return JSON in this exact format:
{
  "topics": [
    {
      "name": "Topic Name",
      "concepts": ["concept1", "concept2"],
      "importance": 8,
      "prerequisites": ["prerequisite topic if any"]
    }
  ]
}

Rules:
- importance is 1-10 based on how much content is devoted to the topic
- Extract 4-12 topics
- Be specific with concept names
- Prerequisites should reference other topic names in the list`,
      },
      {
        role: "user",
        content: `Analyze these course materials and extract topics:\n\n${truncated}`,
      },
    ],
    temperature: 0.3,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from OpenAI");

  const parsed = JSON.parse(content);
  return parsed.topics as Array<{
    name: string;
    concepts: string[];
    importance: number;
    prerequisites: string[];
  }>;
}

export async function analyzePset(text: string, topicNames: string[]) {
  const truncated = text.slice(0, 10000);

  const response = await openai.chat.completions.create({
    model: "gpt-5.4",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are an academic problem set analyzer. Given a problem set, break down each problem.

Known topics from the course: ${topicNames.join(", ")}

Return JSON in this exact format:
{
  "problems": [
    {
      "id": "1",
      "title": "Brief description of the problem",
      "concepts": ["concept1", "concept2"],
      "difficulty": 3,
      "dependencies": ["what student needs to know first"],
      "estimatedMinutes": 20
    }
  ]
}

Rules:
- difficulty is 1-5
- estimatedMinutes is a realistic time estimate
- concepts should map to the known topics when possible
- Extract all distinct problems/questions`,
      },
      {
        role: "user",
        content: `Analyze this problem set:\n\n${truncated}`,
      },
    ],
    temperature: 0.3,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from OpenAI");

  return JSON.parse(content);
}
