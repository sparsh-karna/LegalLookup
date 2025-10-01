const { Client } = require('@opensearch-project/opensearch');
const e = require('express');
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

const caseMapping = {
    0: [],
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
};

const listOfCases = [
    ["Avitel Post Studioz Limited vs Hsbc Pi Holdings (Mauritius) Limited ... on 4 March, 2024", "Fuerst Day Lawson Ltd vs Jindal Exports Ltd on 8 July, 2011", "Gas Authority Of India Ltd. vs Spie Capag, S.A. And Others on 15 October, 1993", "Ge Power Conversion India Private ... vs Pasl Wind Solutions Private Limited on 3 November, 2020", "Gemini Bay Transcription Pvt Ltd vs Integrated Sales Service Limited And ... on 10 August, 2021", "M/S. Louis Dreyfus Commodities Suisse ... vs Sakuma Exports Ltd on 6 October, 2015", "Lu. Qin (Hong Kong) Company Ltd vs Conros Steels Pvt. Ltd on 10 May, 2013", "Pasl Wind Solutions Private Limited vs Ge Power Conversion India Private ... on 20 April, 2021", "Renusagar Power Co. Ltd vs General Electric Co on 7 October, 1993", "Renusagar Power Company vs General Electric Company on 12 October, 1989"],
    ["Ajay S. Patel, Engineers Contractors ... vs State Of Gujarat And Anr. on 22 December, 2006", "Bihar Public Works Contracts Disputes Arbitration Tribunal Act, 2008", "Bihar State Road Development ... vs Mora Tollways Ltd. & Ors on 12 May, 2016", "Dholera Industrial City Development ... vs M/S Spml Infra Ltd on 4 August, 2023", "Governor-General In Council vs Associated Live-Stock Farm (India) ... on 7 February, 1947", "The Gujarat Public Works Contracts Disputes Arbitration Tribunal Act, 1992", "J. K. Infrastructure Through ... vs Gujarat Energy Transmission ... on 30 June, 2023", "M S Khurana Engineering Limited vs Gandhinagar Urban Development ... on 30 August, 2019", "Shree Gopal Construction And ... vs The State Of Bihar on 13 January, 2020", "Vijay Construction Co.−Consulting ... vs Sardar Sarovar Narmada Nigam Limited ... on 9 February, 2018"],
    ["Delhi Compliance & Consultancy ... vs Cellcast Interacticve India Pvt. Ltd. & ... on 5 May, 2016", "Dr.Suneetha Narreddy, vs The Union Of India, on 11 March, 2020", "Sh. Gaurav Rastogi vs Sh. Mohan Lal on 16 August, 2016", "Sh. Gaurav Rastogi vs Sh. Raman Kumar on 16 August, 2016", "Sh. Gaurav Rastogi vs Ms. Sheel on 16 August, 2016", "Nilesh Navalakha vs Union Of India Thru The Secretary/ Joint ... on 18 January, 2021", "Sri. Shivaji Rao M Poal vs Sri. Nakoda Construction Pvt. Ltd on 21 April, 2021", "Shivalik Ventures P. Ltd, Mumbai vs Dcit (Osd-1), Mumbai on 19 September, 2018", "S.P. Real Estate Developers Pvt. Ltd., ... vs Department Of Income Tax on 20 December, 2013", "Union Of India vs R. Gandhi on 11 May, 2010"],
    ["Allahabad Bank vs Canara Bank & Another on 10 April, 2000", "Harshad Govardhan Sondagar vs Internl.Assets Reconstrn.Co.Ltd. on 3 April, 2014", "Indian Bank vs Abs Marine Products Pvt. Ltd on 18 April, 2006", "I.T.C. Limited vs The Debts Recovery Appellate Tribunal & ... on 19 December, 1997", "Mardia Chemicals Ltd. Etc. Etc vs U.O.I. & Ors. Etc. Etc on 8 April, 2004", "Raghunath Rai Bareja And Another vs Punjab National Bank And Others on 6 December, 2006", "Section 19 in The Recovery Of Debts Due To Banks And Financial Institutions Act, 1993", "Section 18 in The Securitisation And Reconstruction Of Financial Assets And Enforcement Of Security Interest Act, 2002", "M/S Transcore vs Union Of India & Anr on 29 November, 2006", "Union Of India & Anr vs Delhi High Court Bar Association & Ors on 14 March, 2002"],
    ["Discussion On The Motion For Consideration Of The Admiralty (Jurisdiction And ... on 10 March, 2017", "Altus Uber Imo No. 9385300 vs Siem Offshore Rederi As on 23 July, 2019", "2009 (3) Ctc 611 (Interaccess Marine ... vs K.M.Allauddin And Others) on 22 October, 2010", "Michail vs M on 11 May, 2011", "M.V. Mariner Iv, A Foreign Flag Vessel ... vs Videsh Sanchar Nigam Ltd. on 15 December, 1997", "S. Samiyullah vs Owners And Parties Interested In The ... on 6 August, 2001", "Siem Offshore Rederi As vs Altus Uber Imo No. 9385300 on 25 September, 2018", "Steel Authority Of India Limited vs Indian Council Of Arbitration & Anr. on 16 November, 2015", "Steel Authority Of India Ltd. vs Great Eastern Shipping Company Limited on 28 February, 2017", "Swordfish Shipco Ltd vs Siem Offshore Redri As And Anr on 23 July, 2019"],
    ["Alberto Bestonso vs Directorate Of Revenue Intelligence & on 10 January, 2017", "Association Of Corporation & Apex ... vs State Of Bihar & Anr. on 1 September, 1999", "Citizen Watch Co. Ltd. vs Dinesh Kumar Laxman Bhai Virda on 16 May, 2024", "Jethabhai Hirji And Jethabhai Ramdas vs Commissioner Of Income-Tax, Bombay ... on 18 November, 1977", "Commissioner Of Income Tax vs M/S. Mac Public Charitable Trust on 31 October, 2022", "K.P.G.B.U.G.M.S.S.A. Mohamad Abdul ... vs The Commissioner Of Income-Tax on 23 August, 1948", "Naseer Ahmed vs Liberty Footwear Company on 4 December, 2012", "National Highways Authority Of India vs Elsamex-Tws-Snc Joint Venture on 28 April, 2008", "Tamil Nadu Mosaic Manufacturers ... vs State Of Tamil Nadu And Another on 24 February, 1995", "U.P. Co-Operative Federation Ltd vs Singh Consultants & Engineers (P) Ltd on 19 November, 1987"],
    ["Ajoy Kumar Banerjee & Ors. Etc vs Union Of India & Ors. Etc on 21 March, 1984", "All India General Insurance Co. Ltd. And ... vs S.P. Maheswari on 5 November, 1959", "C.I. Kannan vs The Employees' State Insurance ... on 24 March, 1967", "Chennai Petroleum Corporation Limited vs Reliance General Insurance Company ... on 29 September, 2023", "The Industrial Disputes (Banking And Insurance Companies) Act, 1949", "The Life Insurance Corporation Of India vs D. J. Bahadur & Ors on 10 November, 1980", "Life Insurance Corporation Of India & ... vs The Insurance Ombudsman & Ors on 22 March, 2017", "Manager, United Commercial Bank Ltd. vs Commr. Of Labour And Anr. on 3 November, 1950", "Terminated Full Time Temporary Lic ... vs Senior Divisional Manager L.I.C., ... on 27 July, 1992", "Worldfa Exports Pvt.Ltd. vs United India Insurance Co. Ltd. on 11 December, 2015"],
    ["Arguments Have Been Heard At Length On ... vs . on 23 November, 2022", "Bihta Co-Operative Development Cane ... vs The Bank Of Bihar & Ors on 12 October, 1966", "M/S Emaar Mgf Land Limited vs Aftab Singh on 10 December, 2018", "Haryana Agricultural Credit Operations and Miscellaneous Provisions (Banks) Act, 1973", "Indian Institute Of Bank & ... vs Mukul Srivastava on 17 January, 2014", "M/S National Highways Authority Of ... vs M/S Bhubaneswar Expressway Private ... on 11 May, 2021", "M/S N.N. Global Mercantile Private ... vs M/S Indo Unique Flame Ltd. on 11 January, 2021", "Rajasthan Agricultural Credit Operations (Removal of Difficulties) Act, 1974", "M/S. R.P.G. Industries Limited vs Commissioner Of Income Tax on 17 March, 2011", "M/S Tata Engineering And Locomotive ... vs The State Of Jharkhand on 19 May, 2023"],
    ["Bangalore Blues Entrertainment India ... vs One Ikigaii Edutech Private Limited on 2 January, 2023", "The Indian Performing Right Society ... vs Mr. Aditya Pandey And Anr. on 28 July, 2011", "Lifestyle Equities Cv vs Qdseatoman Designs Pvt. Ltd on 13 October, 2017", "Marico Limited vs Agro Tech Foods Limited on 1 November, 2010", "Pankaj Ravjibhai Patel Trading As ... vs Sss Pharmachem Pvt. Ltd. on 2 November, 2023", "Resilient Innovations Private Limited vs Phonepe Private Limited on 11 March, 2022", "Association Of Basic Telecom Operators ... vs Bharat Sanchar Nigam Ltd. [Alongwith ... on 27 April, 2005", "Three N-Product Pvt Ltd vs Union Of India & Anr. on 16 October, 2023", "Black Diamond Trackparts Private ... vs Black Diamond Motors Private Limited on 28 May, 2021", "Vishal Pipes Limited vs Bhavya Pipe Industry on 3 June, 2022"],
    ["C.V. Rao & Ors. vs Strategic Port Investments Kpc Ltd. & ... on 1 September, 2014", "M/S Duro Felguera S.A vs M/S. Gangavaram Port Limited on 10 October, 2017", "All India Idbi Officers Association vs Union Of India And Anr on 20 September, 2022", "I.T.C. Ltd. vs Commissioner Of Central Excise on 4 September, 1998", "Jatoth Vasya vs The Chairman And Managing Director on 19 May, 2020", "Lite Bite Foods Pvt. Ltd vs Airports Authority Of India on 28 October, 2020", "M/S Pr Energy Holding Ltd., vs The State Rep By Spl Pp on 28 December, 2018", "Sri Puttamreddy Pratap Reddy vs The State Rep By Spl Pp on 28 December, 2018", "Telemecanique And Controls (India) ... vs La Telemecanique Electrique Sa And Ors. on 6 March, 2002", "Thota Iylaiah vs The Chairman And Managing Director on 19 May, 2020"]
]


const categoryMapping = {
    0: "Arbitration and Enforcement of Awards",
    1: "Contract Disputes",
    2: "Real Estate and Property Disputes",
    3: "Debt Recovery",
    4: "Shipping and Maritime Disputes",
    5: "Trade and Commercial Fraud",
    6: "Insurance Disputes",
    7: "Banking and Finance Disputes",
    8: "Intellectual Property Rights (IPR) Disputes",
    9: "Corporate Governance Disputes",
};

async function searchCaseByTitle(title) {
    try {
        const result = await client.search({
            index: 'casesfinal', // Specify the index name
            body: {
                query: {
                    match_phrase: {
                        title: title
                    }
                }
            },
            size: 1 // You can adjust the size as per your needs
        });

        // Log the response for debugging purposes
        // console.log(`Search result for title "${title}":`, result.body.hits.hits);

        return result.body.hits.hits; // Return the matching documents
    } catch (error) {
        console.error('Search query failed:', error);
        throw error; // Handle errors as needed
    }
}

async function getCategory() {
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            try {
                let result = await searchCaseByTitle(listOfCases[i][j]);

                if (result.length > 0) {
                    caseMapping[i].push(result[0]._id); // Push the _id if result exists
                } else {
                    console.log(`No results found for title: ${listOfCases[i][j]}`);
                    caseMapping[i].push(null); // Handle the case where no result is found
                }
            } catch (error) {
                console.error(`Error processing case title: ${listOfCases[i][j]}`, error);
            }
        }
    }
    // console.log('Case mapping:', caseMapping);
    // console.log('Category mapping:', categoryMapping);
}

getCategory();

exports.categoryMapping = categoryMapping;
exports.caseMapping = caseMapping;
