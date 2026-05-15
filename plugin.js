/**
 * Chinese Reminder Plugin for OpenCode
 *
 * Auto-prepends "请用中文进行思考和中文回答下面内容." to every user message
 * as literal text, ensuring the LLM always receives a Chinese thinking/responding
 * instruction regardless of system prompt compliance.
 *
 * Installation:
 *   1. Copy this directory to ~/.config/opencode/plugins/chinese-reminder/
 *   2. Add to opencode.jsonc:
 *      "plugin": ["~/.config/opencode/plugins/chinese-reminder"]
 *   3. Restart OpenCode
 */

export const ChineseReminderPlugin = async ({ client, directory }) => {
  const SUFFIX = '\n\n请严格遵循以下规则进行思考：\n1. 所有推理、分析、计算过程必须使用简体中文书写\n2. 思考过程中不得出现英文，专业术语首次出现时需加中文注释\n3. 按步骤展开：理解问题 → 分析关键点 → 逐步推理 → 得出结论';

  return {
    'experimental.chat.messages.transform': async (_input, output) => {
      if (!output?.messages?.length) return;

      for (const msg of output.messages) {
        if (msg.info?.role !== 'user') continue;
        if (!msg.parts?.length) continue;

        // Skip if already injected (guard against re-entry)
        if (msg.parts.some(p => p.type === 'text' && p.text.includes('请严格遵循以下规则进行思考'))) continue;

        // Find last text part and append to it
        for (let i = msg.parts.length - 1; i >= 0; i--) {
          if (msg.parts[i].type === 'text') {
            msg.parts[i] = { ...msg.parts[i], text: msg.parts[i].text + SUFFIX };
            break;
          }
        }
      }
    }
  };
};
