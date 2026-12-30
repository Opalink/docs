# AI models and chat
> Choose which AI answers, what it may use, and how it should talk about your company.

{{shot:models|The AI models page, with one model for everyday chat and choices for smaller jobs|One model for everyday chat, and smaller ones for smaller jobs.}}

## Add a provider
1. Open AI models and press Add provider.
2. Pick the company.
3. Paste its key. There’s a link to where you get one.
4. Choose which models people can use.
5. Press Check they work.

| Kind | Examples |
|---|---|
| Straight from the maker | {{app:anthropic|Anthropic}}, {{app:openai|OpenAI}} |
| Through your cloud | {{app:azure|Microsoft Azure}}, {{app:aws|Amazon Bedrock}}, {{app:google-cloud|Google Vertex AI}} |
| One key, many companies | {{app:openrouter|OpenRouter}}, Vercel AI Gateway, LiteLLM Proxy |
| Your own computers | {{app:ollama|Ollama}}, LM Studio |

A key is saved on the server. Opalink shows only a masked version afterwards.

## Which one should we choose?
| If this matters most | Choose |
|---|---|
| The quickest start | A key straight from the maker |
| Staying in the cloud you already use | Azure, Bedrock or Vertex AI |
| Nothing leaving your network | A model on your own computers. It needs strong hardware, and answers may be weaker |

## A model for each job
Everyday chat answers everyone, unless they or an agent pick another. Smaller jobs, such as naming chats, can use a smaller and cheaper model.

If you’re not sure, set everyday chat and leave the rest.

## Web search
Two parts work together. One finds pages, and one reads them.

Connect one search service: {{app:exa|Exa}}, {{app:serper|Serper}}, {{app:brave|Brave Search}}, {{app:tavily|Tavily}}, Firecrawl, Parallel or your own SearXNG. A built-in reader opens the pages.

Search words go to the service you choose. Without one, chat can still open a link someone pastes in.

## Chat preferences
{{shot:chatprefs|The Chat preferences page, with four ways of working and boxes about your company|Start from a way of working, then change what you like.}}

| Start from | What it’s like |
|---|---|
| Keep it simple | A calm chat with few choices, for a team new to this |
| Deep thinkers | Long research and more control |
| Careful with data | Nothing remembered about people, and no web pages opened in a browser |
| Agents only | People always start from an agent you made |

## Say who you are
What you write here goes along with every chat, so answers fit your company.

```text About your company
We build townhouses and small apartment blocks.
Our people work on site, so keep answers short enough for a phone.
Say "lot", not "unit". Always name the site.
Never give a client a price or a date that isn't in our documents.
```

You can also set the biggest file people may add, how long chats are kept, and which tools chat may use.
