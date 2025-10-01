const express = require('express');
const bodyParser = require('body-parser');
const { exec } = require('child_process');
const { Client } = require('@opensearch-project/opensearch');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const Login = require('./login');
const { categoryMapping, caseMapping } = require('./categorization');
const { GoogleGenerativeAI } = require("@google/generative-ai");
// Path to the Python interpreter in your virtual environment
const pythonPath = '/Users/sparshkarna/Downloads/backend/myEnv/bin/python';
const scriptPath = path.join(__dirname, 'legal_search.py');
const genAI = new GoogleGenerativeAI("AIzaSyAOifQsBKuWq8dexsUXa_Lb9uoWA5ud-P0");


const app = express();
const port = 3300;

app.use(express.json());
app.use(bodyParser.json());
app.use(cors());

const client = new Client({
    node: 'https://localhost:9200',
    auth: {
        username: 'admin',
        password: 'Arkita@2005'
    },
    ssl: {
        rejectUnauthorized: false // This disables SSL certificate verification
    }
});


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
    prompt += `analyse the query with respect to the case summaries. Provide relevant precedents, applicable laws, potential arguments, and predictions as to how the query case might proceed, given the summaries of historical cases. Use only the summaries as your source of data. Only take the Indian context. Give your output in markdown format.`;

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

async function searchInOpenSearch(id) {
    try {
        const result = await client.search({
            index: 'casesfinal',
            body: {
                size: 100,
                query: {
                    term: { _id: id } // Use term query to search by _id
                }
            }
        });
        return result.body.hits.hits;
    } catch (error) {
        console.error('Error searching OpenSearch:', error);
        throw error;
    }
}

async function searchInCaseMapping(id) {
    for(let i = 0; i < 10; i++){
        for(let j = 0; j < 10; j++){
            if(caseMapping[i][j] === id){
                return categoryMapping[i];
            }
        }
    }
    return null;
}

// Endpoint to perform the search and retrieve cases
app.post('/search', async (req, res) => {
    const query = req.body.input;
    const wordCount = query.trim().split(/\s+/).length;

    if (wordCount < 15) {
        res.status(400).json({ message: 'Query must be at least 15 words long' });
    }

    try {
        exec(`${pythonPath} ${scriptPath} "${query}"`, async (error, stdout, stderr) => {
            try {
                const idList = JSON.parse(stdout);
                const results = await Promise.all(
                    idList.map(async (id) => {
                        const caseDetails = await searchInOpenSearch(id);
                        if (caseDetails.length > 0) {
                            return {
                                id: caseDetails[0]._id,
                                title: caseDetails[0]._source.title,
                                path: caseDetails[0]._source.path_to_pdf,
                                summary: caseDetails[0]._source.summary,
                                key_facts: caseDetails[0]._source.key_facts,
                            };
                        }
                        return null; // Return null if no details found
                    })
                );

                // Filter out null results and return the response
                res.json(results.filter(result => result !== null));
            } catch (parseError) {
                console.error(`Error parsing Python script output: ${parseError}`);
                return res.status(500).json({ message: 'Error parsing search results' });
            }
        });
    } catch (error) {
        console.error(`Error executing Python script: ${error.message}`);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Endpoint to download PDF
app.post('/download', async (req, res) => {
    try {
        const originalLink = req.body.link;

        // Check if the link is provided
        if (!originalLink) {
            return res.status(400).send('No link provided.');
        }

        // Extract file ID that works for both '/view' and '/edit' type links
        const match = originalLink.match(/\/d\/([^\/]*)/);

        // Check if the link is in the expected format
        if (!match) {
            return res.status(400).send('Invalid link format.');
        }

        const fileId = match[1];
        const downloadLink = `https://drive.google.com/uc?export=download&id=${fileId}`;
        res.json({ downloadLink });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error processing the request.');
    }
});

// Endpoint to generate and download predictive analysis in .md format
app.post('/predictive-analysis', async (req, res) => {
    try {
        // Extract the query and cases from the request body
        const { query, cases } = req.body;

        // Ensure that the query and cases are provided
        if (!query || !cases || cases.length === 0) {
            return res.status(400).json({ message: 'Query and cases are required for analysis.' });
        }

        let casesList = [];
        for (let i = 0; i < cases.length; i++) {
            const result = await searchInOpenSearch(cases[i]);
            casesList.push([
                result[0]._source.summary,
                result[0]._source.laws_precedents,
                result[0]._source.legal_arguments,
                result[0]._source.key_facts,
                result[0]._source.judgment
            ])
        }

        // Call the analyse function with the provided query and cases
        const analysis = await analyse(query, casesList);

        // Check if the analysis was successful
        if (!analysis) {
            return res.status(500).json({ message: 'Error generating predictive analysis.' });
        }

        // Return the generated analysis in markdown format
        res.json({ analysis });
    } catch (error) {
        console.error('Error generating predictive analysis:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// Signup route
app.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Input validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        // Check if user already exists
        const existingUser = await Login.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        // Create new user without hashing password (Note: consider adding password hashing for security)
        const newUser = await Login.create({
            name: name,
            email: email,
            password: password,
            saved: []
        });
        
        // Return user data (excluding sensitive information like password)
        res.status(200).json({ 
            message: "User created successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                saved: newUser.saved
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Error creating user", error: error.message });
    }
});

// Login route
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        // Check if the user exists
        const user = await Login.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        // Check if the provided password matches the one in the database
        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        // If login is successful, return user data (excluding sensitive information)
        res.json({ 
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                saved: user.saved
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Error during login", error: error.message });
    }
});

app.post('/save-case', async (req, res) => {
    try {
        const { email, id } = req.body;

        // Check if email and id are provided
        if (!email || !id) {
            return res.status(400).json({ message: "Email and case ID are required" });
        }

        // Find user by email
        const user = await Login.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Add case ID to user's saved list if it's not already there
        if (!user.saved.includes(id)) {
            user.saved.push(id);
            await user.save(); // Save the updated user document
        }

        res.status(200).json({ message: "Case saved successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error saving case", error: error.message });
    }
});

// Endpoint to retrieve saved cases for a user
app.post('/get-saved-cases', async (req, res) => {
    try {
        const { email } = req.body;

        // Check if email is provided
        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        // Find user by email
        const user = await Login.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Retrieve saved case IDs
        const savedCaseIds = user.saved;

        // Fetch case details for saved case IDs
        const savedCases = [];
        for (const caseId of savedCaseIds) {
            const cases = await searchInOpenSearch(caseId);
            let category = await searchInCaseMapping(caseId);
            savedCases.push(...cases.map(hit => ({
                id: hit._id,
                title: hit._source.title,
                path: hit._source.path_to_pdf,
                summary: hit._source.summary,
                key_facts: hit._source.key_facts,
                category: category
            })));
        }

        res.status(200).json({ savedCases });
    } catch (error) {
        res.status(500).json({ message: "Error retrieving saved cases", error: error.message });
    }
});

app.post('/return-all', async (req, res) => {
    const results = [];
    for(let i = 0; i < 10; i ++){
        results.push({
            title: categoryMapping[i],
            cases: []
        });
    }
    for(let i = 0; i < 10; i++){
        for(let j = 0; j < 10; j++){
            const result = await searchInOpenSearch(caseMapping[i][j]);
            let downloadLink = '';
            const downloadResponse = await fetch('http://localhost:3300/download', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ link: result[0]._source.path_to_pdf })
            });
            const data = await downloadResponse.json();
            downloadLink = data.downloadLink;
            results[i].cases.push({
                title: result[0]._source.title,
                path: result[0]._source.path_to_pdf,
                summary: result[0]._source.summary,
                key_facts: result[0]._source.key_facts,
                id: result[0]._id,
                downloadLink: downloadLink
            })
        }
    }
    res.json(results);
});

app.post('/delete-saved-case', async (req, res) => {
    try {
        const { email, id } = req.body;

        // Check if email and id are provided
        if (!email || !id) {
            return res.status(400).json({ message: "Email and case ID are required" });
        }

        // Find user by email
        const user = await Login.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Remove case ID from user's saved list
        user.saved = user.saved.filter(savedId => savedId !== id);
        await user.save(); // Save the updated user document

        res.status(200).json({ message: "Case removed successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error removing case", error: error.message });
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Backend server running on http://localhost:${port}`);
});