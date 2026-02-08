// Online Java Compiler using JDoodle API
// Get FREE API credentials from https://www.jdoodle.com/compiler-api
// 
// TROUBLESHOOTING:
// 1. Make sure your API credentials are correct
// 2. Check if you've exceeded your daily API limit (free tier: 200 calls/day)
// 3. Open browser console (F12) to see detailed error messages
// 4. Test your API credentials at: https://www.jdoodle.com/compiler-api
//
// ALTERNATIVE APIs if JDoodle doesn't work:
// - Paiza.io API: https://paiza.io/docs/api
// - Judge0 API: https://judge0.com/
// - Compile Java Online: https://www.compilejava.net/

const JDOODLE_CLIENT_ID = '65b01160b660fc29baf93ad6f75ae4d7'; // Replace with your Client ID
const JDOODLE_CLIENT_SECRET = '89b072eda5717466e276c8ff27f4796a970c89c106644eb9b7d960b66cee2201'; // Replace with your Client Secret

class JavaCompiler {
    constructor() {
        this.apiUrl = 'https://api.jdoodle.com/v1/execute';
    }

    async compile(code) {
        const payload = {
            clientId: JDOODLE_CLIENT_ID,
            clientSecret: JDOODLE_CLIENT_SECRET,
            script: code,
            language: 'java',
            versionIndex: '4' // Java 17
        };

        try {
            console.log('Sending request to JDoodle API...');
            console.log('Payload:', payload);
            
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            console.log('Response status:', response.status);
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('API Error Response:', errorText);
                return {
                    output: '',
                    statusCode: response.status,
                    error: `API Error (${response.status}): ${errorText}`
                };
            }

            const result = await response.json();
            console.log('API Result:', result);
            
            // Handle JDoodle specific error responses
            if (result.error) {
                return {
                    output: result.output || '',
                    statusCode: result.statusCode || 400,
                    error: result.error
                };
            }
            
            return result;
        } catch (error) {
            console.error('Compilation error:', error);
            return {
                output: '',
                statusCode: 500,
                error: 'Network or compilation failed: ' + error.message
            };
        }
    }

    formatOutput(result) {
        console.log('Formatting output for result:', result);
        
        // Check for API errors first
        if (result.error) {
            return `[ERROR]\n${result.error}`;
        }
        
        // Check for compilation/runtime errors in output
        if (result.output) {
            const output = result.output.trim();
            
            // Check if output contains error messages
            if (output.includes('error:') || output.includes('Exception')) {
                return `[COMPILATION ERROR]\n${output}`;
            }
            
            return `[OUTPUT]\n${output}`;
        }
        
        // Success with metadata
        if (result.memory && result.cpuTime) {
            return `[SUCCESS] Execution successful!\nMemory: ${result.memory}\nCPU Time: ${result.cpuTime}s`;
        }
        
        // Default success
        if (result.statusCode === 200) {
            return '[SUCCESS] Code executed successfully (no output)!';
        }
        
        return '[WARNING] Unknown response from compiler';
    }

    isSuccessful(result) {
        // Check status code
        if (result.statusCode !== 200) {
            return false;
        }
        
        // Check for errors
        if (result.error) {
            return false;
        }
        
        // Check output for error keywords
        if (result.output) {
            const output = result.output.toLowerCase();
            if (output.includes('error:') || 
                output.includes('exception') || 
                output.includes('cannot find symbol') ||
                output.includes('illegal')) {
                return false;
            }
        }
        
        return true;
    }
}

// Alternative: Simple client-side validation (for basic syntax checking)
class SimpleJavaValidator {
    validate(code) {
        const errors = [];
        
        // Check for basic syntax
        if (!code.includes('class')) {
            errors.push('Missing class declaration');
        }
        
        if (!code.includes('public static void main')) {
            errors.push('Missing main method');
        }
        
        // Check for balanced braces
        const openBraces = (code.match(/{/g) || []).length;
        const closeBraces = (code.match(/}/g) || []).length;
        if (openBraces !== closeBraces) {
            errors.push('Unbalanced braces');
        }
        
        // Check for balanced parentheses
        const openParens = (code.match(/\(/g) || []).length;
        const closeParens = (code.match(/\)/g) || []).length;
        if (openParens !== closeParens) {
            errors.push('Unbalanced parentheses');
        }
        
        // Check for semicolons in statements
        const lines = code.split('\n');
        lines.forEach((line, index) => {
            const trimmed = line.trim();
            if (trimmed && 
                !trimmed.startsWith('//') && 
                !trimmed.startsWith('/*') &&
                !trimmed.startsWith('*') &&
                !trimmed.endsWith('{') &&
                !trimmed.endsWith('}') &&
                !trimmed.includes('class ') &&
                !trimmed.includes('public ') &&
                !trimmed.includes('private ') &&
                !trimmed.includes('protected ') &&
                trimmed.length > 0) {
                if (!trimmed.endsWith(';') && !trimmed.endsWith('{')) {
                    errors.push(`Line ${index + 1}: Missing semicolon`);
                }
            }
        });
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }
}

export { JavaCompiler, SimpleJavaValidator };
