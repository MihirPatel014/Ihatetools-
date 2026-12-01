import { ToolEducationalContent } from '@/types/tool-content';

export const LCM_CALCULATOR_CONTENT: ToolEducationalContent = {
  toolSlug: 'lcm-calculator',
  toolName: 'LCM Calculator (Least Common Multiple)',
  category: 'Math Calculators',
  editorial: {
    status: 'published',
    lastUpdated: '2026-10-30',
    version: '1.0.0',
    author: {
      name: 'ihatetools Editorial & Mathematical Research Team',
      role: 'Mathematical Computing & Applied Algorithms',
    },
    reviewedBy: {
      name: 'Mathematics Academic Review',
      credentials: 'M.Sc. Pure & Applied Mathematics',
    },
    readingTimeMinutes: 7,
  },
  intro: {
    tagline: 'Instant Least Common Multiple computation with 4 step-by-step methods',
    shortDescription:
      'Compute the Least Common Multiple (LCM) of two or more positive integers instantly. See full step-by-step solutions using Prime Factorization, the Division/Ladder Method, Listing Multiples, and the Euclidean GCD Formula.',
    problemSolved:
      'Manually determining the lowest common multiple for fractions, scheduling cycles, and polynomial operations is error-prone and time-consuming. This calculator produces verified results alongside complete, pedagogically rigorous mathematical proofs.',
    targetAudience: [
      'Students and educators mastering fractions, ratios, and number theory',
      'Engineers and computer scientists analyzing periodic schedules and clock cycles',
      'Data analysts working with discrete synchronization and repeating events',
    ],
    keyHighlights: [
      'Supports 2 to 10 comma-separated integers simultaneously',
      'Shows complete side-by-side work across 4 distinct mathematical techniques',
      'Automatically calculates Prime Factorization trees and Greatest Common Divisors (GCD)',
      '100% browser-based with zero latency and full mobile responsive design',
    ],
  },
  definition: {
    heading: 'What Is the Least Common Multiple (LCM)?',
    overview: [
      'In arithmetic and number theory, the Least Common Multiple (LCM)—also referred to as the Lowest Common Multiple or Smallest Common Multiple—of two or more non-zero integers is the smallest positive integer that is divisible by each of the given numbers without leaving a remainder.',
      'For example, consider the numbers 4 and 6. The multiples of 4 are 4, 8, 12, 16, 20, 24, 28... and the multiples of 6 are 6, 12, 18, 24, 30... The common multiples shared by both numbers are 12, 24, 36, etc. Among these shared multiples, the smallest is 12. Therefore, LCM(4, 6) = 12.',
      'When working with fractions, the LCM of the denominators is universally known as the Least Common Denominator (LCD). Finding the LCD is an essential mathematical step required to add, subtract, or compare fractions with unlike denominators.',
    ],
    keyTerminology: [
      {
        term: 'Multiple',
        definition:
          'The product of an integer multiplied by any natural counting number (1, 2, 3, 4...). For example, the multiples of 5 are 5, 10, 15, 20, 25, etc.',
      },
      {
        term: 'Common Multiple',
        definition:
          'A number that is a shared multiple of two or more distinct integers. For 3 and 4, numbers like 12, 24, and 36 are common multiples.',
      },
      {
        term: 'Least Common Denominator (LCD)',
        definition:
          'The lowest common multiple of the denominators of two or more rational fractions, used to find a shared base for addition and subtraction.',
      },
      {
        term: 'Prime Factorization',
        definition:
          'The decomposition of a composite number into the unique set of prime numbers that multiply together to produce the original number (e.g., 24 = 2³ × 3).',
      },
      {
        term: 'Greatest Common Divisor (GCD / GCF)',
        definition:
          'The largest positive integer that divides each of the numbers evenly without a remainder. GCD and LCM share an exact algebraic relationship.',
      },
    ],
    realWorldApplications: [
      'Adding and subtracting fractions with unlike denominators in algebra and chemistry',
      'Determining repeat cycles for gear meshing and planetary gear train alignments in mechanical design',
      'Calculating overlapping event intervals in computer task scheduling (cron jobs, CPU thread sync)',
      'Solving traffic light sequencing and transit timetable convergence problems',
    ],
    historicalContext:
      'The foundational connection between prime factorization, greatest common divisors, and least common multiples was first formalized in Euclid’s Elements (Book VII, Proposition 34) around 300 BCE, providing the algorithmic backbone for modern discrete mathematics.',
  },
  howToUse: {
    heading: 'How to Use the LCM Calculator',
    summary:
      'Follow these straightforward instructions to calculate the LCM and view detailed derivation steps for your numbers:',
    inputRequirements: [
      'Enter two or more positive whole integers (e.g., 12, 18, 30)',
      'Separate values using commas, spaces, or tabs',
      'Input values must be greater than zero (1 to 1,000,000,000)',
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Input Your Numbers',
        instruction:
          'Type or paste your numbers into the input field. You can supply between 2 and 10 positive integers separated by commas (for example: 8, 12, 20).',
        fieldDetails: 'Accepts integers up to 10 digits in length with automatic whitespace cleaning.',
        proTip: 'Click any of the preset demonstration buttons for instant examples.',
      },
      {
        stepNumber: 2,
        title: 'Select Calculation Method (Optional)',
        instruction:
          'Choose your preferred visual proof methodology: Prime Factorization (recommended for large numbers), Division/Ladder Method, Listing Multiples, or Euclidean GCD.',
        proTip: 'The calculator defaults to displaying all four methods simultaneously for comparison.',
      },
      {
        stepNumber: 3,
        title: 'Review the Step-by-Step Breakdown',
        instruction:
          'Observe the primary highlighted LCM result alongside prime factor trees, multiplication series, and intermediate division stages.',
      },
      {
        stepNumber: 4,
        title: 'Copy or Share the Solution',
        instruction:
          'Click the Copy button to export the final answer and step-by-step mathematical proof directly to your clipboard for homework, lectures, or documentation.',
      },
    ],
    interpretingResults:
      'The calculated LCM represents the lowest number into which every original input number divides with an exact remainder of zero. Check the prime factors column to see the highest exponent of each unique prime that produced the final product.',
  },
  formulaAndMethod: {
    heading: 'LCM Formulas and Mathematical Methods',
    formulaDisplay: '\\text{LCM}(a, b) = \\frac{|a \\times b|}{\\text{GCD}(a, b)}',
    formulaExplanation:
      'For two positive integers a and b, the product of their greatest common divisor and least common multiple is strictly equal to the absolute product of the numbers themselves: a × b = GCD(a, b) × LCM(a, b). Rearranging this identity gives the standard formula.',
    variables: [
      {
        symbol: 'a, b',
        name: 'Input Integers',
        description: 'The two positive non-zero integers being evaluated.',
      },
      {
        symbol: 'LCM(a, b)',
        name: 'Least Common Multiple',
        description: 'The smallest positive integer divisible by both a and b.',
      },
      {
        symbol: 'GCD(a, b)',
        name: 'Greatest Common Divisor',
        description: 'The largest integer that evenly divides both a and b without remainder.',
      },
    ],
    derivationOrLogic: [
      'Every natural number can be uniquely expressed as a product of prime powers according to the Fundamental Theorem of Arithmetic.',
      'If a = p₁^α₁ × p₂^α₂ ... and b = p₁^β₁ × p₂^β₂ ..., then GCD(a, b) selects min(α_i, β_i) for each prime power.',
      'Correspondingly, LCM(a, b) selects max(α_i, β_i) for each prime power.',
      'Because min(α_i, β_i) + max(α_i, β_i) = α_i + β_i for all real exponents, the identity GCD(a, b) × LCM(a, b) = a × b holds identically.',
    ],
    rulesOfOperation: [
      'LCM(a, b) is always greater than or equal to the largest input: LCM(a, b) ≥ max(a, b).',
      'If a and b are coprime (meaning GCD(a, b) = 1), then LCM(a, b) is simply their product: a × b.',
      'For three or more numbers: LCM(a, b, c) = LCM(LCM(a, b), c). The operation is associative and commutative.',
      'LCM(a, a) = a, and LCM(a, 1) = a for any positive integer a.',
    ],
  },
  methodologies: [
    {
      id: 'prime-factorization',
      name: 'Prime Factorization Method',
      tagline: 'The most powerful, systematic technique for numbers of any size',
      difficulty: 'Intermediate',
      explanation:
        'Decompose each number into its prime factors written in exponential form. Identify all unique prime factors present, take the highest power of each prime, and multiply them together.',
      stepList: [
        'Find the prime factors of each number (e.g., 12 = 2² × 3; 18 = 2 × 3²).',
        'List all distinct prime factors that appear in any of the factorizations (here: 2 and 3).',
        'For each prime, select the greatest exponent: max power of 2 is 2² (4); max power of 3 is 3² (9).',
        'Multiply these highest powers together: 2² × 3² = 4 × 9 = 36.',
      ],
      whenToUse: 'Best for standard math coursework, algebra, and numbers with known prime components.',
      exampleSnapshot: 'LCM(12, 18) = 2² × 3² = 36',
    },
    {
      id: 'ladder-division',
      name: 'Division / Ladder Method',
      tagline: 'Visual table method ideal for multiple numbers simultaneously',
      difficulty: 'Beginner',
      explanation:
        'Place the numbers in a horizontal row. Divide all numbers by common prime divisors. If a number cannot be divided evenly, bring it straight down unchanged. Repeat until no two numbers share a prime divisor.',
      stepList: [
        'Write the numbers in a horizontal line inside an L-shaped division bracket.',
        'Divide by the smallest prime number (2, 3, 5...) that divides at least two of the values.',
        'Write quotients underneath; bring down any numbers not evenly divisible.',
        'Repeat until all remaining quotient numbers are mutually pairwise coprime.',
        'Multiply all left-side prime divisors and bottom quotients to obtain the LCM.',
      ],
      whenToUse: 'Excellent for computing LCM of 3, 4, or 5 numbers in a single visual layout.',
      exampleSnapshot: 'Divisors: 2 × 3 × remaining quotients = LCM',
    },
    {
      id: 'euclidean-gcd',
      name: 'Euclidean GCD Formula Method',
      tagline: 'The fastest algorithmic method utilized by computer software',
      difficulty: 'Advanced',
      explanation:
        'Use the Euclidean Algorithm to quickly find the GCD of the two numbers via repeated modulo division, then evaluate the formula LCM = (a × b) / GCD(a, b).',
      stepList: [
        'Compute GCD(a, b) using Euclid’s division algorithm: GCD(a, b) = GCD(b, a mod b).',
        'Multiply the input numbers: product = a × b.',
        'Divide the product by the GCD to produce the exact LCM.',
        'For three numbers, recursively compute LCM(LCM(a, b), c).',
      ],
      whenToUse: 'Preferred in computer programming and when handling very large integers.',
      exampleSnapshot: 'LCM(48, 180): GCD is 12 → (48 × 180) / 12 = 720',
    },
    {
      id: 'listing-multiples',
      name: 'Listing Multiples Method',
      tagline: 'Intuitive manual counting method for small numbers',
      difficulty: 'Beginner',
      explanation:
        'Write out the consecutive multiples of each number in ascending order until you find the first value that appears on every list.',
      stepList: [
        'Write the multiples of the first number: a, 2a, 3a, 4a...',
        'Write the multiples of the second number: b, 2b, 3b, 4b...',
        'Scan both lists from smallest to largest to find the earliest shared entry.',
        'The first identical value found is the Least Common Multiple.',
      ],
      whenToUse: 'Ideal for elementary teaching, mental arithmetic, and small integers under 20.',
      exampleSnapshot: 'Multiples of 6: 6, 12, 18, 24 | Multiples of 8: 8, 16, 24 → LCM is 24',
    },
  ],
  workedExamples: [
    {
      id: 'example-two-numbers',
      title: 'Example 1: Find the LCM of 24 and 36',
      scenario: 'Calculating the LCM of two standard two-digit composite numbers.',
      inputs: { 'Number A': 24, 'Number B': 36 },
      steps: [
        {
          stepNumber: 1,
          description: 'Express both integers as products of prime factors',
          mathOrCode: '24 = 2^3 \\times 3^1 \\quad | \\quad 36 = 2^2 \\times 3^2',
          subResult: 'Prime factors involved: 2 and 3',
        },
        {
          stepNumber: 2,
          description: 'Take the highest power for each prime factor',
          mathOrCode: '\\max(2^3, 2^2) = 2^3 = 8 \\quad | \\quad \\max(3^1, 3^2) = 3^2 = 9',
          subResult: 'Selected powers: 8 and 9',
        },
        {
          stepNumber: 3,
          description: 'Multiply the selected powers together',
          mathOrCode: '\\text{LCM}(24, 36) = 2^3 \\times 3^2 = 8 \\times 9 = 72',
          subResult: '72',
        },
        {
          stepNumber: 4,
          description: 'Cross-check using the GCD formula',
          mathOrCode: '\\text{GCD}(24, 36) = 12 \\implies \\frac{24 \\times 36}{12} = \\frac{864}{12} = 72',
          subResult: 'Confirmed exact match',
        },
      ],
      finalResult: 'LCM(24, 36) = 72',
      insight:
        'Notice that 72 is divisible by both 24 (72 ÷ 24 = 3) and 36 (72 ÷ 36 = 2) with no remainder, and no positive number smaller than 72 has this property.',
    },
    {
      id: 'example-three-numbers',
      title: 'Example 2: Find the LCM of 8, 12, and 15 (Three Numbers)',
      scenario: 'Finding the common denominator for three fractions: 1/8, 1/12, and 1/15.',
      inputs: { 'Number A': 8, 'Number B': 12, 'Number C': 15 },
      steps: [
        {
          stepNumber: 1,
          description: 'Prime factorize all three numbers',
          mathOrCode: '8 = 2^3 \\quad | \\quad 12 = 2^2 \\times 3^1 \\quad | \\quad 15 = 3^1 \\times 5^1',
          subResult: 'Distinct primes: 2, 3, 5',
        },
        {
          stepNumber: 2,
          description: 'Select maximum power for each prime base',
          mathOrCode: '2 \\to 2^3 (8), \\quad 3 \\to 3^1 (3), \\quad 5 \\to 5^1 (5)',
          subResult: 'Powers: 8, 3, 5',
        },
        {
          stepNumber: 3,
          description: 'Calculate the total product',
          mathOrCode: '\\text{LCM}(8, 12, 15) = 2^3 \\times 3 \\times 5 = 8 \\times 15 = 120',
          subResult: '120',
        },
      ],
      finalResult: 'LCM(8, 12, 15) = 120',
      insight:
        'When adding fractions with denominators 8, 12, and 15, the Least Common Denominator (LCD) to use is 120.',
    },
  ],
  propertiesAndTips: {
    heading: 'Mathematical Properties, Common Mistakes & Tips',
    properties: [
      {
        name: 'Commutative Property',
        description: 'The order of input numbers does not affect the outcome.',
        mathNotation: 'LCM(a, b) = LCM(b, a)',
      },
      {
        name: 'Associative Property',
        description: 'You can group numbers in any sequence when finding the LCM of three or more values.',
        mathNotation: 'LCM(a, b, c) = LCM(LCM(a, b), c) = LCM(a, LCM(b, c))',
      },
      {
        name: 'Distributive Property with GCD',
        description: 'LCM distributes over GCD in modular lattice theory.',
        mathNotation: 'LCM(a, GCD(b, c)) = GCD(LCM(a, b), LCM(a, c))',
      },
      {
        name: 'Coprime Numbers Theorem',
        description: 'If two numbers have no common factors other than 1, their LCM is simply their product.',
        mathNotation: 'GCD(a, b) = 1 \\implies LCM(a, b) = a \\times b',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Multiplying all numbers together and calling that the LCM',
        correction: 'Multiplying numbers yields a common multiple, but not necessarily the LEAST common multiple.',
        explanation:
          'For 6 and 8: 6 × 8 = 48 (a valid common multiple), but LCM(6, 8) is actually 24. Multiplying ignores shared factors and leads to unnecessarily large numbers in fractions.',
      },
      {
        mistake: 'Selecting the lowest exponent instead of the highest in prime factorization',
        correction: 'Always select the HIGHEST power of each prime for LCM; lowest power is used for GCD.',
        explanation:
          'Between 2³ and 2², LCM requires 2³ (8). Using 2² (4) would fail to divide the original number containing 2³.',
      },
      {
        mistake: 'Attempting to calculate LCM with zero or negative numbers directly',
        correction: 'LCM is conventionally defined only for strictly positive non-zero natural numbers.',
        explanation:
          'Since zero multiplied by anything is zero, including 0 leads to trivial or undefined multiples. For negative numbers, take their absolute values: LCM(-a, b) = LCM(a, b).',
      },
    ],
    accuracyTips: [
      'Always simplify fractions using the LCD (Least Common Denominator) rather than any common multiple to prevent difficult arithmetic.',
      'For two numbers where one is a direct divisor of the other, the larger number is always the LCM. Example: LCM(7, 21) = 21.',
      'Check your result: your final LCM must be divisible by every input number without any decimal or remainder.',
    ],
    limitationsAndEdgeCases: [
      'Single number input: The LCM of a single number a is simply a itself.',
      'Identical inputs: LCM(a, a, a) = a.',
      'Large prime numbers: When calculating LCM for primes greater than 10^7, computational time scales with Euclidean modular divisions.',
    ],
  },
  faqs: [
    {
      question: 'What is the difference between LCM and GCD (GCF)?',
      answer:
        'LCM is the SMALLEST number that is a MULTIPLE of your numbers (it is greater than or equal to the inputs). GCD (Greatest Common Divisor) is the LARGEST number that DIVIDES INTO your numbers (it is less than or equal to the inputs). For example, with 12 and 18: GCD is 6, while LCM is 36.',
      tag: 'Core Concept',
    },
    {
      question: 'How do you find the LCM of fractions?',
      answer:
        'To find the LCM of two or more fractions in simplest form, use the formula: LCM of fractions = (LCM of all Numerators) / (GCD of all Denominators). For example, for 2/3 and 4/9: LCM(2, 4) = 4, GCD(3, 9) = 3, so LCM is 4/3.',
      tag: 'Fractions',
    },
    {
      question: 'Can the LCM be equal to one of the original numbers?',
      answer:
        'Yes. If the larger number is a multiple of the smaller number, the LCM is exactly equal to the larger number. For example, in the pair (6, 18), 18 is a multiple of 6, so LCM(6, 18) = 18.',
      tag: 'Properties',
    },
    {
      question: 'Can the LCM of two numbers ever be smaller than either number?',
      answer:
        'No, never. The least common multiple of positive integers is always greater than or equal to the largest number in the set: LCM(a, b) ≥ max(a, b). Because the answer must be a positive multiple of both numbers, it cannot be smaller than either one.',
      tag: 'Rules',
    },
    {
      question: 'Why do we need to find the LCM when adding fractions?',
      answer:
        'You cannot directly add fractions with different sized parts (different denominators). Finding the LCM of the denominators provides the Least Common Denominator (LCD), allowing you to convert fractions to equivalent forms with matching denominators so their numerators can be added or subtracted.',
      tag: 'Applications',
    },
    {
      question: 'How does this calculator handle more than two numbers?',
      answer:
        'For three or more numbers (e.g., a, b, c), the calculator applies prime power maximization across all inputs simultaneously: for each prime p, it takes p^max(α, β, γ...). Alternatively, it applies the associative law: LCM(a, b, c) = LCM(LCM(a, b), c).',
      tag: 'Algorithm',
    },
  ],
  relatedTools: [
    {
      slug: 'word-counter',
      name: 'Word Counter & Text Analyzer',
      category: 'Text & Writing',
      relationship: 'Analyze character counts, word density, and reading time for math explanations.',
      href: '/tools/word-counter',
      iconName: 'FileText',
    },
    {
      slug: 'json-formatter',
      name: 'JSON Formatter & Validator',
      category: 'Developer Tools',
      relationship: 'Format and validate JSON payloads containing numerical arrays and matrix data.',
      href: '/tools/json-formatter',
      iconName: 'FileCode2',
    },
    {
      slug: 'uuid-generator',
      name: 'UUID / GUID Generator',
      category: 'Utilities',
      relationship: 'Generate unique cryptographic identifiers for dataset records and discrete algorithms.',
      href: '/tools/uuid-generator',
      iconName: 'Fingerprint',
    },
    {
      slug: 'base64-converter',
      name: 'Base64 Encoder & Decoder',
      category: 'Developer Tools',
      relationship: 'Encode raw computation files and binary data structures client-side.',
      href: '/tools/base64-converter',
      iconName: 'Binary',
    },
  ],
  references: [
    {
      title: "Euclid's Elements, Book VII, Proposition 34",
      authorOrSource: 'Euclid of Alexandria (c. 300 BCE), translated by Sir Thomas L. Heath',
      url: 'https://mathcs.clarku.edu/~djoyce/java/elements/bookVII/propVII34.html',
      publishedYear: '1908',
    },
    {
      title: 'The Art of Computer Programming, Volume 2: Seminumerical Algorithms',
      authorOrSource: 'Donald E. Knuth, Addison-Wesley',
      publishedYear: '1997',
    },
    {
      title: 'Fundamental Theorem of Arithmetic & Prime Factorization Standards',
      authorOrSource: 'National Institute of Standards and Technology (NIST) Digital Library of Mathematical Functions',
      url: 'https://dlmf.nist.gov',
      publishedYear: '2024',
    },
  ],
};

