from sklearn.metrics import classification_report

def classification_metrics(y_true, y_pred):
    return classification_report(y_true, y_pred, digits=4)
