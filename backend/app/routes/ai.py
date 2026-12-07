
import requests

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, Field

from ..services.ai_service import gerar_resposta
from ..security import get_current_user

router = APIRouter(
    prefix="/api/ai",
    tags=["Inteligência Artificial"]
)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)


@router.post("/chat")
def chat(
    data: ChatRequest,
    current_user: dict = Depends(get_current_user)
):
    try:
        resposta = gerar_resposta(data.message)

        return {
            "response": resposta
        }

    except ValueError as erro:
        raise HTTPException(
            status_code=400,
            detail=str(erro)
        )

    except requests.RequestException:
        raise HTTPException(
            status_code=503,
            detail="Não foi possível contactar o Ollama."
        )
