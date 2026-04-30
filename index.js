#!/usr/bin/env node

import https from 'https';

// get the username from the command line arguments
const username = process.argv[2];

if (!username) {
    console.error("Error: Please do provide a GitHub username as an argument.");
    console.log("Usage: node index.js <username>");
    process.exit(1);
}

const options = {
    hostname: "api.github.com",
    path: `/users/${username}/events`,
    method: "GET",
    headers: {
        "User-Agent": "node.js-cli-app" // gitHub api requires a user agent header
    }
};

async function fetchActivity() {
    const req = https.request(options, (res) => {
        let data = "";

        // handle none 200 status codes
        if (res.statusCode === 404) {
            console.error(`Error: User "${username}" not found.`);
            process.exit(1);
        }

        // Accumulate data chunks
        res.on("data", (chunk) => {
            data += chunk;
        });

        // process complete response
        res.on("end", () => {
            try {
                const events = JSON.parse(data);
                if (events.length === 0) {
                    console.log(`No recent activity found for user: ${username}`);
                    return;
                }
                displayActivity(events);
            } catch (e) {
                console.error("Error: Failed to parse GitHub API response.");
            }
        });
    });

    req.on("error", (err) => {
        console.error(`Network Error: ${err.message}`);
    })

    req.end();
}

async function displayActivity(events) {
    console.log(`Output:`);
    events.forEach((event) => {
        let action = "";
        const repoName = event.repo.name;

        switch (event.type) {
            case "PushEvent": 
                const branch = event.payload.ref?.replace("refs/heads/", "") ?? "unknown";
                action = `Pushed to ${branch} in ${repoName}`;
                break;
            case "IssuesEvent":
                action = `${event.payload.action.charAt(0).toUpperCase() + event.payload.action.slice(1)} an issue in ${repoName}`;
                break;
            case "WatchEvent":
                action = `Starred ${repoName}`;
                break;
            case "CreateEvent":
                action = `Created ${event.payload.ref_type} in ${repoName}`;
                break;
            case "ForkEvent":
                action = `Forked ${repoName}`;
                break;
            case "PublicEvent":
                action = `Made ${repoName} public`;
                break;
            default:
                action = `${event.type.replace("Event", "")} in ${repoName}`;
                break;
                
        }

        const date = new Date(event.created_at).toDateString();
        console.log(`- ${action} (${date})`);
    })

}

fetchActivity();