
import requests

from ..config import settings


def gerar_resposta(mensagem: str) -> str:
    if not mensagem.strip():
        raise ValueError("A mensagem não pode estar vazia.")

    response = requests.post(
        f"{settings.ollama_url.rstrip('/')}/api/chat",
        json={
            "model": settings.ollama_model,
            "messages": [
                {"role": "user", "content": mensagem}
            ],
            "stream": False
        },
        timeout=120
    )

    response.raise_for_status()

    data = response.json()
    resposta = data.get("message", {}).get("content", "").strip()

    if not resposta:
        raise RuntimeError("O Ollama devolveu uma resposta vazia.")

    return resposta
