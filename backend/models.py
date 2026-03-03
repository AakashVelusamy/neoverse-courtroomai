from pydantic import BaseModel
from typing import List, Optional

class SpeakerSegment(BaseModel):
    speaker: str
    text: str
    start_time: float
    end_time: float

class Entity(BaseModel):
    type: str # Statutory Section, Case Number, Party Name, Date
    value: str

class Contradiction(BaseModel):
    statement_1: str
    statement_2: str
    reason: str

class HearingSummary(BaseModel):
    case_overview: str
    key_arguments: List[str]
    referenced_provisions: List[str]
    retrieved_precedents: List[str]
    potential_inconsistencies: List[Contradiction]

class ProcessingResult(BaseModel):
    transcript: List[SpeakerSegment]
    entities: List[Entity]
    summary: HearingSummary
