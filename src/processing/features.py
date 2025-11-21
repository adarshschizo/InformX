from typing import List, Tuple
from sklearn.feature_extraction.text import TfidfVectorizer

class TfidfFeatures:
    def __init__(self, max_features: int = 5000):
        self.vectorizer = TfidfVectorizer(max_features=max_features)

    def fit_transform(self, texts: List[str]):
        return self.vectorizer.fit_transform(texts)

    def transform(self, texts: List[str]):
        return self.vectorizer.transform(texts)

    def get_feature_names(self) -> List[str]:
        return list(self.vectorizer.get_feature_names_out())
