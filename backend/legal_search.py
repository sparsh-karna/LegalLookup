from opensearchpy import OpenSearch
import json
from legal_vectorize import vectorize  # Ensure this module is properly implemented
import numpy as np
import torch
import sys
import warnings
from urllib3.exceptions import InsecureRequestWarning

# Suppress warnings for insecure HTTPS requests and future tokenization changes
warnings.filterwarnings('ignore', category=InsecureRequestWarning)
warnings.filterwarnings('ignore', category=FutureWarning)

# Define connection details
host = 'localhost'
port = 9200
auth = ('admin', 'Arkita@2005')  # Replace with your actual credentials
use_ssl = True
verify_certs = False

# Create the OpenSearch client
client = OpenSearch(
    hosts=[{'host': host, 'port': port}],
    http_auth=auth,
    use_ssl=use_ssl,
    verify_certs=verify_certs
)

def tensor2list(tensor):
    # Convert the tensor to a list
    tensor_list = tensor.cpu().detach().tolist() 
    return tensor_list[0]

def hybrid_search(query):
    try:
        # Generate query embedding using your custom vectorization method
        query_embedding = tensor2list(vectorize.word_vectorize(query))
        
        # Convert tensor to list if necessary
        if isinstance(query_embedding, np.ndarray):
            query_embedding = query_embedding.tolist()
        elif isinstance(query_embedding, list):
            pass
        else:
            raise ValueError(f"Unexpected type for query_embedding: {type(query_embedding)}")
        
        # Ensure all elements in the embedding are numbers
        if not all(isinstance(x, (int, float)) for x in query_embedding):
            raise ValueError("All elements in query_embedding must be numbers")
        
        # Define text search query
        text_query = {
            "size": 10,  # Ensure this is 10
            "query": {
                "match": {
                    "title": query
                }
            }
        }
        
        # Define vector search query
        vector_query = {
            "size": 10,  # Ensure this is 10
            "query": {
                "knn": {
                    "embedding": {
                        "vector": query_embedding,
                        "k": 10  # Ensure this is 10
                    }
                }
            }
        }
        
        # OpenSearch index name
        opensearch_index = "casesfinal"
        
        # Perform searches
        text_response = client.search(index=opensearch_index, body=text_query)
        vector_response = client.search(index=opensearch_index, body=vector_query)
        
        # Combine and deduplicate hits
        all_hits = text_response['hits']['hits'] + vector_response['hits']['hits']
        unique_hits = {hit['_id']: hit for hit in all_hits}
        
        # Sort by score
        sorted_hits = sorted(unique_hits.values(), key=lambda x: x['_score'], reverse=True)
        
        # Check if any result meets the score threshold
        if any(hit['_score'] >= 0.1 for hit in sorted_hits):
            id_list = [hit['_id'] for hit in sorted_hits[:10]]
        else:
            id_list = []  # Return empty list if all scores are below the threshold
        
        # Print result as JSON
        print(json.dumps(id_list))
    
    except Exception as e:
        print(f"Error performing search: {e}", file=sys.stderr)
        sys.exit(1)

def main():
    query = sys.argv[1]
    hybrid_search(query)

if __name__ == "__main__":
    main()