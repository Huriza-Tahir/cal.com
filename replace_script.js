const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function replaceInFile(filePath, replacements) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    for (const [regex, replacement] of replacements) {
        content = content.replace(regex, replacement);
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${filePath}`);
    }
}

// 1. Update .env.example
replaceInFile('.env.example', [
    [/NEXT_PUBLIC_APP_NAME="Cal\.com"/g, 'NEXT_PUBLIC_APP_NAME="Meettly"'],
    [/NEXT_PUBLIC_COMPANY_NAME="Cal\.com, Inc\."/g, 'NEXT_PUBLIC_COMPANY_NAME="Inventomo"'],
    [/NEXT_PUBLIC_WEBAPP_URL="http:\/\/localhost:3000"/g, 'NEXT_PUBLIC_WEBAPP_URL="https://meettly.com"'],
    [/NEXT_PUBLIC_WEBSITE_URL="https:\/\/cal\.com"/g, 'NEXT_PUBLIC_WEBSITE_URL="https://meettly.com"'],
    [/NEXT_PUBLIC_SUPPORT_MAIL_ADDRESS="help\@cal\.com"/g, 'NEXT_PUBLIC_SUPPORT_MAIL_ADDRESS="help@meettly.com"']
]);

// 2. Update constants in packages/lib/constants.ts
replaceInFile('packages/lib/constants.ts', [
    [/process\.env\.NEXT_PUBLIC_APP_NAME \|\| "Cal\.com"/g, 'process.env.NEXT_PUBLIC_APP_NAME || "Meettly"'],
    [/process\.env\.NEXT_PUBLIC_COMPANY_NAME \|\| "Cal\.com, Inc\."/g, 'process.env.NEXT_PUBLIC_COMPANY_NAME || "Inventomo"'],
    [/process\.env\.NEXT_PUBLIC_SENDGRID_SENDER_NAME \|\| "Cal\.com"/g, 'process.env.NEXT_PUBLIC_SENDGRID_SENDER_NAME || "Meettly"'],
    [/ensureProtocol\(process\.env\.NEXT_PUBLIC_WEBSITE_URL\) \|\| "https:\/\/cal\.com"/g, 'ensureProtocol(process.env.NEXT_PUBLIC_WEBSITE_URL) || "https://meettly.com"'],
    [/"help\@cal\.com"/g, '"help@meettly.com"'],
    [/"https:\/\/cal\.com\/roadmap"/g, '"https://meettly.com/roadmap"'],
    [/"https:\/\/cal\.com\/download"/g, '"https://meettly.com/download"'],
    [/"https:\/\/github\.com\/calcom\/cal\.com\/discussions"/g, '"https://meettly.com/support"'],
    [/"https:\/\/go\.cal\.com\/booking"/g, '"https://meettly.com/booking"'],
    [/"https:\/\/cal\.com\/docs"/g, '"https://meettly.com/docs"'],
    [/"https:\/\/developer\.cal\.com"/g, '"https://developer.meettly.com"'],
    [/"https:\/\/goblin\.cal\.com"/g, '"https://api.meettly.com"'],
    [/"https:\/\/cal\.com\/privacy"/g, '"https://meettly.com/privacy"'],
    [/"https:\/\/cal\.com\/terms"/g, '"https://meettly.com/terms"'],
    [/"https:\/\/app\.cal\.com\/sparkles-red\.svg"/g, '"https://meettly.com/sparkles-red.svg"'],
    [/"https:\/\/app\.cal\.com\/sparkles\.svg"/g, '"https://meettly.com/sparkles.svg"'],
    [/"https:\/\/app\.cal\.com\/start-recording\.svg"/g, '"https://meettly.com/start-recording.svg"'],
    [/"https:\/\/app\.cal\.com\/stop-recording\.svg"/g, '"https://meettly.com/stop-recording.svg"']
]);
