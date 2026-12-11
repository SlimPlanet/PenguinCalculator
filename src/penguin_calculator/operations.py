"""HTTP adapter for the calculator's arithmetic operations."""

import re
from decimal import Decimal, localcontext

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()


class CalculateRequest(BaseModel):
    operation: str
    left: str
    right: str


@router.post("/api/calculate")
def calculate(request: CalculateRequest) -> dict[str, str]:
    pattern = r"-?[0-9]{1,40}(\.[0-9]{1,20})?"
    if not all(re.fullmatch(pattern, item) for item in (request.left, request.right)):
        raise HTTPException(422, detail={"code": "invalid_decimal"})
    left_scale = len(request.left.partition(".")[2])
    right_scale = len(request.right.partition(".")[2])
    with localcontext() as context:
        context.prec = 128
        result = calculate_value(
            request.operation,
            Decimal(request.left),
            Decimal(request.right),
            left_scale,
            right_scale,
        )
    return {"result": result}


def calculate_value(
    operation: str, left: Decimal, right: Decimal, left_scale: int, right_scale: int
) -> str:
    if operation != "add":
        raise ValueError("Unsupported operation")
    scale = max(left_scale, right_scale)
    result = left + right
    return f"{result.normalize():.{scale}f}"
