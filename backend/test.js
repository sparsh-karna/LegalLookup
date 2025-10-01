const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");

// Initialize the GoogleGenerativeAI client with your API key
const genAI = new GoogleGenerativeAI("AIzaSyAOifQsBKuWq8dexsUXa_Lb9uoWA5ud-P0");

// Function to analyze the query and related case summaries
async function analyse(query, cases) {
    // Construct the prompt using the query and the case summaries
    let prompt = `query = ${query}`;

    // Append each case to the prompt
    cases.forEach((x, i) => {
        prompt += `\nCase ${i + 1}:-`;
        x.forEach(y => {
            prompt += `\n\t${y}`;
        });
    });

    // Complete the prompt with instructions
    prompt += `
analyse the query with respect to the case summaries. 
Provide relevant precedents, applicable laws, potential arguments, 
and predictions as to how the query case might proceed, given the summaries of historical cases. 
Use only the summaries as your source of data. Only take the Indian context. 
Give your output in markdown format.`;

    try {
        // Fetch the model and generate the content based on the prompt
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent([
            prompt
        ]);

        // Return the response text
        return result.response.text();

    } catch (error) {
        // Handle any errors
        console.error('Error generating content:', error);
        return null;
    }
}

// Example usage
const query = "Can the President of India dismiss a state governor?";
const cases = [
    ["Case 1 summary", "Another detail about Case 1"],
    ["Case 2 summary", "Another detail about Case 2"]
];

// Run the analyse function and log the response
analyse(query, cases).then(response => {
    if (response) {
        console.log(response);  // Output the markdown-formatted result
    }
});