import type { Lesson } from "@/types";

export const LESSONS_PART_1: Lesson[] = [
  // ================= MODULE 01: INTRODUCTION =================
  {
    id: "lesson-mod01-history",
    moduleId: "mod-01",
    chapterId: "ch-01-01",
    topicId: "mod01-history",
    title: "History & Evolution of Java",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: [],
    introduction:
      "Java was created in 1991 at Sun Microsystems by James Gosling and the Green Team. Originally named Oak, it was designed for embedded consumer electronics before becoming the backbone of enterprise web systems, Android apps, and cloud microservices.",
    simpleExplanation:
      "Before Java, languages like C and C++ required developers to compile separate binaries for Windows, Mac, and Linux. Java introduced a universal intermediate format so you could write code once and run it on any device with a Java Virtual Machine.",
    whyItMatters:
      "Understanding Java's design goals—portability, safety, and backward compatibility—explains why Java still powers banking systems, Android, big data tools like Kafka, and enterprise backends 30+ years later.",
    syntax: `// Java source files end with .java
// Public class name must match the filename
public class EvolutionDemo {
    public static void main(String[] args) {
        System.out.println("Java Version: " + System.getProperty("java.version"));
    }
}`,
    codeExamples: [
      {
        title: "Inspecting Your Java Runtime Version",
        code: `public class EvolutionDemo {
    public static void main(String[] args) {
        String version = System.getProperty("java.version");
        String vendor = System.getProperty("java.vendor");
        System.out.println("Running Java " + version);
        System.out.println("Vendor: " + vendor);
    }
}`,
        lineByLine: [
          { line: "public class EvolutionDemo {", explanation: "Declares a public class named EvolutionDemo; file must be EvolutionDemo.java." },
          { line: "public static void main(String[] args) {", explanation: "Entry point where the JVM starts executing the program." },
          { line: "String version = System.getProperty(\"java.version\");", explanation: "Reads the active JDK/JRE version from JVM system properties." },
          { line: "System.out.println(...);", explanation: "Prints the formatted text to the standard output console." },
        ],
        expectedOutput: `Running Java 21.0.2
Vendor: Oracle Corporation`,
      },
    ],
    realWorldApplications: [
      "Banking & FinTech backends (high reliability and strict typing)",
      "Android mobile applications (Java & Kotlin on ART/JVM)",
      "Distributed systems & streaming (Apache Kafka, Elasticsearch, Hadoop)",
    ],
    visualExplanation: {
      summary: "Java evolved from Oak (1991) -> Java 1.0 (1995 WORA) -> Java 5 (Generics/Enums) -> Java 8 (Lambdas/Streams) -> Java 17/21 LTS (Records, Pattern Matching, Virtual Threads).",
      diagramType: "flow",
      nodes: [
        { label: "1991: Project Oak", detail: "Created by James Gosling for interactive TV & embedded devices." },
        { label: "1995: Java 1.0", detail: "Renamed Java; 'Write Once, Run Anywhere' via JVM." },
        { label: "2004: Java 5", detail: "Added Generics, Enums, Autoboxing, Enhanced for-loop." },
        { label: "2014: Java 8", detail: "Added Lambdas, Streams API, Default Interface Methods." },
        { label: "2021–2025: LTS", detail: "Java 17 & 21+ with Records, Sealed Classes, Virtual Threads." },
      ],
    },
    commonMistakes: [
      { mistake: "Confusing Java with JavaScript.", fix: "They are completely different languages; Java is statically typed and compiled to bytecode." },
      { mistake: "Assuming Java is obsolete because of newer languages.", fix: "Java releases every 6 months with modern features like records, switch expressions, and virtual threads." },
    ],
    interviewConcepts: [
      "Original name of Java (Oak) and creator (James Gosling, 1991/1995).",
      "Meaning of WORA (Write Once, Run Anywhere).",
      "Major milestone releases: Java 5, Java 8, Java 11, Java 17, Java 21.",
    ],
    quickRevisionNotes: [
      "Created by James Gosling at Sun Microsystems (later acquired by Oracle).",
      "Core promise: Write Once, Run Anywhere (WORA).",
      "6-month release cadence with Long-Term Support (LTS) versions like 8, 11, 17, 21.",
    ],
    relatedQuestionIds: ["q-01-01", "q-01-02"],
  },
  {
    id: "lesson-mod01-features",
    moduleId: "mod-01",
    chapterId: "ch-01-01",
    topicId: "mod01-features",
    title: "Java Buzzwords & Features",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod01-history"],
    introduction:
      "Sun Microsystems summarized Java's design philosophy with key buzzwords: Simple, Object-Oriented, Portable, Platform-Independent, Secured, Robust, Architecture-Neutral, Interpreted, High Performance, Multithreaded, and Distributed.",
    simpleExplanation:
      "Each buzzword solves a real programmer headache: 'Robust' means automatic garbage collection and strong type checking prevent memory leaks and crashes; 'Secured' means bytecode is verified before running; 'Multithreaded' means doing multiple tasks concurrently.",
    whyItMatters:
      "Interviewers frequently ask how Java achieves security, robustness, or platform independence—knowing the concrete mechanism behind each feature sets you apart.",
    syntax: `// Robust & Object-Oriented example: Automatic memory management & bounds checking
public class FeaturesDemo {
    public static void main(String[] args) {
        int[] scores = {90, 85, 95}; // Bounds-checked automatically
        System.out.println("First score: " + scores[0]);
    }
}`,
    codeExamples: [
      {
        title: "Demonstrating Strong Typing & Bounds Safety",
        code: `public class FeaturesDemo {
    public static void main(String[] args) {
        int count = 5;
        String label = "Items";
        // count = "hello"; // Compile-time error: strong static typing!
        System.out.println(label + ": " + count);
    }
}`,
        lineByLine: [
          { line: "int count = 5;", explanation: "Declares an integer variable checked at compile time." },
          { line: "String label = \"Items\";", explanation: "Declares a String object reference." },
          { line: "System.out.println(label + \": \" + count);", explanation: "Safely concatenates String and int." },
        ],
        expectedOutput: `Items: 5`,
      },
    ],
    realWorldApplications: [
      "Zero manual free() calls thanks to Garbage Collection (Robust)",
      "Safe execution of untrusted code via Bytecode Verifier (Secured)",
      "High-throughput web servers handling thousands of requests (Multithreaded)",
    ],
    visualExplanation: {
      summary: "Java's core pillars work together to balance developer safety with runtime speed.",
      diagramType: "table",
      nodes: [
        { label: "Simple & OOP", detail: "No raw pointers or multiple class inheritance; everything centers on objects." },
        { label: "Robust", detail: "Strong compile-time typing, exception handling, and automatic Garbage Collection." },
        { label: "Secured", detail: "No explicit pointer arithmetic + Bytecode Verifier + Security Manager." },
        { label: "High Performance", detail: "JIT (Just-In-Time) compiler turns hot bytecode into native machine code." },
      ],
    },
    commonMistakes: [
      { mistake: "Thinking Java is purely interpreted and therefore slow.", fix: "Modern JVMs use JIT compilation to compile hot paths directly to native CPU instructions." },
    ],
    interviewConcepts: [
      "How Java achieves Robustness (GC, exception handling, strong typing, no raw pointers).",
      "Difference between Platform Independent and Architecture Neutral.",
    ],
    quickRevisionNotes: [
      "No raw pointers -> safer memory model.",
      "Garbage Collector reclaims unreachable heap objects automatically.",
      "JIT compiler boosts performance at runtime.",
    ],
    relatedQuestionIds: ["q-01-03", "q-01-04"],
  },
  {
    id: "lesson-mod01-jdk-jre-jvm",
    moduleId: "mod-01",
    chapterId: "ch-01-01",
    topicId: "mod01-jdk-jre-jvm",
    title: "JDK, JRE, and JVM Architecture",
    difficulty: "BEGINNER",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod01-features"],
    introduction:
      "Every Java developer must clearly distinguish between the JDK (Java Development Kit), JRE (Java Runtime Environment), and JVM (Java Virtual Machine).",
    simpleExplanation:
      "Think of nested Russian dolls: JVM is the engine at the center that runs bytecode. JRE = JVM + standard libraries needed to run Java apps. JDK = JRE + developer tools like javac (compiler) and debugger needed to write and compile Java apps.",
    whyItMatters:
      "When deploying to production or configuring CI/CD, you need to know whether a machine needs the full JDK (for building) or just a runtime (for executing).",
    syntax: `// Command line tools from the JDK:
// javac MyApp.java   -> compiles source to MyApp.class (bytecode)
// java MyApp         -> launches the JVM to execute MyApp.class`,
    codeExamples: [
      {
        title: "Inspecting JVM Memory & Processors",
        code: `public class JvmInfo {
    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();
        System.out.println("Available CPUs: " + rt.availableProcessors());
        System.out.println("Max Heap (MB): " + (rt.maxMemory() / (1024 * 1024)));
    }
}`,
        lineByLine: [
          { line: "Runtime rt = Runtime.getRuntime();", explanation: "Gets the Runtime instance associated with the current JVM." },
          { line: "rt.availableProcessors()", explanation: "Queries the JVM for logical CPU cores." },
          { line: "rt.maxMemory()", explanation: "Returns the maximum heap memory in bytes configured for the JVM." },
        ],
        expectedOutput: `Available CPUs: 8
Max Heap (MB): 512`,
      },
    ],
    realWorldApplications: [
      "Docker containers often use slim JRE/jlink runtimes to shrink image size.",
      "IDEs like IntelliJ IDEA and VS Code point to a JDK installation to compile your code.",
    ],
    visualExplanation: {
      summary: "JDK wraps JRE, and JRE wraps JVM. Inside JVM live ClassLoader, Memory Areas (Heap, Stack, Method Area), and Execution Engine.",
      diagramType: "hierarchy",
      nodes: [
        { label: "JDK (Development)", detail: "JRE + javac, javadoc, jdb, jar tools." },
        { label: "JRE (Runtime)", detail: "JVM + Core Class Libraries (java.lang, java.util, etc.)." },
        { label: "JVM (Virtual Machine)", detail: "ClassLoader + Runtime Data Areas (Heap, Stack) + Execution Engine (Interpreter + JIT + GC)." },
      ],
    },
    commonMistakes: [
      { mistake: "Saying 'JVM is platform independent'.", fix: "Java bytecode is platform-independent; the JVM itself is platform-dependent (Windows JVM vs macOS JVM)." },
    ],
    interviewConcepts: [
      "Exact relationship: JDK = JRE + Dev Tools; JRE = JVM + Core Libraries.",
      "JVM subsystems: ClassLoader, Heap, Stack, Method Area, PC Register, Execution Engine (JIT + GC).",
    ],
    quickRevisionNotes: [
      "Write & compile code -> need JDK.",
      "Only run compiled .class/.jar -> need JRE/JVM.",
      "JVM is OS-specific; bytecode is OS-agnostic.",
    ],
    relatedQuestionIds: ["q-01-05", "q-01-06"],
  },
  {
    id: "lesson-mod01-bytecode",
    moduleId: "mod-01",
    chapterId: "ch-01-01",
    topicId: "mod01-bytecode",
    title: "Bytecode & Platform Independence",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod01-jdk-jre-jvm"],
    introduction:
      "When you compile a `.java` file using `javac`, it does not produce Windows `.exe` or macOS machine code. Instead, it produces a `.class` file containing Java Bytecode.",
    simpleExplanation:
      "Bytecode is a compact, universal instruction set for the JVM. Because every OS has its own JVM translator, the exact same `.class` file runs identically on Windows, Linux, and macOS.",
    whyItMatters:
      "Bytecode enables cross-platform deployment, runtime security verification, and dynamic JIT optimization.",
    syntax: `// Source (.java) --[javac]--> Bytecode (.class) --[JVM]--> Machine Code`,
    codeExamples: [
      {
        title: "Simple Arithmetic Compiled to Bytecode",
        code: `public class BytecodeDemo {
    public static void main(String[] args) {
        int a = 10;
        int b = 20;
        int sum = a + b;
        System.out.println("Sum = " + sum);
    }
}`,
        lineByLine: [
          { line: "int a = 10;", explanation: "In bytecode, becomes bipush 10 and istore_1." },
          { line: "int b = 20;", explanation: "In bytecode, becomes bipush 20 and istore_2." },
          { line: "int sum = a + b;", explanation: "Loads both ints onto operand stack and executes iadd." },
        ],
        expectedOutput: `Sum = 30`,
      },
    ],
    realWorldApplications: [
      "Building a .jar file on macOS and deploying it straight to Linux cloud servers.",
      "Inspecting compiled classes with `javap -c` for performance tuning.",
    ],
    visualExplanation: {
      summary: "Compilation happens once; JVM execution adapts to whichever OS hosts the program.",
      diagramType: "flow",
      nodes: [
        { label: "1. Hello.java", detail: "Human-readable Java source code." },
        { label: "2. javac Compiler", detail: "Checks syntax & types, emits Hello.class." },
        { label: "3. Hello.class (Bytecode)", detail: "Platform-independent binary instructions." },
        { label: "4. OS-Specific JVM", detail: "Verifies bytecode, interprets & JIT-compiles to native CPU instructions." },
      ],
    },
    commonMistakes: [
      { mistake: "Trying to run `java Hello.java` vs `java Hello.class`.", fix: "Pass the class name (`java Hello`), not `.class`. (Java 11+ also supports single-file `java Hello.java`)." },
    ],
    interviewConcepts: [
      "What is bytecode and what file extension does it use (.class)?",
      "Role of the Bytecode Verifier in preventing illegal memory access.",
    ],
    quickRevisionNotes: [
      "javac compiles .java -> .class (bytecode).",
      "Bytecode is the secret behind Write Once, Run Anywhere.",
      "Use `javap -c ClassName` to disassemble bytecode.",
    ],
    relatedQuestionIds: ["q-01-07"],
  },
  {
    id: "lesson-mod01-first-program",
    moduleId: "mod-01",
    chapterId: "ch-01-01",
    topicId: "mod01-first-program",
    title: "Writing, Compiling & Running Your First Program",
    difficulty: "BEGINNER",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod01-bytecode"],
    introduction:
      "Every classic Java program begins with a class and a `main` method. Understanding every keyword in `public static void main(String[] args)` removes the mystery from day one.",
    simpleExplanation:
      "`public` lets the JVM call `main` from outside the class. `static` lets the JVM call it without creating an object first. `void` means it returns nothing. `String[] args` receives command-line arguments.",
    whyItMatters:
      "A single typo in the `main` signature or a mismatch between the public class name and filename causes immediate compile or runtime errors.",
    syntax: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, JavaPath!");
    }
}`,
    codeExamples: [
      {
        title: "Hello World with Formatted Output",
        code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Welcome to JavaPath!");
        System.out.print("Line without newline -> ");
        System.out.println("Done.");
    }
}`,
        lineByLine: [
          { line: "public class Main {", explanation: "Defines the Main class. Must match Main.java." },
          { line: "public static void main(String[] args) {", explanation: "Standard JVM entry point." },
          { line: "System.out.println(...);", explanation: "Prints text followed by a newline." },
          { line: "System.out.print(...);", explanation: "Prints text without appending a newline." },
        ],
        expectedOutput: `Welcome to JavaPath!
Line without newline -> Done.`,
      },
    ],
    realWorldApplications: [
      "CLI utilities that accept flags via `String[] args`.",
      "Spring Boot applications starting from `SpringApplication.run(...)` inside `main`.",
    ],
    visualExplanation: {
      summary: "JVM locates the class, verifies `public static void main(String[] args)`, and executes statements top-to-bottom.",
      diagramType: "flow",
      nodes: [
        { label: "class Main", detail: "Container for methods and data." },
        { label: "main(String[] args)", detail: "Entry point invoked by JVM." },
        { label: "System.out.println", detail: "Sends characters to standard output stream." },
      ],
    },
    commonMistakes: [
      { mistake: "Forgetting the semicolon `;` at the end of a statement.", fix: "Every Java statement must end with `;`." },
      { mistake: "Writing `Main` in lowercase (`main` as class name) or mismatching filename.", fix: "Java is case-sensitive; `public class Main` requires `Main.java`." },
    ],
    interviewConcepts: [
      "Why must `main` be `public` and `static`?",
      "Difference between `System.out.print` and `System.out.println`.",
      "Can `main` be overloaded? Yes, but JVM only invokes `main(String[] args)`.",
    ],
    quickRevisionNotes: [
      "Java is strictly case-sensitive.",
      "`println` adds a newline; `print` stays on the same line.",
      "`String[] args` captures command-line arguments.",
    ],
    relatedQuestionIds: ["q-01-08", "q-01-09"],
  },
  {
    id: "lesson-mod01-comments",
    moduleId: "mod-01",
    chapterId: "ch-01-01",
    topicId: "mod01-comments",
    title: "Comments & Program Structure",
    difficulty: "BEGINNER",
    estimatedMinutes: 6,
    prerequisites: ["lesson-mod01-first-program"],
    introduction:
      "Comments are notes for humans that the Java compiler completely ignores. Java supports single-line, multi-line, and Javadoc comments.",
    simpleExplanation:
      "Use `//` for quick single-line notes, `/* ... */` for multi-line explanations, and `/** ... */` above classes/methods to generate HTML API documentation.",
    whyItMatters:
      "Clean, well-structured code with meaningful comments makes team collaboration and debugging dramatically easier.",
    syntax: `// Single-line comment
/* Multi-line
   comment */
/** Javadoc comment for documentation */`,
    codeExamples: [
      {
        title: "Using All Three Comment Styles",
        code: `/**
 * Demonstrates Java comment styles.
 */
public class CommentsDemo {
    public static void main(String[] args) {
        // Store the greeting message
        String msg = "Clean code!";
        /* Print the message
           to the console */
        System.out.println(msg);
    }
}`,
        lineByLine: [
          { line: "/** ... */", explanation: "Javadoc comment used by the `javadoc` tool." },
          { line: "// Store the greeting message", explanation: "Single-line comment ignored by javac." },
          { line: "/* Print ... */", explanation: "Multi-line block comment." },
        ],
        expectedOutput: `Clean code!`,
      },
    ],
    realWorldApplications: [
      "Generating official Java library documentation with `javadoc`.",
      "Temporarily disabling lines during debugging.",
    ],
    visualExplanation: {
      summary: "Compiler strips all comments during lexical analysis before generating bytecode.",
      diagramType: "table",
      nodes: [
        { label: "// ...", detail: "Single-line comment (ends at newline)." },
        { label: "/* ... */", detail: "Multi-line comment (cannot be nested!)." },
        { label: "/** ... */", detail: "Javadoc comment (supports @param, @return tags)." },
      ],
    },
    commonMistakes: [
      { mistake: "Nesting `/* /* ... */ */` block comments.", fix: "Block comments do not nest; the first `*/` closes the comment early and causes a syntax error." },
    ],
    interviewConcepts: [
      "Three types of comments in Java and when to use Javadoc.",
      "Why nested `/* */` comments fail to compile.",
    ],
    quickRevisionNotes: [
      "`//` single-line, `/* */` multi-line, `/** */` Javadoc.",
      "Comments add zero size/overhead to `.class` bytecode.",
    ],
    relatedQuestionIds: ["q-01-10"],
  },

  // ================= MODULE 02: TYPES, OPERATORS AND EXPRESSIONS =================
  {
    id: "lesson-mod02-primitives",
    moduleId: "mod-02",
    chapterId: "ch-02-01",
    topicId: "mod02-primitives",
    title: "Primitive Data Types",
    difficulty: "BEGINNER",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod01-first-program"],
    introduction:
      "Java has 8 built-in primitive data types that store raw values directly in memory: 4 integer types (`byte`, `short`, `int`, `long`), 2 floating-point types (`float`, `double`), `char`, and `boolean`.",
    simpleExplanation:
      "Think of primitives as fixed-size boxes: `byte` is a tiny 1-byte box (-128 to 127), `int` is a standard 4-byte box, `double` holds decimals with high precision, `char` holds a single 16-bit Unicode character, and `boolean` holds `true` or `false`.",
    whyItMatters:
      "Choosing the right primitive prevents integer overflow bugs, floating-point precision loss, and wasted memory in large arrays.",
    syntax: `byte b = 100;
short s = 30000;
int count = 1_000_000;
long population = 8_000_000_000L;
float price = 19.99f;
double pi = 3.1415926535;
char grade = 'A';
boolean isActive = true;`,
    codeExamples: [
      {
        title: "Declaring and Printing All 8 Primitives",
        code: `public class PrimitivesDemo {
    public static void main(String[] args) {
        byte b = 120;
        int i = 42_000;
        long l = 9_000_000_000L;
        float f = 3.14f;
        double d = 99.95;
        char c = 'J';
        boolean ok = true;
        System.out.println(b + ", " + i + ", " + l);
        System.out.println(f + ", " + d + ", " + c + ", " + ok);
    }
}`,
        lineByLine: [
          { line: "long l = 9_000_000_000L;", explanation: "Requires `L` suffix because integer literals default to `int`." },
          { line: "float f = 3.14f;", explanation: "Requires `f` suffix because decimal literals default to `double`." },
          { line: "char c = 'J';", explanation: "Single quotes denote a `char` (16-bit Unicode)." },
        ],
        expectedOutput: `120, 42000, 9000000000
3.14, 99.95, J, true`,
      },
    ],
    realWorldApplications: [
      "Using `long` for timestamps (`System.currentTimeMillis()`) and database IDs.",
      "Using `byte[]` for file I/O and network buffers.",
    ],
    visualExplanation: {
      summary: "Each primitive has an exact, platform-independent bit width in Java.",
      diagramType: "memory",
      nodes: [
        { label: "byte (8-bit)", detail: "Range: -128 to 127" },
        { label: "short (16-bit) / char (16-bit)", detail: "short: -32,768..32,767 | char: 0..65,535 (Unicode)" },
        { label: "int (32-bit) / float (32-bit)", detail: "int: ~±2.14B | float: ~6-7 decimal digits" },
        { label: "long (64-bit) / double (64-bit)", detail: "long: ~±9.22E18 | double: ~15 decimal digits" },
      ],
      visualizationId: "vis-primitives-memory",
    },
    commonMistakes: [
      { mistake: "Writing `float x = 3.14;` without `f`.", fix: "Decimal literals are `double` by default; append `f` (`3.14f`) or use `double`." },
      { mistake: "Using `int` for values over 2.14 billion without `L`.", fix: "Use `long` and append `L` to the literal." },
    ],
    interviewConcepts: [
      "Sizes and ranges of all 8 primitive types.",
      "Why `char` in Java is 2 bytes (UTF-16 Unicode) instead of 1 byte (ASCII).",
      "Why `boolean` cannot be cast to `int` in Java.",
    ],
    quickRevisionNotes: [
      "8 primitives: byte, short, int, long, float, double, char, boolean.",
      "Default integer literal = int; default decimal literal = double.",
      "Underscores like `1_000_000` improve readability.",
    ],
    relatedQuestionIds: ["q-02-01", "q-02-02"],
  },
  {
    id: "lesson-mod02-variables",
    moduleId: "mod-02",
    chapterId: "ch-02-01",
    topicId: "mod02-variables",
    title: "Variables, Scope & Lifetime",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod02-primitives"],
    introduction:
      "A variable is a named storage location in memory. In Java, where you declare a variable determines its scope (where it is visible) and lifetime (how long it exists).",
    simpleExplanation:
      "Local variables live inside a method or `{}` block and must be initialized before use. Instance variables belong to an object, and static variables belong to the class.",
    whyItMatters:
      "Understanding scope prevents 'cannot find symbol' errors and accidental variable shadowing.",
    syntax: `public class ScopeDemo {
    static int classCount = 0; // static scope
    int instanceValue = 10;    // instance scope
    public void run() {
        int local = 5;         // local scope (must be initialized)
    }
}`,
    codeExamples: [
      {
        title: "Block Scope Inside a Method",
        code: `public class ScopeDemo {
    public static void main(String[] args) {
        int outer = 10;
        if (outer > 5) {
            int inner = 20;
            System.out.println("Inside if: " + (outer + inner));
        }
        // System.out.println(inner); // Error: inner is out of scope
        System.out.println("Outside if: " + outer);
    }
}`,
        lineByLine: [
          { line: "int outer = 10;", explanation: "Visible throughout the `main` method." },
          { line: "int inner = 20;", explanation: "Created inside the `if` block; destroyed when the block exits." },
        ],
        expectedOutput: `Inside if: 30
Outside if: 10`,
      },
    ],
    realWorldApplications: [
      "Keeping loop counters scoped tightly inside `for` loops to avoid accidental reuse.",
    ],
    visualExplanation: {
      summary: "Variables are destroyed as soon as execution leaves their enclosing `{}` block.",
      diagramType: "memory",
      nodes: [
        { label: "Local Variable", detail: "Stored on Stack; no default value; lives during method/block." },
        { label: "Instance Variable", detail: "Stored on Heap inside object; has default value (0, false, null)." },
        { label: "Static Variable", detail: "Stored in Class/Method Area; shared by all instances." },
      ],
      visualizationId: "vis-variables-memory",
    },
    commonMistakes: [
      { mistake: "Using a local variable without initializing it.", fix: "Java does NOT give local variables default values—always assign them before reading." },
    ],
    interviewConcepts: [
      "Local vs Instance vs Static variables (storage, defaults, lifetime).",
      "Type inference with `var` (Java 10+) for local variables.",
    ],
    quickRevisionNotes: [
      "Local variables have NO default values.",
      "Scope is defined by the nearest enclosing `{ }` braces.",
    ],
    relatedQuestionIds: ["q-02-03"],
  },
  {
    id: "lesson-mod02-literals",
    moduleId: "mod-02",
    chapterId: "ch-02-01",
    topicId: "mod02-literals",
    title: "Literals & Constants (final)",
    difficulty: "BEGINNER",
    estimatedMinutes: 7,
    prerequisites: ["lesson-mod02-variables"],
    introduction:
      "Literals are fixed values written directly in source code (like `42`, `0xFF`, `'A'`, `\"Hi\"`). Constants use the `final` keyword so their value cannot be reassigned.",
    simpleExplanation:
      "Marking a variable `final` locks it after its first assignment—great for values like `MAX_USERS` or `PI` that should never change.",
    whyItMatters:
      "Constants eliminate 'magic numbers' and prevent accidental bugs when important configuration values are passed around.",
    syntax: `final double PI = 3.14159;
int hex = 0xFF;     // 255 in hexadecimal
int bin = 0b1010;   // 10 in binary`,
    codeExamples: [
      {
        title: "Using final Constants and Number Literals",
        code: `public class LiteralsDemo {
    public static void main(String[] args) {
        final int MAX_RETRIES = 3;
        int binaryVal = 0b1101; // 13
        int hexVal = 0x1A;      // 26
        System.out.println("Max retries: " + MAX_RETRIES);
        System.out.println("Binary + Hex: " + (binaryVal + hexVal));
    }
}`,
        lineByLine: [
          { line: "final int MAX_RETRIES = 3;", explanation: "Declares a constant; reassigning it causes a compile error." },
          { line: "int binaryVal = 0b1101;", explanation: "`0b` prefix denotes a binary literal (13)." },
          { line: "int hexVal = 0x1A;", explanation: "`0x` prefix denotes a hexadecimal literal (26)." },
        ],
        expectedOutput: `Max retries: 3
Binary + Hex: 39`,
      },
    ],
    realWorldApplications: [
      "Defining `public static final` constants for HTTP status codes or tax rates.",
    ],
    visualExplanation: {
      summary: "Java supports decimal, binary (0b), octal (0), and hex (0x) integer literals.",
      diagramType: "table",
      nodes: [
        { label: "0b1010", detail: "Binary literal = 10" },
        { label: "012", detail: "Octal literal = 10 (leading zero!)" },
        { label: "0xA", detail: "Hexadecimal literal = 10" },
        { label: "final", detail: "Prevents reassignment after initialization." },
      ],
    },
    commonMistakes: [
      { mistake: "Writing `int zip = 012;` thinking it means 12.", fix: "A leading `0` makes it octal (`012` = 10 in decimal)!" },
    ],
    interviewConcepts: [
      "Difference between `final` variable and compile-time constant.",
      "Escape sequences in char/String literals (`\\n`, `\\t`, `\\\"`).",
    ],
    quickRevisionNotes: [
      "Use UPPER_SNAKE_CASE for `final` constants.",
      "Leading `0` = octal, `0x` = hex, `0b` = binary.",
    ],
    relatedQuestionIds: ["q-02-04"],
  },
  {
    id: "lesson-mod02-type-casting",
    moduleId: "mod-02",
    chapterId: "ch-02-01",
    topicId: "mod02-type-casting",
    title: "Type Conversion & Casting",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod02-primitives"],
    introduction:
      "Type conversion changes a value from one data type to another. Widening (smaller -> larger type) happens automatically; narrowing (larger -> smaller type) requires an explicit cast.",
    simpleExplanation:
      "Pouring water from a small cup (`int`) into a big bucket (`double`) is safe and automatic. Pouring from a big bucket (`double`) into a small cup (`int`) risks spilling (losing decimals), so Java forces you to write `(int)` explicitly.",
    whyItMatters:
      "Silent truncation and integer division (`5 / 2 == 2`) are among the most common bugs in beginner Java programs.",
    syntax: `int a = 10;
double d = a;         // Widening (automatic): 10.0
double pi = 3.99;
int truncated = (int) pi; // Narrowing (explicit): 3`,
    codeExamples: [
      {
        title: "Widening, Narrowing & Arithmetic Promotion",
        code: `public class CastingDemo {
    public static void main(String[] args) {
        int total = 7;
        int count = 2;
        double wrongAvg = total / count;          // 3.0 (int division first!)
        double rightAvg = (double) total / count; // 3.5
        int narrowed = (int) 9.87;                // 9
        System.out.println("wrongAvg: " + wrongAvg);
        System.out.println("rightAvg: " + rightAvg);
        System.out.println("narrowed: " + narrowed);
    }
}`,
        lineByLine: [
          { line: "double wrongAvg = total / count;", explanation: "Both operands are `int`, so `7 / 2` yields `3`, then widens to `3.0`." },
          { line: "double rightAvg = (double) total / count;", explanation: "Casts `total` to `double` first, promoting `count` to `double` -> `3.5`." },
          { line: "int narrowed = (int) 9.87;", explanation: "Truncates the fractional part (does NOT round!)." },
        ],
        expectedOutput: `wrongAvg: 3.0
rightAvg: 3.5
narrowed: 9`,
      },
    ],
    realWorldApplications: [
      "Calculating percentages and averages accurately from integer counts.",
    ],
    visualExplanation: {
      summary: "Widening order: byte -> short -> int -> long -> float -> double (and char -> int).",
      diagramType: "flow",
      nodes: [
        { label: "byte (8)", detail: "Auto-widens to short/int" },
        { label: "int (32)", detail: "Auto-widens to long/float/double" },
        { label: "double (64)", detail: "Requires explicit (int) cast to narrow" },
      ],
    },
    commonMistakes: [
      { mistake: "Expecting `(int) 9.9` to round to `10`.", fix: "Casting truncates toward zero (`(int) 9.9 == 9`). Use `Math.round()` to round." },
      { mistake: "Writing `byte b = 10; b = b + 1;`", fix: "`b + 1` promotes to `int`, so it needs `b = (byte)(b + 1);` or `b += 1;`." },
    ],
    interviewConcepts: [
      "Automatic type promotion in expressions (`byte`/`short`/`char` promote to `int`).",
      "Why `b += 1` compiles when `b = b + 1` does not (compound assignment includes an implicit cast).",
    ],
    quickRevisionNotes: [
      "Widening = automatic, lossless (mostly).",
      "Narrowing = explicit `(targetType)`, may lose precision or overflow.",
    ],
    relatedQuestionIds: ["q-02-05", "q-02-06"],
  },
  {
    id: "lesson-mod02-arithmetic",
    moduleId: "mod-02",
    chapterId: "ch-02-02",
    topicId: "mod02-arithmetic",
    title: "Arithmetic & Unary Operators",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod02-type-casting"],
    introduction:
      "Java provides standard arithmetic operators (`+`, `-`, `*`, `/`, `%`), compound assignments (`+=`, `-=`), and unary increment/decrement (`++`, `--`).",
    simpleExplanation:
      "`%` (modulo) gives the remainder of division (`10 % 3 == 1`). With `++x` (pre-increment), `x` increases before its value is used; with `x++` (post-increment), the old value is used first, then `x` increases.",
    whyItMatters:
      "Modulo powers even/odd checks, circular buffers, and digit extraction (`n % 10`). Pre vs post increment appears in nearly every Java output-prediction test.",
    syntax: `int x = 5;
int a = ++x; // x becomes 6, a is 6
int b = x++; // b is 6, then x becomes 7`,
    codeExamples: [
      {
        title: "Modulo and Pre/Post Increment",
        code: `public class ArithmeticDemo {
    public static void main(String[] args) {
        int n = 17;
        System.out.println("17 / 5 = " + (n / 5));
        System.out.println("17 % 5 = " + (n % 5));
        int x = 5;
        System.out.println("x++ = " + (x++)); // prints 5
        System.out.println("++x = " + (++x)); // prints 7
    }
}`,
        lineByLine: [
          { line: "n / 5", explanation: "Integer division yields quotient `3`." },
          { line: "n % 5", explanation: "Remainder is `2`." },
          { line: "x++", explanation: "Uses 5, then increments x to 6." },
          { line: "++x", explanation: "Increments x to 7, then uses 7." },
        ],
        expectedOutput: `17 / 5 = 3
17 % 5 = 2
x++ = 5
++x = 7`,
      },
    ],
    realWorldApplications: [
      "Extracting digits (`num % 10`, `num / 10`).",
      "Pagination and wrapping array indices (`(idx + 1) % length`).",
    ],
    visualExplanation: {
      summary: "Pre-increment updates first; post-increment returns old value then updates.",
      diagramType: "flow",
      nodes: [
        { label: "++x (Pre)", detail: "1. Increment x -> 2. Return new x" },
        { label: "x++ (Post)", detail: "1. Save old x -> 2. Increment x -> 3. Return old x" },
      ],
      visualizationId: "vis-operators-expr",
    },
    commonMistakes: [
      { mistake: "Integer division by zero `5 / 0`.", fix: "Throws `ArithmeticException: / by zero` (whereas `5.0 / 0` yields `Infinity`)." },
    ],
    interviewConcepts: [
      "Difference between `++x` and `x++` in expressions.",
      "Integer `/ by zero` vs floating-point `Infinity` / `NaN`.",
    ],
    quickRevisionNotes: [
      "`%` returns remainder; sign follows the dividend in Java (`-7 % 3 == -1`).",
      "Prefer simple `x++;` on its own line for readability.",
    ],
    relatedQuestionIds: ["q-02-07"],
  },
  {
    id: "lesson-mod02-relational-logical",
    moduleId: "mod-02",
    chapterId: "ch-02-02",
    topicId: "mod02-relational-logical",
    title: "Relational & Logical Operators",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod02-arithmetic"],
    introduction:
      "Relational operators (`==`, `!=`, `<`, `>`, `<=`, `>=`) compare values and return a `boolean`. Logical operators (`&&`, `||`, `!`) combine boolean expressions.",
    simpleExplanation:
      "`&&` (AND) is true only if both sides are true. `||` (OR) is true if at least one side is true. Both use short-circuiting: if the left side already determines the answer, Java skips evaluating the right side!",
    whyItMatters:
      "Short-circuiting (`obj != null && obj.isValid()`) is one of the most important idioms in Java to prevent `NullPointerException`.",
    syntax: `boolean canDrive = (age >= 18) && hasLicense;
boolean isWeekend = isSaturday || isSunday;`,
    codeExamples: [
      {
        title: "Short-Circuit Guard in Action",
        code: `public class LogicalDemo {
    public static void main(String[] args) {
        int count = 0;
        int total = 100;
        if (count != 0 && (total / count) > 5) {
            System.out.println("High average");
        } else {
            System.out.println("Safe! Division by zero was skipped.");
        }
    }
}`,
        lineByLine: [
          { line: "count != 0 && (total / count) > 5", explanation: "Left side is false, so `&&` short-circuits and never evaluates `total / 0`." },
        ],
        expectedOutput: `Safe! Division by zero was skipped.`,
      },
    ],
    realWorldApplications: [
      "Null-safe checks: `if (user != null && user.isActive())`.",
      "Range validation: `if (score >= 0 && score <= 100)`.",
    ],
    visualExplanation: {
      summary: "Short-circuit evaluation stops as soon as the outcome is guaranteed.",
      diagramType: "flow",
      nodes: [
        { label: "A && B", detail: "If A is false -> immediately false (B skipped)." },
        { label: "A || B", detail: "If A is true -> immediately true (B skipped)." },
      ],
    },
    commonMistakes: [
      { mistake: "Writing `1 <= x <= 10` like in math.", fix: "In Java, write `x >= 1 && x <= 10`." },
      { mistake: "Using `=` (assignment) instead of `==` (comparison).", fix: "Use `==` to compare primitives." },
    ],
    interviewConcepts: [
      "Difference between `&&` (short-circuit) and `&` (non-short-circuit / bitwise).",
    ],
    quickRevisionNotes: [
      "`==` compares primitive values (or object references, not String contents!).",
      "`&&` and `||` short-circuit.",
    ],
    relatedQuestionIds: ["q-02-08"],
  },
  {
    id: "lesson-mod02-bitwise",
    moduleId: "mod-02",
    chapterId: "ch-02-02",
    topicId: "mod02-bitwise",
    title: "Bitwise & Shift Operators",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod02-relational-logical"],
    introduction:
      "Bitwise operators (`&`, `|`, `^`, `~`) and shift operators (`<<`, `>>`, `>>>`) manipulate the individual binary bits of integer types.",
    simpleExplanation:
      "`<< 1` shifts bits left by 1 (multiplying by 2). `>> 1` shifts right preserving the sign bit (dividing by 2). `>>>` is unsigned right shift, filling the left with `0` even for negative numbers. `^` (XOR) is 1 when bits differ.",
    whyItMatters:
      "Bitwise ops power bitmasks/permissions, fast power-of-2 math, hashing, and classic interview problems like finding the single non-duplicate element with XOR.",
    syntax: `int a = 5;  // 0101
int b = 3;  // 0011
// a & b = 1 (0001), a | b = 7 (0111), a ^ b = 6 (0110)`,
    codeExamples: [
      {
        title: "Bitwise Operations & Even/Odd Check",
        code: `public class BitwiseDemo {
    public static void main(String[] args) {
        int a = 5, b = 3;
        System.out.println("5 & 3 = " + (a & b));
        System.out.println("5 | 3 = " + (a | b));
        System.out.println("5 ^ 3 = " + (a ^ b));
        System.out.println("5 << 1 = " + (a << 1));
        System.out.println("Is 7 odd? " + ((7 & 1) == 1));
    }
}`,
        lineByLine: [
          { line: "a & b", explanation: "Bitwise AND: only bit 0 is 1 in both 5 and 3." },
          { line: "a ^ b", explanation: "XOR: bits that differ become 1 -> 0110 (6)." },
          { line: "a << 1", explanation: "Left shift by 1 multiplies 5 by 2 -> 10." },
          { line: "(7 & 1) == 1", explanation: "Checks the least significant bit to test oddness." },
        ],
        expectedOutput: `5 & 3 = 1
5 | 3 = 7
5 ^ 3 = 6
5 << 1 = 10
Is 7 odd? true`,
      },
    ],
    realWorldApplications: [
      "UNIX file permissions and feature-flag bitmasks.",
      "XOR tricks in competitive programming and cryptography.",
    ],
    visualExplanation: {
      summary: "Bitwise operators align two 32-bit integers column by column.",
      diagramType: "table",
      nodes: [
        { label: "& (AND)", detail: "1 only if both bits are 1." },
        { label: "| (OR)", detail: "1 if either bit is 1." },
        { label: "^ (XOR)", detail: "1 if bits are different (x ^ x = 0)." },
        { label: "<< / >> / >>>", detail: "Left shift / Signed right shift / Unsigned right shift." },
      ],
    },
    commonMistakes: [
      { mistake: "Confusing `>>` and `>>>` on negative numbers.", fix: "`>>` fills left bits with the sign bit (1); `>>>` always fills with 0." },
    ],
    interviewConcepts: [
      "Checking if a number is a power of 2: `n > 0 && (n & (n - 1)) == 0`.",
      "Difference between `>>` and `>>>`.",
    ],
    quickRevisionNotes: [
      "`x ^ x == 0` and `x ^ 0 == x`.",
      "`<< k` multiplies by 2^k; `>> k` divides by 2^k.",
    ],
    relatedQuestionIds: ["q-02-09"],
  },
  {
    id: "lesson-mod02-ternary-precedence",
    moduleId: "mod-02",
    chapterId: "ch-02-02",
    topicId: "mod02-ternary-precedence",
    title: "Ternary Operator & Operator Precedence",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod02-relational-logical"],
    introduction:
      "The ternary operator `condition ? expr1 : expr2` is a concise expression-level `if-else`. Operator precedence determines which operator is evaluated first when multiple appear in one expression.",
    simpleExplanation:
      "Just like multiplication happens before addition in math, `*`, `/`, `%` happen before `+`, `-`, which happen before `==`, which happens before `&&`, `||`, and `=`. When in doubt, use parentheses `(...)`!",
    whyItMatters:
      "Misunderstanding precedence (such as `\"Sum: \" + 2 + 3` yielding `\"Sum: 23\"`) causes subtle bugs.",
    syntax: `int max = (a > b) ? a : b;`,
    codeExamples: [
      {
        title: "Ternary & String Concatenation Precedence",
        code: `public class PrecedenceDemo {
    public static void main(String[] args) {
        int score = 78;
        String status = (score >= 50) ? "PASS" : "FAIL";
        System.out.println("Status: " + status);
        System.out.println("Concat: " + 2 + 3);
        System.out.println("Added: " + (2 + 3));
    }
}`,
        lineByLine: [
          { line: "(score >= 50) ? \"PASS\" : \"FAIL\"", explanation: "Evaluates condition; returns \"PASS\" since 78 >= 50." },
          { line: "\"Concat: \" + 2 + 3", explanation: "Left-to-right: `\"Concat: 2\" + 3` becomes `\"Concat: 23\"`." },
          { line: "\"Added: \" + (2 + 3)", explanation: "Parentheses force addition first -> `\"Added: 5\"`." },
        ],
        expectedOutput: `Status: PASS
Concat: 23
Added: 5`,
      },
    ],
    realWorldApplications: [
      "Clean inline defaults: `String name = input != null ? input : \"Guest\";`.",
    ],
    visualExplanation: {
      summary: "Higher precedence operators bind tighter; parentheses override everything.",
      diagramType: "hierarchy",
      nodes: [
        { label: "1. Postfix & Unary", detail: "expr++, ++expr, !" },
        { label: "2. Multiplicative -> Additive", detail: "*, /, % before +, -" },
        { label: "3. Relational -> Logical", detail: "<, >, == before && before ||" },
        { label: "4. Ternary -> Assignment", detail: "?: before =, +=" },
      ],
    },
    commonMistakes: [
      { mistake: "Deeply nesting ternary operators (`a ? b : c ? d : e`).", fix: "Use `if-else` when there are more than 2 branches for readability." },
    ],
    interviewConcepts: [
      "Left-to-right vs right-to-left associativity (`=` and `?:` are right-associative).",
    ],
    quickRevisionNotes: [
      "Parentheses `()` make intent crystal clear and prevent precedence bugs.",
    ],
    relatedQuestionIds: ["q-02-10"],
  },

  // ================= MODULE 03: CONTROL FLOW =================
  {
    id: "lesson-mod03-if-else",
    moduleId: "mod-03",
    chapterId: "ch-03-01",
    topicId: "mod03-if-else",
    title: "if, if-else, and else-if Ladder",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod02-relational-logical"],
    introduction:
      "Selection statements let your program choose different execution paths based on boolean conditions.",
    simpleExplanation:
      "`if` runs a block when its condition is `true`. `else` handles the `false` case. An `else if` ladder checks multiple mutually exclusive conditions from top to bottom and runs only the first matching branch.",
    whyItMatters:
      "Decision-making is the core of all business logic—from grading systems to authentication checks.",
    syntax: `if (condition1) {
    // runs if condition1 is true
} else if (condition2) {
    // runs if condition1 is false and condition2 is true
} else {
    // runs if all above are false
}`,
    codeExamples: [
      {
        title: "Grade Calculator with else-if Ladder",
        code: `public class GradeDemo {
    public static void main(String[] args) {
        int marks = 84;
        if (marks >= 90) {
            System.out.println("Grade: A");
        } else if (marks >= 75) {
            System.out.println("Grade: B");
        } else if (marks >= 60) {
            System.out.println("Grade: C");
        } else {
            System.out.println("Grade: D");
        }
    }
}`,
        lineByLine: [
          { line: "if (marks >= 90)", explanation: "84 >= 90 is false, moves to next condition." },
          { line: "else if (marks >= 75)", explanation: "84 >= 75 is true! Prints Grade: B and skips remaining branches." },
        ],
        expectedOutput: `Grade: B`,
      },
    ],
    realWorldApplications: [
      "Discount tiers, access control, and input validation.",
    ],
    visualExplanation: {
      summary: "Execution enters at most one branch in an if / else-if / else chain.",
      diagramType: "flow",
      nodes: [
        { label: "Condition 1?", detail: "True -> Branch 1 -> Exit" },
        { label: "Condition 2?", detail: "True -> Branch 2 -> Exit" },
        { label: "else", detail: "Fallback -> Exit" },
      ],
      visualizationId: "vis-conditionals",
    },
    commonMistakes: [
      { mistake: "Omitting `{ }` braces on multi-line `if` bodies.", fix: "Always use `{ }` braces to avoid dangling-else bugs." },
      { mistake: "Adding a semicolon right after `if (cond);`.", fix: "That creates an empty body and runs the next block unconditionally!" },
    ],
    interviewConcepts: [
      "Dangling-else problem and why braces prevent it.",
      "Condition must be strictly `boolean` (unlike C/C++, `if (1)` does not compile).",
    ],
    quickRevisionNotes: [
      "Only `boolean` expressions are allowed in `if (...)`.",
      "Order `else if` conditions from most specific to most general.",
    ],
    relatedQuestionIds: ["q-03-01", "q-03-02"],
  },
  {
    id: "lesson-mod03-switch",
    moduleId: "mod-03",
    chapterId: "ch-03-01",
    topicId: "mod03-switch",
    title: "switch Statement & Switch Expressions",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod03-if-else"],
    introduction:
      "`switch` cleanly dispatches execution based on a single variable's value (`int`, `char`, `String`, `enum`). Modern Java (14+) also supports arrow-syntax switch expressions that return a value without fall-through.",
    simpleExplanation:
      "Classic `switch` jumps to a matching `case` and continues falling through until it hits `break`. Modern `case X -> ...` syntax automatically prevents fall-through and can return a value directly.",
    whyItMatters:
      "Switch expressions eliminate verbose `else-if` chains and prevent accidental fall-through bugs.",
    syntax: `String result = switch (day) {
    case 1, 7 -> "Weekend";
    case 2, 3, 4, 5, 6 -> "Weekday";
    default -> "Invalid";
};`,
    codeExamples: [
      {
        title: "Modern Switch Expression",
        code: `public class SwitchDemo {
    public static void main(String[] args) {
        String role = "ADMIN";
        String access = switch (role) {
            case "ADMIN" -> "Full Access";
            case "EDITOR" -> "Write Access";
            case "VIEWER" -> "Read-Only";
            default -> "No Access";
        };
        System.out.println(role + " -> " + access);
    }
}`,
        lineByLine: [
          { line: "String access = switch (role) {", explanation: "Switch expression evaluates to a String." },
          { line: "case \"ADMIN\" -> \"Full Access\";", explanation: "Arrow syntax: no `break` needed, no fall-through." },
          { line: "};", explanation: "Semicolon required because the switch is an assignment expression." },
        ],
        expectedOutput: `ADMIN -> Full Access`,
      },
    ],
    realWorldApplications: [
      "Command routers, menu selection, state machines, and HTTP status handling.",
    ],
    visualExplanation: {
      summary: "Classic switch needs `break` to stop fall-through; arrow switch `->` does not fall through.",
      diagramType: "table",
      nodes: [
        { label: "Classic switch", detail: "Uses `case X:` and requires `break;`." },
        { label: "Arrow switch (Java 14+)", detail: "Uses `case X ->` with zero fall-through; can yield values." },
      ],
    },
    commonMistakes: [
      { mistake: "Forgetting `break` in a classic `case:` block.", fix: "Execution falls through into the next `case` unless `break` or `->` is used." },
    ],
    interviewConcepts: [
      "Supported types in `switch` (`byte`, `short`, `char`, `int`, `String`, `enum`, and pattern matching in Java 21).",
      "Difference between `switch` statement and `switch` expression (`yield`).",
    ],
    quickRevisionNotes: [
      "`float`, `double`, `long`, and `boolean` cannot be used in classic `switch`.",
      "Prefer `case X ->` arrow syntax in modern Java.",
    ],
    relatedQuestionIds: ["q-03-03", "q-03-04"],
  },
  {
    id: "lesson-mod03-while-dowhile",
    moduleId: "mod-03",
    chapterId: "ch-03-02",
    topicId: "mod03-while-dowhile",
    title: "while and do-while Loops",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod03-if-else"],
    introduction:
      "Loops repeat a block of code as long as a condition holds true. `while` checks the condition before each iteration; `do-while` checks after, guaranteeing at least one execution.",
    simpleExplanation:
      "Use `while` when you don't know upfront how many times you'll repeat (e.g., processing digits of a number). Use `do-while` when the body must run at least once (e.g., prompting a menu).",
    whyItMatters:
      "Digit-by-digit math, reading streams until EOF, and convergence algorithms all rely on `while` loops.",
    syntax: `while (condition) {
    // 0 or more times
}

do {
    // 1 or more times
} while (condition);`,
    codeExamples: [
      {
        title: "Reversing Digits with a while Loop",
        code: `public class WhileDemo {
    public static void main(String[] args) {
        int num = 1234;
        int reversed = 0;
        while (num > 0) {
            int digit = num % 10;
            reversed = reversed * 10 + digit;
            num /= 10;
        }
        System.out.println("Reversed: " + reversed);
    }
}`,
        lineByLine: [
          { line: "while (num > 0) {", explanation: "Continues as long as digits remain." },
          { line: "int digit = num % 10;", explanation: "Extracts the last digit." },
          { line: "num /= 10;", explanation: "Drops the last digit so the loop eventually terminates." },
        ],
        expectedOutput: `Reversed: 4321`,
      },
    ],
    realWorldApplications: [
      "Reading lines from a file or network socket until null.",
      "Retry loops with backoff.",
    ],
    visualExplanation: {
      summary: "`while` is entry-controlled; `do-while` is exit-controlled.",
      diagramType: "flow",
      nodes: [
        { label: "while: Check -> Body", detail: "May run 0 times if initially false." },
        { label: "do-while: Body -> Check", detail: "Always runs at least 1 time." },
      ],
      visualizationId: "vis-loops",
    },
    commonMistakes: [
      { mistake: "Forgetting to update the loop variable inside `while`.", fix: "Ensure the condition eventually becomes false to avoid an infinite loop." },
      { mistake: "Forgetting the semicolon `;` after `while (cond);` in `do-while`.", fix: "`do { ... } while (cond);` requires a trailing semicolon." },
    ],
    interviewConcepts: [
      "Entry-controlled (`while`, `for`) vs Exit-controlled (`do-while`) loops.",
    ],
    quickRevisionNotes: [
      "`while`: 0+ iterations.",
      "`do-while`: 1+ iterations (ends with `;`).",
    ],
    relatedQuestionIds: ["q-03-05"],
  },
  {
    id: "lesson-mod03-for-loop",
    moduleId: "mod-03",
    chapterId: "ch-03-02",
    topicId: "mod03-for-loop",
    title: "for Loop & Enhanced for-each Loop",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod03-while-dowhile"],
    introduction:
      "The `for` loop bundles initialization, condition, and update into one header—ideal when the iteration count is known. The enhanced `for-each` loop cleanly iterates over every element of an array or collection.",
    simpleExplanation:
      "Standard `for (int i = 0; i < n; i++)` gives you the index `i`. Enhanced `for (int val : arr)` gives you each value directly without worrying about index bounds.",
    whyItMatters:
      "90% of array and collection traversals use `for` or `for-each`.",
    syntax: `for (int i = 0; i < 5; i++) { ... }
for (int item : array) { ... }`,
    codeExamples: [
      {
        title: "Sum with Standard for and Enhanced for-each",
        code: `public class ForLoopDemo {
    public static void main(String[] args) {
        int[] nums = {10, 20, 30, 40};
        int sum = 0;
        for (int n : nums) {
            sum += n;
        }
        System.out.println("Sum = " + sum);
    }
}`,
        lineByLine: [
          { line: "for (int n : nums)", explanation: "Assigns each element of `nums` to `n` in order." },
          { line: "sum += n;", explanation: "Accumulates the total." },
        ],
        expectedOutput: `Sum = 100`,
      },
    ],
    realWorldApplications: [
      "Iterating over database result lists, arrays, and ranges.",
    ],
    visualExplanation: {
      summary: "for-loop lifecycle: Init (once) -> Check -> Body -> Update -> Check...",
      diagramType: "flow",
      nodes: [
        { label: "1. Initialization", detail: "Runs once at start (e.g., int i = 0)." },
        { label: "2. Condition", detail: "Checked before every iteration." },
        { label: "3. Body & Update", detail: "Executes body, then runs i++." },
      ],
    },
    commonMistakes: [
      { mistake: "Off-by-one error: `i <= arr.length` instead of `i < arr.length`.", fix: "Valid indices are `0` to `length - 1`." },
      { mistake: "Trying to modify array elements via `for (int x : arr) { x = 0; }`.", fix: "`x` is a local copy; use an indexed `for` loop to mutate array slots." },
    ],
    interviewConcepts: [
      "When to use `for` vs `for-each` (index access, reverse iteration, mutation).",
    ],
    quickRevisionNotes: [
      "`for-each` is read-only for primitives and doesn't expose the index.",
    ],
    relatedQuestionIds: ["q-03-06"],
  },
  {
    id: "lesson-mod03-nested-loops",
    moduleId: "mod-03",
    chapterId: "ch-03-02",
    topicId: "mod03-nested-loops",
    title: "Nested Loops & Pattern Logic",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod03-for-loop"],
    introduction:
      "A nested loop is a loop inside another loop. For every single iteration of the outer loop, the inner loop runs completely from start to finish.",
    simpleExplanation:
      "Think of a clock: for each hour (outer loop), the minute hand (inner loop) completes 60 steps. In programming, outer loops often represent rows and inner loops represent columns.",
    whyItMatters:
      "2D matrices, sorting algorithms (Bubble/Insertion Sort), and grid problems all depend on nested loops.",
    syntax: `for (int row = 1; row <= n; row++) {
    for (int col = 1; col <= row; col++) {
        System.out.print("* ");
    }
    System.out.println();
}`,
    codeExamples: [
      {
        title: "Right-Triangle Star Pattern",
        code: `public class PatternDemo {
    public static void main(String[] args) {
        int n = 4;
        for (int row = 1; row <= n; row++) {
            for (int col = 1; col <= row; col++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}`,
        lineByLine: [
          { line: "for (int row = 1; row <= n; row++)", explanation: "Controls the 4 rows." },
          { line: "for (int col = 1; col <= row; col++)", explanation: "Prints `row` stars on each row." },
          { line: "System.out.println();", explanation: "Moves cursor to the next line after finishing a row." },
        ],
        expectedOutput: `* 
* * 
* * * 
* * * * `,
      },
    ],
    realWorldApplications: [
      "Image pixel processing (width x height).",
      "Comparing all pairs of elements in an array.",
    ],
    visualExplanation: {
      summary: "Total iterations = outer iterations × inner iterations (O(n²) when both depend on n).",
      diagramType: "table",
      nodes: [
        { label: "Outer Loop (row)", detail: "Moves vertically down rows." },
        { label: "Inner Loop (col)", detail: "Moves horizontally across columns for the current row." },
      ],
    },
    commonMistakes: [
      { mistake: "Reusing the same loop variable `i` in both outer and inner loops.", fix: "Use distinct names (`i` and `j`, or `row` and `col`)." },
    ],
    interviewConcepts: [
      "Time complexity of nested loops (O(n × m) or O(n²)).",
    ],
    quickRevisionNotes: [
      "Outer loop = rows; inner loop = columns.",
      "Always print newline after the inner loop finishes.",
    ],
    relatedQuestionIds: ["q-03-07"],
  },
  {
    id: "lesson-mod03-jump",
    moduleId: "mod-03",
    chapterId: "ch-03-02",
    topicId: "mod03-jump",
    title: "break, continue, and return Statements",
    difficulty: "BEGINNER",
    estimatedMinutes: 7,
    prerequisites: ["lesson-mod03-for-loop"],
    introduction:
      "Jump statements alter normal sequential loop or method execution: `break` exits a loop/switch immediately, `continue` skips to the next iteration, and `return` exits the current method.",
    simpleExplanation:
      "`break` = emergency exit out of the loop. `continue` = skip just this round and jump to the next iteration. `return` = exit the entire method right now.",
    whyItMatters:
      "Early exits make search loops faster and guard clauses cleaner.",
    syntax: `for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) continue; // skip evens
    if (i == 7) break;        // stop at 7
    System.out.print(i + " ");
}`,
    codeExamples: [
      {
        title: "Filtering and Early Exit with continue & break",
        code: `public class JumpDemo {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) continue;
            if (i > 7) break;
            System.out.print(i + " ");
        }
    }
}`,
        lineByLine: [
          { line: "if (i % 2 == 0) continue;", explanation: "Skips even numbers 2, 4, 6..." },
          { line: "if (i > 7) break;", explanation: "Terminates the loop as soon as `i` reaches 9." },
        ],
        expectedOutput: `1 3 5 7 `,
      },
    ],
    realWorldApplications: [
      "Stopping a linear search as soon as the target item is found.",
    ],
    visualExplanation: {
      summary: "`break` exits the innermost loop; labeled `break outer;` can exit nested loops.",
      diagramType: "flow",
      nodes: [
        { label: "continue", detail: "Jumps to loop update/condition." },
        { label: "break", detail: "Jumps to statement after loop." },
        { label: "return", detail: "Exits the entire enclosing method." },
      ],
    },
    commonMistakes: [
      { mistake: "Expecting `break` inside an inner loop to exit the outer loop.", fix: "It only breaks the innermost loop unless you use a labeled break (`break outer;`)." },
    ],
    interviewConcepts: [
      "Difference between `break`, `continue`, and `return`.",
      "Labeled `break` and `continue` in nested loops.",
    ],
    quickRevisionNotes: [
      "`break` = stop loop; `continue` = skip iteration; `return` = exit method.",
    ],
    relatedQuestionIds: ["q-03-08"],
  },

  // ================= MODULE 04: METHODS =================
  {
    id: "lesson-mod04-defining-calling",
    moduleId: "mod-04",
    chapterId: "ch-04-01",
    topicId: "mod04-defining-calling",
    title: "Defining & Calling Methods",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod03-jump"],
    introduction:
      "A method is a named, reusable block of code that performs a specific task. Methods help break large programs into clean, testable pieces.",
    simpleExplanation:
      "Instead of copy-pasting the same 10 lines in five places, put them in a method once and call it by name whenever needed.",
    whyItMatters:
      "Modular methods eliminate code duplication (DRY principle) and make debugging and testing effortless.",
    syntax: `public static void greet(String name) {
    System.out.println("Hello, " + name);
}`,
    codeExamples: [
      {
        title: "Defining and Calling a Helper Method",
        code: `public class MethodDemo {
    static void printBanner(String title) {
        System.out.println("=== " + title + " ===");
    }

    public static void main(String[] args) {
        printBanner("Start");
        printBanner("Finish");
    }
}`,
        lineByLine: [
          { line: "static void printBanner(String title)", explanation: "Defines a static method taking a String and returning nothing (`void`)." },
          { line: "printBanner(\"Start\");", explanation: "Calls the method with argument \"Start\"." },
        ],
        expectedOutput: `=== Start ===
=== Finish ===`,
      },
    ],
    realWorldApplications: [
      "Service methods like `calculateTax()`, `sendEmail()`, `validateInput()`.",
    ],
    visualExplanation: {
      summary: "Calling a method pauses the caller, executes the method body, and resumes right after the call.",
      diagramType: "flow",
      nodes: [
        { label: "main() calls printBanner()", detail: "Control transfers to printBanner." },
        { label: "printBanner() executes", detail: "Runs its body and returns." },
        { label: "main() resumes", detail: "Continues with the next statement." },
      ],
      visualizationId: "vis-method-call-stack",
    },
    commonMistakes: [
      { mistake: "Defining a method inside another method.", fix: "Java does not allow nested methods; define methods directly inside a class." },
    ],
    interviewConcepts: [
      "Parts of a method signature (name + parameter types).",
      "Why `static` methods can be called directly from `main` without an object.",
    ],
    quickRevisionNotes: [
      "Methods live inside classes, never inside other methods.",
      "Signature = method name + parameter list (return type is NOT part of signature).",
    ],
    relatedQuestionIds: ["q-04-01"],
  },
  {
    id: "lesson-mod04-parameters-return",
    moduleId: "mod-04",
    chapterId: "ch-04-01",
    topicId: "mod04-parameters-return",
    title: "Parameters, Arguments & Return Values",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod04-defining-calling"],
    introduction:
      "Parameters are variables declared in a method's header; arguments are the actual values passed when calling it. Non-`void` methods send a result back using `return`.",
    simpleExplanation:
      "Think of a method like a vending machine: arguments are the coins you put in, and the `return` value is the snack you get back.",
    whyItMatters:
      "Returning values lets methods compose cleanly (`int total = add(a, b) * 2;`).",
    syntax: `static int square(int n) {
    return n * n;
}`,
    codeExamples: [
      {
        title: "Method Returning a Computed Value",
        code: `public class ReturnDemo {
    static int maxOfTwo(int a, int b) {
        if (a > b) return a;
        return b;
    }

    public static void main(String[] args) {
        int larger = maxOfTwo(14, 29);
        System.out.println("Larger: " + larger);
    }
}`,
        lineByLine: [
          { line: "static int maxOfTwo(int a, int b)", explanation: "Promises to return an `int` on every execution path." },
          { line: "if (a > b) return a;", explanation: "Early return if `a` is larger." },
          { line: "return b;", explanation: "Fallback return otherwise." },
        ],
        expectedOutput: `Larger: 29`,
      },
    ],
    realWorldApplications: [
      "Pure calculation functions like `computeDiscount(price, rate)`.",
    ],
    visualExplanation: {
      summary: "Every code path in a non-void method must reach a `return` statement.",
      diagramType: "flow",
      nodes: [
        { label: "Arguments (14, 29)", detail: "Copied into parameters a and b." },
        { label: "return b", detail: "Sends 29 back to the caller." },
      ],
    },
    commonMistakes: [
      { mistake: "Missing a `return` in an `else` branch of a non-void method.", fix: "Ensure every possible branch returns a value of the declared type." },
    ],
    interviewConcepts: [
      "Parameter vs Argument.",
      "Unreachable code error after `return`.",
    ],
    quickRevisionNotes: [
      "Parameter = placeholder in declaration; Argument = actual value passed.",
      "`void` methods can use bare `return;` to exit early.",
    ],
    relatedQuestionIds: ["q-04-02"],
  },
  {
    id: "lesson-mod04-pass-by-value",
    moduleId: "mod-04",
    chapterId: "ch-04-01",
    topicId: "mod04-pass-by-value",
    title: "Pass-by-Value & Call Stack",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod04-parameters-return"],
    introduction:
      "Java is strictly **pass-by-value**. When you pass a variable to a method, Java copies its value into a new stack frame.",
    simpleExplanation:
      "For primitives, Java copies the number—changing the parameter inside the method does NOT change the caller's variable. For objects/arrays, Java copies the *reference* (address), so you can mutate the object's contents, though reassigning the parameter won't affect the caller.",
    whyItMatters:
      "Knowing why `swap(a, b)` doesn't swap two `int`s in Java saves hours of confusion.",
    syntax: `static void tryChange(int x) { x = 99; } // caller's variable stays unchanged`,
    codeExamples: [
      {
        title: "Pass-by-Value with Primitive vs Array",
        code: `public class PassByValueDemo {
    static void modifyPrimitive(int x) {
        x = 999;
    }

    static void modifyArray(int[] arr) {
        arr[0] = 999; // mutates shared array on heap
    }

    public static void main(String[] args) {
        int n = 10;
        modifyPrimitive(n);
        System.out.println("Primitive after call: " + n);

        int[] nums = {10, 20};
        modifyArray(nums);
        System.out.println("Array[0] after call: " + nums[0]);
    }
}`,
        lineByLine: [
          { line: "modifyPrimitive(n);", explanation: "Copies `10` into `x`. Changing `x` leaves `n` as `10`." },
          { line: "modifyArray(nums);", explanation: "Copies the heap address of `nums`. `arr[0] = 999` mutates the same array." },
        ],
        expectedOutput: `Primitive after call: 10
Array[0] after call: 999`,
      },
    ],
    realWorldApplications: [
      "Understanding how helper methods can sort an array in-place.",
    ],
    visualExplanation: {
      summary: "Each method call pushes a new Stack Frame; frames pop when methods return.",
      diagramType: "memory",
      nodes: [
        { label: "main() Frame", detail: "Holds `n = 10` and `nums -> @Heap1`." },
        { label: "modifyArray() Frame", detail: "Holds `arr -> @Heap1` (copied reference)." },
      ],
      visualizationId: "vis-stack-frames",
    },
    commonMistakes: [
      { mistake: "Claiming 'Java passes objects by reference'.", fix: "Java passes *object references by value*." },
    ],
    interviewConcepts: [
      "Why Java is strictly pass-by-value (even for objects).",
      "What happens on the JVM Call Stack during nested method calls.",
    ],
    quickRevisionNotes: [
      "Java is ALWAYS pass-by-value.",
      "Stack frames are LIFO (Last-In, First-Out).",
    ],
    relatedQuestionIds: ["q-04-03"],
  },
  {
    id: "lesson-mod04-overloading",
    moduleId: "mod-04",
    chapterId: "ch-04-01",
    topicId: "mod04-overloading",
    title: "Method Overloading",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod04-parameters-return"],
    introduction:
      "Method overloading allows multiple methods in the same class to share the same name as long as their parameter lists differ (number, type, or order of parameters).",
    simpleExplanation:
      "Just like `System.out.println()` works for `int`, `String`, and `double`, you can define `add(int, int)` and `add(double, double)` so callers use one intuitive name.",
    whyItMatters:
      "Overloading creates clean, ergonomic APIs (compile-time polymorphism).",
    syntax: `static int add(int a, int b) { return a + b; }
static double add(double a, double b) { return a + b; }`,
    codeExamples: [
      {
        title: "Overloading add() for Different Signatures",
        code: `public class OverloadDemo {
    static int add(int a, int b) { return a + b; }
    static int add(int a, int b, int c) { return a + b + c; }
    static double add(double a, double b) { return a + b; }

    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2, 3, 4));
        System.out.println(add(2.5, 3.5));
    }
}`,
        lineByLine: [
          { line: "add(2, 3)", explanation: "Compiler binds to `add(int, int)`." },
          { line: "add(2, 3, 4)", explanation: "Compiler binds to `add(int, int, int)`." },
          { line: "add(2.5, 3.5)", explanation: "Compiler binds to `add(double, double)`." },
        ],
        expectedOutput: `5
9
6.0`,
      },
    ],
    realWorldApplications: [
      "`Arrays.sort()`, `String.valueOf()`, and `Math.max()` are all overloaded in the JDK.",
    ],
    visualExplanation: {
      summary: "Compiler resolves overloaded calls at compile time (static binding).",
      diagramType: "table",
      nodes: [
        { label: "Valid Overloading", detail: "Different parameter count, types, or order." },
        { label: "Invalid Overloading", detail: "Differing ONLY by return type causes a compile error!" },
      ],
    },
    commonMistakes: [
      { mistake: "Trying to overload only by changing the return type.", fix: "Return type is ignored during overload resolution; parameters must differ." },
    ],
    interviewConcepts: [
      "Compile-time polymorphism (method overloading) vs Runtime polymorphism (overriding).",
      "Ambiguous method call errors with implicit widening.",
    ],
    quickRevisionNotes: [
      "Overloading = same name, different parameter list.",
      "Resolved at compile time.",
    ],
    relatedQuestionIds: ["q-04-04"],
  },
  {
    id: "lesson-mod04-recursion",
    moduleId: "mod-04",
    chapterId: "ch-04-01",
    topicId: "mod04-recursion",
    title: "Recursion & Base Cases",
    difficulty: "ADVANCED",
    estimatedMinutes: 12,
    prerequisites: ["lesson-mod04-pass-by-value"],
    introduction:
      "Recursion is a technique where a method calls itself to solve a smaller subproblem until it reaches a base case.",
    simpleExplanation:
      "Every valid recursive method needs two parts: (1) a **base case** that stops the recursion, and (2) a **recursive step** that moves closer to the base case.",
    whyItMatters:
      "Trees, graphs, divide-and-conquer sorting (Merge Sort, Quick Sort), and backtracking are naturally expressed with recursion.",
    syntax: `static int factorial(int n) {
    if (n <= 1) return 1; // base case
    return n * factorial(n - 1); // recursive step
}`,
    codeExamples: [
      {
        title: "Factorial Using Recursion",
        code: `public class RecursionDemo {
    static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println("5! = " + factorial(5));
    }
}`,
        lineByLine: [
          { line: "if (n <= 1) return 1;", explanation: "Base case stops further recursive calls." },
          { line: "return n * factorial(n - 1);", explanation: "Pushes a new stack frame for `n - 1` until reaching 1, then unwinds." },
        ],
        expectedOutput: `5! = 120`,
      },
    ],
    realWorldApplications: [
      "Directory tree traversal, JSON parsing, Merge Sort, and DFS.",
    ],
    visualExplanation: {
      summary: "Recursive calls wind down the call stack until the base case, then unwind with return values.",
      diagramType: "flow",
      nodes: [
        { label: "factorial(3)", detail: "Waits for 3 * factorial(2)" },
        { label: "factorial(2)", detail: "Waits for 2 * factorial(1)" },
        { label: "factorial(1)", detail: "Base case! Returns 1 -> unwinds to 2 -> 6." },
      ],
    },
    commonMistakes: [
      { mistake: "Forgetting the base case or not converging toward it.", fix: "Causes `StackOverflowError` when the JVM call stack fills up." },
    ],
    interviewConcepts: [
      "What causes `StackOverflowError`?",
      "Recursion vs Iteration (stack memory overhead vs clarity).",
    ],
    quickRevisionNotes: [
      "Always write the base case first.",
      "Each recursive call consumes a new Stack Frame.",
    ],
    relatedQuestionIds: ["q-04-05"],
  },
  {
    id: "lesson-mod04-varargs",
    moduleId: "mod-04",
    chapterId: "ch-04-01",
    topicId: "mod04-varargs",
    title: "Variable-Length Arguments (Varargs)",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 7,
    prerequisites: ["lesson-mod04-overloading"],
    introduction:
      "Varargs (`type... name`) lets a method accept zero, one, or many arguments of the same type without manually wrapping them in an array.",
    simpleExplanation:
      "Inside the method, Java treats `int... nums` as a regular `int[]` array, so you can loop over it or check `nums.length`.",
    whyItMatters:
      "Powers flexible APIs like `String.format(fmt, args...)` and `List.of(...)`.",
    syntax: `static int sumAll(int... nums) {
    int total = 0;
    for (int n : nums) total += n;
    return total;
}`,
    codeExamples: [
      {
        title: "Summing Arbitrary Numbers with Varargs",
        code: `public class VarargsDemo {
    static int sumAll(int... nums) {
        int total = 0;
        for (int n : nums) total += n;
        return total;
    }

    public static void main(String[] args) {
        System.out.println(sumAll());
        System.out.println(sumAll(5, 10));
        System.out.println(sumAll(1, 2, 3, 4));
    }
}`,
        lineByLine: [
          { line: "int... nums", explanation: "Accepts 0 or more `int` arguments, treated as `int[]`." },
          { line: "sumAll()", explanation: "Valid! `nums.length` is 0, returns 0." },
        ],
        expectedOutput: `0
15
10`,
      },
    ],
    realWorldApplications: [
      "Logging frameworks (`logger.info(msg, params...)`) and utility helpers.",
    ],
    visualExplanation: {
      summary: "Compiler automatically packs varargs arguments into an array at the call site.",
      diagramType: "table",
      nodes: [
        { label: "Rule 1", detail: "At most ONE varargs parameter per method." },
        { label: "Rule 2", detail: "Varargs MUST be the last parameter in the list." },
      ],
    },
    commonMistakes: [
      { mistake: "Placing varargs before another parameter: `void f(int... a, String b)`.", fix: "Varargs must always be the final parameter." },
    ],
    interviewConcepts: [
      "Two rules of varargs (only one, must be last).",
      "How varargs interacts with method overloading.",
    ],
    quickRevisionNotes: [
      "Syntax: `Type... paramName`.",
      "Can be called with 0 arguments, multiple arguments, or an existing array.",
    ],
    relatedQuestionIds: ["q-04-06"],
  },
];
