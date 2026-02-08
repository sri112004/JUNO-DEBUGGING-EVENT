// Judge0 API - More reliable alternative to JDoodle
// Get FREE API key from: https://rapidapi.com/judge0-official/api/judge0-ce
// Free tier: 50 requests/day

const RAPIDAPI_KEY = '2918313910msh6503e6191e939dfp1dfbd7jsn733eb51015c7'; // Replace with your RapidAPI key
const JUDGE0_API_URL = 'https://judge0-ce.p.rapidapi.com/submissions';

class JavaCompiler {
    constructor() {
        this.apiUrl = JUDGE0_API_URL;
    }

    async compile(code) {
        try {
            console.log('Submitting code to Judge0 API...');
            
            // Submit code for compilation
            const submitResponse = await fetch(`${this.apiUrl}?base64_encoded=false&wait=true&fields=*`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-RapidAPI-Key': RAPIDAPI_KEY,
                    'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
                },
                body: JSON.stringify({
                    source_code: code,
                    language_id: 62, // Java (OpenJDK 13.0.1)
                    stdin: '',
                    cpu_time_limit: 2,
                    memory_limit: 128000
                })
            });

            if (!submitResponse.ok) {
                const errorText = await submitResponse.text();
                console.error('Judge0 API Error:', errorText);
                return {
                    output: '',
                    statusCode: submitResponse.status,
                    error: `API Error (${submitResponse.status}): ${errorText}`
                };
            }

            const result = await submitResponse.json();
            console.log('Judge0 Result:', result);

            // Status codes:
            // 1-2: In Queue/Processing
            // 3: Accepted (Success)
            // 4: Wrong Answer
            // 5: Time Limit Exceeded
            // 6: Compilation Error
            // 7-14: Various runtime errors

            const isSuccess = result.status.id === 3;
            
            return {
                output: result.stdout || result.stderr || result.compile_output || '',
                statusCode: isSuccess ? 200 : 400,
                error: !isSuccess ? (result.stderr || result.compile_output || result.status.description) : null,
                memory: result.memory,
                cpuTime: result.time,
                status: result.status.description
            };

        } catch (error) {
            console.error('Judge0 compilation error:', error);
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
        
        // Check for output
        if (result.output) {
            const output = result.output.trim();
            
            // Check if output contains error messages
            if (output.includes('error:') || output.includes('Exception')) {
                return `[COMPILATION ERROR]\n${output}`;
            }
            
            let formatted = `[OUTPUT]\n${output}`;
            
            // Add execution stats if available
            if (result.memory && result.cpuTime) {
                formatted += `\n\n[STATS]\nMemory: ${result.memory} KB\nCPU Time: ${result.cpuTime}s`;
            }
            
            return formatted;
        }
        
        // Success with no output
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

// Simple client-side validation (same as before)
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
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }
}

export { JavaCompiler, SimpleJavaValidator };
