"""Подготовка словаря для уроков и упражнений."""
from apps.catalog.models import Concept, DictionaryEntry

def item_from_entry(entry, meaning: str) -> dict:
    return {
        'entry_id': entry.id,
        'concept_id': entry.concept_id,
        'word': entry.word_native,
        'ipa': entry.transcription or '',
        'script': entry.script_type or 'cyrillic',
        'meaning': meaning,
        'audio_url': entry.audio_url or None,
    }


def meanings_for(concept_ids) -> dict:
    """{concept_id: English meaning}; concept labels are English-only."""
    ids = list(set(concept_ids))
    english = dict(Concept.objects.filter(id__in=ids).values_list('id', 'meaning_en'))
    return {cid: english.get(cid, '') for cid in ids}


def build_items(entries) -> list:
    """Слова → элементы для упражнений (по одному слову на понятие)."""
    entries = list(entries)
    meanings = meanings_for([e.concept_id for e in entries])
    seen, items = set(), []
    for entry in entries:
        if entry.concept_id in seen or not meanings.get(entry.concept_id):
            continue
        seen.add(entry.concept_id)
        items.append(item_from_entry(entry, meanings[entry.concept_id]))
    return items


def language_pool(language_id: int, limit: int = 300) -> list:
    entries = (DictionaryEntry.objects.filter(language_id=language_id)
               .order_by('-is_verified', '?')[:limit])
    return build_items(entries)
