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
  const REMINDER = '请用中文进行思考和中文回答下面内容.\n\n';

  return {
    'experimental.chat.messages.transform': async (_input, output) => {
      if (!output?.messages?.length) return;

      for (const msg of output.messages) {
        if (msg.info?.role !== 'user') continue;
        if (!msg.parts?.length) continue;

        // Skip if already injected (guard against re-entry)
        if (msg.parts.some(p => p.type === 'text' && p.text.includes('请用中文进行思考和中文回答'))) continue;

        const ref = msg.parts[0];
        msg.parts.unshift({ ...ref, type: 'text', text: REMINDER });
      }
    }
  };
};
