import pdfplumber
from transformers import AutoTokenizer, AutoModel
import torch

def vectorize(pdf_path):
    # Update this path to your local directory containing model files
    local_model_path = r"/Users/sparshkarna/Downloads/backend/SIH2024/legal_vectorize/models--nlpaueb--legal-bert-base-uncased/snapshots/15b570cbf88259610b082a167dacc190124f60f6" 

    # Load the tokenizer and model from the local directory
    tokenizer = AutoTokenizer.from_pretrained(local_model_path)
    model = AutoModel.from_pretrained(local_model_path)

    def extract_text_from_pdf(pdf_path):
        text = ""
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                text += page.extract_text() or ""  
        return text

    # Extract text from the PDF
    document_text = extract_text_from_pdf(pdf_path)

    if not document_text.strip(): 
        print("No text extracted from the PDF. Please check the document.")
        return None

    # Tokenize the document text
    inputs = tokenizer(document_text, return_tensors="pt", max_length=512, truncation=True, padding=True)

    # Get embeddings from the model
    with torch.no_grad():
        outputs = model(**inputs)
        embeddings = outputs.last_hidden_state[:, 0, :]  # Use the [CLS] token embedding

    return embeddings

# Example usage
pdf_path = r"C:\Users\hp5cd\Downloads\Scientific Reports draft.pdf"
embeddings = vectorize(pdf_path)
if embeddings is not None:
    print("Embedding Vector for the Document:", embeddings)
