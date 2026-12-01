export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: number;
  category: string;
  categoryColor: string;
  tags: string[];
  author: string;
  content: string; // HTML/Markdown content
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'json-formatter-guide',
    title: 'How to Format & Validate JSON Online — The Complete 2024 Guide',
    description:
      'Learn what JSON is, why formatting matters, how to fix common JSON syntax errors (trailing commas, single quotes), and how to use a free online JSON formatter without uploading your data.',
    date: '2024-09-10',
    readingTime: 6,
    category: 'Developer Tools',
    categoryColor: '#0EA5E9',
    tags: ['json', 'developer tools', 'json formatter', 'json validator', 'web development'],
    author: 'ihatetools Team',
    content: `
<h2>What Is JSON?</h2>
<p>JSON (JavaScript Object Notation) is the universal data-interchange format for APIs, config files, and web services. A properly formatted JSON payload is easier to read, debug, and maintain.</p>

<h2>Why Format Your JSON?</h2>
<p>Raw API responses and log dumps come minified — all on one line with no whitespace. Formatting adds indentation and line breaks so that nested objects and arrays are instantly readable.</p>

<h2>Common JSON Errors and How to Fix Them</h2>
<ul>
  <li><strong>Trailing comma</strong> — <code>{"key": "value",}</code> — Remove the comma before the closing brace.</li>
  <li><strong>Single quotes</strong> — <code>{'key': 'value'}</code> — JSON requires double quotes.</li>
  <li><strong>Unquoted keys</strong> — <code>{key: "value"}</code> — Wrap the key in double quotes.</li>
  <li><strong>Unclosed brackets</strong> — A missing <code>]</code> or <code>}</code> somewhere in a nested structure.</li>
</ul>

<h2>How to Use the ihatetools JSON Formatter</h2>
<ol>
  <li>Open the <a href="/tools/json-formatter">JSON Formatter tool</a>.</li>
  <li>Paste your raw JSON into the input panel.</li>
  <li>Click <strong>Format</strong> to beautify, or <strong>Auto-Fix</strong> to repair common errors.</li>
  <li>Copy the clean output or download as a <code>.json</code> file.</li>
</ol>

<h2>Is My Data Safe?</h2>
<p>Yes. All formatting runs 100% inside your browser via JavaScript. No data is sent to any server. Sensitive tokens and customer information stay on your machine.</p>
    `,
  },
  {
    slug: 'qr-code-generator-guide',
    title: 'QR Code Generator: Create Custom QR Codes for Free in Seconds',
    description:
      'Step-by-step guide to generating QR codes for URLs, WiFi networks, vCard contacts, WhatsApp, and UPI payments using a free browser-based QR code tool.',
    date: '2024-09-18',
    readingTime: 5,
    category: 'Utilities',
    categoryColor: '#6366F1',
    tags: ['qr code', 'qr code generator', 'wifi qr', 'whatsapp qr', 'upi qr', 'utilities'],
    author: 'ihatetools Team',
    content: `
<h2>What Is a QR Code?</h2>
<p>A QR (Quick Response) code is a 2D barcode that smartphones can scan to instantly open a URL, connect to WiFi, add a contact, or initiate a payment.</p>

<h2>Types of QR Codes You Can Create</h2>
<ul>
  <li><strong>URL</strong> — Point to any website or landing page.</li>
  <li><strong>WiFi</strong> — Encode SSID, password, and encryption type so guests connect in one scan.</li>
  <li><strong>vCard</strong> — Share your name, phone, email, and company as a contact.</li>
  <li><strong>WhatsApp</strong> — Open a pre-filled chat with a custom message.</li>
  <li><strong>UPI Payment</strong> — Accept payments via any UPI-enabled app.</li>
</ul>

<h2>How to Use the ihatetools QR Code Generator</h2>
<ol>
  <li>Visit the <a href="/tools/qr-code">QR Code Generator</a>.</li>
  <li>Choose your QR type (URL, WiFi, WhatsApp, etc.).</li>
  <li>Fill in the content fields.</li>
  <li>Adjust foreground and background colors, size, and error correction level.</li>
  <li>Download as PNG or SVG.</li>
</ol>

<h2>Best Practices for Custom QR Codes</h2>
<p>Always set error correction to <strong>H (30%)</strong> when placing a logo over the QR code. Use a minimum size of 2cm × 2cm for print. Test the QR code on at least two different smartphones before publishing.</p>
    `,
  },
  {
    slug: 'password-generator-best-practices',
    title: 'How to Generate Secure Passwords — Best Practices for 2024',
    description:
      'Everything you need to know about creating strong passwords: entropy, character sets, passphrase vs. random, and how to use a free cryptographic password generator.',
    date: '2024-10-02',
    readingTime: 7,
    category: 'Utilities',
    categoryColor: '#6366F1',
    tags: ['password generator', 'security', 'cybersecurity', 'password manager', 'utilities'],
    author: 'ihatetools Team',
    content: `
<h2>What Makes a Password Secure?</h2>
<p>Password strength is measured in <strong>entropy bits</strong> — the logarithmic measure of unpredictability. A 16-character random password with uppercase, lowercase, numbers, and symbols has ~100 bits of entropy, making brute-force attacks practically impossible.</p>

<h2>Random vs. Passphrase Passwords</h2>
<p><strong>Random passwords</strong> (<code>gH4#nKx9@mW2</code>) are compact and extremely high entropy. <strong>Passphrases</strong> (<code>correct-horse-battery-staple</code>) are easier to remember and still very secure if you use 4+ random words.</p>

<h2>Key Rules</h2>
<ul>
  <li>Minimum 16 characters for important accounts (banks, email, cloud).</li>
  <li>Never reuse passwords across sites.</li>
  <li>Use a password manager (Bitwarden, 1Password, KeePass) to store them.</li>
  <li>Enable 2FA wherever available.</li>
</ul>

<h2>Using the ihatetools Password Generator</h2>
<ol>
  <li>Open <a href="/tools/password-generator">Password Generator</a>.</li>
  <li>Set your preferred length (16–32 chars recommended).</li>
  <li>Toggle uppercase, lowercase, numbers, and symbols.</li>
  <li>Click <strong>Generate</strong> — passwords are created using the browser's <code>crypto.getRandomValues()</code> API.</li>
  <li>Copy and save in your password manager immediately.</li>
</ol>
    `,
  },
  {
    slug: 'base64-encode-decode-guide',
    title: 'Base64 Encoding & Decoding Explained — With Free Online Tool',
    description:
      'A developer-friendly explanation of Base64 encoding: what it is, when to use it, how to encode/decode text and images, and common use cases in APIs and email.',
    date: '2024-10-15',
    readingTime: 5,
    category: 'Developer Tools',
    categoryColor: '#0EA5E9',
    tags: ['base64', 'encoding', 'decoding', 'developer tools', 'api'],
    author: 'ihatetools Team',
    content: `
<h2>What Is Base64?</h2>
<p>Base64 is a binary-to-text encoding scheme that converts binary data (bytes) into a string of 64 ASCII characters (A-Z, a-z, 0-9, +, /). It lets you safely transmit binary data over channels designed for text.</p>

<h2>When Do Developers Use Base64?</h2>
<ul>
  <li><strong>HTTP Basic Auth</strong> — Credentials are Base64-encoded in the <code>Authorization</code> header.</li>
  <li><strong>Data URLs</strong> — Embedding images in HTML/CSS as <code>data:image/png;base64,...</code>.</li>
  <li><strong>JWT Tokens</strong> — Header and payload sections are Base64URL-encoded.</li>
  <li><strong>Email attachments</strong> — MIME standard uses Base64 for binary attachments.</li>
  <li><strong>API payloads</strong> — Binary files included in JSON bodies.</li>
</ul>

<h2>Base64 vs Base64URL</h2>
<p>Standard Base64 uses <code>+</code> and <code>/</code> which break in URLs. Base64URL replaces them with <code>-</code> and <code>_</code> respectively and omits padding <code>=</code>. JWTs use Base64URL.</p>

<h2>Using the ihatetools Base64 Tool</h2>
<ol>
  <li>Open <a href="/tools/base64-converter">Base64 Encoder / Decoder</a>.</li>
  <li>Switch between Encode and Decode mode.</li>
  <li>Paste text or upload a file.</li>
  <li>Copy the output instantly — all processing is local.</li>
</ol>
    `,
  },
  {
    slug: 'seo-meta-tags-guide',
    title: 'SEO Meta Tags Explained: Title, Description, OpenGraph & Twitter Cards',
    description:
      'A complete guide to HTML meta tags for SEO: how to write title tags, meta descriptions, Open Graph tags for social previews, and Twitter Cards — with a free generator.',
    date: '2024-10-28',
    readingTime: 8,
    category: 'SEO & Web Tools',
    categoryColor: '#EC4899',
    tags: ['seo', 'meta tags', 'open graph', 'twitter card', 'html', 'on-page seo'],
    author: 'ihatetools Team',
    content: `
<h2>Why Meta Tags Matter</h2>
<p>Meta tags are HTML elements in your page's <code>&lt;head&gt;</code> that tell search engines and social platforms what your page is about. They directly affect click-through rates in Google results and the preview cards shown when you share a link on Twitter, LinkedIn, or WhatsApp.</p>

<h2>Title Tag</h2>
<p>The <code>&lt;title&gt;</code> tag appears as the blue headline in Google search results. Best practices:</p>
<ul>
  <li>50–60 characters (Google truncates longer ones).</li>
  <li>Include your primary keyword near the start.</li>
  <li>Add your brand at the end: <code>Keyword Phrase | Brand Name</code>.</li>
</ul>

<h2>Meta Description</h2>
<p>The snippet shown below the title in search results. It does not directly affect rankings, but a compelling description increases click-through rate.</p>
<ul>
  <li>140–160 characters.</li>
  <li>Summarize the page value, include the keyword naturally.</li>
  <li>Add a subtle call to action: "Learn more", "Try free", "See examples".</li>
</ul>

<h2>Open Graph Tags</h2>
<p>Open Graph (<code>og:</code>) tags control how your page looks when shared on Facebook, LinkedIn, WhatsApp, and Slack. The essential tags are <code>og:title</code>, <code>og:description</code>, <code>og:image</code> (1200×630px recommended), and <code>og:url</code>.</p>

<h2>Twitter Cards</h2>
<p>Twitter uses its own <code>twitter:</code> meta tags alongside Open Graph. Set <code>twitter:card</code> to <code>summary_large_image</code> for a big preview image or <code>summary</code> for a small thumbnail.</p>

<h2>Generate Meta Tags for Free</h2>
<p>Use our <a href="/tools/meta-tag-generator">Meta Tag Generator</a> to fill in a simple form and get all the required HTML tags ready to copy-paste into your website.</p>
    `,
  },
  {
    slug: 'word-counter-tips',
    title: 'Word Counter & Text Analysis: Why Word Count Still Matters in 2024',
    description:
      'Discover why word count and reading time still matter for SEO, content marketing, and copywriting — and how to use a free online word counter to improve your writing.',
    date: '2024-11-05',
    readingTime: 5,
    category: 'Text & Formatting',
    categoryColor: '#10B981',
    tags: ['word counter', 'content marketing', 'seo', 'writing', 'reading time'],
    author: 'ihatetools Team',
    content: `
<h2>Does Word Count Still Affect SEO?</h2>
<p>Content length is not a direct Google ranking factor, but comprehensive content covering a topic deeply tends to earn more backlinks, lower bounce rates, and higher time-on-page — all positive SEO signals. Studies consistently show long-form content (1,500–2,500 words) tends to rank better for competitive informational queries.</p>

<h2>Reading Time and Engagement</h2>
<p>The average reader reads about 200–250 words per minute. A 1,000-word article takes ~4 minutes to read. Displaying estimated reading time increases content consumption by signaling to the reader how much time to budget.</p>

<h2>Keyword Density</h2>
<p>Keep primary keyword density between 0.5%–2%. Over-optimization (keyword stuffing) still triggers Google penalties. The ihatetools word counter shows density per keyword so you can stay in the sweet spot.</p>

<h2>Using the ihatetools Word Counter</h2>
<ol>
  <li>Open <a href="/tools/word-counter">Word & Character Counter</a>.</li>
  <li>Paste or type your text.</li>
  <li>Instantly see: words, characters (with/without spaces), sentences, paragraphs, reading time, and keyword density table.</li>
</ol>
    `,
  },
];

export function getAllPosts(): BlogPost[] {
  return BLOG_POSTS.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return getAllPosts().slice(0, limit);

  return BLOG_POSTS.filter((p) => p.slug !== currentSlug)
    .sort((a, b) => {
      const aShared = a.tags.filter((t) => current.tags.includes(t)).length;
      const bShared = b.tags.filter((t) => current.tags.includes(t)).length;
      return bShared - aShared;
    })
    .slice(0, limit);
}
