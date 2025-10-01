from opensearchpy import OpenSearch
import requests
import os
import torch  # Import PyTorch for tensor handling
from legal_summarize import summarize
import numpy as np

# OpenSearch client setup
client = OpenSearch(
    hosts=[{'host': 'localhost', 'port': 9200}],
    http_auth=('admin', 'Arkita@2005'),  # Update with your OpenSearch credentials
    use_ssl=True,
    verify_certs=False,
)

# Index name
index_name = 'casesfinal'

# Directory to store downloaded PDFs temporarily
temp_dir = 'temp_pdfs'
os.makedirs(temp_dir, exist_ok=True)

# Convert Google Drive view link to download link
def get_download_link(view_link):
    file_id = view_link.split('/d/')[1].split('/')[0]
    return f'https://drive.google.com/uc?export=download&id={file_id}'

# Fetch all documents from the index
def fetch_documents():
    response = client.search(
        index=index_name,
        body={
            "query": {
                "match_all": {}
            }
        },
        size=1000  # Adjust if necessary
    )
    return response['hits']['hits']

# Download PDF from Google Drive link
def download_pdf(google_drive_url, local_path):
    response = requests.get(google_drive_url, stream=True)
    with open(local_path, 'wb') as f:
        f.write(response.content)


# Process each document
def process_documents():
    docs = fetch_documents()
    
    for doc in docs:
        doc_id = doc['_id']
        path_to_pdf = doc['_source']['path_to_pdf']
        
        # Convert Google Drive link to download link
        download_link = get_download_link(path_to_pdf)
        
        # Generate a local path for the PDF
        pdf_local_path = os.path.join(temp_dir, f"{doc_id}.pdf")
        
        # Download the PDF
        download_pdf(download_link, pdf_local_path)
        
        # Generate embedding and summary
        combined_summary_text, final_summary = summarize.doc_summary(pdf_local_path)
        
        # Update the document in OpenSearch
        client.update(
            index=index_name,
            id=doc_id,
            body={
                "doc": {
                    "summary": combined_summary,  # Detailed final summary
                    "key_facts": final_summary  # Combined intermediate summaries
                }
            }
        )
        
        # Clean up the local file
        os.remove(pdf_local_path)

# Run the process
process_documents()

# Clean up the temporary directory
os.rmdir(temp_dir)