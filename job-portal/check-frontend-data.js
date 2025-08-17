// Script to check what data the frontend might have in localStorage
const fs = require('fs');
const path = require('path');

console.log('🔍 Checking frontend data sources...\n');

// Check if there are any sample data files
const frontendPath = path.join(__dirname, '..', 'Jobv3', 'src', 'data');
console.log('Frontend data path:', frontendPath);

try {
    if (fs.existsSync(frontendPath)) {
        const files = fs.readdirSync(frontendPath);
        console.log('Data files found:', files);
        
        files.forEach(file => {
            if (file.endsWith('.json')) {
                const filePath = path.join(frontendPath, file);
                const content = fs.readFileSync(filePath, 'utf8');
                const data = JSON.parse(content);
                console.log(`\n📁 ${file}:`, data.length || 'N/A', 'items');
                
                if (file === 'jobs.json' && Array.isArray(data)) {
                    console.log('Sample job from file:', data[0] ? {
                        id: data[0].id,
                        title: data[0].title,
                        company: data[0].company
                    } : 'No jobs');
                }
            }
        });
    } else {
        console.log('❌ Frontend data directory not found');
    }
} catch (error) {
    console.log('❌ Error reading frontend data:', error.message);
}

// Check if there are any other data sources
console.log('\n🔍 Checking for other data sources...');

// Look for sample jobs in the frontend components
const frontendSrcPath = path.join(__dirname, '..', 'Jobv3', 'src');
if (fs.existsSync(frontendSrcPath)) {
    console.log('Frontend src path exists');
    
    // Check for sample jobs in components
    const componentsPath = path.join(frontendSrcPath, 'components', 'job');
    if (fs.existsSync(componentsPath)) {
        console.log('Job components found');
    }
    
    // Check for pages that might have sample data
    const pagesPath = path.join(frontendSrcPath, 'pages');
    if (fs.existsSync(pagesPath)) {
        console.log('Pages found');
    }
}

console.log('\n🏁 Frontend data check completed!');
