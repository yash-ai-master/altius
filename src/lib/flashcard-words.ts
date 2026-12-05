export interface FlashcardWord {
  word: string;
  pos: string;
  meaning: string;
  synonyms: [string, string?];
  antonyms: [string, string?];
}

export const FLASHCARD_WORDS: FlashcardWord[] = [
  { word: "Abundant", pos: "adjective", meaning: "Existing in large quantities; plentiful.", synonyms: ["Plentiful", "Ample"], antonyms: ["Scarce", "Sparse"] },
  { word: "Reluctant", pos: "adjective", meaning: "Unwilling and hesitant; not eager to do something.", synonyms: ["Unwilling", "Hesitant"], antonyms: ["Eager", "Willing"] },
  { word: "Eloquent", pos: "adjective", meaning: "Fluent or persuasive in speaking or writing.", synonyms: ["Articulate", "Fluent"], antonyms: ["Inarticulate", "Tongue-tied"] },
  { word: "Conceal", pos: "verb", meaning: "To keep something hidden or secret.", synonyms: ["Hide", "Disguise"], antonyms: ["Reveal", "Expose"] },
  { word: "Diligent", pos: "adjective", meaning: "Showing careful and persistent effort in work or duties.", synonyms: ["Industrious", "Hardworking"], antonyms: ["Lazy", "Idle"] },
  { word: "Fragile", pos: "adjective", meaning: "Easily broken, damaged or destroyed; delicate.", synonyms: ["Delicate", "Brittle"], antonyms: ["Sturdy", "Robust"] },
  { word: "Hostile", pos: "adjective", meaning: "Showing strong dislike or opposition; unfriendly.", synonyms: ["Unfriendly", "Aggressive"], antonyms: ["Friendly", "Welcoming"] },
  { word: "Obscure", pos: "adjective", meaning: "Not clearly expressed or easily understood; not well known.", synonyms: ["Unclear", "Vague"], antonyms: ["Clear", "Obvious"] },
  { word: "Perilous", pos: "adjective", meaning: "Full of danger or risk.", synonyms: ["Dangerous", "Hazardous"], antonyms: ["Safe", "Secure"] },
  { word: "Serene", pos: "adjective", meaning: "Calm, peaceful and untroubled.", synonyms: ["Peaceful", "Tranquil"], antonyms: ["Agitated", "Turbulent"] },
  { word: "Flourish", pos: "verb", meaning: "To grow or develop in a healthy or vigorous way.", synonyms: ["Thrive", "Prosper"], antonyms: ["Wither", "Decline"] },
  { word: "Triumph", pos: "noun", meaning: "A great victory or achievement.", synonyms: ["Victory", "Success"], antonyms: ["Defeat", "Failure"] },
  { word: "Meagre", pos: "adjective", meaning: "Lacking in quantity or quality; too small or thin.", synonyms: ["Scanty", "Paltry"], antonyms: ["Generous", "Abundant"] },
  { word: "Benevolent", pos: "adjective", meaning: "Well-meaning and kindly; charitable.", synonyms: ["Kind", "Generous"], antonyms: ["Malevolent", "Cruel"] },
  { word: "Conspicuous", pos: "adjective", meaning: "Clearly visible; attracting notice or attention.", synonyms: ["Noticeable", "Prominent"], antonyms: ["Inconspicuous", "Hidden"] },
  { word: "Diminish", pos: "verb", meaning: "To make or become less; to reduce.", synonyms: ["Decrease", "Lessen"], antonyms: ["Increase", "Grow"] },
  { word: "Endure", pos: "verb", meaning: "To suffer something painful or difficult patiently over a long period.", synonyms: ["Withstand", "Tolerate"], antonyms: ["Surrender", "Succumb"] },
  { word: "Futile", pos: "adjective", meaning: "Producing no useful result; pointless.", synonyms: ["Pointless", "Useless"], antonyms: ["Effective", "Worthwhile"] },
  { word: "Nimble", pos: "adjective", meaning: "Quick and light in movement or action; agile.", synonyms: ["Agile", "Sprightly"], antonyms: ["Clumsy", "Sluggish"] },
  { word: "Vast", pos: "adjective", meaning: "Of very great extent or quantity; immense.", synonyms: ["Immense", "Enormous"], antonyms: ["Tiny", "Minute"] },
  { word: "Amiable", pos: "adjective", meaning: "Friendly and pleasant in manner.", synonyms: ["Friendly", "Likeable"], antonyms: ["Unfriendly", "Hostile"] },
  { word: "Audacious", pos: "adjective", meaning: "Showing a willingness to take bold risks.", synonyms: ["Bold", "Daring"], antonyms: ["Timid", "Cautious"] },
  { word: "Commence", pos: "verb", meaning: "To begin or start something.", synonyms: ["Begin", "Initiate"], antonyms: ["End", "Finish"] },
  { word: "Contempt", pos: "noun", meaning: "The feeling that a person or thing is worthless; scorn.", synonyms: ["Scorn", "Disdain"], antonyms: ["Respect", "Admiration"] },
  { word: "Desolate", pos: "adjective", meaning: "Empty, bare and lifeless; feeling very lonely.", synonyms: ["Barren", "Bleak"], antonyms: ["Lush", "Thriving"] },
  { word: "Endeavour", pos: "verb", meaning: "To try hard to do or achieve something.", synonyms: ["Attempt", "Strive"], antonyms: ["Abandon", "Quit"] },
  { word: "Feeble", pos: "adjective", meaning: "Lacking physical or mental strength; weak.", synonyms: ["Weak", "Frail"], antonyms: ["Strong", "Powerful"] },
  { word: "Gracious", pos: "adjective", meaning: "Courteous, kind and pleasant, especially to those of lower status.", synonyms: ["Courteous", "Polite"], antonyms: ["Rude", "Ungracious"] },
  { word: "Hinder", pos: "verb", meaning: "To make it difficult for something to happen; to obstruct.", synonyms: ["Obstruct", "Impede"], antonyms: ["Help", "Assist"] },
  { word: "Jubilant", pos: "adjective", meaning: "Feeling or expressing great happiness and triumph.", synonyms: ["Overjoyed", "Elated"], antonyms: ["Miserable", "Dejected"] },
  { word: "Lament", pos: "verb", meaning: "To express sadness, regret or disappointment about something.", synonyms: ["Mourn", "Grieve"], antonyms: ["Celebrate", "Rejoice"] },
  { word: "Malicious", pos: "adjective", meaning: "Intending or intended to do harm.", synonyms: ["Spiteful", "Vindictive"], antonyms: ["Benevolent", "Kind"] },
  { word: "Negligent", pos: "adjective", meaning: "Failing to take proper care over something.", synonyms: ["Careless", "Inattentive"], antonyms: ["Careful", "Attentive"] },
  { word: "Ominous", pos: "adjective", meaning: "Giving the feeling that something bad is going to happen.", synonyms: ["Threatening", "Menacing"], antonyms: ["Promising", "Reassuring"] },
  { word: "Plausible", pos: "adjective", meaning: "Seeming reasonable or probable; believable.", synonyms: ["Believable", "Credible"], antonyms: ["Implausible", "Unlikely"] },
  { word: "Resilient", pos: "adjective", meaning: "Able to recover quickly from difficulties; tough.", synonyms: ["Tough", "Hardy"], antonyms: ["Fragile", "Vulnerable"] },
  { word: "Solemn", pos: "adjective", meaning: "Formal and dignified; serious.", synonyms: ["Serious", "Grave"], antonyms: ["Cheerful", "Lighthearted"] },
  { word: "Treacherous", pos: "adjective", meaning: "Guilty of or involving betrayal; hazardous.", synonyms: ["Disloyal", "Deceitful"], antonyms: ["Loyal", "Faithful"] },
  { word: "Vigilant", pos: "adjective", meaning: "Keeping careful watch for possible danger or difficulties.", synonyms: ["Watchful", "Alert"], antonyms: ["Careless", "Negligent"] },
  { word: "Wretched", pos: "adjective", meaning: "In a very unhappy or unfortunate state; of very poor quality.", synonyms: ["Miserable", "Pitiful"], antonyms: ["Happy", "Fortunate"] },
];
