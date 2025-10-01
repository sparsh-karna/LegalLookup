var host = "localhost";
var protocol = "https";
var port = 9200;

// Create a client
var { Client } = require("@opensearch-project/opensearch");
var client = new Client({
    node: protocol + "://" + host + ":" + port,
    auth: {
        username: 'admin',
        password: 'Arkita@2005'
    },
    ssl: {
        rejectUnauthorized: false // This disables SSL certificate verification
    }
});

let index = "cases";

// Function to search in OpenSearch
async function search(id){
    try {
        const result = await client.search({
        index: index,
        body: {
            query: {
                match: {
                    _id: id
                }
            }
        }
        });
        return result.body.hits.hits;
    } catch (error) {
        console.error("Error searching OpenSearch:", error);
        throw error;
    }
}

search(1).then(results => {
    console.log(results);
    results._source.path_to_pdf
}).catch(error => {
    console.error(error);
})