import json
from opensearchpy import OpenSearch

# Initialize the OpenSearch client
client = OpenSearch(
    hosts=[{'host': 'localhost', 'port': 9200}],
    http_auth=('admin', 'Arkita@2005'),  # Update with your OpenSearch credentials
    use_ssl=True,
    verify_certs=False,
)

# Load the JSON data from a file
with open('metadata.json', 'r') as f:
    data = json.load(f)

# Define the OpenSearch index name
index_name = 'casesfinal'

# Function to update OpenSearch index
def update_case(case):
    # Extract the ID, summary, and key_facts
    case_id = case['id']
    laws = case.get('laws', '')
    precedents = case.get('precedents', '')
    judgement = case.get('judgement', '')
    parties = case.get('parties', '')
    # # Prepare the update body
    body = {
        'doc': {
            'legal_arguments': laws,
            'laws_precedents': precedents,
            'judgement': judgement,
            'new_field': parties
        }
    }

    # Update the document in the OpenSearch index
    try:
        response = client.update(index=index_name, id=case_id, body=body)
        print(f"Updated document ID {case_id}: {response['result']}")
    except Exception as e:
        print(f"Failed to update document ID {case_id}: {e}")

# Iterate over all the cases in the JSON file and update the index
for case in data:
    update_case(case)