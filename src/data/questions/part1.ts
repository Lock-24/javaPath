import type { Question } from "@/types";

export const QUESTIONS_PART_1: Question[] = [
  // ================= MODULE 01: INTRODUCTION =================
  {
    id: "q-01-01",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Origin of Java",
    description: "Who led the team at Sun Microsystems that originally created Java (initially called Oak) in 1991?",
    options: ["James Gosling", "Bjarne Stroustrup", "Guido van Rossum", "Dennis Ritchie"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "James Gosling",
    testCases: [],
    hints: {
      hint1: "Think of the 'father of Java' from Sun Microsystems.",
      hint2: "Bjarne Stroustrup created C++, Guido created Python, and Dennis Ritchie created C.",
      hint3: "The remaining pioneer is James Gosling.",
    },
    detailedExplanation: "James Gosling and the Green Team at Sun Microsystems started Project Oak in 1991, which was later renamed Java and released in 1995.",
    optimizedSolution: "// Correct Answer: James Gosling",
    relatedConcepts: ["Project Oak", "WORA", "Sun Microsystems"],
    xpReward: 15,
  },
  {
    id: "q-01-02",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "INTERMEDIATE",
    format: "CONCEPTUAL",
    title: "Meaning of WORA",
    description: "What does the acronym WORA stand for in Java's design philosophy?",
    expectedTextAnswer: "Write Once, Run Anywhere",
    inputFormat: "Short text phrase",
    outputFormat: "Exact or equivalent phrase",
    constraints: "Case-insensitive",
    sampleInput: "N/A",
    sampleOutput: "Write Once, Run Anywhere",
    testCases: [],
    hints: {
      hint1: "It describes Java's cross-platform portability.",
      hint2: "W = Write, O = Once, R = Run, A = ...",
      hint3: "Write Once, Run Anywhere.",
    },
    detailedExplanation: "Java source code compiles once into platform-independent bytecode (.class), which can run on any OS that has a compatible JVM.",
    optimizedSolution: "// Answer: Write Once, Run Anywhere",
    relatedConcepts: ["Bytecode", "JVM", "Portability"],
    xpReward: 20,
  },
  {
    id: "q-01-03",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Java Robustness",
    description: "Which combination of features primarily makes Java a 'Robust' language?",
    options: [
      "Strong type checking, exception handling, and automatic garbage collection",
      "Manual pointer arithmetic and explicit malloc/free",
      "Dynamic untyped variables",
      "Direct hardware register manipulation",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "Strong type checking, exception handling, and automatic garbage collection",
    testCases: [],
    hints: {
      hint1: "Robustness means preventing memory leaks and runtime crashes.",
      hint2: "Java intentionally removed raw pointers and manual memory deallocation.",
      hint3: "Look for the option mentioning Garbage Collection and strong typing.",
    },
    detailedExplanation: "Java eliminates raw pointer manipulation, checks types strictly at compile time, provides structured exception handling, and reclaims unused memory via Garbage Collection.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Garbage Collection", "Static Typing"],
    xpReward: 15,
  },
  {
    id: "q-01-04",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "JIT Compiler Purpose",
    description: "How does the JVM's Just-In-Time (JIT) compiler improve Java performance?",
    options: [
      "It compiles frequently executed bytecode into native machine code at runtime",
      "It skips bytecode verification for faster startup",
      "It converts Java code into JavaScript",
      "It disables Garbage Collection",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "It compiles frequently executed bytecode into native machine code at runtime",
    testCases: [],
    hints: {
      hint1: "Interpreting bytecode line-by-line is slower than running native CPU instructions.",
      hint2: "JIT watches 'hot' methods that run many times.",
      hint3: "It compiles hot bytecode to native machine code at runtime.",
    },
    detailedExplanation: "The JIT compiler profiles execution at runtime and compiles hot bytecode paths directly into optimized native machine code.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["JVM", "Execution Engine", "JIT"],
    xpReward: 20,
  },
  {
    id: "q-01-05",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "JDK vs JRE vs JVM",
    description: "Which toolset do you need installed if you want to WRITE and COMPILE Java source files (`javac`), not just run them?",
    options: ["JDK", "JRE only", "JVM only", "JAR only"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "JDK",
    testCases: [],
    hints: {
      hint1: "JRE only runs programs; it does not include `javac`.",
      hint2: "The 'D' stands for Development.",
      hint3: "JDK = JRE + compiler (`javac`) and developer tools.",
    },
    detailedExplanation: "The JDK (Java Development Kit) includes the JRE plus development tools like `javac`, `javadoc`, and `jdb`.",
    optimizedSolution: "// Correct Answer: JDK",
    relatedConcepts: ["JDK", "JRE", "javac"],
    xpReward: 15,
  },
  {
    id: "q-01-06",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Platform Dependence of JVM",
    description: "Which statement accurately describes platform independence in Java?",
    options: [
      "Java bytecode is platform-independent, while the JVM implementation is platform-dependent",
      "Both JVM and bytecode are platform-independent",
      "Java source code is platform-dependent",
      "JVM is identical binary for Windows and macOS",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "Java bytecode is platform-independent, while the JVM implementation is platform-dependent",
    testCases: [],
    hints: {
      hint1: "Can you install a Windows JVM binary on macOS? No!",
      hint2: "Each OS needs its own JVM to translate universal bytecode into OS-specific calls.",
      hint3: "Bytecode is platform-independent; JVM is platform-dependent.",
    },
    detailedExplanation: "Each operating system has its own JVM implementation, which allows the exact same `.class` bytecode to run everywhere.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["JVM", "Bytecode"],
    xpReward: 20,
  },
  {
    id: "q-01-07",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Compiled Bytecode Extension",
    description: "When `javac HelloWorld.java` succeeds, what file is produced?",
    options: ["HelloWorld.class", "HelloWorld.exe", "HelloWorld.byte", "HelloWorld.obj"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "HelloWorld.class",
    testCases: [],
    hints: {
      hint1: "Java compiles each class into its own bytecode file.",
      hint2: "The extension matches the `class` keyword.",
      hint3: "HelloWorld.class",
    },
    detailedExplanation: "`javac` compiles `.java` source files into `.class` bytecode files.",
    optimizedSolution: "// Correct Answer: HelloWorld.class",
    relatedConcepts: ["javac", "Bytecode"],
    xpReward: 15,
  },
  {
    id: "q-01-08",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Print Welcome Greeting",
    description: "Write a complete Java program with a `Main` class that prints exactly `Hello, JavaPath!` to standard output.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Write your code here
    }
}`,
    inputFormat: "None",
    outputFormat: "Hello, JavaPath!",
    constraints: "Exact case and punctuation match required.",
    sampleInput: "",
    sampleOutput: "Hello, JavaPath!",
    testCases: [
      { input: "", expectedOutput: "Hello, JavaPath!", description: "Prints exact greeting" },
    ],
    hints: {
      hint1: "Use `System.out.println(...)` inside `main`.",
      hint2: "Pass the string literal `\"Hello, JavaPath!\"`.",
      hint3: "`System.out.println(\"Hello, JavaPath!\");`",
    },
    detailedExplanation: "`System.out.println` writes the string followed by a newline to standard output.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, JavaPath!");
    }
}`,
    relatedConcepts: ["main method", "System.out.println"],
    xpReward: 25,
  },
  {
    id: "q-01-09",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Broken Main Signature",
    description: "Identify why this program fails to run or compile properly and fix it so it prints `Ready`: `public class Main { public void main(String[] args) { System.out.println(\"Ready\"); } }`",
    starterCode: `public class Main {
    public void main(String[] args) {
        System.out.println("Ready");
    }
}`,
    inputFormat: "None",
    outputFormat: "Ready",
    constraints: "Fix the main method signature.",
    sampleInput: "",
    sampleOutput: "Ready",
    testCases: [
      { input: "", expectedOutput: "Ready", description: "JVM invokes static main" },
    ],
    hints: {
      hint1: "Look closely at the modifiers on `main`.",
      hint2: "The JVM calls `main` without creating an instance of `Main` first.",
      hint3: "Add the `static` keyword: `public static void main(String[] args)`.",
    },
    detailedExplanation: "The JVM entry point must be `public static void main(String[] args)`. Without `static`, the JVM cannot invoke `main` without instantiating `Main`.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Ready");
    }
}`,
    relatedConcepts: ["static", "JVM entry point"],
    xpReward: 30,
  },
  {
    id: "q-01-10",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Comments & Print Output",
    description: "What is the exact output of the following Java code?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        // System.out.print("A");
        System.out.print("B");
        /* System.out.print("C"); */
        System.out.println("D");
    }
}`,
    expectedTextAnswer: "BD",
    inputFormat: "None",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "BD",
    testCases: [],
    hints: {
      hint1: "Lines inside `//` or `/* ... */` are ignored by the compiler.",
      hint2: "`print(\"B\")` does NOT add a newline.",
      hint3: "`B` and `D` are printed on the same line: `BD`.",
    },
    detailedExplanation: "Both A and C are commented out. `print(\"B\")` prints B without a newline, then `println(\"D\")` prints D right after it.",
    optimizedSolution: "// Output: BD",
    relatedConcepts: ["Comments", "print vs println"],
    xpReward: 15,
  },

  // ================= MODULE 02: TYPES, OPERATORS AND EXPRESSIONS =================
  {
    id: "q-02-01",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Size of Java int",
    description: "What is the bit width and byte size of a `int` primitive in Java across all platforms?",
    options: ["32 bits (4 bytes)", "16 bits (2 bytes)", "64 bits (8 bytes)", "Depends on OS (32 or 64 bits)"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "32 bits (4 bytes)",
    testCases: [],
    hints: {
      hint1: "Unlike C/C++, Java primitive sizes never vary by OS.",
      hint2: "`byte` is 1 byte, `short` is 2 bytes, `long` is 8 bytes.",
      hint3: "`int` is always 32 bits (4 bytes).",
    },
    detailedExplanation: "Java guarantees `int` is always a 32-bit signed two's complement integer (-2^31 to 2^31 - 1) on every platform.",
    optimizedSolution: "// Correct Answer: 32 bits (4 bytes)",
    relatedConcepts: ["Primitive types", "Architecture neutrality"],
    xpReward: 15,
  },
  {
    id: "q-02-02",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Sum Two Longs Without Overflow",
    description: "Read two integers `a` and `b` from standard input (up to `2_000_000_000` each) and print their exact sum without `int` overflow.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read two numbers and print their sum
    }
}`,
    inputFormat: "Two space-separated integers a and b",
    outputFormat: "Single integer representing a + b",
    constraints: "0 <= a, b <= 2,000,000,000",
    sampleInput: "2000000000 2000000000",
    sampleOutput: "4000000000",
    testCases: [
      { input: "2000000000 2000000000", expectedOutput: "4000000000", description: "Exceeds 32-bit int max" },
      { input: "15 25", expectedOutput: "40", isHidden: true },
      { input: "2147483647 1", expectedOutput: "2147483648", isHidden: true },
    ],
    hints: {
      hint1: "Adding 2 billion + 2 billion exceeds `Integer.MAX_VALUE` (~2.14 billion).",
      hint2: "Use `long` (`sc.nextLong()`) instead of `int`.",
      hint3: "`long a = sc.nextLong(); long b = sc.nextLong(); System.out.println(a + b);`",
    },
    detailedExplanation: "Using `long` (64-bit) prevents 32-bit `int` overflow when summing large numbers.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        System.out.println(a + b);
    }
}`,
    relatedConcepts: ["long", "Integer Overflow", "Scanner"],
    xpReward: 35,
  },
  {
    id: "q-02-03",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "BEGINNER",
    format: "FIND_ERROR",
    title: "Uninitialized Local Variable",
    description: "Fix the compilation error in this program so it prints `Count: 10`.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        int count;
        System.out.println("Count: " + count);
    }
}`,
    inputFormat: "None",
    outputFormat: "Count: 10",
    constraints: "Initialize `count` to 10.",
    sampleInput: "",
    sampleOutput: "Count: 10",
    testCases: [
      { input: "", expectedOutput: "Count: 10" },
    ],
    hints: {
      hint1: "Local variables in Java do not receive default values.",
      hint2: "You must assign a value to `count` before printing it.",
      hint3: "Change `int count;` to `int count = 10;`.",
    },
    detailedExplanation: "Local variables are not automatically initialized to 0; reading an uninitialized local variable is a compile-time error.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        int count = 10;
        System.out.println("Count: " + count);
    }
}`,
    relatedConcepts: ["Local variable scope", "Initialization"],
    xpReward: 20,
  },
  {
    id: "q-02-04",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Octal Literal Trap",
    description: "What does `int x = 012; System.out.println(x);` print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int x = 012;
        System.out.println(x);
    }
}`,
    expectedTextAnswer: "10",
    inputFormat: "None",
    outputFormat: "Single integer",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "10",
    testCases: [],
    hints: {
      hint1: "Look at the leading `0` in `012`.",
      hint2: "A leading zero indicates base-8 (octal) in Java!",
      hint3: "1 * 8 + 2 = 10.",
    },
    detailedExplanation: "Integer literals starting with `0` are octal (base 8): `012` = 1×8 + 2 = 10.",
    optimizedSolution: "// Output: 10",
    relatedConcepts: ["Literals", "Octal"],
    xpReward: 25,
  },
  {
    id: "q-02-05",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Accurate Floating-Point Average",
    description: "Given two integers `a` and `b` from stdin, print their exact floating-point average (e.g. `5` and `2` -> `3.5`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // Print exact average
    }
}`,
    inputFormat: "Two integers a and b",
    outputFormat: "Floating-point average",
    constraints: "-10^6 <= a, b <= 10^6",
    sampleInput: "5 2",
    sampleOutput: "3.5",
    testCases: [
      { input: "5 2", expectedOutput: "3.5" },
      { input: "10 20", expectedOutput: "15.0", isHidden: true },
      { input: "7 4", expectedOutput: "5.5", isHidden: true },
    ],
    hints: {
      hint1: "`(a + b) / 2` performs integer division and loses `.5`!",
      hint2: "Divide by `2.0` or cast `(a + b)` to `double`.",
      hint3: "`System.out.println((a + b) / 2.0);`",
    },
    detailedExplanation: "Dividing by `2.0` (a `double`) promotes `(a + b)` to `double`, preserving the fractional part.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println((a + b) / 2.0);
    }
}`,
    relatedConcepts: ["Type Promotion", "Integer Division"],
    xpReward: 30,
  },
  {
    id: "q-02-06",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Narrowing Cast Truncation",
    description: "What is printed by `double d = 7.99; int n = (int) d; System.out.println(n);`?",
    codeSnippet: `double d = 7.99;
int n = (int) d;
System.out.println(n);`,
    expectedTextAnswer: "7",
    inputFormat: "None",
    outputFormat: "Integer",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "7",
    testCases: [],
    hints: {
      hint1: "Does `(int)` round or truncate?",
      hint2: "Casting a floating-point number to `int` drops everything after the decimal point.",
      hint3: "7.99 becomes 7.",
    },
    detailedExplanation: "Narrowing cast `(int)` truncates toward zero; it does not round.",
    optimizedSolution: "// Output: 7",
    relatedConcepts: ["Narrowing Cast"],
    xpReward: 15,
  },
  {
    id: "q-02-07",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Pre vs Post Increment",
    description: "What is the output of this code?",
    codeSnippet: `int x = 4;
int y = x++ + ++x;
System.out.println(y + " " + x);`,
    expectedTextAnswer: "10 6",
    inputFormat: "None",
    outputFormat: "Two integers separated by space",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "10 6",
    testCases: [],
    hints: {
      hint1: "Evaluate left to right: `x++` first, then `++x`.",
      hint2: "`x++` returns 4 (then x becomes 5). Next `++x` increments x to 6 and returns 6.",
      hint3: "y = 4 + 6 = 10, x = 6.",
    },
    detailedExplanation: "`x++` evaluates to 4 and increments `x` to 5. Then `++x` increments `x` to 6 and evaluates to 6. Thus `y = 4 + 6 = 10` and `x = 6`.",
    optimizedSolution: "// Output: 10 6",
    relatedConcepts: ["Unary Operators"],
    xpReward: 25,
  },
  {
    id: "q-02-08",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Leap Year Check",
    description: "Read a year `y` from stdin and print `true` if it is a leap year, otherwise `false`. (Divisible by 4 and not 100, OR divisible by 400).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int y = sc.nextInt();
        // Print true or false
    }
}`,
    inputFormat: "Single integer y",
    outputFormat: "true or false",
    constraints: "1 <= y <= 10000",
    sampleInput: "2024",
    sampleOutput: "true",
    testCases: [
      { input: "2024", expectedOutput: "true" },
      { input: "1900", expectedOutput: "false", isHidden: true },
      { input: "2000", expectedOutput: "true", isHidden: true },
    ],
    hints: {
      hint1: "Combine `%` and `&&` / `||`.",
      hint2: "`(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)`",
      hint3: "Print that boolean expression directly.",
    },
    detailedExplanation: "Century years like 1900 are not leap years unless divisible by 400 (like 2000).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int y = sc.nextInt();
        boolean isLeap = (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
        System.out.println(isLeap);
    }
}`,
    relatedConcepts: ["Logical Operators", "Modulo"],
    xpReward: 30,
  },
  {
    id: "q-02-09",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Check Power of Two Using Bitwise",
    description: "Given a positive integer `n`, print `true` if `n` is a power of 2 using O(1) bitwise logic, else `false`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Use bitwise AND
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "true or false",
    constraints: "-10^9 <= n <= 10^9",
    sampleInput: "16",
    sampleOutput: "true",
    testCases: [
      { input: "16", expectedOutput: "true" },
      { input: "18", expectedOutput: "false", isHidden: true },
      { input: "0", expectedOutput: "false", isHidden: true },
      { input: "1", expectedOutput: "true", isHidden: true },
    ],
    hints: {
      hint1: "Powers of 2 have exactly one `1` bit in binary (e.g., 8 = 1000, 7 = 0111).",
      hint2: "What is `n & (n - 1)` for a power of 2?",
      hint3: "Check `n > 0 && (n & (n - 1)) == 0`.",
    },
    detailedExplanation: "Subtracting 1 flips the rightmost set bit and all trailing zeros. So `n & (n - 1)` is 0 iff `n` has a single set bit.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(n > 0 && (n & (n - 1)) == 0);
    }
}`,
    relatedConcepts: ["Bitwise AND", "Binary Representation"],
    xpReward: 45,
  },
  {
    id: "q-02-10",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Max of Three Using Ternary",
    description: "Complete the code to find the maximum of three integers `a`, `b`, `c` using the ternary operator.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        int max = /* complete ternary expression */ a;
        System.out.println(max);
    }
}`,
    inputFormat: "Three integers a b c",
    outputFormat: "Maximum integer",
    constraints: "-10^6 <= a, b, c <= 10^6",
    sampleInput: "12 45 27",
    sampleOutput: "45",
    testCases: [
      { input: "12 45 27", expectedOutput: "45" },
      { input: "-5 -2 -9", expectedOutput: "-2", isHidden: true },
    ],
    hints: {
      hint1: "First find max of `a` and `b`.",
      hint2: "Then compare that result with `c`.",
      hint3: "`int ab = (a > b) ? a : b; int max = (ab > c) ? ab : c;`",
    },
    detailedExplanation: "Chaining two clean ternary comparisons avoids unreadable deep nesting.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        int ab = (a > b) ? a : b;
        int max = (ab > c) ? ab : c;
        System.out.println(max);
    }
}`,
    relatedConcepts: ["Ternary Operator"],
    xpReward: 25,
  },

  // ================= MODULE 03: CONTROL FLOW =================
  {
    id: "q-03-01",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Number Sign Classifier",
    description: "Read an integer `n` and print `Positive`, `Negative`, or `Zero`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Write if / else if / else
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Positive, Negative, or Zero",
    constraints: "-10^9 <= n <= 10^9",
    sampleInput: "-42",
    sampleOutput: "Negative",
    testCases: [
      { input: "-42", expectedOutput: "Negative" },
      { input: "0", expectedOutput: "Zero", isHidden: true },
      { input: "19", expectedOutput: "Positive", isHidden: true },
    ],
    hints: {
      hint1: "Check `n > 0`, then `n < 0`, otherwise `Zero`.",
      hint2: "Use `if`, `else if`, `else`.",
      hint3: "`if (n > 0) System.out.println(\"Positive\"); else if (n < 0) System.out.println(\"Negative\"); else System.out.println(\"Zero\");`",
    },
    detailedExplanation: "Mutually exclusive conditions are cleanly handled with an `if / else if / else` ladder.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n > 0) System.out.println("Positive");
        else if (n < 0) System.out.println("Negative");
        else System.out.println("Zero");
    }
}`,
    relatedConcepts: ["if-else"],
    xpReward: 20,
  },
  {
    id: "q-03-02",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "INTERMEDIATE",
    format: "REAL_WORLD",
    title: "FizzBuzz",
    description: "Read `n` and print numbers from `1` to `n` on separate lines: print `FizzBuzz` for multiples of both 3 and 5, `Fizz` for multiples of 3, `Buzz` for multiples of 5, otherwise the number.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Implement FizzBuzz
    }
}`,
    inputFormat: "Positive integer n",
    outputFormat: "n lines",
    constraints: "1 <= n <= 100",
    sampleInput: "5",
    sampleOutput: `1
2
Fizz
4
Buzz`,
    testCases: [
      { input: "5", expectedOutput: "1\n2\nFizz\n4\nBuzz" },
      { input: "15", expectedOutput: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz", isHidden: true },
    ],
    hints: {
      hint1: "Order matters! Check divisibility by BOTH 3 and 5 (`i % 15 == 0`) FIRST.",
      hint2: "Then check `i % 3 == 0` and `i % 5 == 0`.",
      hint3: "Loop `for (int i = 1; i <= n; i++)` and apply the `else if` chain.",
    },
    detailedExplanation: "Checking `i % 15 == 0` first ensures multiples of both 3 and 5 aren't swallowed by the `i % 3 == 0` branch.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            if (i % 15 == 0) System.out.println("FizzBuzz");
            else if (i % 3 == 0) System.out.println("Fizz");
            else if (i % 5 == 0) System.out.println("Buzz");
            else System.out.println(i);
        }
    }
}`,
    relatedConcepts: ["else-if ordering", "Modulo"],
    xpReward: 35,
  },
  {
    id: "q-03-03",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Switch Fall-Through",
    description: "What does this classic `switch` statement print?",
    codeSnippet: `int x = 2;
switch (x) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C"); break;
    default: System.out.print("D");
}`,
    expectedTextAnswer: "BC",
    inputFormat: "None",
    outputFormat: "String",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "BC",
    testCases: [],
    hints: {
      hint1: "Execution jumps to `case 2:`.",
      hint2: "Notice there is NO `break` at the end of `case 2:`!",
      hint3: "It prints B, falls through to `case 3`, prints C, then hits `break`.",
    },
    detailedExplanation: "Without `break`, classic `switch` falls through to subsequent cases until a `break` or end of switch.",
    optimizedSolution: "// Output: BC",
    relatedConcepts: ["switch fall-through", "break"],
    xpReward: 20,
  },
  {
    id: "q-03-04",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Simple Calculator with Switch Expression",
    description: "Read two integers `a`, `b` and a char operator (`+`, `-`, `*`, `/`) from stdin, and print the integer result using a `switch`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        char op = sc.next().charAt(0);
        // Compute and print result
    }
}`,
    inputFormat: "a b op",
    outputFormat: "Integer result",
    constraints: "b != 0 for /",
    sampleInput: "10 3 *",
    sampleOutput: "30",
    testCases: [
      { input: "10 3 *", expectedOutput: "30" },
      { input: "15 4 -", expectedOutput: "11", isHidden: true },
      { input: "20 5 /", expectedOutput: "4", isHidden: true },
    ],
    hints: {
      hint1: "Switch on `op` (`+`, `-`, `*`, `/`).",
      hint2: "Use arrow syntax: `case '+' -> a + b;`.",
      hint3: "Include a `default -> 0;` branch.",
    },
    detailedExplanation: "Arrow switch expressions cleanly map each operator to its arithmetic result without fall-through.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        char op = sc.next().charAt(0);
        int res = switch (op) {
            case '+' -> a + b;
            case '-' -> a - b;
            case '*' -> a * b;
            case '/' -> a / b;
            default -> 0;
        };
        System.out.println(res);
    }
}`,
    relatedConcepts: ["Switch Expressions"],
    xpReward: 30,
  },
  {
    id: "q-03-05",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Sum of Digits",
    description: "Given a non-negative integer `n`, compute and print the sum of its digits using a `while` loop.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Sum digits using while loop
    }
}`,
    inputFormat: "Non-negative integer n",
    outputFormat: "Sum of digits",
    constraints: "0 <= n <= 10^9",
    sampleInput: "456",
    sampleOutput: "15",
    testCases: [
      { input: "456", expectedOutput: "15" },
      { input: "0", expectedOutput: "0", isHidden: true },
      { input: "9091", expectedOutput: "19", isHidden: true },
    ],
    hints: {
      hint1: "Extract the last digit with `n % 10`.",
      hint2: "Remove the last digit with `n /= 10`.",
      hint3: "Loop `while (n > 0)` and add `n % 10` to `sum`.",
    },
    detailedExplanation: "`n % 10` isolates the units digit and `n /= 10` shifts right in base 10 until `n` reaches 0.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["while loop", "Modulo"],
    xpReward: 25,
  },
  {
    id: "q-03-06",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Prime Number Checker",
    description: "Given an integer `n`, print `Prime` if `n` is a prime number, otherwise print `Not Prime`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Check primality
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "Prime or Not Prime",
    constraints: "1 <= n <= 10^6",
    sampleInput: "17",
    sampleOutput: "Prime",
    testCases: [
      { input: "17", expectedOutput: "Prime" },
      { input: "1", expectedOutput: "Not Prime", isHidden: true },
      { input: "15", expectedOutput: "Not Prime", isHidden: true },
      { input: "2", expectedOutput: "Prime", isHidden: true },
    ],
    hints: {
      hint1: "Numbers <= 1 are NOT prime.",
      hint2: "You only need to check divisors `i` from `2` up to `i * i <= n`.",
      hint3: "If `n % i == 0` for any `i`, it's `Not Prime`.",
    },
    detailedExplanation: "Checking divisors up to √n gives O(√n) time complexity.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        boolean isPrime = n > 1;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                isPrime = false;
                break;
            }
        }
        System.out.println(isPrime ? "Prime" : "Not Prime");
    }
}`,
    relatedConcepts: ["for loop", "break", "Primality"],
    xpReward: 35,
  },
  {
    id: "q-03-07",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Number Pyramid Pattern",
    description: "Given `n`, print `n` rows where row `i` (1-indexed) prints numbers `1` through `i` separated by a space (no trailing space).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Print pattern
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "n lines of numbers",
    constraints: "1 <= n <= 10",
    sampleInput: "3",
    sampleOutput: `1
1 2
1 2 3`,
    testCases: [
      { input: "3", expectedOutput: "1\n1 2\n1 2 3" },
      { input: "1", expectedOutput: "1", isHidden: true },
    ],
    hints: {
      hint1: "Outer loop `r` from 1 to `n`.",
      hint2: "Inner loop `c` from 1 to `r`.",
      hint3: "Print `c` with a space only when `c < r`, then `println()`.",
    },
    detailedExplanation: "Nested loops map outer variable `r` to row count and inner variable `c` to column values.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int r = 1; r <= n; r++) {
            for (int c = 1; c <= r; c++) {
                System.out.print(c + (c < r ? " " : ""));
            }
            System.out.println();
        }
    }
}`,
    relatedConcepts: ["Nested Loops"],
    xpReward: 30,
  },
  {
    id: "q-03-08",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Loop with continue and break",
    description: "What does this loop print?",
    codeSnippet: `for (int i = 1; i <= 6; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    System.out.print(i);
}`,
    expectedTextAnswer: "124",
    inputFormat: "None",
    outputFormat: "Digits without spaces",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "124",
    testCases: [],
    hints: {
      hint1: "`i = 1, 2` print normally.",
      hint2: "`i = 3` hits `continue`, skipping print.",
      hint3: "`i = 4` prints `4`. `i = 5` hits `break`, exiting the loop.",
    },
    detailedExplanation: "`continue` skips only iteration 3; `break` terminates the loop at 5.",
    optimizedSolution: "// Output: 124",
    relatedConcepts: ["continue", "break"],
    xpReward: 15,
  },

  // ================= MODULE 04: METHODS =================
  {
    id: "q-04-01",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Square Helper Method",
    description: "Write a `static int square(int n)` method and call it from `main` to print the square of an integer read from stdin.",
    starterCode: `import java.util.Scanner;

public class Main {
    // Define static int square(int n)

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(square(n));
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "n * n",
    constraints: "-10000 <= n <= 10000",
    sampleInput: "7",
    sampleOutput: "49",
    testCases: [
      { input: "7", expectedOutput: "49" },
      { input: "-5", expectedOutput: "25", isHidden: true },
    ],
    hints: {
      hint1: "Define `static int square(int n)` inside `Main`.",
      hint2: "Return `n * n`.",
      hint3: "`static int square(int n) { return n * n; }`",
    },
    detailedExplanation: "A `static` method inside `Main` can be called directly from `main`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int square(int n) {
        return n * n;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(square(n));
    }
}`,
    relatedConcepts: ["Static Methods", "Return Values"],
    xpReward: 20,
  },
  {
    id: "q-04-02",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Missing Return Path",
    description: "This `isEven` method fails to compile if a return path is missing. Fix it so it reads `n` and prints `true` or `false`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static boolean isEven(int n) {
        if (n % 2 == 0) {
            return true;
        }
        // Missing return for odd case!
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isEven(sc.nextInt()));
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "true or false",
    constraints: "N/A",
    sampleInput: "8",
    sampleOutput: "true",
    testCases: [
      { input: "8", expectedOutput: "true" },
      { input: "7", expectedOutput: "false", isHidden: true },
    ],
    hints: {
      hint1: "Every path in a non-void method must return a value.",
      hint2: "Add `return false;` after the `if` block.",
      hint3: "Or simply `return n % 2 == 0;`.",
    },
    detailedExplanation: "The compiler verifies that all execution paths in a non-`void` method return a compatible value.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static boolean isEven(int n) {
        return n % 2 == 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(isEven(sc.nextInt()));
    }
}`,
    relatedConcepts: ["Return paths", "Boolean expressions"],
    xpReward: 25,
  },
  {
    id: "q-04-03",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Pass-by-Value Swap Trap",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    static void swap(int a, int b) {
        int tmp = a; a = b; b = tmp;
    }
    public static void main(String[] args) {
        int x = 3, y = 7;
        swap(x, y);
        System.out.println(x + " " + y);
    }
}`,
    expectedTextAnswer: "3 7",
    inputFormat: "None",
    outputFormat: "Two integers",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "3 7",
    testCases: [],
    hints: {
      hint1: "Java is strictly pass-by-value.",
      hint2: "`swap` only swaps its local copies `a` and `b`.",
      hint3: "`x` and `y` in `main` remain `3 7`.",
    },
    detailedExplanation: "Because Java passes primitive values by copy, modifying `a` and `b` inside `swap` does not affect `x` and `y` in `main`.",
    optimizedSolution: "// Output: 3 7",
    relatedConcepts: ["Pass-by-value", "Stack frames"],
    xpReward: 25,
  },
  {
    id: "q-04-04",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Valid Method Overloading",
    description: "Given `int calc(int a, int b)`, which method declaration is a VALID overload in the same class?",
    options: [
      "double calc(double a, double b)",
      "double calc(int a, int b)",
      "int calc(int x, int y)",
      "void calc(int a, int b)",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "double calc(double a, double b)",
    testCases: [],
    hints: {
      hint1: "Overloading requires a different parameter list (number, types, or order).",
      hint2: "Changing only return type or parameter names is illegal.",
      hint3: "`double calc(double a, double b)` changes parameter types.",
    },
    detailedExplanation: "Method overloading depends solely on the parameter list, not the return type or parameter names.",
    optimizedSolution: "// Correct Answer: double calc(double a, double b)",
    relatedConcepts: ["Method Overloading"],
    xpReward: 20,
  },
  {
    id: "q-04-05",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Recursive Fibonacci",
    description: "Write a recursive method `fib(int n)` that returns the `n`-th Fibonacci number (`fib(0)=0`, `fib(1)=1`), and print `fib(n)` for input `n`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int fib(int n) {
        // Base cases and recursive step
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(fib(sc.nextInt()));
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "n-th Fibonacci number",
    constraints: "0 <= n <= 20",
    sampleInput: "6",
    sampleOutput: "8",
    testCases: [
      { input: "6", expectedOutput: "8" },
      { input: "0", expectedOutput: "0", isHidden: true },
      { input: "1", expectedOutput: "1", isHidden: true },
      { input: "10", expectedOutput: "55", isHidden: true },
    ],
    hints: {
      hint1: "Base cases: if `n <= 1`, return `n`.",
      hint2: "Recursive step: `fib(n - 1) + fib(n - 2)`.",
      hint3: "`if (n <= 1) return n; return fib(n - 1) + fib(n - 2);`",
    },
    detailedExplanation: "Each call splits into two smaller subproblems until reaching the base cases 0 and 1.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(fib(sc.nextInt()));
    }
}`,
    relatedConcepts: ["Recursion", "Base Case"],
    xpReward: 40,
  },
  {
    id: "q-04-06",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Varargs Parameter Rule",
    description: "Which method header is valid in Java?",
    options: [
      "void log(String level, int... codes)",
      "void log(int... codes, String level)",
      "void log(String... a, int... b)",
      "void log(int... codes, boolean... flags)",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "void log(String level, int... codes)",
    testCases: [],
    hints: {
      hint1: "Can a method have two varargs parameters? No.",
      hint2: "Where must the varargs parameter be placed?",
      hint3: "It must be the very last parameter.",
    },
    detailedExplanation: "A method may have at most one varargs parameter, and it must be the last parameter in the parameter list.",
    optimizedSolution: "// Correct Answer: void log(String level, int... codes)",
    relatedConcepts: ["Varargs"],
    xpReward: 20,
  },
];
