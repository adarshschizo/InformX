# Engineered & Model Features

Derived from prototype spec and domain best practices.

## Text Preprocessing
- Lowercased text
- URL removal
- HTML tag stripping
- Punctuation normalization
- Contraction expansion (optional)
- Tokenization (spaCy/NLTK)
- Stopword removal (configurable)
- Lemmatization (preferred) / stemming fallback

## Classical Feature Sets
- TF-IDF word unigrams + bigrams (max_features configurable)
- Character n-grams (e.g., 3–5) for stylistic patterns
- Count vectors (raw term frequency)
- Metadata: text length (chars, tokens), title length, ratio title/body length
- Sentiment polarity (VADER or TextBlob)
- Readability scores (Flesch-Kincaid, Gunning Fog) (optional)
- Source reputation score (if curated list available)
- Author posting frequency (if historical data)
- Temporal features: publication weekday, hour bucket
- Lexical richness: type-token ratio
- Punctuation density: ratio punctuation / tokens
- Capitalization ratio: uppercase tokens / total tokens

## Transformer Inputs
- Token IDs, attention masks, segment IDs (if model uses them)
- CLS embedding used for classification head

## Explainability Artifacts
- Linear model coefficients (top positive/negative terms)
- SHAP values for tree/ensemble models (feature importance)
- Attention weights visualization for transformer layers (token importance)

## Potential Ensemble Meta-Features
- Average probability from baseline and transformer
- Disagreement indicator (1 if models predict different labels)
- Confidence gap (|p_real - p_fake|)

## Persistence Plan
- Store TF-IDF vectorizer: `models/vectorizer.pkl`
- Store baseline model: `models/baseline.pkl`
- Store transformer model + tokenizer: `models/transformer/`
- Optional SHAP explainer cache: `models/shap_explainer.pkl`

## Next Expansion
- Add language detection & route non-English content to proper model
- Add NER counts (ORG, PERSON, GPE) as features
- Add domain-level credibility (external list)
