from typing import List
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

class TransformerModel:
    def __init__(self, model_name: str = 'distilbert-base-uncased', num_labels: int = 2):
        self.tokenizer = AutoTokenizer.from_pretrained(model_name)
        self.model = AutoModelForSequenceClassification.from_pretrained(model_name, num_labels=num_labels)

    def encode(self, texts: List[str]):
        return self.tokenizer(texts, truncation=True, padding=True, return_tensors='pt')

    def train_step(self, batch_inputs, batch_labels):
        outputs = self.model(**batch_inputs, labels=batch_labels)
        loss = outputs.loss
        loss.backward()
        return loss.item()

    def predict(self, texts: List[str]):
        self.model.eval()
        with torch.no_grad():
            enc = self.encode(texts)
            logits = self.model(**enc).logits
            return torch.argmax(logits, dim=-1).cpu().numpy().tolist()
