# WishWave.pk — Helper Utilities

QUOTES = {
    "girlfriend": [
        "You are my today and all of my tomorrows.",
        "In a sea of people, my eyes will always search for you.",
        "Every day with you is a new adventure I never want to end.",
        "You make ordinary moments feel extraordinary.",
        "My heart knew you before we even met.",
        "You are the reason I believe in magic.",
        "With you, every birthday feels like the beginning of forever.",
        "You are my favorite notification.",
        "Life is better, funnier, and more beautiful with you.",
        "Happy Birthday to the girl who stole my heart completely.",
    ],
    "mother": [
        "A mother's love is the fuel that enables a normal human being to do the impossible.",
        "You are my first teacher, my forever hero.",
        "Home is wherever you are, Ammi.",
        "Thank you for your endless prayers and unconditional love.",
        "The world is better because you are in it.",
        "Your strength inspires me every single day.",
        "No words can express how much I love and respect you.",
        "You sacrificed so much to give me everything.",
        "Happy Birthday to the woman who means everything to me.",
        "Your smile is my safe place.",
    ],
    # Add all relationships as needed — same as frontend constants.ts
}

GENERIC_QUOTES = [
    "You make every moment worth remembering.",
    "Life is more beautiful because of you.",
    "Happy Birthday to someone truly special.",
    "You deserve all the happiness in the world.",
    "Every day with you is a gift.",
]


def get_quotes_for_relationship(relationship: str) -> list:
    """Relationship ke liye quotes list return karo"""
    return QUOTES.get(relationship, GENERIC_QUOTES)
