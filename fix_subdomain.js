const fs = require('fs');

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

replaceInFile('.env.example', [
    [/https:\/\/meettly\.com/g, 'https://meettly.inventomo.com']
]);

replaceInFile('packages/lib/constants.ts', [
    [/https:\/\/meettly\.com/g, 'https://meettly.inventomo.com']
]);
