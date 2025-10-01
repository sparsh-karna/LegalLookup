import google.generativeai as genai
import os

os.environ["GOOGLE_API_KEY"] = "AIzaSyAOifQsBKuWq8dexsUXa_Lb9uoWA5ud-P0"

def analyse(query, cases):
    prompt = f"""query = {query}"""
    for i, x in enumerate(cases):
        prompt += "\n"
        prompt += f"Case {i + 1}:-"
        for y in x:
            prompt += f"\n\t{y}"
    prompt+="\nanalyse the query with respect to the case summaries. provide relevant precedents, applicable laws, potential arguements and predictions as to how the query case might proceed, given the summaries of history cases. use only the summaries as your source of data. Only take the Indian context. give your output in markdown format"
    genai.configure(api_key=os.environ["GOOGLE_API_KEY"])
    model = genai.GenerativeModel(model_name="gemini-1.5-flash")
    response = model.generate_content([prompt])
    return response.text

print(analyse("Dispute over breach of contract" ,["summ", "prec", "laws", "keyfacts", "outcome"]))