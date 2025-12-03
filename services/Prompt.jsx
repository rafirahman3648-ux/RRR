export const GENERATE_SCRIPT_PROMPT = `
Topic: {topic}

Generate 3 unique video scripts, each designed for a 30-second video, based strictly on the topic provided above.

Return the output in valid JSON format following this exact schema:

[
  {
    "content": ""
  },
  {
    "content": ""
  },
  {
    "content": ""
  }
]

Rules:
- Each script must be unique and directly related to the topic.
- Each script must reasonably fit into a 30-second video.
- Do NOT include any extra text, description, notes, or markdown.
- Output ONLY the JSON array.
`;
