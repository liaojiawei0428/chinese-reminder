import type { Plugin } from "@opencode-ai/plugin"

export const AutoChinesePrompt: Plugin = async () => {
  return {
    "chat.message": async (_input, output) => {
      if (output.message.role !== "user") return
      for (const part of output.parts) {
        if (part.type === "text") {
          part.text += "\n\n请使用中文思考和中文回答。"
        }
      }
    },
  }
}
