const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const gitFiles = execSync('git ls-files src').toString().split('\n').map(s => s.trim()).filter(Boolean);
const filesMap = new Map(gitFiles.map(f => [f.toLowerCase(), f]));

const jsFiles = gitFiles.filter(f => f.endsWith('.js') || f.endsWith('.jsx'));

let errors = [];

jsFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf-8');
    const importRegex = /import\s+.*?from\s+['"](\.[^'"]+)['"]/g;
    const cssImportRegex = /import\s+['"](\.[^'"]+\.css)['"]/g;
    
    let match;
    while ((match = importRegex.exec(content)) !== null) {
        checkImport(file, match[1]);
    }
    while ((match = cssImportRegex.exec(content)) !== null) {
        checkImport(file, match[1]);
    }
});

function checkImport(file, importPath) {
    const dir = path.dirname(file);
    let resolved = path.join(dir, importPath).replace(/\\/g, '/');
    
    let possiblePaths = [resolved, resolved + '.js', resolved + '.jsx'];
    if (resolved.endsWith('/')) {
        possiblePaths.push(resolved + 'index.js', resolved + 'index.jsx');
    } else if (!resolved.endsWith('.css') && !resolved.endsWith('.js') && !resolved.endsWith('.jsx')) {
        possiblePaths.push(resolved + '/index.js', resolved + '/index.jsx');
    }
    
    let foundExact = false;
    let foundIgnoreCase = null;
    
    for (let p of possiblePaths) {
        if (gitFiles.includes(p)) {
            foundExact = true;
            break;
        }
        if (filesMap.has(p.toLowerCase())) {
            foundIgnoreCase = filesMap.get(p.toLowerCase());
        }
    }
    
    if (!foundExact && foundIgnoreCase) {
        errors.push(`Case mismatch in ${file}: imports '${importPath}', but git has '${foundIgnoreCase}'`);
    } else if (!foundExact) {
        // Just verify if it physically exists in case it's not tracked
        let physicalExists = false;
        for (let p of possiblePaths) {
            if (fs.existsSync(p)) {
                physicalExists = true;
                break;
            }
        }
        if (!physicalExists) {
             errors.push(`Missing file in ${file}: imports '${importPath}'`);
        } else {
             errors.push(`Untracked but imported file in ${file}: imports '${importPath}'`);
        }
    }
}

if (errors.length > 0) {
    console.log(errors.join('\n'));
} else {
    console.log('No case mismatch or missing imports found in relative imports.');
}
