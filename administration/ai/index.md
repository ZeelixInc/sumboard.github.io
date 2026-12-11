# AI settings

The AI features your customers use, such as asking questions in an [Analytics portal](/customer-facing/portals/#ask-questions-in-plain-language), need an AI model. By default they use Sumboard's AI. On the **AI** page you can use a key from your own AI provider instead, so requests run under your own account and agreement with that provider.

The page is visible to admins and the workspace owner.

## Add your own key

1. Open **Settings > AI**.
2. Choose the **Provider**: OpenAI or Anthropic.
3. Choose the **Model** from the suggested list, or enter another model ID.
4. Optionally give the key a **Name**.
5. Paste the **API key**.

Sumboard checks the key. Its status is one of:

- **Pending**: not checked yet.
- **Valid**: the key works.
- **Invalid**: the provider rejected the key.
- **Revoked**: you revoked the key in Sumboard.

## Choose which AI is used

**AI in use** shows whether Sumboard's default AI or one of your keys is active.

- **Use this key** makes a key the active one.
- **Stop using** goes back to Sumboard's default AI.
- **Test key** checks a key again.
- **Revoke** disables a key, and **Delete** removes it.

## What does not change

Whichever AI is in use, the same rules apply to what it may do: queries written by AI are checked before they run, and the customer's tenant filter is added by Sumboard on the server. See [AI in Sumboard](/ai/#how-ai-is-kept-in-check).
