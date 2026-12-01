import { ToolEducationalContent } from '@/types/tool-content';

export const JSON_FORMATTER_CONTENT: ToolEducationalContent = {
  toolSlug: 'json-formatter',
  toolName: 'JSON Formatter & Validator',
  category: 'Developer Tools',
  editorial: {
    status: 'published',
    lastUpdated: '2026-10-30',
    version: '1.2.0',
    author: {
      name: 'ihatetools Developer Tooling & API Architecture Group',
      role: 'Full-Stack Software Engineering',
    },
    reviewedBy: {
      name: 'Web Standards Working Group',
      credentials: 'RFC 8259 Compliance Lead',
    },
    readingTimeMinutes: 6,
  },
  intro: {
    tagline: 'Format, validate, beautify, and auto-repair JSON payloads 100% in your browser',
    shortDescription:
      'Format, beautify, validate, minify, and inspect JSON with syntax error pointers and interactive tree exploration. Fix trailing commas, quotes, and invalid syntax in real time with zero server logging.',
    problemSolved:
      'Unformatted or malformed JSON payloads from REST/GraphQL APIs and server logs are difficult to read, debug, and validate. This tool provides instant syntax verification, automatic repairs, and deep object analysis locally in your browser.',
    targetAudience: [
      'Frontend and backend software engineers debugging API integrations',
      'QA engineers and testers verifying payload schema responses',
      'Data analysts parsing exported database records and config files',
    ],
    keyHighlights: [
      'Configurable indentation: 2 spaces, 4 spaces, or compact tabs',
      'Smart Auto-Fix engine for trailing commas, unquoted keys, and single quotes',
      'Hierarchical collapsible tree view with real-time keyword search',
      'Instant metrics: size, lines, characters, total keys, and maximum depth',
    ],
  },
  definition: {
    heading: 'What Is JSON (JavaScript Object Notation)?',
    overview: [
      'JSON (JavaScript Object Notation) is a lightweight, text-based, language-independent data interchange format formalized by Douglas Crockford in the early 2000s and standardized under RFC 8259 and ECMA-404.',
      'It is constructed on two universal data structures: a collection of name/value pairs (referred to as an object, record, struct, or dictionary across programming languages) and an ordered list of values (known as an array, vector, or sequence).',
      'Because JSON is strictly text, it is effortlessly transmitted over HTTP connections and natively parsed by virtually every modern programming language, making it the undisputed standard for web APIs, cloud services, and configuration files.',
    ],
    keyTerminology: [
      {
        term: 'JSON Object',
        definition:
          'An unordered set of name/value pairs enclosed in curly braces { }. Each name is a string followed by a colon, and pairs are separated by commas.',
      },
      {
        term: 'JSON Array',
        definition:
          'An ordered collection of values enclosed in square brackets [ ]. Values are separated by commas and can include mixed primitive types or nested objects.',
      },
      {
        term: 'Minification',
        definition:
          'The process of removing all non-essential whitespace, line breaks, and indentation from a JSON string to minimize payload transfer size over networks.',
      },
      {
        term: 'Beautification / Prettification',
        definition:
          'Formatting a minified or compressed JSON string with consistent indentation, spacing, and line breaks to maximize human readability.',
      },
      {
        term: 'RFC 8259',
        definition:
          'The official Internet Engineering Task Force (IETF) specification governing the syntax and grammar of valid JSON interchange formats.',
      },
    ],
    realWorldApplications: [
      'Payload format for modern REST, GraphQL, and WebSocket API communication',
      'Application configuration files (package.json, tsconfig.json, settings.json)',
      'Document database record storage in systems like MongoDB, CouchDB, and PostgreSQL JSONB',
      'Event logging and metric pipelines in serverless and distributed architectures',
    ],
    historicalContext:
      'Introduced in April 2001 by Douglas Crockford, JSON provided a simpler, cleaner alternative to verbose XML payloads. It was officially standardized in RFC 4627 (2006) and later refined in RFC 8259 (2017).',
  },
  howToUse: {
    heading: 'How to Format and Validate JSON Online',
    summary:
      'Follow these simple steps to format, validate, or repair your JSON payloads with complete privacy:',
    inputRequirements: [
      'Raw text string, copied API response, or uploaded .json file',
      'Standard UTF-8 character encoding',
      'Unlimited payload sizes supported client-side',
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Input Your Raw JSON',
        instruction:
          'Paste your JSON directly into the editor, click "Upload JSON" to import a local file, or click any pre-built sample button.',
        fieldDetails: 'Supports raw text, unformatted minified strings, or slightly broken JSON syntax.',
      },
      {
        stepNumber: 2,
        title: 'Validate and Format',
        instruction:
          'Click the "Format" button to indent with your chosen spacing (2 spaces, 4 spaces, or tabs). If syntax errors exist, line indicators point to the exact issue.',
        proTip: 'If your JSON contains errors like trailing commas or single quotes, click "Auto-Fix" to repair them.',
      },
      {
        stepNumber: 3,
        title: 'Explore the Interactive Tree View',
        instruction:
          'Switch to the "Tree View" tab to collapse nested parent nodes, search for specific object keys, and view type badges for every entry.',
      },
      {
        stepNumber: 4,
        title: 'Copy or Download Output',
        instruction:
          'Click "Copy" to transfer formatted JSON to your clipboard, or click "Download" to export a clean .json file.',
      },
    ],
    interpretingResults:
      'Green validation badges indicate valid RFC 8259 JSON ready for production APIs. Red alerts display the exact character and line where syntax failed, allowing instant diagnosis.',
  },
  formulaAndMethod: {
    heading: 'JSON Grammar & Validation Methodology',
    formulaExplanation:
      'JSON grammar follows strict recursive descent syntax rules defined in RFC 8259. A valid JSON document consists of either a single JSON value, object, or array.',
    derivationOrLogic: [
      'Values must strictly be: a string (enclosed in double quotes), a number (integer or floating point), an object, an array, boolean (true or false), or null.',
      'Strings must use double quotation marks ("..."). Single quotes (\'...\') and unquoted keys violate the specification.',
      'Control characters within strings must be properly escaped using backslashes: \\", \\\\, \\/, \\b, \\f, \\n, \\r, \\t, or \\uXXXX hex sequences.',
      'Numbers cannot have leading zeros (e.g. 05 is invalid; use 5). Fractions must include digits before the decimal point (e.g. .5 is invalid; use 0.5).',
    ],
    rulesOfOperation: [
      'Trailing commas are forbidden: {"a": 1, "b": 2,} is invalid.',
      'Comments (// or /* */) are not supported in standard RFC 8259 JSON.',
      'Keys in objects must always be string literals wrapped in double quotes.',
      'NaN and Infinity are not valid JSON numeric values.',
    ],
  },
  workedExamples: [
    {
      id: 'example-api-payload',
      title: 'Example: Formatting a Minified API Response',
      scenario: 'Converting a compact single-line server payload into human-readable formatted JSON.',
      inputs: {
        'Raw Input': '{"status":"ok","code":200,"data":{"user":"Alex","active":true,"tags":["dev","admin"]}}',
      },
      steps: [
        {
          stepNumber: 1,
          description: 'Lexical analysis & token verification',
          mathOrCode: 'Tokenize: { → "status" → : → "ok" → , → "code" → : → 200 ...',
          subResult: 'All tokens verified valid',
        },
        {
          stepNumber: 2,
          description: 'Apply 2-space hierarchical indentation',
          mathOrCode:
            '{\n  "status": "ok",\n  "code": 200,\n  "data": {\n    "user": "Alex",\n    "active": true,\n    "tags": [\n      "dev",\n      "admin"\n    ]\n  }\n}',
          subResult: '11 formatted lines',
        },
      ],
      finalResult: 'Valid RFC 8259 JSON formatted with 2 spaces',
      insight: 'Indentation makes deeply nested relationships immediately readable without altering data integrity.',
    },
  ],
  propertiesAndTips: {
    heading: 'Common Syntax Errors, Best Practices & Security',
    commonMistakes: [
      {
        mistake: 'Trailing commas after the last item',
        correction: 'Remove the final comma before closing braces } or brackets ].',
        explanation: 'JavaScript arrays and objects tolerate trailing commas, but JSON specification strictly bans them.',
      },
      {
        mistake: 'Using single quotes for strings or object keys',
        correction: 'Wrap all keys and string values in double quotation marks ("key": "value").',
        explanation: 'Single quotes produce a fatal JSON.parse() syntax exception in every standard parser.',
      },
      {
        mistake: 'Including comments inside JSON configuration',
        correction: 'Store metadata in dedicated "_comment" keys or switch to JSON5/YAML if comments are required.',
        explanation: 'Standard JSON parsers reject both single-line // and multi-line /* */ comments.',
      },
    ],
    accuracyTips: [
      'Always test JSON validation client-side before sending payloads to production microservices.',
      'Use Minify mode before saving files to cloud storage buckets to save up to 40% in storage and bandwidth costs.',
      'Inspect object depth metrics: deeply nested objects (>10 levels) often indicate fragile database design.',
    ],
    limitationsAndEdgeCases: [
      '64-bit BigInt: Numbers larger than 2^53 - 1 may lose precision in standard JavaScript number representations. Use string representation for large 64-bit integer IDs.',
      'Date objects: JSON has no native Date type; format dates using ISO 8601 strings (e.g., "2026-10-30T20:00:00Z").',
    ],
  },
  faqs: [
    {
      question: 'Is my JSON uploaded to any server or recorded in logs?',
      answer:
        'No. All validation, formatting, minification, and tree-generation execute 100% locally in your browser using the client’s V8 JavaScript runtime. Your sensitive tokens, API keys, and personal customer data never leave your computer.',
      tag: 'Security & Privacy',
    },
    {
      question: 'What does the Auto-Fix Common Errors feature repair?',
      answer:
        'The auto-repair engine intelligently corrects trailing commas, single quotes, unquoted dictionary keys, escaped characters, and JavaScript comments to convert broken input into valid RFC 8259 JSON.',
      tag: 'Features',
    },
    {
      question: 'What is the maximum file size this tool can format?',
      answer:
        'Because processing runs entirely in your browser memory, this tool comfortably handles JSON payloads up to 50MB to 100MB depending on your device’s available RAM.',
      tag: 'Performance',
    },
    {
      question: 'What is the difference between JSON and JavaScript objects?',
      answer:
        'JSON is a strict textual serialization format with double-quoted keys and no support for functions, undefined, or comments. A JavaScript object is an in-memory runtime data structure that can contain methods, symbols, and varied quote formats.',
      tag: 'Standards',
    },
  ],
  relatedTools: [
    {
      slug: 'jwt-debugger',
      name: 'JWT Debugger & Decoder',
      category: 'Developer Tools',
      relationship: 'Decode and inspect JSON Web Token header and payload claims securely.',
      href: '/tools/jwt-debugger',
      iconName: 'KeyRound',
    },
    {
      slug: 'base64-converter',
      name: 'Base64 Encoder & Decoder',
      category: 'Developer Tools',
      relationship: 'Encode raw JSON payloads to base64 strings or decode base64 API parameters.',
      href: '/tools/base64-converter',
      iconName: 'Binary',
    },
    {
      slug: 'sql-formatter',
      name: 'SQL Formatter & Beautifier',
      category: 'Developer Tools',
      relationship: 'Format and beautify database queries alongside your API payloads.',
      href: '/tools/sql-formatter',
      iconName: 'Database',
    },
  ],
  references: [
    {
      title: 'RFC 8259: The JavaScript Object Notation (JSON) Data Interchange Format',
      authorOrSource: 'Internet Engineering Task Force (IETF)',
      url: 'https://datatracker.ietf.org/doc/html/rfc8259',
      publishedYear: '2017',
    },
    {
      title: 'ECMA-404: The JSON Data Interchange Syntax',
      authorOrSource: 'Ecma International Standard',
      url: 'https://www.ecma-international.org/publications-and-standards/standards/ecma-404/',
      publishedYear: '2017',
    },
  ],
};

