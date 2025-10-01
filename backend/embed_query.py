from transformers import AutoTokenizer, AutoModel
import torch
import sys
import json

# Load the LegalBERT model and tokenizer
model_name = "MikaSie/LegalBERT_BART_fixed_V1"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModel.from_pretrained(model_name)

def embed_query(query):
    inputs = tokenizer(query, return_tensors="pt", padding=True, truncation=True)
    with torch.no_grad():
        outputs = model(**inputs)
        query_embedding = torch.mean(outputs.last_hidden_state, dim=1).squeeze().numpy()
    return query_embedding.tolist()

if __name__ == "__main__":
    query = sys.argv[1]
    embedding = embed_query(query)
    print(json.dumps(embedding))  # Return the embedding as a JSON string