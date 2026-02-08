# Compiler API Setup Guide

## Problem: Compilation Errors with JDoodle API

If you're seeing compilation errors even with valid API credentials, here are the solutions:

---

## Solution 1: Verify Your API Credentials

1. **Test Your API:**
   - Open: `http://localhost:5000/test-compiler.html` (or your server URL)
   - Click "Test API" button
   - Open browser console (F12 → Console tab)
   - Check the detailed error messages

2. **Common Issues:**
   - ❌ Invalid Client ID or Secret
   - ❌ API rate limit exceeded (free tier: 200 calls/day)
   - ❌ CORS issues (browser blocking requests)

3. **Get New Credentials:**
   - Visit: https://www.jdoodle.com/compiler-api
   - Sign up for free account
   - Copy your Client ID and Client Secret
   - Replace them in `public/js/compiler.js`

---

## Solution 2: Use Alternative Free APIs

### Option A: Judge0 API (Recommended)

Judge0 is more reliable and has better free tier limits.

**Update `public/js/compiler.js`:**

```javascript
// Judge0 API Configuration
const JUDGE0_API_URL = 'https://judge0-ce.p.rapidapi.com/submissions';
const RAPIDAPI_KEY = 'YOUR_RAPIDAPI_KEY'; // Get from rapidapi.com

class JavaCompiler {
    constructor() {
        this.apiUrl = JUDGE0_API_URL;
    }

    async compile(code) {
        try {
            // Submit code
            const submitResponse = await fetch(`${this.apiUrl}?base64_encoded=false&wait=true`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-RapidAPI-Key': RAPIDAPI_KEY,
                    'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
                },
                body: JSON.stringify({
                    source_code: code,
                    language_id: 62, // Java (OpenJDK 13.0.1)
                    stdin: ''
                })
            });

            const result = await submitResponse.json();
            
            return {
                output: result.stdout || result.stderr || result.compile_output || '',
                statusCode: result.status.id === 3 ? 200 : 400,
                error: result.status.id !== 3 ? result.stderr || result.compile_output : null
            };
        } catch (error) {
            return {
                output: '',
                statusCode: 500,
                error: 'Compilation failed: ' + error.message
            };
        }
    }
}
```

**Get RapidAPI Key:**
1. Visit: https://rapidapi.com/judge0-official/api/judge0-ce
2. Sign up (free)
3. Subscribe to free plan
4. Copy your API key

---

### Option B: Paiza.io API

**Update `public/js/compiler.js`:**

```javascript
// Paiza.io API Configuration
const PAIZA_API_URL = 'https://api.paiza.io:443/runners/create';

class JavaCompiler {
    constructor() {
        this.apiUrl = PAIZA_API_URL;
    }

    async compile(code) {
        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    source_code: code,
                    language: 'java',
                    api_key: 'guest' // Free guest access
                })
            });

            const result = await response.json();
            
            // Get execution result
            const statusResponse = await fetch(
                `https://api.paiza.io:443/runners/get_details?id=${result.id}&api_key=guest`
            );
            const status = await statusResponse.json();
            
            return {
                output: status.stdout || status.stderr || status.build_stderr || '',
                statusCode: status.status === 'completed' ? 200 : 400,
                error: status.build_result !== 'success' ? status.build_stderr : null
            };
        } catch (error) {
            return {
                output: '',
                statusCode: 500,
                error: 'Compilation failed: ' + error.message
            };
        }
    }
}
```

---

## Solution 3: Client-Side Only (No API)

If you can't use any API, use only client-side validation:

**Update `public/js/round3.js`:**

```javascript
document.getElementById('runBtn').addEventListener('click', async () => {
    const code = document.getElementById('codeEditor').value;
    const outputElement = document.getElementById('output');
    
    outputElement.textContent = 'Validating code...';
    
    // Only use client-side validation
    const validation = validator.validate(code);
    
    if (!validation.isValid) {
        outputElement.textContent = '❌ Validation Errors:\n' + validation.errors.join('\n');
        outputElement.style.color = '#ef4444';
        compilationSuccessful = false;
    } else {
        outputElement.textContent = '✅ Code validation passed!\n\nNote: This is client-side validation only.\nYour code appears syntactically correct.';
        outputElement.style.color = '#10b981';
        compilationSuccessful = true;
    }
});
```

---

## Solution 4: Check API Limits

**JDoodle Free Tier Limits:**
- 200 API calls per day
- Rate limit: 1 call per second

**Check if you exceeded limits:**
```javascript
// Add this to see API response
console.log('API Response:', result);
```

If you see "Daily limit reached" or similar, you need to:
1. Wait until tomorrow
2. Upgrade to paid plan
3. Use alternative API

---

## Testing Steps

1. **Open test page:**
   ```
   http://localhost:5000/test-compiler.html
   ```

2. **Check browser console (F12)**

3. **Look for these messages:**
   - ✅ "API TEST PASSED!" = Working correctly
   - ❌ "401 Unauthorized" = Wrong credentials
   - ❌ "429 Too Many Requests" = Rate limit exceeded
   - ❌ "CORS error" = Browser blocking request

---

## Quick Fix: Use Judge0 (Recommended)

Judge0 is the most reliable option. Here's the complete updated compiler.js:

See the file: `public/js/compiler-judge0.js` (I'll create this for you)

---

## Need Help?

1. Run the test page: `test-compiler.html`
2. Check browser console for errors
3. Share the console output to get specific help
