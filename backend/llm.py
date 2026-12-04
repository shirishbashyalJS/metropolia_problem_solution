import os
from dotenv import load_dotenv

load_dotenv()

MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")
MOCK = os.getenv("MOCK_LLM") == "1"

if not MOCK:
    from openai import OpenAI

    client = OpenAI(
        api_key=os.environ["GROQ_API_KEY"],
        base_url="https://api.groq.com/openai/v1",
    )


def ask(system, messages):
    """Send a system prompt plus chat history and return the reply text.

    `messages` is a list of {"role": "user" | "assistant", "content": str}.
    """
    if MOCK:
        last = messages[-1]["content"] if messages else ""
        return (
            "Mock reply (MOCK_LLM=1).\n"
            f"You asked: {last}\n"
            "Once your RAG pipeline is connected, I will recommend matching Metropolia courses here."
        )

    reply = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "system", "content": system}] + messages,
        temperature=0.4,
    )
    return reply.choices[0].message.content