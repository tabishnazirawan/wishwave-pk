import asyncio
import logging
from enum import Enum
import anthropic
from google import genai
from app.config import settings

logger = logging.getLogger("wishwave_ai")
logging.basicConfig(level=logging.INFO)

# ==============================
# Enums
# ==============================

class Relationship(str, Enum):
    girlfriend = "girlfriend"
    boyfriend = "boyfriend"
    mother = "mother"
    father = "father"
    sister = "sister"
    brother = "brother"
    husband = "husband"
    wife = "wife"
    best_friend = "best-friend"


class Tone(str, Enum):
    romantic = "romantic"
    emotional = "emotional"
    funny = "funny"
    respectful = "respectful"


# ==============================
# Initialize Clients
# ==============================

claude_client = anthropic.Anthropic(
    api_key=settings.ANTHROPIC_API_KEY
)

gemini_client = genai.Client(
    api_key=settings.GEMINI_API_KEY
)


# ==============================
# Prompt Builder
# ==============================

def build_prompt(relationship: str, recipient_name: str, personal_details: str, tone: str) -> str:
    return f"""Write a heartfelt birthday poem for someone's {relationship} named {recipient_name}.
Tone: {tone}
Personal details: {personal_details or 'None provided'}

Requirements:
- Exactly 4 stanzas
- Each stanza has exactly 4 lines
- Warm, personal, and emotional
- Do not include a title

Write only the poem, nothing else."""


# ==============================
# Poem Validator
# ==============================

def is_valid_poem(poem: str) -> bool:
    if not poem:
        return False

    stanzas = poem.strip().split("\n\n")

    if len(stanzas) != 4:
        return False

    for stanza in stanzas:
        lines = stanza.strip().split("\n")
        if len(lines) != 4:
            return False

    return True


# ==============================
# Gemini Safe Extractor
# ==============================

def extract_gemini_text(response):
    try:
        # New SDK simple access
        if hasattr(response, "text") and response.text:
            return response.text.strip()

        # Candidate-based fallback
        if hasattr(response, "candidates") and response.candidates:
            candidate = response.candidates[0]
            if candidate.content and candidate.content.parts:
                return candidate.content.parts[0].text.strip()

    except Exception as e:
        logger.error(f"Gemini extraction error: {e}")

    return None


# ==============================
# Main Service
# ==============================

async def generate_poem(
    relationship: Relationship,
    recipient_name: str,
    personal_details: str = "",
    tone: Tone = Tone.romantic
) -> dict:

    prompt = build_prompt(
        relationship.value,
        recipient_name,
        personal_details,
        tone.value
    )

    # ======================
    # 1️⃣ Claude (Skip if Dummy)
    # ======================

    if settings.ANTHROPIC_API_KEY and not settings.ANTHROPIC_API_KEY.startswith("sk-ant-dummy"):
        try:
            response = await asyncio.to_thread(
                claude_client.messages.create,
                model="claude-3-haiku-20240307",
                max_tokens=600,
                messages=[{"role": "user", "content": prompt}],
            )

            poem = response.content[0].text.strip()

            if poem and is_valid_poem(poem):
                logger.info("Claude success")
                return {"poem": poem, "provider": "claude"}

            logger.warning("Claude returned invalid format.")

        except Exception as e:
            logger.error(f"Claude error: {e}")
    else:
        logger.info("Skipping Claude (dummy key detected)")

    # ======================
    # 2️⃣ Gemini
    # ======================

    async def generate_poem_with_retry(prompt):
    # List of models to try if the first one fails
     model_list = ['gemini-1.5-flash-latest', 'gemini-1.5-flash', 'gemini-1.5-pro']
    
     for model_name in model_list:
        try:
            # Important: Sab se pehle check karein ke code indented hai
            response = await asyncio.to_thread(
                gemini_client.models.generate_content,
                model=model_name,
                contents=prompt,
            )

            poem = extract_gemini_text(response)

            # Agar poem mil gayi aur sahi format mein hai
            if poem and is_valid_poem(poem):
                logger.info(f"Gemini success with model: {model_name}")
                return {"poem": poem, "provider": "gemini"}
            
            logger.warning(f"Model {model_name} returned invalid format. Trying next...")

        except Exception as e:
            # Agar 404 ya 400 error aaye, to yahan log hoga aur loop agle model pe jayega
            logger.error(f"Gemini error with {model_name}: {e}")
            continue  # Agle model ki taraf barhein

    # Agar koi bhi model kaam na kare
    logger.error("All Gemini models failed. Switching to template fallback.")
    return None
    # ======================
    # 3️⃣ Template Fallback
    # ======================

    logger.info("Using template fallback")

    poem = TEMPLATES.get(
        relationship.value,
        GENERIC_TEMPLATE(recipient_name)
    )

    return {"poem": poem, "provider": "template"}


# ==============================
# Templates
# ==============================

TEMPLATES = {
    "girlfriend": """Happy Birthday to the one who lights my world,
Your smile, your laugh, your love unfurled.
In every moment, big or small,
You are the greatest gift of all.

The way you make me feel each day,
No words could ever truly say.
My heart is full because of you,
I love you more than skies of blue.

Through every storm and sunny day,
I'm grateful you chose here to stay.
My partner, love, my everything,
You make my heart forever sing.

So on this day that's yours alone,
I want you always to have known:
This love I have for you is true,
Happy Birthday — I love you.""",
}


def GENERIC_TEMPLATE(name: str) -> str:
    return f"""Happy Birthday, dear {name},
On this day that belongs to you.
May every wish your heart desires,
Come true in all you say and do.

The years we've shared have meant the world,
The memories we've made are gold.
You fill each moment with your light,
A story worth forever told.

May this birthday bring you laughter,
And peace that fills you through and through.
May love surround you on this day,
And every single day that's new.

So here's to you, to all you are,
The brightest star in my whole sky.
Happy Birthday — you deserve the world,
And I'm so glad our paths crossed by."""