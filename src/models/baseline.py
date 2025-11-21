from dataclasses import dataclass
from typing import Any
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score

@dataclass
class BaselineModel:
    clf: Any = None

    def __post_init__(self):
        if self.clf is None:
            self.clf = LogisticRegression(max_iter=1000)

    def train(self, X, y):
        self.clf.fit(X, y)

    def predict(self, X):
        return self.clf.predict(X)

    def evaluate(self, X, y):
        preds = self.predict(X)
        return {
            'accuracy': accuracy_score(y, preds),
            'f1': f1_score(y, preds, average='weighted')
        }
