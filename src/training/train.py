import argparse
from pathlib import Path
import joblib
from sklearn.model_selection import train_test_split
from src.data.loader import load_csv
from src.processing.clean import batch_clean
from src.processing.features import TfidfFeatures
from src.models.baseline import BaselineModel
from src.models.transformer import TransformerModel
import torch

def train_baseline(texts, labels, artifacts_dir: Path):
    from sklearn.model_selection import train_test_split
    # Adjust split for very small datasets to avoid stratify errors
    if len(labels) < 10 and len(set(labels)) == 2:
        # Manual split preserving both classes in train
        class_indices = {}
        for idx, lab in enumerate(labels):
            class_indices.setdefault(lab, []).append(idx)
        # Put one example of minority class (or first of each) into val, rest train
        val_indices = [vals[0] for vals in class_indices.values()]
        train_indices = [i for i in range(len(labels)) if i not in val_indices]
        X_train_texts = [texts[i] for i in train_indices]
        y_train = [labels[i] for i in train_indices]
        X_val_texts = [texts[i] for i in val_indices]
        y_val = [labels[i] for i in val_indices]
    else:
        X_train_texts, X_val_texts, y_train, y_val = train_test_split(texts, labels, test_size=0.2, random_state=42, stratify=labels)
    feats = TfidfFeatures()
    X_train = feats.fit_transform(X_train_texts)
    X_val = feats.transform(X_val_texts)
    model = BaselineModel()
    model.train(X_train, y_train)
    metrics = model.evaluate(X_val, y_val)
    # Persist artifacts
    (artifacts_dir / 'models').mkdir(exist_ok=True, parents=True)
    joblib.dump(feats, artifacts_dir / 'models' / 'vectorizer.pkl')
    joblib.dump(model, artifacts_dir / 'models' / 'baseline.pkl')
    return metrics

def train_transformer(texts, labels, artifacts_dir: Path, epochs: int = 1):
    # Very lightweight manual loop (not using Trainer for brevity)
    model = TransformerModel()
    # Encode all examples
    enc = model.encode(texts)
    y = torch.tensor(labels)
    optimizer = torch.optim.AdamW(model.model.parameters(), lr=2e-5)
    batch_size = 8
    for epoch in range(epochs):
        model.model.train()
        total_loss = 0.0
        for i in range(0, len(texts), batch_size):
            batch_inputs = {k: v[i:i+batch_size] for k, v in enc.items()}
            batch_labels = y[i:i+batch_size]
            optimizer.zero_grad()
            loss_val = model.train_step(batch_inputs, batch_labels)
            optimizer.step()
            total_loss += loss_val
        print(f'Epoch {epoch+1} loss: {total_loss:.4f}')
    (artifacts_dir / 'models').mkdir(exist_ok=True, parents=True)
    model.model.save_pretrained(str(artifacts_dir / 'models' / 'transformer'))
    model.tokenizer.save_pretrained(str(artifacts_dir / 'models' / 'transformer'))
    return {'training_loss': total_loss / max(1, len(texts) // batch_size)}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--data', required=True, help='Path to CSV with text,label columns')
    parser.add_argument('--model', choices=['baseline', 'transformer'], default='baseline')
    parser.add_argument('--epochs', type=int, default=1, help='Epochs for transformer training')
    parser.add_argument('--artifacts', default='.', help='Artifacts directory root')
    args = parser.parse_args()

    df = load_csv(args.data)
    texts = batch_clean(df['text'].tolist())
    labels = df['label'].tolist()

    artifacts_dir = Path(args.artifacts)

    if args.model == 'baseline':
        metrics = train_baseline(texts, labels, artifacts_dir)
        print('Baseline validation metrics:', metrics)
    else:
        metrics = train_transformer(texts, labels, artifacts_dir, epochs=args.epochs)
        print('Transformer training summary:', metrics)

if __name__ == '__main__':
    main()
