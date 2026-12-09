import type { Question } from "@/types";

export const QUESTIONS_MOD_01_04: Question[] = [
  // =====================================================================
  // MODULE 01: INTRODUCTION TO JAVA (50 new questions)
  // =====================================================================

  // --- mod01-history (add 2E, 3M, 3H = 8) ---
  {
    id: "q-m01-hist-01",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Original Name of Java",
    description: "Before being renamed to Java in 1995, what was the language originally named by the Green Team at Sun Microsystems?",
    options: ["Oak", "Pine", "Duke", "Espresso"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "James Gosling named it after a tree visible from his office window.",
      hint2: "Duke is Java's mascot, and Espresso is a coffee reference.",
      hint3: "The original name was Oak, later changed due to a trademark conflict.",
    },
    detailedExplanation: "James Gosling originally named the language 'Oak' in 1991 after an oak tree outside his office. When trademark searches revealed Oak Technologies already existed, the team renamed it to Java in 1995.",
    optimizedSolution: "// Correct Answer: Oak",
    relatedConcepts: ["Green Team", "James Gosling", "Java History"],
    xpReward: 15,
  },
  {
    id: "q-m01-hist-02",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Initial Target Domain of Project Oak",
    description: "What type of computing devices was Project Oak originally designed to program in the early 1990s?",
    options: [
      "Interactive consumer electronics and embedded appliances",
      "Mainframe banking batch processors",
      "3D desktop gaming GPUs",
      "Kernel-level operating system drivers",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think about devices like smart TVs, set-top boxes, and handheld remotes.",
      hint2: "Because consumer hardware used many different CPUs, portability was essential.",
      hint3: "Project Oak targeted interactive consumer electronics and embedded devices.",
    },
    detailedExplanation: "Sun's Green Team built Oak for interactive television set-top boxes and consumer appliances. Because appliances used diverse microprocessors, they needed a small, portable, reliable platform—leading directly to bytecode and a virtual machine.",
    optimizedSolution: "// Correct Answer: Interactive consumer electronics and embedded appliances",
    relatedConcepts: ["Project Oak", "Embedded Systems", "Portability"],
    xpReward: 15,
  },
  {
    id: "q-m01-hist-03",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "First Public Release and HotJava",
    description: "Which milestone technology demonstrated Java's early power on the World Wide Web in 1995 by running interactive applets inside a browser?",
    options: [
      "HotJava browser",
      "Apache Tomcat server",
      "Spring Boot container",
      "Gradle build tool",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "It was a web browser written in Java itself.",
      hint2: "Netscape Navigator later licensed Java after seeing this browser's applet demos.",
      hint3: "The browser was called HotJava.",
    },
    detailedExplanation: "Sun showcased the HotJava web browser in 1995, demonstrating downloadable Java applets executing safely inside web pages. That shifted Java from embedded devices to internet computing.",
    optimizedSolution: "// Correct Answer: HotJava browser",
    relatedConcepts: ["HotJava", "Applets", "Java 1.0"],
    xpReward: 25,
  },
  {
    id: "q-m01-hist-04",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "INTERMEDIATE",
    format: "CONCEPTUAL",
    title: "Corporate Acquisition of Sun Microsystems",
    description: "Which company acquired Sun Microsystems in 2010 and became the primary steward of the Java platform?",
    expectedTextAnswer: "Oracle",
    inputFormat: "Short text name",
    outputFormat: "Exact company name",
    constraints: "Case-insensitive",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "It is a major enterprise database software company.",
      hint2: "Java certifications today carry this company's name (OCP / OCA).",
      hint3: "Oracle Corporation acquired Sun Microsystems in January 2010.",
    },
    detailedExplanation: "Oracle Corporation completed its acquisition of Sun Microsystems in 2010, taking over stewardship of the Java specification, HotSpot JVM, and OpenJDK leadership.",
    optimizedSolution: "// Answer: Oracle",
    relatedConcepts: ["Oracle", "Sun Microsystems", "OpenJDK"],
    xpReward: 25,
  },
  {
    id: "q-m01-hist-05",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Java 5 Landmark Features",
    description: "Java 5 (J2SE 5.0, released in 2004) introduced major language enhancements. Which set of features was introduced together in Java 5?",
    options: [
      "Generics, Enhanced for-each loop, Autoboxing, and Enums",
      "Lambda expressions, Stream API, and Optional",
      "Modules (JPMS), var type inference, and JShell",
      "Records, Sealed classes, and Virtual Threads",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Lambdas and Streams arrived much later in Java 8.",
      hint2: "JPMS modules arrived in Java 9, and Records/Virtual Threads in Java 16-21.",
      hint3: "Java 5 added Generics, Enums, Annotations, Varargs, Autoboxing, and the enhanced for-each loop.",
    },
    detailedExplanation: "J2SE 5.0 (Project Tiger) was one of the biggest syntax updates in Java history, adding compile-time Generics, type-safe `enum`, autoboxing/unboxing, annotations, varargs, and the enhanced `for` loop.",
    optimizedSolution: "// Correct Answer: Generics, Enhanced for-each loop, Autoboxing, and Enums",
    relatedConcepts: ["Java 5", "Generics", "Evolution of Java"],
    xpReward: 25,
  },
  {
    id: "q-m01-hist-06",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "OpenJDK and the Six-Month Release Cadence",
    description: "Starting with Java 9/10 in 2017-2018, how did Oracle and the OpenJDK community change Java's release model?",
    options: [
      "Switched from multi-year feature-driven releases to a strict time-driven 6-month cadence with periodic LTS releases",
      "Stopped releasing open-source builds and made Java proprietary-only",
      "Merged Java SE and JavaScript (ECMAScript) into a single runtime specification",
      "Removed backward compatibility between consecutive major versions",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think about why Java 11, 17, 21, and 25 are special compared to 12, 13, 14.",
      hint2: "New releases arrive every March and September.",
      hint3: "Java moved to a predictable 6-month time-based release cadence with designated Long-Term Support (LTS) versions.",
    },
    detailedExplanation: "After long delays around Java 8 and Java 9, Java adopted a 6-month time-boxed release train (March and September) backed by OpenJDK, where features ship when ready and certain versions (like 11, 17, 21, 25) receive Long-Term Support.",
    optimizedSolution: "// Correct Answer: Switched from multi-year feature-driven releases to a strict time-driven 6-month cadence with periodic LTS releases",
    relatedConcepts: ["OpenJDK", "LTS Releases", "Release Cadence"],
    xpReward: 35,
  },
  {
    id: "q-m01-hist-07",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "JCP and JSR Governance Process",
    description: "What is the primary role of a JSR (Java Specification Request) within the Java Community Process (JCP)?",
    options: [
      "It is a formal proposal and specification document used to standardize new Java language features, APIs, or platform components",
      "It is a runtime exception thrown when bytecode verification fails",
      "It is a garbage collection flag used by the HotSpot JVM",
      "It is an automatic migration tool that converts C++ headers into Java classes",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "JCP stands for Java Community Process.",
      hint2: "Before a feature enters standard Java, expert groups write a specification and reference implementation.",
      hint3: "A JSR formally defines and standardizes proposed additions to the Java platform.",
    },
    detailedExplanation: "The Java Community Process (JCP) governs Java standards through Java Specification Requests (JSRs). Together with JEPs (JDK Enhancement Proposals in OpenJDK), JSRs ensure multi-vendor compatibility and Technology Compatibility Kit (TCK) compliance.",
    optimizedSolution: "// Correct Answer: It is a formal proposal and specification document used to standardize new Java language features, APIs, or platform components",
    relatedConcepts: ["JCP", "JSR", "JEP", "Java Standards"],
    xpReward: 35,
  },
  {
    id: "q-m01-hist-08",
    moduleId: "mod-01",
    topicId: "mod01-history",
    difficulty: "ADVANCED",
    format: "CONCEPTUAL",
    title: "Java Editions: SE vs EE (Jakarta EE) vs ME",
    description: "Which Java edition provides the core language libraries (java.lang, java.util, java.io) and serves as the foundation on which enterprise specifications like Jakarta EE are built?",
    expectedTextAnswer: "Java SE",
    inputFormat: "Short text phrase",
    outputFormat: "Standard Java edition name",
    constraints: "Accepts Java SE or Standard Edition",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "ME stands for Micro Edition and EE stands for Enterprise Edition.",
      hint2: "Think of the Standard Edition.",
      hint3: "Java SE (Standard Edition).",
    },
    detailedExplanation: "Java SE (Standard Edition) defines the core JVM, Java language, and standard APIs (`java.lang`, `java.util`, `java.io`, etc.). Enterprise platforms such as Jakarta EE (formerly Java EE) build server-side specifications on top of Java SE.",
    optimizedSolution: "// Answer: Java SE",
    relatedConcepts: ["Java SE", "Jakarta EE", "Java ME"],
    xpReward: 35,
  },

  // --- mod01-features (add 2E, 3M, 3H = 8) ---
  {
    id: "q-m01-feat-01",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Architecture-Neutral Design",
    description: "Why is Java described as 'Architecture-Neutral'?",
    options: [
      "Primitive data type sizes and bytecode representations are standardized regardless of the underlying CPU or OS",
      "Java programs can only run on x86_64 processors",
      "Java converts source code directly into ARM assembly at compile time",
      "Variables do not have data types in Java",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "In C/C++, `int` or `long` can be 16, 32, or 64 bits depending on the compiler and OS.",
      hint2: "Java eliminates implementation-dependent integer widths.",
      hint3: "Every Java primitive size (e.g., `int` = 32 bits) and `.class` bytecode format is fixed across all architectures.",
    },
    detailedExplanation: "Java guarantees exact sizes and representations for all primitives (e.g., `int` is always 32-bit signed, `char` is 16-bit UTF-16) and compiles to a uniform bytecode format independent of hardware endianness or register width.",
    optimizedSolution: "// Correct Answer: Primitive data type sizes and bytecode representations are standardized regardless of the underlying CPU or OS",
    relatedConcepts: ["Architecture-Neutral", "Portability", "Primitives"],
    xpReward: 15,
  },
  {
    id: "q-m01-feat-02",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Verify Standardized Primitive Bit Widths",
    description: "Write a Java program that prints the exact bit sizes of `byte`, `short`, `int`, and `long` using their wrapper constants (`Byte.SIZE`, `Short.SIZE`, `Integer.SIZE`, `Long.SIZE`) separated by single spaces on one line.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Print Byte.SIZE, Short.SIZE, Integer.SIZE, and Long.SIZE separated by spaces
    }
}`,
    inputFormat: "None",
    outputFormat: "Four integers separated by spaces",
    constraints: "Must use wrapper `.SIZE` constants",
    sampleInput: "",
    sampleOutput: "8 16 32 64",
    testCases: [
      { input: "", expectedOutput: "8 16 32 64", isHidden: false, description: "Standard bit widths across platforms" },
      { input: "ignored", expectedOutput: "8 16 32 64", isHidden: true, description: "Output independent of stdin" },
      { input: "123", expectedOutput: "8 16 32 64", isHidden: true, description: "Architecture-neutral invariant" },
    ],
    hints: {
      hint1: "`Integer.SIZE` holds the number of bits used to represent an `int` in two's complement binary form.",
      hint2: "Combine `Byte.SIZE`, `Short.SIZE`, `Integer.SIZE`, and `Long.SIZE` with spaces.",
      hint3: "`System.out.println(Byte.SIZE + \" \" + Short.SIZE + \" \" + Integer.SIZE + \" \" + Long.SIZE);`",
    },
    detailedExplanation: "Because Java is architecture-neutral, `Byte.SIZE` (8), `Short.SIZE` (16), `Integer.SIZE` (32), and `Long.SIZE` (64) evaluate identically on Windows, macOS, Linux, ARM, and x86.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println(Byte.SIZE + " " + Short.SIZE + " " + Integer.SIZE + " " + Long.SIZE);
    }
}`,
    relatedConcepts: ["Architecture-Neutral", "Wrapper Constants", "Primitive Sizes"],
    xpReward: 20,
  },
  {
    id: "q-m01-feat-03",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Object-Oriented Purity in Java",
    description: "Why is Java often called a 'nearly pure' (rather than 100% pure) object-oriented language?",
    options: [
      "Java supports eight primitive data types (int, boolean, double, etc.) that are not objects",
      "Java does not support inheritance or polymorphism",
      "Java allows standalone global functions outside classes",
      "Java lacks interfaces and abstract classes",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "In a 100% pure OOP language like Smalltalk, even integers are objects.",
      hint2: "Think about `int x = 5;` vs `Integer x = 5;`.",
      hint3: "Java retains non-object primitive types for CPU and memory efficiency.",
    },
    detailedExplanation: "Every method and variable in Java resides inside a class or interface, but Java includes eight primitive types (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) that do not inherit from `Object`, prioritizing performance over Smalltalk-style purity.",
    optimizedSolution: "// Correct Answer: Java supports eight primitive data types (int, boolean, double, etc.) that are not objects",
    relatedConcepts: ["Object-Oriented", "Primitives vs Objects"],
    xpReward: 25,
  },
  {
    id: "q-m01-feat-04",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Java Security Mechanisms",
    description: "Which combination of features makes Java secure against common memory-corruption vulnerabilities such as buffer overflows?",
    options: [
      "No raw pointer arithmetic, automatic array bounds checking, and bytecode verification",
      "Disabling all type checking at runtime and allowing direct memory addresses",
      "Compiling straight to unverified machine instructions",
      "Requiring manual `free()` calls after every allocation",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think about what happens if you access `arr[100]` on a 5-element array in C vs Java.",
      hint2: "Java throws `ArrayIndexOutOfBoundsException` instead of silently overwriting adjacent memory.",
      hint3: "Java eliminates raw pointers, enforces array bounds checks, and verifies bytecode before execution.",
    },
    detailedExplanation: "Java prevents arbitrary pointer manipulation, checks every array index at runtime, manages memory via Garbage Collection (eliminating dangling pointers and double-frees), and runs a Bytecode Verifier during class loading.",
    optimizedSolution: "// Correct Answer: No raw pointer arithmetic, automatic array bounds checking, and bytecode verification",
    relatedConcepts: ["Security", "Bytecode Verifier", "Memory Safety"],
    xpReward: 25,
  },
  {
    id: "q-m01-feat-05",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "INTERMEDIATE",
    format: "CONCEPTUAL",
    title: "Automatic Memory Reclamation Term",
    description: "What is the built-in JVM feature called that automatically identifies and reclaims heap memory occupied by unreachable objects?",
    expectedTextAnswer: "Garbage Collection",
    inputFormat: "Short text phrase",
    outputFormat: "Exact feature name",
    constraints: "Case-insensitive",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Abbreviated as GC in JVM tuning.",
      hint2: "It frees developers from manual `free()` or `delete` calls.",
      hint3: "Garbage Collection (or Garbage Collector).",
    },
    detailedExplanation: "Garbage Collection (GC) automatically tracks object reachability from GC roots (stack frames, static fields, etc.) and reclaims memory from unreachable objects, preventing most memory leaks and dangling-pointer bugs.",
    optimizedSolution: "// Answer: Garbage Collection",
    relatedConcepts: ["Garbage Collection", "Robustness", "Heap Memory"],
    xpReward: 25,
  },
  {
    id: "q-m01-feat-06",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Static vs Dynamic Aspects of Java",
    description: "Java is statically typed, yet it is also described as 'Dynamic' in its feature set. What makes Java dynamic at runtime?",
    options: [
      "Classes are loaded, linked, and verified on demand at runtime, and polymorphism resolves overridden methods dynamically",
      "Variables change their declared types automatically like Python",
      "The compiler skips syntax checks until a line actually runs",
      "Functions can be modified into raw assembly strings inside `main`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think about how the JVM loads `.class` files only when they are first needed.",
      hint2: "Dynamic dispatch (`invokevirtual`) and lazy class loading happen at runtime.",
      hint3: "Java supports dynamic class loading/linking and runtime polymorphic dispatch while staying statically typed.",
    },
    detailedExplanation: "While Java is strictly statically typed at compile time, it is dynamic at runtime: classes are loaded lazily on demand by ClassLoaders, libraries can evolve without recompiling unrelated callers (binary compatibility), and virtual method dispatch happens dynamically.",
    optimizedSolution: "// Correct Answer: Classes are loaded, linked, and verified on demand at runtime, and polymorphism resolves overridden methods dynamically",
    relatedConcepts: ["Dynamic Loading", "Static Typing", "Polymorphism"],
    xpReward: 35,
  },
  {
    id: "q-m01-feat-07",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "How HotSpot Achieves High Performance",
    description: "Interpreted bytecode is slower than native C code. Which combination of HotSpot JVM techniques enables long-running Java applications to rival native speeds?",
    options: [
      "Profiling hot execution paths, Just-In-Time (JIT) compilation to native code, method inlining, and escape analysis",
      "Converting Java source code into Python scripts before running",
      "Disabling garbage collection and disabling thread synchronization permanently",
      "Running every bytecode instruction strictly one-by-one without caching",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "HotSpot starts by interpreting, then identifies 'hot' loops and methods.",
      hint2: "Optimizing compilers (C1/C2) inline small methods and eliminate unnecessary allocations.",
      hint3: "Adaptive optimization via profiling + JIT compilation + inlining + escape analysis.",
    },
    detailedExplanation: "The HotSpot JVM collects runtime branch and type profiles, compiles frequently executed ('hot') methods into tuned native machine instructions using JIT compilers, inlines virtual calls speculatively, and uses escape analysis to eliminate heap allocations or locks.",
    optimizedSolution: "// Correct Answer: Profiling hot execution paths, Just-In-Time (JIT) compilation to native code, method inlining, and escape analysis",
    relatedConcepts: ["HotSpot JVM", "JIT Compilation", "Method Inlining", "Escape Analysis"],
    xpReward: 35,
  },
  {
    id: "q-m01-feat-08",
    moduleId: "mod-01",
    topicId: "mod01-features",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Built-in Multithreading and Main Thread Name",
    description: "Java supports multithreading directly in its core libraries. What does the following program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        Thread t = Thread.currentThread();
        System.out.println(t.getName() + ":" + t.isAlive());
    }
}`,
    expectedTextAnswer: "main:true",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Even a single-method Java program starts on a JVM-created thread.",
      hint2: "The initial thread created by the JVM to execute `main` is named `main`.",
      hint3: "Since `main` is currently executing, `isAlive()` returns `true` -> `main:true`.",
    },
    detailedExplanation: "When a Java program starts, the JVM creates the primary non-daemon thread named `main` to invoke `public static void main(String[] args)`. Calling `t.isAlive()` inside that thread returns `true`.",
    optimizedSolution: "// Output: main:true",
    relatedConcepts: ["Multithreading", "Main Thread", "java.lang.Thread"],
    xpReward: 35,
  },

  // --- mod01-jdk-jre-jvm (add 2E, 3M, 3H = 8) ---
  {
    id: "q-m01-jvm-01",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Tool Used to Compile Java Source Files",
    description: "Which command-line tool included in the JDK compiles `.java` source files into `.class` bytecode files?",
    options: ["javac", "java", "javadoc", "jdb"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The 'c' at the end stands for compiler.",
      hint2: "`java` launches the JVM to run compiled bytecode.",
      hint3: "`javac` is the Java compiler.",
    },
    detailedExplanation: "`javac` (Java Compiler) reads `.java` source files, checks syntax and types, and emits `.class` bytecode files. `java` then launches the JVM to execute those classes.",
    optimizedSolution: "// Correct Answer: javac",
    relatedConcepts: ["JDK Tools", "javac", "Compilation"],
    xpReward: 15,
  },
  {
    id: "q-m01-jvm-02",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "What Does the JRE Contain?",
    description: "Which two core components make up the Java Runtime Environment (JRE)?",
    options: [
      "JVM + standard runtime class libraries (and supporting files)",
      "javac compiler + debugger (jdb) only",
      "IDE editor + Maven build tool",
      "Operating system kernel + C++ compiler",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "JRE stands for Java Runtime Environment—it runs existing Java programs.",
      hint2: "Developer tools like `javac` belong to the JDK, not the JRE.",
      hint3: "JRE = JVM + standard Java class libraries.",
    },
    detailedExplanation: "The JRE provides everything needed to run compiled Java applications: the JVM itself plus the standard class libraries (like `java.lang`, `java.util`, `java.io`). The JDK wraps the JRE and adds development tools like `javac`, `javadoc`, and `jdb`.",
    optimizedSolution: "// Correct Answer: JVM + standard runtime class libraries (and supporting files)",
    relatedConcepts: ["JRE", "JVM", "Class Libraries"],
    xpReward: 15,
  },
  {
    id: "q-m01-jvm-03",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Running vs Compiling Without a JDK",
    description: "A server only needs to execute pre-compiled `.jar` applications and will never compile `.java` source files. Which minimal environment does it require?",
    options: [
      "A runtime environment (JRE or custom `jlink` runtime image containing the JVM and required modules)",
      "Only `javac` without any JVM",
      "A full C++ toolchain",
      "Only the `.java` source files with no runtime",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "You do not need `javac` just to execute already-compiled bytecode.",
      hint2: "Since Java 11, custom minimal runtimes can also be built using `jlink`.",
      hint3: "A JRE (or custom `jlink` runtime image with JVM + libraries) suffices to run `.jar` bytecode.",
    },
    detailedExplanation: "Executing compiled `.class` or `.jar` files only requires a runtime (JVM + standard libraries). Development tools like `javac` and `jdb` in the full JDK are only needed when compiling, debugging, or packaging code.",
    optimizedSolution: "// Correct Answer: A runtime environment (JRE or custom `jlink` runtime image containing the JVM and required modules)",
    relatedConcepts: ["JRE", "JDK", "jlink", "Deployment"],
    xpReward: 25,
  },
  {
    id: "q-m01-jvm-04",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "JVM Runtime Data Areas: Stack vs Heap",
    description: "Inside the JVM, where are local primitive variables stored versus dynamically created objects (`new Object()`)?",
    options: [
      "Local primitive variables live in each thread's JVM Stack frame; objects live on the shared Heap",
      "Local primitives live on the Heap; objects live in the Program Counter register",
      "Both objects and local variables are stored permanently inside the `.class` file on disk",
      "Objects are stored in the Method Area and primitives are stored in `javac`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Each method call pushes a new frame onto the calling thread's stack.",
      hint2: "Objects created with `new` outlive individual method calls and are managed by Garbage Collection.",
      hint3: "Local variables (primitives and object references) reside in Stack frames; actual object instances reside on the Heap.",
    },
    detailedExplanation: "Each JVM thread owns a private Stack storing frames for active method calls (containing local primitives, object references, and operand stacks). Actual object instances allocated with `new` live in the shared Heap managed by the Garbage Collector.",
    optimizedSolution: "// Correct Answer: Local primitive variables live in each thread's JVM Stack frame; objects live on the shared Heap",
    relatedConcepts: ["JVM Memory", "Stack", "Heap"],
    xpReward: 25,
  },
  {
    id: "q-m01-jvm-05",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "INTERMEDIATE",
    format: "CONCEPTUAL",
    title: "JVM Subsystem That Executes Bytecode",
    description: "Name the JVM subsystem responsible for reading bytecode instructions and executing them via the interpreter and JIT compiler.",
    expectedTextAnswer: "Execution Engine",
    inputFormat: "Short text phrase",
    outputFormat: "JVM subsystem name",
    constraints: "Case-insensitive",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The JVM has three main subsystems: ClassLoader Subsystem, Runtime Data Areas, and ...",
      hint2: "It contains the Interpreter, JIT Compiler, and Garbage Collector.",
      hint3: "Execution Engine.",
    },
    detailedExplanation: "The JVM consists of three major components: the ClassLoader Subsystem (loads/links/initializes classes), Runtime Data Areas (Heap, Stack, Metaspace, PC Register), and the Execution Engine (Interpreter, JIT Compiler, GC).",
    optimizedSolution: "// Answer: Execution Engine",
    relatedConcepts: ["JVM Architecture", "Execution Engine", "Interpreter", "JIT"],
    xpReward: 25,
  },
  {
    id: "q-m01-jvm-06",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "JVM ClassLoader Delegation Hierarchy",
    description: "In the standard JVM Parent Delegation Model, which ClassLoader is responsible for loading core JDK classes such as `java.lang.String`?",
    options: [
      "Bootstrap ClassLoader",
      "Application (System) ClassLoader",
      "Platform (Extension) ClassLoader",
      "User-defined URLClassLoader first before checking parents",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "ClassLoaders delegate load requests upward to their parent before attempting to load a class themselves.",
      hint2: "The root loader is implemented in native code and loads `java.base` / core classes.",
      hint3: "The Bootstrap ClassLoader sits at the top and loads `java.lang.*` classes.",
    },
    detailedExplanation: "Under Parent Delegation, a ClassLoader delegates to its parent first. The Application ClassLoader delegates to the Platform ClassLoader, which delegates to the native Bootstrap ClassLoader—preventing malicious user code from replacing core classes like `java.lang.String`.",
    optimizedSolution: "// Correct Answer: Bootstrap ClassLoader",
    relatedConcepts: ["ClassLoader", "Bootstrap ClassLoader", "Parent Delegation"],
    xpReward: 35,
  },
  {
    id: "q-m01-jvm-07",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Metaspace vs PermGen in Modern JVMs",
    description: "Since Java 8, where does the JVM store class metadata (class structures, method descriptors, and constant pools) after PermGen was removed?",
    options: [
      "Metaspace, allocated in native OS memory rather than a fixed-size PermGen heap region",
      "The Thread Stack of the `main` thread",
      "Inside the `.java` source file comments",
      "Inside the CPU's Program Counter register",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "In Java 7 and earlier, `OutOfMemoryError: PermGen space` was a common headache.",
      hint2: "Java 8 replaced PermGen with a native-memory area that grows dynamically by default.",
      hint3: "Class metadata now resides in Metaspace in native memory.",
    },
    detailedExplanation: "Java 8 removed Permanent Generation (PermGen) and replaced it with Metaspace. Metaspace stores class metadata in native OS memory and expands automatically up to available system memory (or `-XX:MaxMetaspaceSize`).",
    optimizedSolution: "// Correct Answer: Metaspace, allocated in native OS memory rather than a fixed-size PermGen heap region",
    relatedConcepts: ["Metaspace", "Method Area", "JVM Memory"],
    xpReward: 35,
  },
  {
    id: "q-m01-jvm-08",
    moduleId: "mod-01",
    topicId: "mod01-jdk-jre-jvm",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Phases of Class Loading in the JVM",
    description: "What is the exact order of the three major phases executed by the JVM when bringing a class into runtime memory?",
    options: [
      "Loading -> Linking (Verification, Preparation, Resolution) -> Initialization",
      "Initialization -> Linking -> Loading",
      "Compilation -> Garbage Collection -> Loading",
      "Resolution -> Loading -> Execution -> Verification",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "First the `.class` bytes must be read into memory.",
      hint2: "Next, bytecode is verified and static fields get default zero values during Linking.",
      hint3: "Finally, static initializers (`<clinit>`) run during Initialization: Loading -> Linking -> Initialization.",
    },
    detailedExplanation: "The JVM loads a class in strict order: (1) Loading reads the binary `.class` stream; (2) Linking performs Verification (safety), Preparation (allocates static fields with zero/null defaults), and Resolution (symbolic to direct references); (3) Initialization runs static variable assignments and `static {}` blocks.",
    optimizedSolution: "// Correct Answer: Loading -> Linking (Verification, Preparation, Resolution) -> Initialization",
    relatedConcepts: ["Class Loading", "Verification", "Preparation", "Initialization"],
    xpReward: 35,
  },

  // --- mod01-bytecode (add 2E, 4M, 3H = 9) ---
  {
    id: "q-m01-byte-01",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Is Bytecode Human-Readable Source or Binary?",
    description: "What is contained inside a compiled `Hello.class` file produced by `javac`?",
    options: [
      "Compact binary JVM instructions (opcodes) and a constant pool, not plain Java source text",
      "Plain English pseudocode interpreted line-by-line",
      "Windows-only x86 `.exe` machine instructions",
      "HTML markup for web browsers",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Opening a `.class` file in Notepad shows unreadable binary characters.",
      hint2: "Bytecode instructions are 1-byte opcodes designed for the JVM.",
      hint3: "A `.class` file holds binary JVM bytecode opcodes and metadata such as the constant pool.",
    },
    detailedExplanation: "A `.class` file is a structured binary format containing a magic header, version info, constant pool, field/method tables, and 1-byte JVM bytecode opcodes (like `iload`, `iadd`, `invokevirtual`).",
    optimizedSolution: "// Correct Answer: Compact binary JVM instructions (opcodes) and a constant pool, not plain Java source text",
    relatedConcepts: ["Bytecode", ".class File", "Opcodes"],
    xpReward: 15,
  },
  {
    id: "q-m01-byte-02",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "JDK Disassembler Tool for Inspecting Bytecode",
    description: "Which standard JDK command-line tool lets developers disassemble a `.class` file and view readable bytecode instructions?",
    options: ["javap", "javac", "jar", "javadoc"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`javac` compiles and `jar` packages archives.",
      hint2: "Running `<tool> -c Main.class` prints mnemonics like `aload_0` and `getstatic`.",
      hint3: "`javap` is the Java class file disassembler.",
    },
    detailedExplanation: "The `javap` tool (e.g., `javap -c -v Main`) disassembles `.class` files so you can inspect the constant pool, method signatures, and JVM bytecode mnemonics.",
    optimizedSolution: "// Correct Answer: javap",
    relatedConcepts: ["javap", "Disassembler", "Bytecode Inspection"],
    xpReward: 15,
  },
  {
    id: "q-m01-byte-03",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Magic Number of Every Java Class File",
    description: "Every valid Java `.class` file begins with a famous 4-byte hexadecimal magic number to identify itself to the JVM. What is it?",
    options: ["0xCAFEBABE", "0xDEADBEEF", "0x7F454C46", "0x4D5A9000"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "It was chosen by James Gosling as a playful coffee-themed hex word.",
      hint2: "ELF starts with `0x7F454C46` and Windows PE/EXE starts with `MZ` (`4D5A`).",
      hint3: "Every Java class file starts with `0xCAFEBABE`.",
    },
    detailedExplanation: "The first 4 bytes of every valid `.class` file are `0xCAFEBABE`. If a file lacks this signature, the JVM immediately rejects it with a `ClassFormatError`.",
    optimizedSolution: "// Correct Answer: 0xCAFEBABE",
    relatedConcepts: ["Class File Format", "Magic Number", "ClassFormatError"],
    xpReward: 25,
  },
  {
    id: "q-m01-byte-04",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Bytecode Portability Across Operating Systems",
    description: "You compile `App.java` on macOS using `javac`, producing `App.class`. What happens when you copy `App.class` directly to a Linux machine with a matching or newer JVM and run `java App`?",
    options: [
      "It runs directly without recompiling because bytecode is platform-independent",
      "It fails because macOS `javac` embeds Apple-only machine instructions",
      "It requires running `javac` again on Linux before the JVM can read it",
      "It automatically translates the file into a Linux `.so` library",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Remember Java's core slogan: Write Once, Run Anywhere.",
      hint2: "The `.class` file targets the virtual JVM, not macOS or Linux.",
      hint3: "The Linux JVM executes the exact same `App.class` bytecode without recompilation.",
    },
    detailedExplanation: "Bytecode is standardized by the JVM Specification and does not contain OS-specific machine code. As long as the target machine has a compatible JVM (same or newer class file version), `App.class` runs directly.",
    optimizedSolution: "// Correct Answer: It runs directly without recompiling because bytecode is platform-independent",
    relatedConcepts: ["WORA", "Bytecode Portability", "Cross-Platform"],
    xpReward: 25,
  },
  {
    id: "q-m01-byte-05",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "INTERMEDIATE",
    format: "CONCEPTUAL",
    title: "Bytecode Execution Model: Stack-Based Architecture",
    description: "Unlike x86 or ARM CPUs which are register-based machines, what type of abstract instruction architecture does the JVM bytecode engine use to evaluate operands (e.g., `iload_1`, `iload_2`, `iadd`)?",
    expectedTextAnswer: "Stack-based",
    inputFormat: "Short text phrase",
    outputFormat: "Architecture term",
    constraints: "Case-insensitive (accepts Stack-based or Stack machine)",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Instructions push values onto a structure and pop them to compute results.",
      hint2: "Think of each frame's Operand ____.",
      hint3: "Stack-based (or Stack machine).",
    },
    detailedExplanation: "The JVM uses a stack-based architecture (each method frame has an operand stack). Instructions like `iload` push ints onto the operand stack, and `iadd` pops the top two ints and pushes their sum, keeping bytecode compact and CPU-independent.",
    optimizedSolution: "// Answer: Stack-based",
    relatedConcepts: ["Operand Stack", "Stack-Based VM", "Bytecode"],
    xpReward: 25,
  },
  {
    id: "q-m01-byte-06",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Why Multiple Languages Target the JVM",
    description: "Languages such as Kotlin, Scala, and Groovy can run on the JVM alongside Java libraries. Why is this possible?",
    options: [
      "Their compilers also emit standard `.class` bytecode conforming to the JVM Specification",
      "The JVM compiles Kotlin and Scala directly from Java source files",
      "They bypass the JVM and run directly inside the browser DOM",
      "They convert Java classes into C header files",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The JVM does not actually care which source language produced a `.class` file.",
      hint2: "It only validates and executes compliant JVM bytecode.",
      hint3: "Kotlin, Scala, and Groovy compilers generate standard JVM `.class` bytecode.",
    },
    detailedExplanation: "The JVM is language-agnostic at the bytecode boundary: any compiler that emits valid `.class` files conforming to the JVM specification gets automatic access to HotSpot JIT, GC, and the entire Java library ecosystem.",
    optimizedSolution: "// Correct Answer: Their compilers also emit standard `.class` bytecode conforming to the JVM Specification",
    relatedConcepts: ["JVM Languages", "Bytecode Specification", "Interoperability"],
    xpReward: 25,
  },
  {
    id: "q-m01-byte-07",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Class File Version Compatibility Error",
    description: "Suppose you compile a class using JDK 21 (targeting class file version 65) and try to execute it on an older Java 11 JRE (max version 55). What error does the JVM throw?",
    options: [
      "UnsupportedClassVersionError",
      "NullPointerException",
      "StackOverflowError",
      "ArithmeticException",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java is backward compatible (older bytecode runs on newer JVMs), not forward compatible.",
      hint2: "The error name specifically references the unsupported class file version.",
      hint3: "`java.lang.UnsupportedClassVersionError`.",
    },
    detailedExplanation: "Every `.class` file encodes major and minor version bytes (e.g., 55 for Java 11, 61 for Java 17, 65 for Java 21). An older JVM rejects newer class file versions with `UnsupportedClassVersionError` unless compiled with `--release 11`.",
    optimizedSolution: "// Correct Answer: UnsupportedClassVersionError",
    relatedConcepts: ["Class File Version", "UnsupportedClassVersionError", "Compatibility"],
    xpReward: 35,
  },
  {
    id: "q-m01-byte-08",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Role of the Bytecode Verifier",
    description: "If someone hand-edits a `.class` file in a hex editor to corrupt operand types or pop from an empty stack, what prevents the JVM from crashing natively?",
    options: [
      "The Bytecode Verifier performs static type and stack-flow analysis during Linking and throws `VerifyError`",
      "The `javac` compiler automatically repairs the `.class` file at runtime",
      "The Garbage Collector deletes the corrupted method silently",
      "The JVM skips verification for local files and runs them anyway",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java does not blindly trust that a `.class` file was produced by `javac`.",
      hint2: "During the Linking phase, the JVM validates control flow, stack height, and type safety.",
      hint3: "The Bytecode Verifier catches structural/type violations and throws `VerifyError`.",
    },
    detailedExplanation: "During the Verification step of Linking, the JVM's Bytecode Verifier checks that the `.class` file never overflows or underflows the operand stack, never performs illegal type casts or jumps, and honors access rules—rejecting invalid bytecode with `VerifyError`.",
    optimizedSolution: "// Correct Answer: The Bytecode Verifier performs static type and stack-flow analysis during Linking and throws `VerifyError`",
    relatedConcepts: ["Bytecode Verifier", "VerifyError", "JVM Security"],
    xpReward: 35,
  },
  {
    id: "q-m01-byte-09",
    moduleId: "mod-01",
    topicId: "mod01-bytecode",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Compile-Time Constant Folding in Bytecode",
    description: "When `javac` compiles `final int x = 10 * 20;`, it folds the constant expression directly into the `.class` file. What does the following code print at runtime?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        final int A = 6;
        final int B = 7;
        int product = A * B;
        System.out.println("6*7=" + product);
    }
}`,
    expectedTextAnswer: "6*7=42",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`final` compile-time constants `A` and `B` are inlined by `javac` as `bipush 42`.",
      hint2: "Evaluate `" + '"' + "6*7=" + '"' + " + product` where `product` is `42`.",
      hint3: "Output is `6*7=42`.",
    },
    detailedExplanation: "Because `A` and `B` are `final` compile-time constant expressions, `javac` folds `A * B` into the literal `42` directly in bytecode (`bipush 42`) instead of performing multiplication at runtime. Printing gives `6*7=42`.",
    optimizedSolution: "// Output: 6*7=42",
    relatedConcepts: ["Constant Folding", "javac Optimization", "Bytecode"],
    xpReward: 35,
  },

  // --- mod01-first-program (add 2E, 3M, 3H = 8) ---
  {
    id: "q-m01-prog-01",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Print Two-Line Banner",
    description: "Write a complete Java program inside `public class Main` that prints exactly two lines:\nLine 1: `Java Ready`\nLine 2: `Step 1 Complete`",
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Print the two lines
    }
}`,
    inputFormat: "None",
    outputFormat: "Two exact lines of text",
    constraints: "Exact spelling and capitalization required.",
    sampleInput: "",
    sampleOutput: `Java Ready
Step 1 Complete`,
    testCases: [
      { input: "", expectedOutput: "Java Ready\nStep 1 Complete", isHidden: false, description: "Two-line greeting" },
      { input: "ignored", expectedOutput: "Java Ready\nStep 1 Complete", isHidden: true, description: "Ignores stdin" },
      { input: "\n", expectedOutput: "Java Ready\nStep 1 Complete", isHidden: true, description: "Consistent output" },
    ],
    hints: {
      hint1: "Use two `System.out.println(...)` statements.",
      hint2: "Each `println` automatically adds a newline at the end.",
      hint3: "Print `\"Java Ready\"` then `\"Step 1 Complete\"`.",
    },
    detailedExplanation: "Two consecutive `System.out.println` calls write each string followed by a newline separator.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Java Ready");
        System.out.println("Step 1 Complete");
    }
}`,
    relatedConcepts: ["System.out.println", "First Program", "Strings"],
    xpReward: 20,
  },
  {
    id: "q-m01-prog-02",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Greet User by Name from Input",
    description: "Complete the program to read a single-word first name from standard input using `Scanner` and print `Welcome, <name>!`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // TODO: Read name and print "Welcome, <name>!"
    }
}`,
    inputFormat: "A single word representing a user's name",
    outputFormat: "Welcome, <name>!",
    constraints: "Name contains 1 to 30 alphabetic characters without spaces.",
    sampleInput: "Aarav",
    sampleOutput: "Welcome, Aarav!",
    testCases: [
      { input: "Aarav", expectedOutput: "Welcome, Aarav!", isHidden: false, description: "Sample user name" },
      { input: "Elena", expectedOutput: "Welcome, Elena!", isHidden: true, description: "Another name" },
      { input: "JavaLearner", expectedOutput: "Welcome, JavaLearner!", isHidden: true, description: "Longer single-word name" },
    ],
    hints: {
      hint1: "Use `sc.next()` to read one whitespace-delimited token.",
      hint2: "Concatenate `\"Welcome, \" + name + \"!\"`.",
      hint3: "`String name = sc.next(); System.out.println(\"Welcome, \" + name + \"!\");`",
    },
    detailedExplanation: "`Scanner.next()` reads the next token from `System.in`. Concatenating it with `\"Welcome, \"` and `\"!\"` produces the greeting.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        System.out.println("Welcome, " + name + "!");
    }
}`,
    relatedConcepts: ["Scanner", "Standard Input", "String Concatenation"],
    xpReward: 20,
  },
  {
    id: "q-m01-prog-03",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Case-Sensitivity and Semicolon Bugs",
    description: "The starter code has compilation errors due to Java's strict case-sensitivity and syntax rules. Fix it so it reads a course code and prints `Enrolled: <code>`.",
    starterCode: `import java.util.scanner;

public class Main {
    public static void Main(String[] args) {
        Scanner sc = new Scanner(System.in);
        string code = sc.next();
        System.out.println("Enrolled: " + code)
    }
}`,
    inputFormat: "A single course code token (e.g., CS101)",
    outputFormat: "Enrolled: <code>",
    constraints: "Keep class name `Main`.",
    sampleInput: "CS101",
    sampleOutput: "Enrolled: CS101",
    testCases: [
      { input: "CS101", expectedOutput: "Enrolled: CS101", isHidden: false, description: "Standard course code" },
      { input: "JAVA21", expectedOutput: "Enrolled: JAVA21", isHidden: true, description: "Alphanumeric code" },
      { input: "MOD01", expectedOutput: "Enrolled: MOD01", isHidden: true, description: "Module code" },
    ],
    hints: {
      hint1: "Check capitalization of `Scanner`, `main`, and `String`.",
      hint2: "Look at the end of the `System.out.println(...)` statement.",
      hint3: "Fix `java.util.Scanner`, `main`, `String`, and add the missing `;`.",
    },
    detailedExplanation: "Java is case-sensitive: `Scanner` and `String` start with uppercase letters, `main` must be lowercase for the JVM entry point, and every statement must end with a semicolon `;`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String code = sc.next();
        System.out.println("Enrolled: " + code);
    }
}`,
    relatedConcepts: ["Case Sensitivity", "Syntax Errors", "main Method"],
    xpReward: 30,
  },
  {
    id: "q-m01-prog-04",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Formatted Escaped Receipt Header",
    description: "Write a Java program that prints a formatted header containing double quotes and tabs exactly as shown:\nLine 1: `Item\\tPrice` (separated by a literal tab character `\\t`)\nLine 2: `\"Notebook\"\\t$5`",
    starterCode: `public class Main {
    public static void main(String[] args) {
        // Use escape sequences \\t and \\"
    }
}`,
    inputFormat: "None",
    outputFormat: "Two tab-separated lines with literal quotes around Notebook",
    constraints: "Must use Java escape sequences.",
    sampleInput: "",
    sampleOutput: `Item	Price
"Notebook"	$5`,
    testCases: [
      { input: "", expectedOutput: "Item\tPrice\n\"Notebook\"\t$5", isHidden: false, description: "Tab and quote escape sequences" },
      { input: "test", expectedOutput: "Item\tPrice\n\"Notebook\"\t$5", isHidden: true, description: "Exact escape formatting" },
      { input: "", expectedOutput: "Item\tPrice\n\"Notebook\"\t$5", isHidden: true, description: "Consistency check" },
    ],
    hints: {
      hint1: "Inside a Java string literal, `\\t` represents a tab and `\\\"` represents a double quote.",
      hint2: "Line 1 is `\"Item\\tPrice\"`.",
      hint3: "Line 2 is `\"\\\"Notebook\\\"\\t$5\"`.",
    },
    detailedExplanation: "Escape sequences allow special characters inside string literals: `\\t` inserts a horizontal tab, `\\\"` inserts a literal double quote without ending the string, and `println` appends a newline.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Item\\tPrice");
        System.out.println("\\"Notebook\\"\\t$5");
    }
}`,
    relatedConcepts: ["Escape Sequences", "String Literals", "Console Output"],
    xpReward: 30,
  },
  {
    id: "q-m01-prog-05",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "INTERMEDIATE",
    format: "REAL_WORLD",
    title: "Echo Command-Line Style Profile Line",
    description: "Read three inputs from stdin: a full name (first line), a role (second line), and an integer experience year count (third line), and output `<name> | <role> | <years> yrs`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read full name line, role line, and integer years
    }
}`,
    inputFormat: "Line 1: full name (may contain spaces)\nLine 2: role (may contain spaces)\nLine 3: integer years",
    outputFormat: "<name> | <role> | <years> yrs",
    constraints: "0 <= years <= 60",
    sampleInput: `Maya Lin
Backend Engineer
4`,
    sampleOutput: "Maya Lin | Backend Engineer | 4 yrs",
    testCases: [
      { input: "Maya Lin\nBackend Engineer\n4", expectedOutput: "Maya Lin | Backend Engineer | 4 yrs", isHidden: false, description: "Full name with space" },
      { input: "Ravi Kumar\nJava Architect\n12", expectedOutput: "Ravi Kumar | Java Architect | 12 yrs", isHidden: true, description: "Two-digit years" },
      { input: "Sam\nIntern\n0", expectedOutput: "Sam | Intern | 0 yrs", isHidden: true, description: "Zero years" },
    ],
    hints: {
      hint1: "Since name and role can contain spaces, use `sc.nextLine()` for those lines.",
      hint2: "Use `sc.nextInt()` (or `Integer.parseInt(sc.nextLine().trim())`) for the third line.",
      hint3: "Format output with `System.out.println(name + \" | \" + role + \" | \" + years + \" yrs\");`.",
    },
    detailedExplanation: "`sc.nextLine()` reads complete lines including spaces, whereas `sc.next()` stops at whitespace. Combining `nextLine()` for text lines with `nextInt()` at the end avoids newline-consumption issues.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.nextLine();
        String role = sc.nextLine();
        int years = sc.nextInt();
        System.out.println(name + " | " + role + " | " + years + " yrs");
    }
}`,
    relatedConcepts: ["Scanner.nextLine", "Console I/O", "Formatting"],
    xpReward: 30,
  },
  {
    id: "q-m01-prog-06",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Echo Program Arguments via Main Args",
    description: "The `main(String[] args)` method can also work with `String... args`. Write a program that reads an integer `n` from stdin followed by `n` words, passes them to a helper `runWithArgs(String[] args)` method (mimicking CLI args), and prints `[i] = word` for each index `0` to `n-1`, or `NO_ARGS` if `n == 0`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void runWithArgs(String[] args) {
        // Print NO_ARGS if empty, otherwise [i] = args[i] on each line
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] simulatedArgs = new String[n];
        for (int i = 0; i < n; i++) {
            simulatedArgs[i] = sc.next();
        }
        runWithArgs(simulatedArgs);
    }
}`,
    inputFormat: "Integer n followed by n whitespace-separated tokens",
    outputFormat: "Lines of `[i] = token` or `NO_ARGS`",
    constraints: "0 <= n <= 50",
    sampleInput: "2 --port 8080",
    sampleOutput: `[0] = --port
[1] = 8080`,
    testCases: [
      { input: "2 --port 8080", expectedOutput: "[0] = --port\n[1] = 8080", isHidden: false, description: "Two simulated args" },
      { input: "0", expectedOutput: "NO_ARGS", isHidden: true, description: "Zero args edge case" },
      { input: "3 -v --env prod", expectedOutput: "[0] = -v\n[1] = --env\n[2] = prod", isHidden: true, description: "Three args" },
    ],
    hints: {
      hint1: "Check `if (args.length == 0)` first and print `NO_ARGS`.",
      hint2: "Otherwise loop `i` from `0` to `args.length - 1`.",
      hint3: "Print `\"[\" + i + \"] = \" + args[i]` on each iteration.",
    },
    detailedExplanation: "Java's `main(String[] args)` receives command-line arguments as a `String[]` array (never null when launched by the JVM, though its length can be 0). Checking `args.length == 0` handles empty arguments safely.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void runWithArgs(String[] args) {
        if (args.length == 0) {
            System.out.println("NO_ARGS");
            return;
        }
        for (int i = 0; i < args.length; i++) {
            System.out.println("[" + i + "] = " + args[i]);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] simulatedArgs = new String[n];
        for (int i = 0; i < n; i++) {
            simulatedArgs[i] = sc.next();
        }
        runWithArgs(simulatedArgs);
    }
}`,
    relatedConcepts: ["String[] args", "main Signature", "CLI Arguments"],
    xpReward: 40,
  },
  {
    id: "q-m01-prog-07",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Resolve Scanner nextInt + nextLine Trap",
    description: "This program intends to read an integer `id` on line 1 and a full `title` on line 2, then print `<id>: <title>`. However, `nextLine()` reads an empty string because of the leftover newline after `nextInt()`. Fix the bug.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int id = sc.nextInt();
        String title = sc.nextLine();
        System.out.println(id + ": " + title);
    }
}`,
    inputFormat: "Line 1: integer id\nLine 2: title string (may contain spaces)",
    outputFormat: "<id>: <title>",
    constraints: "1 <= id <= 100000",
    sampleInput: `42
Hello World`,
    sampleOutput: "42: Hello World",
    testCases: [
      { input: "42\nHello World", expectedOutput: "42: Hello World", isHidden: false, description: "Title with spaces" },
      { input: "7\nJava Foundations", expectedOutput: "7: Java Foundations", isHidden: true, description: "Single-digit ID" },
      { input: "999\nModule 1", expectedOutput: "999: Module 1", isHidden: true, description: "Title with digits" },
    ],
    hints: {
      hint1: "`sc.nextInt()` reads the digits `42` and leaves the `\\n` character in the input buffer.",
      hint2: "The very next `sc.nextLine()` consumes that empty remainder of line 1.",
      hint3: "Call an extra `sc.nextLine();` after `sc.nextInt()` (or parse line 1 via `Integer.parseInt(sc.nextLine().trim())`).",
    },
    detailedExplanation: "`Scanner.nextInt()` does not consume the trailing newline character after the integer. Calling `sc.nextLine()` immediately afterward reads an empty string up to that newline. Consuming the leftover newline first (or using `nextLine()` + `Integer.parseInt`) fixes it.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int id = Integer.parseInt(sc.nextLine().trim());
        String title = sc.nextLine();
        System.out.println(id + ": " + title);
    }
}`,
    relatedConcepts: ["Scanner Buffer", "nextInt vs nextLine", "Input Parsing"],
    xpReward: 40,
  },
  {
    id: "q-m01-prog-08",
    moduleId: "mod-01",
    topicId: "mod01-first-program",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Print Windows Path and ASCII Box Safely",
    description: "Write a Java program that reads a filename (no spaces) from stdin and prints a 3-line output containing a Windows-style path with backslashes inside a simple border:\nLine 1: `+--------------------+`\nLine 2: `C:\\Java\\src\\<filename>`\nLine 3: `+--------------------+`",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read filename and print the 3 lines with escaped backslashes
    }
}`,
    inputFormat: "Single filename token (e.g., Main.java)",
    outputFormat: "3 lines with exact border and backslashes",
    constraints: "Filename length 1..20, no spaces",
    sampleInput: "Main.java",
    sampleOutput: `+--------------------+
C:\\Java\\src\\Main.java
+--------------------+`,
    testCases: [
      { input: "Main.java", expectedOutput: "+--------------------+\nC:\\Java\\src\\Main.java\n+--------------------+", isHidden: false, description: "Main.java path" },
      { input: "App.java", expectedOutput: "+--------------------+\nC:\\Java\\src\\App.java\n+--------------------+", isHidden: true, description: "App.java path" },
      { input: "Test.class", expectedOutput: "+--------------------+\nC:\\Java\\src\\Test.class\n+--------------------+", isHidden: true, description: "Class file path" },
    ],
    hints: {
      hint1: "A single backslash `\\` starts an escape sequence in Java strings.",
      hint2: "To print one literal backslash, write `\\\\` in your Java string literal.",
      hint3: "`\"C:\\\\Java\\\\src\\\\\" + file` produces `C:\\Java\\src\\...`.",
    },
    detailedExplanation: "Because `\\` is the escape introducer in Java string literals, every literal backslash in a file path must be written as `\\\\`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String file = sc.next();
        System.out.println("+--------------------+");
        System.out.println("C:\\\\Java\\\\src\\\\" + file);
        System.out.println("+--------------------+");
    }
}`,
    relatedConcepts: ["Backslash Escaping", "File Paths", "Console Formatting"],
    xpReward: 40,
  },

  // --- mod01-comments (add 2E, 4M, 3H = 9) ---
  {
    id: "q-m01-comm-01",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Three Types of Java Comments",
    description: "Which syntax correctly introduces a Javadoc documentation comment in Java?",
    options: ["/** ... */", "// ...", "/* ... */", "# ..."],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`//` is single-line, and `/* ... */` is multi-line block comment.",
      hint2: "Javadoc comments have an extra asterisk at the opening delimiter.",
      hint3: "`/** ... */` is the Javadoc documentation comment.",
    },
    detailedExplanation: "Java supports three comment forms: `//` (single-line), `/* ... */` (multi-line), and `/** ... */` (Javadoc documentation comments parsed by the `javadoc` tool).",
    optimizedSolution: "// Correct Answer: /** ... */",
    relatedConcepts: ["Javadoc", "Comment Syntax"],
    xpReward: 15,
  },
  {
    id: "q-m01-comm-02",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "BEGINNER",
    format: "DEBUG_PROGRAM",
    title: "Remove Unintentional Commenting Out of Input",
    description: "A developer accidentally left comment markers around critical code, causing the program to print `0` instead of reading `n` and printing `n * 2`. Fix the comments without deleting the helpful documentation comment.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int result = 0;
        /* Read integer and double it
        int n = sc.nextInt();
        result = n * 2;
        */
        System.out.println(result);
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Single integer representing 2 * n",
    constraints: "-1000 <= n <= 1000",
    sampleInput: "7",
    sampleOutput: "14",
    testCases: [
      { input: "7", expectedOutput: "14", isHidden: false, description: "Positive integer" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero input" },
      { input: "-15", expectedOutput: "-30", isHidden: true, description: "Negative integer" },
    ],
    hints: {
      hint1: "Notice that `/* ... */` spans across three lines, hiding `sc.nextInt()` and `result = n * 2;`.",
      hint2: "Close the comment before `int n = sc.nextInt();` or change the first line to `// Read integer and double it`.",
      hint3: "Remove the stray `*/` and turn the label into a `//` single-line comment.",
    },
    detailedExplanation: "Multi-line `/* ... */` comments ignore everything until the closing `*/`. Placing `*/` after executable lines silently disables them.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int result = 0;
        // Read integer and double it
        int n = sc.nextInt();
        result = n * 2;
        System.out.println(result);
    }
}`,
    relatedConcepts: ["Multi-line Comments", "Debugging"],
    xpReward: 20,
  },
  {
    id: "q-m01-comm-03",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Unclosed Block Comment Syntax Error",
    description: "The code below fails to compile because of a misplaced block comment delimiter. Fix the code so it reads two integers `a` and `b` and prints `a + b`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        /* Compute sum of two numbers /*
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println(a + b);
    }
}`,
    inputFormat: "Two space-separated integers a and b",
    outputFormat: "Single integer a + b",
    constraints: "-10000 <= a, b <= 10000",
    sampleInput: "12 8",
    sampleOutput: "20",
    testCases: [
      { input: "12 8", expectedOutput: "20", isHidden: false, description: "Sample sum" },
      { input: "-5 5", expectedOutput: "0", isHidden: true, description: "Opposite numbers" },
      { input: "100 250", expectedOutput: "350", isHidden: true, description: "Larger positives" },
    ],
    hints: {
      hint1: "Look closely at the end of line 6: `/* Compute sum of two numbers /*`.",
      hint2: "A block comment starts with `/*` and MUST end with `*/`, not `/*`.",
      hint3: "Change the trailing `/*` on that comment line to `*/`.",
    },
    detailedExplanation: "Opening a block comment with `/*` and mistakenly writing `/*` instead of `*/` at the end leaves the rest of the file inside the comment until EOF, causing a compile error (`unclosed comment`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        /* Compute sum of two numbers */
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println(a + b);
    }
}`,
    relatedConcepts: ["Unclosed Comment", "Block Comments", "Compile Error"],
    xpReward: 25,
  },
  {
    id: "q-m01-comm-04",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Nested Block Comments Trap",
    description: "What happens when you try to compile the following Java program?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        /* outer comment
           /* inner comment */
           System.out.println("Inside");
        */
        System.out.println("Done");
    }
}`,
    expectedTextAnswer: "Compilation Error",
    inputFormat: "N/A",
    outputFormat: "Expected outcome or exact output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Does Java support nesting `/* ... */` comments inside another `/* ... */`?",
      hint2: "The very first `*/` after `inner comment` closes the `outer comment` immediately.",
      hint3: "The stray `*/` on the later line is parsed as invalid Java tokens -> Compilation Error.",
    },
    detailedExplanation: "Java does NOT allow nested `/* ... */` comments. The first `*/` closes the outer comment, leaving the second `*/` exposed as invalid syntax (`illegal start of expression`), causing a Compilation Error.",
    optimizedSolution: "// Output/Result: Compilation Error",
    relatedConcepts: ["Nested Comments", "Lexical Rules"],
    xpReward: 25,
  },
  {
    id: "q-m01-comm-05",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Standard Javadoc Tags",
    description: "Which set of Javadoc tags properly documents a method's parameters, return value, and checked exception?",
    options: [
      "@param, @return, @throws",
      "@arg, @output, @catch",
      "@input, @yield, @error",
      "@var, @result, @finally",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Javadoc tags begin with `@` inside `/** ... */`.",
      hint2: "Method arguments use `@param` and returned values use `@return`.",
      hint3: "Exceptions thrown by a method are documented with `@throws`.",
    },
    detailedExplanation: "Standard Javadoc method tags are `@param <name> <desc>`, `@return <desc>`, and `@throws <ExceptionType> <desc>`.",
    optimizedSolution: "// Correct Answer: @param, @return, @throws",
    relatedConcepts: ["Javadoc", "@param", "@return", "@throws"],
    xpReward: 25,
  },
  {
    id: "q-m01-comm-06",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Document and Complete Temperature Converter",
    description: "Add a clean Javadoc comment above `toFahrenheit` using `@param` and `@return`, and complete the method body to convert integer Celsius `c` to integer Fahrenheit using `(c * 9 / 5) + 32`.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Add Javadoc comment with @param c and @return
    public static int toFahrenheit(int c) {
        // TODO: Return Fahrenheit value
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int c = sc.nextInt();
        System.out.println(toFahrenheit(c));
    }
}`,
    inputFormat: "Single integer c (Celsius)",
    outputFormat: "Single integer Fahrenheit value",
    constraints: "-100 <= c <= 500, c is divisible by 5 in test cases",
    sampleInput: "25",
    sampleOutput: "77",
    testCases: [
      { input: "25", expectedOutput: "77", isHidden: false, description: "Room temperature" },
      { input: "0", expectedOutput: "32", isHidden: true, description: "Freezing point" },
      { input: "100", expectedOutput: "212", isHidden: true, description: "Boiling point" },
    ],
    hints: {
      hint1: "Start the Javadoc block with `/**` and include `@param c` and `@return`.",
      hint2: "Compute `(c * 9 / 5) + 32` inside `toFahrenheit`.",
      hint3: "Multiply `c * 9` before dividing by `5` to avoid premature integer truncation.",
    },
    detailedExplanation: "Javadoc comments (`/** ... */`) sit directly above declarations and document contracts cleanly without affecting execution. Multiplying `c * 9` before `/ 5` preserves accuracy.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    /**
     * Converts Celsius to Fahrenheit.
     * @param c temperature in degrees Celsius
     * @return temperature in degrees Fahrenheit
     */
    public static int toFahrenheit(int c) {
        return (c * 9 / 5) + 32;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int c = sc.nextInt();
        System.out.println(toFahrenheit(c));
    }
}`,
    relatedConcepts: ["Javadoc", "Clean Code", "Methods"],
    xpReward: 30,
  },
  {
    id: "q-m01-comm-07",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Comments Inside String Literals",
    description: "What is the exact output of the following Java code?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        String s = "/* not a comment */ // still string";
        // String s = "ignored";
        System.out.println(s.length());
    }
}`,
    expectedTextAnswer: "35",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Inside double quotes `\"...\"`, `/*`, `*/`, and `//` are just ordinary characters, not comments.",
      hint2: "The second line `// String s = \"ignored\";` IS a real comment and is skipped.",
      hint3: "Count every character in `/* not a comment */ // still string`: 19 + 1 + 15 = 35.",
    },
    detailedExplanation: "Java lexical grammar ignores comment delimiters inside string literals. Thus `s` holds the literal 35-character string `/* not a comment */ // still string`, while the second line is ignored as a `//` comment.",
    optimizedSolution: "// Output: 35",
    relatedConcepts: ["Lexical Analysis", "Comments vs String Literals"],
    xpReward: 35,
  },
  {
    id: "q-m01-comm-08",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Unicode Escape Inside Single-Line Comment Trap",
    description: "In Java, Unicode escapes (`\\uXXXX`) are translated BEFORE comments are stripped during lexical translation. What does the following code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int x = 10;
        // \\u000a x = 25;
        System.out.println(x);
    }
}`,
    expectedTextAnswer: "25",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`\\u000a` is the Unicode escape for the newline character (`\\n`).",
      hint2: "Java translates Unicode escapes in Step 1 of compilation, BEFORE recognizing `//` comments.",
      hint3: "So `x = 25;` moves onto the next physical line and executes! Output is `25`.",
    },
    detailedExplanation: "Per JLS §3.3, Unicode escape processing happens before tokenization and comment removal. Because `\\u000a` becomes a newline, `x = 25;` breaks out of the `//` comment and executes, updating `x` to `25`.",
    optimizedSolution: "// Output: 25",
    relatedConcepts: ["Unicode Escapes", "JLS Lexical Translation", "Comment Traps"],
    xpReward: 40,
  },
  {
    id: "q-m01-comm-09",
    moduleId: "mod-01",
    topicId: "mod01-comments",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Strip Single-Line Comments From Input Line",
    description: "Write a program that reads one line of Java-like text from stdin and prints the part before the first `//` comment marker (with trailing spaces trimmed). If `//` does not appear, print the trimmed line as-is.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        // Strip everything from first "//" onward and trim trailing spaces
    }
}`,
    inputFormat: "A single line of text",
    outputFormat: "Code portion before //, trimmed at the end",
    constraints: "1 <= line.length() <= 200",
    sampleInput: "int x = 5; // initialize counter",
    sampleOutput: "int x = 5;",
    testCases: [
      { input: "int x = 5; // initialize counter", expectedOutput: "int x = 5;", isHidden: false, description: "Line with trailing comment" },
      { input: "System.out.println(42);", expectedOutput: "System.out.println(42);", isHidden: true, description: "Line without comment" },
      { input: "// full comment line", expectedOutput: "", isHidden: true, description: "Comment starts at index 0" },
    ],
    hints: {
      hint1: "Use `line.indexOf(\"//\")` to locate the comment marker.",
      hint2: "If `idx >= 0`, take `line.substring(0, idx)`.",
      hint3: "Call `.trim()` (or `.stripTrailing()`) before printing.",
    },
    detailedExplanation: "Finding `line.indexOf(\"//\")` locates the start of a single-line comment. Taking `substring(0, idx)` removes the comment, and `.trim()` cleans up whitespace before it.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        int idx = line.indexOf("//");
        String result = (idx >= 0) ? line.substring(0, idx) : line;
        System.out.println(result.trim());
    }
}`,
    relatedConcepts: ["String.indexOf", "Comments Parsing", "String.substring"],
    xpReward: 40,
  },

  // =====================================================================
  // MODULE 02: TYPES, OPERATORS AND EXPRESSIONS (70 new questions)
  // =====================================================================

  // --- mod02-primitives (add 2E, 3M, 3H = 8) ---
  {
    id: "q-m02-prim-01",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Range of Signed byte Primitive",
    description: "What is the exact minimum and maximum value range of Java's 8-bit signed `byte` primitive?",
    options: [
      "-128 to 127",
      "0 to 255",
      "-127 to 128",
      "-32,768 to 32,767",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A `byte` uses 8 bits in two's complement signed representation.",
      hint2: "The range formula for an N-bit signed integer is `-2^(N-1)` to `2^(N-1) - 1`.",
      hint3: "With `N = 8`: `-128` (`-2^7`) to `127` (`2^7 - 1`).",
    },
    detailedExplanation: "In Java, all numeric integer types (`byte`, `short`, `int`, `long`) are signed two's complement. An 8-bit `byte` spans from `-128` (`Byte.MIN_VALUE`) to `127` (`Byte.MAX_VALUE`).",
    optimizedSolution: "// Correct Answer: -128 to 127",
    relatedConcepts: ["byte", "Two's Complement", "Primitive Ranges"],
    xpReward: 15,
  },
  {
    id: "q-m02-prim-02",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Print Character Unicode Code Point",
    description: "Read a single non-whitespace token from stdin, extract its first character into a `char` variable, and print its integer Unicode (UTF-16) code point.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read token, extract charAt(0), print its numeric code point
    }
}`,
    inputFormat: "A single non-empty token",
    outputFormat: "Single integer representing the Unicode code point of the first character",
    constraints: "First character is in Basic Multilingual Plane (0..65535)",
    sampleInput: "A",
    sampleOutput: "65",
    testCases: [
      { input: "A", expectedOutput: "65", isHidden: false, description: "Uppercase A" },
      { input: "a", expectedOutput: "97", isHidden: true, description: "Lowercase a" },
      { input: "0", expectedOutput: "48", isHidden: true, description: "Digit zero character" },
    ],
    hints: {
      hint1: "In Java, `char` is an unsigned 16-bit integer type (0 to 65,535).",
      hint2: "Assign `char ch = sc.next().charAt(0);`.",
      hint3: "Cast `(int) ch` and print it.",
    },
    detailedExplanation: "`char` in Java represents a 16-bit unsigned UTF-16 code unit (`0` to `65535`). Casting `(int) ch` reveals its numeric code point (`'A'` = 65, `'a'` = 97, `'0'` = 48).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char ch = sc.next().charAt(0);
        System.out.println((int) ch);
    }
}`,
    relatedConcepts: ["char Primitive", "UTF-16", "ASCII"],
    xpReward: 20,
  },
  {
    id: "q-m02-prim-03",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Why boolean Cannot Be Cast to int",
    description: "What happens if you try to compile `int flag = (int) true;` in Java?",
    options: [
      "Compilation error: incompatible types (`boolean` cannot be converted to `int`)",
      "Compiles cleanly and sets `flag` to `1`",
      "Compiles cleanly and sets `flag` to `0`",
      "Throws `ClassCastException` at runtime",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Unlike C/C++, Java treats `boolean` as a distinct logical type, not `0` or `1`.",
      hint2: "Casting between `boolean` and numeric primitives is prohibited by the compiler.",
      hint3: "The compiler reports `incompatible types: boolean cannot be converted to int`.",
    },
    detailedExplanation: "In Java, `boolean` holds only `true` or `false` and is completely incompatible with numeric primitives—neither implicit nor explicit casting to `int` is allowed.",
    optimizedSolution: "// Correct Answer: Compilation error: incompatible types (boolean cannot be converted to int)",
    relatedConcepts: ["boolean", "Type Safety", "Casting Rules"],
    xpReward: 25,
  },
  {
    id: "q-m02-prim-04",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Float Precision Loss on Financial Cent Calculation",
    description: "The buggy starter code uses `float` to store a large sensor counter `16_777_216` plus an integer offset `delta`, losing precision on `float` (which only has 24 bits of significand). Change the numeric storage type to `double` or `long` so it prints the exact integer sum.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        float base = 16777216.0f;
        int delta = sc.nextInt();
        float total = base + delta;
        System.out.println((long) total);
    }
}`,
    inputFormat: "Single integer delta",
    outputFormat: "Exact integer equal to 16777216 + delta",
    constraints: "1 <= delta <= 1000000",
    sampleInput: "1",
    sampleOutput: "16777217",
    testCases: [
      { input: "1", expectedOutput: "16777217", isHidden: false, description: "Exact boundary where float loses +1" },
      { input: "3", expectedOutput: "16777219", isHidden: true, description: "Odd increment above 2^24" },
      { input: "500000", expectedOutput: "17277216", isHidden: true, description: "Larger delta" },
    ],
    hints: {
      hint1: "A 32-bit IEEE 754 `float` can only represent consecutive integers accurately up to `2^24 = 16,777,216`.",
      hint2: "Adding `1` to `16777216.0f` rounds right back to `16777216.0f`!",
      hint3: "Use `long` (64-bit exact integer) instead of `float` for `base` and `total`.",
    },
    detailedExplanation: "IEEE 754 `float` has 24 bits of precision, so integers above `16,777,216` cannot all be represented distinctly (`16777216.0f + 1 == 16777216.0f`). Using `long` gives 63-bit signed integer exactness.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long base = 16777216L;
        int delta = sc.nextInt();
        long total = base + delta;
        System.out.println(total);
    }
}`,
    relatedConcepts: ["IEEE 754 float", "long vs float", "Precision Loss"],
    xpReward: 30,
  },
  {
    id: "q-m02-prim-05",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Classify Integer Fits Into byte, short, int, or long",
    description: "Read a 64-bit integer `n` (`long`) from stdin and print the smallest signed Java integer primitive type that can store `n` (`byte`, `short`, `int`, or `long`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        // Print byte, short, int, or long
    }
}`,
    inputFormat: "Single 64-bit signed integer n",
    outputFormat: "One of: byte, short, int, long",
    constraints: "Long.MIN_VALUE <= n <= Long.MAX_VALUE",
    sampleInput: "-128",
    sampleOutput: "byte",
    testCases: [
      { input: "-128", expectedOutput: "byte", isHidden: false, description: "Minimum byte value" },
      { input: "30000", expectedOutput: "short", isHidden: true, description: "Fits in short but not byte" },
      { input: "3000000000", expectedOutput: "long", isHidden: true, description: "Exceeds Integer.MAX_VALUE" },
      { input: "-2147483648", expectedOutput: "int", isHidden: true, description: "Integer.MIN_VALUE boundary" },
    ],
    hints: {
      hint1: "Check in increasing size order: `byte`, then `short`, then `int`, else `long`.",
      hint2: "Use wrapper constants `Byte.MIN_VALUE`/`Byte.MAX_VALUE`, `Short.MIN_VALUE`/`Short.MAX_VALUE`, and `Integer.MIN_VALUE`/`Integer.MAX_VALUE`.",
      hint3: "If `n >= Byte.MIN_VALUE && n <= Byte.MAX_VALUE`, print `byte`, and so on.",
    },
    detailedExplanation: "Java wrapper classes expose exact primitive bounds (`Byte.MIN_VALUE` = -128..127, `Short` = -32768..32767, `Integer` = -2^31..2^31-1). Testing smallest-to-largest classifies any `long` accurately.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        if (n >= Byte.MIN_VALUE && n <= Byte.MAX_VALUE) {
            System.out.println("byte");
        } else if (n >= Short.MIN_VALUE && n <= Short.MAX_VALUE) {
            System.out.println("short");
        } else if (n >= Integer.MIN_VALUE && n <= Integer.MAX_VALUE) {
            System.out.println("int");
        } else {
            System.out.println("long");
        }
    }
}`,
    relatedConcepts: ["Primitive Bounds", "Wrapper Constants", "Integer Types"],
    xpReward: 30,
  },
  {
    id: "q-m02-prim-06",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Integer Wrap-Around Overflow on MAX_VALUE",
    description: "What does the following Java program print due to two's complement integer overflow?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int max = Integer.MAX_VALUE;
        int min = Integer.MIN_VALUE;
        System.out.println((max + 1 == min) + " " + (min - 1 == max));
    }
}`,
    expectedTextAnswer: "true true",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java does NOT throw an exception on primitive `+` or `-` integer overflow.",
      hint2: "Adding `1` to `0x7FFFFFFF` (`Integer.MAX_VALUE`) wraps to `0x80000000` (`Integer.MIN_VALUE`).",
      hint3: "Subtracting `1` from `Integer.MIN_VALUE` wraps right back to `Integer.MAX_VALUE` -> `true true`.",
    },
    detailedExplanation: "Because JVM integer arithmetic wraps modulo `2^32` using two's complement, `Integer.MAX_VALUE + 1` silently wraps to `Integer.MIN_VALUE` and `Integer.MIN_VALUE - 1` wraps back to `Integer.MAX_VALUE`.",
    optimizedSolution: "// Output: true true",
    relatedConcepts: ["Integer Overflow", "Two's Complement", "Wrap-Around"],
    xpReward: 35,
  },
  {
    id: "q-m02-prim-07",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Exact Overflow Detection Using Math.addExact",
    description: "Read two `int` values `a` and `b`. Print their sum if it fits inside a 32-bit signed `int`; otherwise catch `ArithmeticException` (via `Math.addExact`) and print `OVERFLOW`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // Use Math.addExact(a, b) inside try/catch to detect overflow
    }
}`,
    inputFormat: "Two space-separated 32-bit integers a and b",
    outputFormat: "Sum a + b, or OVERFLOW if it overflows int",
    constraints: "Integer.MIN_VALUE <= a, b <= Integer.MAX_VALUE",
    sampleInput: "2147483647 1",
    sampleOutput: "OVERFLOW",
    testCases: [
      { input: "2147483647 1", expectedOutput: "OVERFLOW", isHidden: false, description: "Positive overflow at MAX_VALUE" },
      { input: "-2147483648 -1", expectedOutput: "OVERFLOW", isHidden: true, description: "Negative underflow at MIN_VALUE" },
      { input: "2000000000 147483647", expectedOutput: "2147483647", isHidden: true, description: "Exact fit at MAX_VALUE" },
    ],
    hints: {
      hint1: "Standard `+` wraps silently, whereas `Math.addExact(a, b)` throws `ArithmeticException` on overflow.",
      hint2: "Wrap `int sum = Math.addExact(a, b);` inside a `try { ... } catch (ArithmeticException e) { ... }` block.",
      hint3: "Print `sum` on success and `\"OVERFLOW\"` inside the catch block.",
    },
    detailedExplanation: "`Math.addExact(int, int)` checks for signed 32-bit overflow/underflow and throws `ArithmeticException` instead of silently wrapping around.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        try {
            int sum = Math.addExact(a, b);
            System.out.println(sum);
        } catch (ArithmeticException e) {
            System.out.println("OVERFLOW");
        }
    }
}`,
    relatedConcepts: ["Math.addExact", "Overflow Safety", "ArithmeticException"],
    xpReward: 40,
  },
  {
    id: "q-m02-prim-08",
    moduleId: "mod-02",
    topicId: "mod02-primitives",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "IEEE 754 Floating-Point Tolerance Comparison",
    description: "In binary floating-point, `0.1 + 0.2 == 0.3` evaluates to `false` (`0.30000000000000004`). Read three `double` values `a`, `b`, and `target`, and print `EQUAL` if `|(a + b) - target| < 1e-9`, otherwise print `NOT_EQUAL`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double target = sc.nextDouble();
        // Compare (a + b) against target using epsilon = 1e-9
    }
}`,
    inputFormat: "Three space-separated doubles: a, b, target",
    outputFormat: "EQUAL or NOT_EQUAL",
    constraints: "-1e6 <= a, b, target <= 1e6",
    sampleInput: "0.1 0.2 0.3",
    sampleOutput: "EQUAL",
    testCases: [
      { input: "0.1 0.2 0.3", expectedOutput: "EQUAL", isHidden: false, description: "Classic IEEE 754 0.1 + 0.2 case" },
      { input: "0.1 0.2 0.30001", expectedOutput: "NOT_EQUAL", isHidden: true, description: "Difference larger than epsilon" },
      { input: "1.15 2.35 3.5", expectedOutput: "EQUAL", isHidden: true, description: "Exact sum within epsilon" },
    ],
    hints: {
      hint1: "Never compare `double` results from decimal arithmetic with `==` directly.",
      hint2: "Use `Math.abs((a + b) - target) < 1e-9`.",
      hint3: "Print `\"EQUAL\"` when true, `\"NOT_EQUAL\"` otherwise.",
    },
    detailedExplanation: "Base-10 fractions like `0.1` and `0.2` are repeating binary fractions in IEEE 754 `double`. Comparing floating-point numbers with an epsilon tolerance (`Math.abs(x - y) < 1e-9`) handles tiny representation rounding errors.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double target = sc.nextDouble();
        if (Math.abs((a + b) - target) < 1e-9) {
            System.out.println("EQUAL");
        } else {
            System.out.println("NOT_EQUAL");
        }
    }
}`,
    relatedConcepts: ["double Precision", "Epsilon Comparison", "IEEE 754"],
    xpReward: 40,
  },

  // --- mod02-variables (add 2E, 4M, 3H = 9) ---
  {
    id: "q-m02-var-01",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Valid Java Variable Identifiers",
    description: "Which of the following is a valid Java variable name?",
    options: ["_itemCount2", "2ndItem", "class", "user-name"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Identifiers cannot start with a digit or contain hyphens `-`.",
      hint2: "Java reserved keywords like `class` cannot be variable names.",
      hint3: "`_itemCount2` starts with `_` and contains only letters, digits, and `_`.",
    },
    detailedExplanation: "Java identifiers must begin with a letter, `$`, or `_` (never a digit), may not use operators like `-`, and cannot match reserved keywords (`class`, `int`, etc.).",
    optimizedSolution: "// Correct Answer: _itemCount2",
    relatedConcepts: ["Identifiers", "Naming Rules", "Keywords"],
    xpReward: 15,
  },
  {
    id: "q-m02-var-02",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Swap Two Variables Using a Temporary Variable",
    description: "Complete the code to read two integers `a` and `b`, swap their values using a temporary variable `temp`, and print `a b`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // TODO: Swap a and b using a temporary variable
        System.out.println(a + " " + b);
    }
}`,
    inputFormat: "Two space-separated integers a and b",
    outputFormat: "Two swapped integers separated by a space",
    constraints: "-100000 <= a, b <= 100000",
    sampleInput: "10 25",
    sampleOutput: "25 10",
    testCases: [
      { input: "10 25", expectedOutput: "25 10", isHidden: false, description: "Distinct integers" },
      { input: "-3 7", expectedOutput: "7 -3", isHidden: true, description: "Negative and positive" },
      { input: "42 42", expectedOutput: "42 42", isHidden: true, description: "Equal values" },
    ],
    hints: {
      hint1: "If you write `a = b;` immediately, the original value of `a` is lost.",
      hint2: "Save `a` in `int temp = a;` first.",
      hint3: "Then `a = b; b = temp;`.",
    },
    detailedExplanation: "A temporary variable preserves `a`'s original value while `b` is assigned to `a`, after which `temp` is assigned to `b`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int temp = a;
        a = b;
        b = temp;
        System.out.println(a + " " + b);
    }
}`,
    relatedConcepts: ["Variables", "Assignment", "Swapping"],
    xpReward: 20,
  },
  {
    id: "q-m02-var-03",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Local vs Instance Variable Default Initialization",
    description: "In Java, what happens when you print an instance `int` field without assigning it, versus printing a local `int` variable inside `main` without assigning it?",
    options: [
      "The instance field defaults to `0`; the local variable causes a compile-time error",
      "Both default to `0` automatically",
      "Both cause a compile-time error",
      "The instance field causes a NullPointerException; the local variable defaults to `0`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Class fields (instance and static) live in objects/metadata and are zero-initialized by the JVM.",
      hint2: "Method-local variables live on the stack and are NOT given default values.",
      hint3: "Reading an unassigned local variable is rejected at compile time (`might not have been initialized`).",
    },
    detailedExplanation: "Instance and static fields automatically receive default values (`0`, `0.0`, `false`, `null`), whereas local variables must be definitely assigned before they are read or `javac` rejects the code.",
    optimizedSolution: "// Correct Answer: The instance field defaults to 0; the local variable causes a compile-time error",
    relatedConcepts: ["Default Values", "Local vs Instance Variables", "Definite Assignment"],
    xpReward: 25,
  },
  {
    id: "q-m02-var-04",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Reassignment of final Constant",
    description: "The program fails to compile because it attempts to modify a `final` constant `TAX_RATE` instead of storing the discounted rate in a new mutable variable. Fix the code so it reads `price` (`double`) and `isMember` (`boolean`), applies `0.10` tax normally or `0.05` tax for members, and prints the total rounded to 2 decimal places (`String.format(\"%.2f\", total)`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double price = sc.nextDouble();
        boolean isMember = sc.nextBoolean();
        final double TAX_RATE = 0.10;
        if (isMember) {
            TAX_RATE = 0.05;
        }
        double total = price * (1.0 + TAX_RATE);
        System.out.printf("%.2f%n", total);
    }
}`,
    inputFormat: "Space-separated double price and boolean isMember",
    outputFormat: "Total formatted to 2 decimal places",
    constraints: "0 <= price <= 100000",
    sampleInput: "100.0 true",
    sampleOutput: "105.00",
    testCases: [
      { input: "100.0 true", expectedOutput: "105.00", isHidden: false, description: "Member reduced tax" },
      { input: "100.0 false", expectedOutput: "110.00", isHidden: true, description: "Standard tax" },
      { input: "49.50 true", expectedOutput: "51.98", isHidden: true, description: "Decimal price rounding" },
    ],
    hints: {
      hint1: "A `final` variable can only be assigned once.",
      hint2: "Keep `STANDARD_TAX` and `MEMBER_TAX` as `final` constants, and store the chosen rate in a non-final `double appliedTax`.",
      hint3: "`double appliedTax = isMember ? 0.05 : STANDARD_TAX;`",
    },
    detailedExplanation: "`final` prevents a variable from being reassigned after initialization. Using separate `final` constants and a mutable `appliedTax` variable resolves the compile error cleanly.",
    optimizedSolution: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        double price = sc.nextDouble();
        boolean isMember = sc.nextBoolean();
        final double STANDARD_TAX = 0.10;
        final double MEMBER_TAX = 0.05;
        double appliedTax = isMember ? MEMBER_TAX : STANDARD_TAX;
        double total = price * (1.0 + appliedTax);
        System.out.printf(Locale.US, "%.2f%n", total);
    }
}`,
    relatedConcepts: ["final Variables", "Constants", "Reassignment"],
    xpReward: 30,
  },
  {
    id: "q-m02-var-05",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Variable Shadowing Between Instance and Local Scope",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    static int score = 50;

    public static void main(String[] args) {
        int score = 20;
        System.out.println(score + " " + Main.score);
    }
}`,
    expectedTextAnswer: "20 50",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A local variable can share the same name as a static class field, shadowing it inside the method.",
      hint2: "Bare `score` inside `main` refers to the local variable (`20`).",
      hint3: "`Main.score` explicitly accesses the static class field (`50`) -> `20 50`.",
    },
    detailedExplanation: "Inside `main`, the local `int score = 20` shadows the static field `score = 50`. Referring to `score` resolves to the innermost (local) scope (`20`), while `Main.score` qualifies the class field (`50`).",
    optimizedSolution: "// Output: 20 50",
    relatedConcepts: ["Variable Shadowing", "Scope", "Static Fields"],
    xpReward: 25,
  },
  {
    id: "q-m02-var-06",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Rules for Java 10+ Local Variable Type Inference (var)",
    description: "Where is `var` allowed in Java, and what does the compiler infer?",
    options: [
      "Only for local variables with an initializer (and loop/lambda parameters), with static type inferred at compile time",
      "For class fields and method return types so Java becomes dynamically typed",
      "For uninitialized local variables like `var x;`",
      "For `null` initializers like `var s = null;`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`var` is NOT dynamic typing—once inferred, the variable's type never changes.",
      hint2: "`javac` needs an immediate initializer to infer the type, so `var x;` or `var s = null;` fails.",
      hint3: "`var` is valid only for initialized local variables, `for` variables, and lambda parameters.",
    },
    detailedExplanation: "`var` (introduced in Java 10) performs compile-time local variable type inference. It requires a non-null initializer expression, cannot be used for fields, method parameters, or return types, and produces identical bytecode to declaring the explicit type.",
    optimizedSolution: "// Correct Answer: Only for local variables with an initializer (and loop/lambda parameters), with static type inferred at compile time",
    relatedConcepts: ["var Keyword", "Type Inference", "Local Scope"],
    xpReward: 25,
  },
  {
    id: "q-m02-var-07",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Block Scope Lifetime and Blank Final Initialization",
    description: "What is the exact output of the following Java code?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        final int limit;
        int x = 3;
        if (x > 2) {
            limit = 100;
        } else {
            limit = 200;
        }
        System.out.println(limit + x);
    }
}`,
    expectedTextAnswer: "103",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A 'blank final' local variable can be declared without an initializer as long as every execution path assigns it exactly once before it is read.",
      hint2: "Both `if` and `else` branches assign `limit`, so `javac` allows it!",
      hint3: "Since `x = 3 > 2`, `limit` becomes `100` -> `100 + 3 = 103`.",
    },
    detailedExplanation: "Java allows blank `final` local variables when definite-assignment analysis proves the variable is assigned once along every branch before use. Here `limit` gets `100`, and `100 + 3` prints `103`.",
    optimizedSolution: "// Output: 103",
    relatedConcepts: ["Blank Final", "Definite Assignment", "Block Scope"],
    xpReward: 35,
  },
  {
    id: "q-m02-var-08",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Block-Scoped Variable Invisible Outside if Block",
    description: "This code tries to declare `discount` inside an `if` block and use it afterward, causing a 'cannot find symbol' error. Fix the scoping bug so it reads an integer `amount`, sets `discount` to `amount / 10` if `amount >= 100` else `0`, and prints `amount - discount`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int amount = sc.nextInt();
        if (amount >= 100) {
            int discount = amount / 10;
        } else {
            int discount = 0;
        }
        System.out.println(amount - discount);
    }
}`,
    inputFormat: "Single integer amount",
    outputFormat: "Single integer payable amount after discount",
    constraints: "0 <= amount <= 100000",
    sampleInput: "250",
    sampleOutput: "225",
    testCases: [
      { input: "250", expectedOutput: "225", isHidden: false, description: "Eligible for 10% discount" },
      { input: "99", expectedOutput: "99", isHidden: true, description: "Below threshold" },
      { input: "100", expectedOutput: "90", isHidden: true, description: "Exact threshold 100" },
    ],
    hints: {
      hint1: "Variables declared inside `{ ... }` go out of scope at the closing `}`.",
      hint2: "Declare `int discount;` before the `if` statement.",
      hint3: "Assign `discount = amount / 10;` in the `if` branch and `discount = 0;` in the `else` branch.",
    },
    detailedExplanation: "In Java, variables are block-scoped. Declaring `discount` inside the `if` and `else` blocks makes it invisible after `}`. Declaring `int discount;` in the enclosing scope solves the compile error.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int amount = sc.nextInt();
        int discount;
        if (amount >= 100) {
            discount = amount / 10;
        } else {
            discount = 0;
        }
        System.out.println(amount - discount);
    }
}`,
    relatedConcepts: ["Block Scope", "Variable Lifetime", "Compile Error"],
    xpReward: 40,
  },
  {
    id: "q-m02-var-09",
    moduleId: "mod-02",
    topicId: "mod02-variables",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Track Static Call Counter Across Instances",
    description: "Create a helper class `Counter` inside the same file (non-public) with a `static int totalCount` and an instance `String label`. Each `new Counter(label)` increments `totalCount`. Read `n` labels from stdin, create `n` `Counter` objects, and print `totalCount` followed by the last label separated by a space.",
    starterCode: `import java.util.Scanner;

class Counter {
    // Add static totalCount and instance label
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Create n Counter objects from n tokens and print totalCount + last label
    }
}`,
    inputFormat: "Integer n followed by n single-word labels",
    outputFormat: "<totalCount> <lastLabel>",
    constraints: "1 <= n <= 100",
    sampleInput: "3 alpha beta gamma",
    sampleOutput: "3 gamma",
    testCases: [
      { input: "3 alpha beta gamma", expectedOutput: "3 gamma", isHidden: false, description: "Three instances created" },
      { input: "1 solo", expectedOutput: "1 solo", isHidden: true, description: "Single instance" },
      { input: "4 a b c d", expectedOutput: "4 d", isHidden: true, description: "Four instances" },
    ],
    hints: {
      hint1: "A `static` field belongs to the class and is shared across all instances.",
      hint2: "An instance field `String label` belongs to each individual `Counter` object.",
      hint3: "In `Counter(String label)`, do `this.label = label; totalCount++;`.",
    },
    detailedExplanation: "`static` variables exist once per class in JVM memory and accumulate state across all instances, whereas instance variables hold per-object values.",
    optimizedSolution: `import java.util.Scanner;

class Counter {
    static int totalCount = 0;
    String label;

    Counter(String label) {
        this.label = label;
        totalCount++;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Counter last = null;
        for (int i = 0; i < n; i++) {
            last = new Counter(sc.next());
        }
        System.out.println(Counter.totalCount + " " + last.label);
    }
}`,
    relatedConcepts: ["Static vs Instance Variables", "Class Scope", "State"],
    xpReward: 40,
  },

  // --- mod02-literals (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m02-lit-01",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Suffix Required for long Literals Exceeding int",
    description: "Why does `long population = 8000000000;` fail to compile in Java, and how do you fix it?",
    options: [
      "Unsuffixed integer literals default to `int`; add an `L` suffix (`8000000000L`)",
      "Java `long` cannot store numbers larger than 2 billion",
      "You must write `(long) 8000000000` without an `L` suffix",
      "Replace `8000000000` with `8000000000D`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Every plain integer literal like `42` or `8000000000` has type `int` by default.",
      hint2: "`8000000000` exceeds `Integer.MAX_VALUE` (`2,147,483,647`), so `javac` rejects it as 'integer number too large'.",
      hint3: "Append `L` (preferred over lowercase `l` for readability): `8000000000L`.",
    },
    detailedExplanation: "Integer literals without a suffix are always typed as `int` (`-2^31` to `2^31 - 1`). Even when assigned to a `long`, a literal larger than `Integer.MAX_VALUE` requires the `L` suffix (`8_000_000_000L`).",
    optimizedSolution: "// Correct Answer: Unsuffixed integer literals default to int; add an L suffix (8000000000L)",
    relatedConcepts: ["long Literals", "L Suffix", "Literal Types"],
    xpReward: 15,
  },
  {
    id: "q-m02-lit-02",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Default Type of Decimal Floating-Point Literals",
    description: "Why does `float pi = 3.14;` cause a compilation error in Java?",
    options: [
      "Decimal literals like `3.14` default to `double`, which cannot implicitly narrow to `float` without an `f` suffix",
      "Java does not support the `float` keyword",
      "`3.14` is treated as a `String` unless quoted",
      "`float` variables can only hold whole numbers",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Any floating-point literal without a suffix is a 64-bit `double`.",
      hint2: "Assigning a 64-bit `double` to a 32-bit `float` risks precision loss.",
      hint3: "Write `3.14f` or `3.14F` to make it a `float` literal.",
    },
    detailedExplanation: "By default, `3.14` has type `double`. Java forbids implicit narrowing from `double` to `float`, so `float pi = 3.14;` triggers `possible lossy conversion from double to float`. Use `3.14f`.",
    optimizedSolution: "// Correct Answer: Decimal literals like 3.14 default to double, which cannot implicitly narrow to float without an f suffix",
    relatedConcepts: ["float vs double", "f Suffix", "Floating Literals"],
    xpReward: 15,
  },
  {
    id: "q-m02-lit-03",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Hexadecimal and Binary Literals to Decimal",
    description: "Write a program that reads an integer `offset` from stdin and adds it to the sum of a binary literal `0b1010` (10) and a hexadecimal literal `0x1F` (31), printing the decimal total.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int offset = sc.nextInt();
        // Declare bin = 0b1010 and hex = 0x1F, then print bin + hex + offset
    }
}`,
    inputFormat: "Single integer offset",
    outputFormat: "Single decimal integer equal to 10 + 31 + offset",
    constraints: "-1000 <= offset <= 1000",
    sampleInput: "9",
    sampleOutput: "50",
    testCases: [
      { input: "9", expectedOutput: "50", isHidden: false, description: "10 + 31 + 9 = 50" },
      { input: "0", expectedOutput: "41", isHidden: true, description: "Zero offset" },
      { input: "-41", expectedOutput: "0", isHidden: true, description: "Canceling negative offset" },
    ],
    hints: {
      hint1: "Binary literals start with `0b` or `0B`, and hexadecimal literals start with `0x` or `0X`.",
      hint2: "`0b1010` equals `10` and `0x1F` equals `16 + 15 = 31`.",
      hint3: "Compute `int bin = 0b1010; int hex = 0x1F; System.out.println(bin + hex + offset);`.",
    },
    detailedExplanation: "Java supports base-2 literals with `0b` (`0b1010 == 10`) and base-16 literals with `0x` (`0x1F == 31`). All integer literals are stored identically in binary two's complement once compiled.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int offset = sc.nextInt();
        int bin = 0b1010;
        int hex = 0x1F;
        System.out.println(bin + hex + offset);
    }
}`,
    relatedConcepts: ["Binary Literals", "Hexadecimal Literals", "Number Bases"],
    xpReward: 20,
  },
  {
    id: "q-m02-lit-04",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Valid Underscore Placement in Numeric Literals",
    description: "Since Java 7, underscores (`_`) can separate digits in numeric literals for readability. Which of the following literals is ILLEGAL and causes a compile error?",
    options: [
      "double rate = 3._14;",
      "int million = 1_000_000;",
      "long card = 1234_5678_9012_3456L;",
      "int mask = 0b1010_0101;",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Underscores may ONLY appear directly between two digits.",
      hint2: "They cannot sit at the start/end of a number, adjacent to a decimal point `.`, or adjacent to suffixes `L`/`f` or prefixes `0x`/`0b`.",
      hint3: "`3._14` puts an underscore immediately next to the decimal point, which is invalid.",
    },
    detailedExplanation: "Underscores in literals are strictly digit separators. Placing `_` adjacent to a decimal point (`3._14` or `3_.14`), at the start/end (`_100` or `100_`), or next to `0x`/`L`/`f` (`0x_FF`, `100_L`) causes a compile error.",
    optimizedSolution: "// Correct Answer: double rate = 3._14;",
    relatedConcepts: ["Underscores in Literals", "Java 7 Features", "Compile Rules"],
    xpReward: 25,
  },
  {
    id: "q-m02-lit-05",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Scientific Notation and Character Literal Arithmetic",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        double sci = 2.5e2;
        char c = 'A' + 3;
        System.out.println((int) sci + " " + c);
    }
}`,
    expectedTextAnswer: "250 D",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`2.5e2` means `2.5 * 10^2 = 250.0`.",
      hint2: "`'A'` has Unicode value 65, and `65 + 3 = 68`.",
      hint3: "Unicode 68 is `'D'`, so the output is `250 D`.",
    },
    detailedExplanation: "Scientific notation `2.5e2` produces the `double` `250.0`, which casts to `int` `250`. Because `'A' + 3` is a constant `int` expression (`68`) fitting in `char`, Java allows assigning it directly to `char c`, yielding `'D'`.",
    optimizedSolution: "// Output: 250 D",
    relatedConcepts: ["Scientific Notation", "char Literals", "Constant Expressions"],
    xpReward: 25,
  },
  {
    id: "q-m02-lit-06",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Compute Byte Mask Using Underscored Binary and Hex",
    description: "Complete the program to read an integer `val`, mask its lower 8 bits using a hexadecimal literal `0xFF` (written with an underscore or cleanly as `0x00_FF`), and check whether bit 7 (`0b1000_0000`) is set, printing `<masked> <true|false>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int val = sc.nextInt();
        // TODO: Mask lower 8 bits with 0x00_FF and check bit 0b1000_0000
    }
}`,
    inputFormat: "Single integer val",
    outputFormat: "<maskedByteValue> <isBit7Set>",
    constraints: "0 <= val <= 1000000",
    sampleInput: "385",
    sampleOutput: "129 true",
    testCases: [
      { input: "385", expectedOutput: "129 true", isHidden: false, description: "385 & 0xFF = 129, bit 7 set" },
      { input: "65", expectedOutput: "65 false", isHidden: true, description: "Bit 7 not set" },
      { input: "255", expectedOutput: "255 true", isHidden: true, description: "All 8 lower bits set" },
    ],
    hints: {
      hint1: "Mask lower 8 bits with `int lowByte = val & 0x00_FF;`.",
      hint2: "Test bit 7 with `boolean highBit = (lowByte & 0b1000_0000) != 0;`.",
      hint3: "Print `lowByte + \" \" + highBit`.",
    },
    detailedExplanation: "Underscored hex (`0x00_FF`) and binary (`0b1000_0000`) literals make bitmasks self-documenting without changing compiled values.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int val = sc.nextInt();
        int lowByte = val & 0x00_FF;
        boolean highBit = (lowByte & 0b1000_0000) != 0;
        System.out.println(lowByte + " " + highBit);
    }
}`,
    relatedConcepts: ["Hex Literals", "Binary Literals", "Bitmasks"],
    xpReward: 30,
  },
  {
    id: "q-m02-lit-07",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "String Pool Reference Equality for String Literals",
    description: "What does the following Java code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        String a = "Java" + "21";
        String b = "Java21";
        String c = new String("Java21");
        System.out.println((a == b) + " " + (b == c));
    }
}`,
    expectedTextAnswer: "true false",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`\"Java\" + \"21\"` is a compile-time constant expression, so `javac` folds it to `\"Java21\"` in the String Pool.",
      hint2: "`a` and `b` point to the exact same interned String Pool object, so `a == b` is `true`.",
      hint3: "`new String(\"Java21\")` forces a distinct Heap object outside the pool reference -> `b == c` is `false`.",
    },
    detailedExplanation: "String literals and compile-time constant concatenations are interned in the JVM String Pool, so `a` and `b` share one reference (`true`). Calling `new String(...)` allocates a fresh heap instance (`false`).",
    optimizedSolution: "// Output: true false",
    relatedConcepts: ["String Literals", "String Pool", "Constant Folding"],
    xpReward: 35,
  },
  {
    id: "q-m02-lit-08",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Java 15+ Text Block Indentation Stripping",
    description: "In Java Text Blocks (`\"\"\" ... \"\"\"`), incidental leading whitespace is stripped based on the leftmost non-whitespace character or closing delimiter position. What does the following code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        String block = """
                Hi
                  Java""";
        System.out.println(block.replace(" ", ".").replace("\\n", "|"));
    }
}`,
    expectedTextAnswer: "Hi|..Java",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The opening `\"\"\"` is followed by a newline that is NOT part of the string content.",
      hint2: "`Hi` aligns with the closing `\"\"\"` indentation (column 16), so 16 spaces are stripped from every line.",
      hint3: "Line 1 becomes `Hi`, Line 2 keeps 2 extra spaces (`  Java`), joined by `\\n` -> `Hi|..Java`.",
    },
    detailedExplanation: "Java Text Blocks strip common leading indentation shared across all non-blank lines (and the closing `\"\"\"` if on its own line). Here `Hi` has 0 remaining spaces and `Java` keeps 2 extra spaces, yielding `Hi|..Java`.",
    optimizedSolution: "// Output: Hi|..Java",
    relatedConcepts: ["Text Blocks", "String Literals", "Incidental Whitespace"],
    xpReward: 40,
  },
  {
    id: "q-m02-lit-09",
    moduleId: "mod-02",
    topicId: "mod02-literals",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Parse Octal, Hex, Binary, or Decimal Literal String",
    description: "Read a literal token string from stdin (`0x...`, `0b...`, leading-zero octal `0...`, or decimal) and print its signed decimal `int` value. Hint: handle `0b`/`0B` manually with radix `2`, and `Integer.decode` for `0x`/octal/decimal.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String token = sc.next();
        // Parse binary (0b/0B), hex (0x/0X), octal (0...), or decimal into an int
    }
}`,
    inputFormat: "Single integer literal token (positive, no underscores)",
    outputFormat: "Decimal integer value",
    constraints: "Token represents a valid non-negative int literal",
    sampleInput: "0x2A",
    sampleOutput: "42",
    testCases: [
      { input: "0x2A", expectedOutput: "42", isHidden: false, description: "Hex literal" },
      { input: "0b11001", expectedOutput: "25", isHidden: true, description: "Binary literal" },
      { input: "052", expectedOutput: "42", isHidden: true, description: "Octal literal" },
      { input: "100", expectedOutput: "100", isHidden: true, description: "Decimal literal" },
    ],
    hints: {
      hint1: "`Integer.decode(token)` handles decimal, `0x`/`0X`/`#` hex, and leading-`0` octal automatically.",
      hint2: "However, `Integer.decode` does NOT handle `0b` or `0B` binary prefixes.",
      hint3: "If `token.startsWith(\"0b\") || token.startsWith(\"0B\")`, use `Integer.parseInt(token.substring(2), 2)`; else `Integer.decode(token)`.",
    },
    detailedExplanation: "Checking for `0b`/`0B` first and delegating radix-2 parsing to `Integer.parseInt(..., 2)`, then falling back to `Integer.decode(...)` handles all four Java integer literal radices cleanly.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String token = sc.next();
        int value;
        if (token.startsWith("0b") || token.startsWith("0B")) {
            value = Integer.parseInt(token.substring(2), 2);
        } else {
            value = Integer.decode(token);
        }
        System.out.println(value);
    }
}`,
    relatedConcepts: ["Integer.decode", "Radix Parsing", "Integer Literals"],
    xpReward: 40,
  },

  // --- mod02-type-casting (add 2E, 3M, 3H = 8) ---
  {
    id: "q-m02-cast-01",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Valid Widening Primitive Conversion Chain",
    description: "Which sequence represents a completely valid automatic (widening) conversion chain in Java where no explicit cast is needed?",
    options: [
      "byte -> short -> int -> long -> float -> double",
      "double -> float -> long -> int -> short -> byte",
      "byte -> char -> short -> int",
      "int -> boolean -> long -> double",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Widening moves from smaller bit-width/range types to larger ones.",
      hint2: "Note that `byte` (signed) to `char` (unsigned) is NOT a widening conversion—it requires an explicit cast.",
      hint3: "The standard widening chain is `byte -> short -> int -> long -> float -> double`.",
    },
    detailedExplanation: "Java automatically widens `byte -> short -> int -> long -> float -> double` (and `char -> int`). Converting between `byte`/`short` and `char` requires an explicit cast because `char` is unsigned while `byte`/`short` are signed.",
    optimizedSolution: "// Correct Answer: byte -> short -> int -> long -> float -> double",
    relatedConcepts: ["Widening Conversion", "Implicit Casting"],
    xpReward: 15,
  },
  {
    id: "q-m02-cast-02",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Convert ASCII/Unicode Value to Character",
    description: "Read an integer `code` from stdin (between `33` and `126`) and print the corresponding `char` using an explicit narrowing cast.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int code = sc.nextInt();
        // Cast code to char and print it
    }
}`,
    inputFormat: "Single integer code",
    outputFormat: "Single printable character",
    constraints: "33 <= code <= 126",
    sampleInput: "66",
    sampleOutput: "B",
    testCases: [
      { input: "66", expectedOutput: "B", isHidden: false, description: "ASCII 66 -> B" },
      { input: "122", expectedOutput: "z", isHidden: true, description: "ASCII 122 -> z" },
      { input: "33", expectedOutput: "!", isHidden: true, description: "ASCII 33 -> !" },
    ],
    hints: {
      hint1: "Converting a 32-bit `int` to a 16-bit `char` is a narrowing conversion.",
      hint2: "Apply `(char) code`.",
      hint3: "`System.out.println((char) code);`",
    },
    detailedExplanation: "Because `int` has a wider range than `char`, converting a runtime `int` variable to `char` requires an explicit cast `(char) code`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int code = sc.nextInt();
        System.out.println((char) code);
    }
}`,
    relatedConcepts: ["Narrowing Cast", "int to char"],
    xpReward: 20,
  },
  {
    id: "q-m02-cast-03",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Unary Numeric Promotion on byte Arithmetic",
    description: "The following code fails to compile because `b + 1` promotes `byte` to `int`, which cannot be assigned back to `byte` without a cast. Fix the code so it reads an integer `n`, stores `(byte) n`, increments it by `1` safely using `byte` arithmetic (wrapping at 127 -> -128), and prints the resulting `byte`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        byte b = (byte) sc.nextInt();
        b = b + 1;
        System.out.println(b);
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Resulting byte value after adding 1",
    constraints: "-128 <= n <= 127",
    sampleInput: "127",
    sampleOutput: "-128",
    testCases: [
      { input: "127", expectedOutput: "-128", isHidden: false, description: "Byte wrap-around 127 + 1" },
      { input: "10", expectedOutput: "11", isHidden: true, description: "Normal increment" },
      { input: "-1", expectedOutput: "0", isHidden: true, description: "Negative to zero" },
    ],
    hints: {
      hint1: "Binary `+` promotes `byte` and `short` operands to `int` before adding.",
      hint2: "So `b + 1` has type `int`, not `byte`.",
      hint3: "Write `b = (byte) (b + 1);` (or `b += 1;` which includes an implicit cast).",
    },
    detailedExplanation: "In Java, arithmetic operators (`+`, `-`, `*`, `/`) automatically promote `byte`, `short`, and `char` operands to `int`. Assigning `b + 1` back to `byte` requires `b = (byte) (b + 1);` (whereas `b += 1;` or `b++` performs the narrowing cast automatically).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        byte b = (byte) sc.nextInt();
        b = (byte) (b + 1);
        System.out.println(b);
    }
}`,
    relatedConcepts: ["Numeric Promotion", "byte Arithmetic", "Explicit Cast"],
    xpReward: 30,
  },
  {
    id: "q-m02-cast-04",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Compound Assignment Implicit Narrowing Cast",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        short s = 32760;
        s += 10;
        System.out.println(s);
    }
}`,
    expectedTextAnswer: "-32766",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Unlike `s = s + 10;` (compile error), `s += 10;` compiles as `s = (short) (s + 10);`.",
      hint2: "`32760 + 10 = 32770`, which exceeds `Short.MAX_VALUE` (`32767`) by 3.",
      hint3: "Wrapping past `32767` gives `-32768 + 2 = -32766`.",
    },
    detailedExplanation: "Java compound assignment (`+=`) inserts an implicit narrowing cast to the left-hand variable's type. `32770` wraps modulo `65536` (`32770 - 65536 = -32766`).",
    optimizedSolution: "// Output: -32766",
    relatedConcepts: ["Compound Assignment", "Implicit Cast", "short Overflow"],
    xpReward: 30,
  },
  {
    id: "q-m02-cast-05",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Percentage Calculator Avoiding Integer Division",
    description: "Read two integers `part` and `total` (`total > 0`) and print the percentage `(part * 100.0) / total` formatted to 2 decimal places.",
    starterCode: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int part = sc.nextInt();
        int total = sc.nextInt();
        // Compute floating-point percentage and format to 2 decimal places
    }
}`,
    inputFormat: "Two space-separated integers part and total",
    outputFormat: "Percentage rounded to 2 decimal places",
    constraints: "0 <= part <= total <= 1000000, total > 0",
    sampleInput: "3 8",
    sampleOutput: "37.50",
    testCases: [
      { input: "3 8", expectedOutput: "37.50", isHidden: false, description: "Non-whole percentage" },
      { input: "1 4", expectedOutput: "25.00", isHidden: true, description: "Quarter" },
      { input: "2 3", expectedOutput: "66.67", isHidden: true, description: "Repeating fraction" },
    ],
    hints: {
      hint1: "Writing `(part / total) * 100.0` would first perform integer division `3 / 8 == 0`!",
      hint2: "Cast `(double) part` (or multiply `part * 100.0`) before dividing by `total`.",
      hint3: "Use `System.out.printf(Locale.US, \"%.2f%n\", pct);`.",
    },
    detailedExplanation: "Multiplying `part * 100.0` (or `(double) part * 100 / total`) promotes the numerator to `double` before division, preventing `int / int` truncation.",
    optimizedSolution: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int part = sc.nextInt();
        int total = sc.nextInt();
        double pct = ((double) part * 100.0) / total;
        System.out.printf(Locale.US, "%.2f%n", pct);
    }
}`,
    relatedConcepts: ["Integer Division", "Widening to double", "printf"],
    xpReward: 30,
  },
  {
    id: "q-m02-cast-06",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Narrowing int to byte Bit-Truncation",
    description: "What does the following Java code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int a = 300;
        byte b = (byte) a;
        int c = b & 0xFF;
        System.out.println(b + " " + c);
    }
}`,
    expectedTextAnswer: "44 44",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Narrowing `int` to `byte` keeps only the lowest 8 bits.",
      hint2: "`300 = 256 + 44` (`0x12C`), so the lowest 8 bits are `0x2C = 44`.",
      hint3: "Because bit 7 of `44` is 0, `b` is `44` and `b & 0xFF` is also `44` -> `44 44`.",
    },
    detailedExplanation: "Narrowing a 32-bit `int` to an 8-bit `byte` discards the upper 24 bits. `300 mod 256 = 44`, which is positive in signed `byte` (`< 128`), so both `b` and `b & 0xFF` are `44`.",
    optimizedSolution: "// Output: 44 44",
    relatedConcepts: ["Bit Truncation", "Narrowing Cast", "Unsigned Masking"],
    xpReward: 35,
  },
  {
    id: "q-m02-cast-07",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Long-to-Float Widening Precision Loss",
    description: "Widening from `long` (64 bits) to `float` (32 bits) is legal without an explicit cast in Java, even though `float` has fewer significant digits! What does the following code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        long big = 9_000_000_000_000_000_001L;
        float f = big;
        long back = (long) f;
        System.out.println(big == back);
    }
}`,
    expectedTextAnswer: "false",
    inputFormat: "N/A",
    outputFormat: "Exact boolean output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java classifies `long -> float` and `long -> double` as widening conversions because floating-point range is larger, even though precision can be lost.",
      hint2: "`float` only preserves ~7 decimal digits (24 bits of significand).",
      hint3: "The trailing `1` is lost when converting to `float`, so `big == back` is `false`.",
    },
    detailedExplanation: "In JLS §5.1.2, `int -> float`, `long -> float`, and `long -> double` are widening conversions that never require a cast, yet they can lose low-order precision bits because `float` only has a 24-bit significand (and `double` has 53 bits).",
    optimizedSolution: "// Output: false",
    relatedConcepts: ["JLS Widening Rules", "Precision Loss", "long to float"],
    xpReward: 35,
  },
  {
    id: "q-m02-cast-08",
    moduleId: "mod-02",
    topicId: "mod02-type-casting",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Safe Narrowing Clamper from long to int",
    description: "Read a `long` value `n` from stdin and clamp it into the signed 32-bit `int` range (`[Integer.MIN_VALUE, Integer.MAX_VALUE]`) before casting to `int`. Print the clamped `int`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        // Clamp n to [Integer.MIN_VALUE, Integer.MAX_VALUE] and print as int
    }
}`,
    inputFormat: "Single 64-bit integer n",
    outputFormat: "Clamped 32-bit int",
    constraints: "Long.MIN_VALUE <= n <= Long.MAX_VALUE",
    sampleInput: "5000000000",
    sampleOutput: "2147483647",
    testCases: [
      { input: "5000000000", expectedOutput: "2147483647", isHidden: false, description: "Clamped to Integer.MAX_VALUE" },
      { input: "-9000000000", expectedOutput: "-2147483648", isHidden: true, description: "Clamped to Integer.MIN_VALUE" },
      { input: "123456", expectedOutput: "123456", isHidden: true, description: "Already within int range" },
    ],
    hints: {
      hint1: "A plain `(int) n` wraps around instead of saturating/clamping.",
      hint2: "Compare `n` with `(long) Integer.MAX_VALUE` and `(long) Integer.MIN_VALUE` first.",
      hint3: "Use `Math.max(Integer.MIN_VALUE, Math.min(Integer.MAX_VALUE, n))` and cast to `(int)`.",
    },
    detailedExplanation: "Saturating conversion clamps out-of-range `long` values to `Integer.MAX_VALUE` or `Integer.MIN_VALUE` before narrowing with `(int)`, avoiding unexpected two's complement wrap-around.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        int clamped;
        if (n > Integer.MAX_VALUE) {
            clamped = Integer.MAX_VALUE;
        } else if (n < Integer.MIN_VALUE) {
            clamped = Integer.MIN_VALUE;
        } else {
            clamped = (int) n;
        }
        System.out.println(clamped);
    }
}`,
    relatedConcepts: ["Safe Narrowing", "Clamping", "long to int"],
    xpReward: 40,
  },

  // --- mod02-arithmetic (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m02-arith-01",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Quotient and Remainder Calculator",
    description: "Read two positive integers `a` and `b` (`b > 0`) and print `a / b` (integer quotient) and `a % b` (remainder) separated by a space.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // Print quotient and remainder separated by a space
    }
}`,
    inputFormat: "Two positive integers a and b",
    outputFormat: "<quotient> <remainder>",
    constraints: "0 <= a <= 1000000, 1 <= b <= 1000000",
    sampleInput: "17 5",
    sampleOutput: "3 2",
    testCases: [
      { input: "17 5", expectedOutput: "3 2", isHidden: false, description: "17 divided by 5" },
      { input: "20 4", expectedOutput: "5 0", isHidden: true, description: "Exact divisibility" },
      { input: "3 7", expectedOutput: "0 3", isHidden: true, description: "Dividend smaller than divisor" },
    ],
    hints: {
      hint1: "Integer division `/` truncates toward zero.",
      hint2: "The modulo operator `%` gives the remainder.",
      hint3: "`System.out.println((a / b) + \" \" + (a % b));`",
    },
    detailedExplanation: "With integer operands, `/` produces the truncated quotient and `%` yields the remainder such that `(a / b) * b + (a % b) == a`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println((a / b) + " " + (a % b));
    }
}`,
    relatedConcepts: ["Integer Division", "Modulo Operator", "Arithmetic"],
    xpReward: 20,
  },
  {
    id: "q-m02-arith-02",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Extract Last Digit of an Integer",
    description: "Read a non-negative integer `n` and print its units (last) digit using arithmetic operators.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Print the last digit of n
    }
}`,
    inputFormat: "Single non-negative integer n",
    outputFormat: "Single digit (0..9)",
    constraints: "0 <= n <= 1000000000",
    sampleInput: "4829",
    sampleOutput: "9",
    testCases: [
      { input: "4829", expectedOutput: "9", isHidden: false, description: "Multi-digit number" },
      { input: "100", expectedOutput: "0", isHidden: true, description: "Ends in zero" },
      { input: "7", expectedOutput: "7", isHidden: true, description: "Single-digit number" },
    ],
    hints: {
      hint1: "Dividing a decimal integer by 10 leaves the units digit as the remainder.",
      hint2: "Use the modulo operator `% 10`.",
      hint3: "`System.out.println(n % 10);`",
    },
    detailedExplanation: "`n % 10` isolates the least-significant base-10 digit of any non-negative integer `n`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(n % 10);
    }
}`,
    relatedConcepts: ["Modulo 10", "Digit Extraction"],
    xpReward: 20,
  },
  {
    id: "q-m02-arith-03",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "BEGINNER",
    format: "REAL_WORLD",
    title: "Seconds to Hours, Minutes, and Seconds",
    description: "Read a total duration in integer `seconds` and convert it into `H:M:S` format (no zero padding needed, e.g., `1:1:5`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int totalSeconds = sc.nextInt();
        // Compute hours, minutes, and remaining seconds
    }
}`,
    inputFormat: "Single non-negative integer totalSeconds",
    outputFormat: "<hours>:<minutes>:<seconds>",
    constraints: "0 <= totalSeconds <= 1000000",
    sampleInput: "3665",
    sampleOutput: "1:1:5",
    testCases: [
      { input: "3665", expectedOutput: "1:1:5", isHidden: false, description: "1 hour 1 min 5 sec" },
      { input: "0", expectedOutput: "0:0:0", isHidden: true, description: "Zero seconds" },
      { input: "7320", expectedOutput: "2:2:0", isHidden: true, description: "Exact minutes" },
    ],
    hints: {
      hint1: "1 hour = 3600 seconds; 1 minute = 60 seconds.",
      hint2: "`hours = totalSeconds / 3600`, then `rem = totalSeconds % 3600`.",
      hint3: "`minutes = rem / 60` and `seconds = rem % 60`.",
    },
    detailedExplanation: "Chaining integer division `/` and modulo `%` decomposes total seconds cleanly into hours (`totalSeconds / 3600`), minutes (`(totalSeconds % 3600) / 60`), and leftover seconds (`totalSeconds % 60`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int totalSeconds = sc.nextInt();
        int hours = totalSeconds / 3600;
        int rem = totalSeconds % 3600;
        int minutes = rem / 60;
        int seconds = rem % 60;
        System.out.println(hours + ":" + minutes + ":" + seconds);
    }
}`,
    relatedConcepts: ["Division and Modulo", "Time Conversion"],
    xpReward: 20,
  },
  {
    id: "q-m02-arith-04",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Negative Dividend Modulo Behavior in Java",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        System.out.println((-17 % 5) + " " + (17 % -5) + " " + (-17 % -5));
    }
}`,
    expectedTextAnswer: "-2 2 -2",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "In Java, `%` is the remainder operator, NOT mathematical floor-modulo.",
      hint2: "The sign of `a % b` ALWAYS matches the sign of the dividend (left operand `a`).",
      hint3: "`-17 % 5 == -2`, `17 % -5 == 2`, `-17 % -5 == -2` -> `-2 2 -2`.",
    },
    detailedExplanation: "Because Java `/` truncates toward zero, `a % b = a - (a / b) * b` always carries the sign of the dividend `a`: `-17 % 5 = -2`, `17 % -5 = 2`, and `-17 % -5 = -2`.",
    optimizedSolution: "// Output: -2 2 -2",
    relatedConcepts: ["Negative Modulo", "Remainder Semantics"],
    xpReward: 25,
  },
  {
    id: "q-m02-arith-05",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Integer Ceiling Division Without Floating-Point",
    description: "Read two positive integers `items` and `capacity` (`capacity >= 1`). Compute the minimum number of boxes needed (`ceil(items / capacity)`) using pure integer arithmetic and print it.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long items = sc.nextLong();
        long capacity = sc.nextLong();
        // Compute ceiling(items / capacity) using integer arithmetic
    }
}`,
    inputFormat: "Two integers items and capacity",
    outputFormat: "Single integer ceiling of items / capacity",
    constraints: "0 <= items <= 10^12, 1 <= capacity <= 10^9",
    sampleInput: "10 3",
    sampleOutput: "4",
    testCases: [
      { input: "10 3", expectedOutput: "4", isHidden: false, description: "Needs extra box for remainder 1" },
      { input: "12 4", expectedOutput: "3", isHidden: true, description: "Exact multiple" },
      { input: "0 5", expectedOutput: "0", isHidden: true, description: "Zero items" },
    ],
    hints: {
      hint1: "Using `double` can lose precision for large `long` values.",
      hint2: "For non-negative `items` and positive `capacity`, adding `capacity - 1` before dividing rounds up.",
      hint3: "`(items + capacity - 1) / capacity` gives exact integer ceiling division!",
    },
    detailedExplanation: "`(items + capacity - 1) / capacity` adds just under one full `capacity` before integer truncation, rounding any non-zero remainder up by 1 while keeping exact multiples unchanged (and returning `0` when `items == 0`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long items = sc.nextLong();
        long capacity = sc.nextLong();
        System.out.println((items + capacity - 1) / capacity);
    }
}`,
    relatedConcepts: ["Ceiling Division", "Integer Arithmetic", "long"],
    xpReward: 30,
  },
  {
    id: "q-m02-arith-06",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Chained Increment and Compound Assignment Evaluation",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int x = 4;
        int y = x++ + ++x + x--;
        System.out.println(x + " " + y);
    }
}`,
    expectedTextAnswer: "5 16",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java evaluates operands strictly from left to right.",
      hint2: "First `x++` evaluates to `4` (then `x` becomes `5`). Next `++x` increments `x` to `6` and evaluates to `6`. Last `x--` evaluates to `6` (then `x` becomes `5`).",
      hint3: "`y = 4 + 6 + 6 = 16`, and final `x` is `5` -> `5 16`.",
    },
    detailedExplanation: "Unlike C/C++ (where multiple increments in one expression are undefined behavior), Java defines strict left-to-right operand evaluation: `4 + 6 + 6 = 16` and final `x = 5`.",
    optimizedSolution: "// Output: 5 16",
    relatedConcepts: ["Left-to-Right Evaluation", "Pre/Post Increment"],
    xpReward: 30,
  },
  {
    id: "q-m02-arith-07",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Floating-Point Division by Zero vs Integer Division by Zero",
    description: "What does the following Java code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        double a = 5.0 / 0.0;
        double b = 0.0 / 0.0;
        System.out.println(a + " " + b + " " + (b == b));
    }
}`,
    expectedTextAnswer: "Infinity NaN false",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Integer `5 / 0` throws `ArithmeticException`, whereas floating-point division by `0.0` follows IEEE 754.",
      hint2: "`5.0 / 0.0` produces `Infinity`, and `0.0 / 0.0` produces `NaN`.",
      hint3: "In IEEE 754, `NaN` is never equal to anything—including itself (`NaN == NaN` is `false`)!",
    },
    detailedExplanation: "IEEE 754 floating-point arithmetic does not throw on `/ 0.0`: positive divided by zero yields `Infinity`, `0.0 / 0.0` yields `NaN`, and `NaN == NaN` is always `false` (use `Double.isNaN(b)` instead).",
    optimizedSolution: "// Output: Infinity NaN false",
    relatedConcepts: ["IEEE 754", "Infinity", "NaN"],
    xpReward: 35,
  },
  {
    id: "q-m02-arith-08",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Circular Wrap-Around Index Using FloorMod",
    description: "Given a circular buffer of size `n` (`n >= 1`), a starting index `pos`, and a signed step offset `delta` (which may be negative, e.g. `-3`), compute the new valid index in `[0, n - 1]` using `Math.floorMod` (or `((pos + delta) % n + n) % n`) and print it.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int pos = sc.nextInt();
        int delta = sc.nextInt();
        // Compute non-negative wrapped index in [0, n - 1]
    }
}`,
    inputFormat: "Three integers: n, pos, delta",
    outputFormat: "Single integer index in [0, n - 1]",
    constraints: "1 <= n <= 10000, 0 <= pos < n, -100000 <= delta <= 100000",
    sampleInput: "7 1 -3",
    sampleOutput: "5",
    testCases: [
      { input: "7 1 -3", expectedOutput: "5", isHidden: false, description: "Negative wrap-around" },
      { input: "5 4 3", expectedOutput: "2", isHidden: true, description: "Positive wrap-around" },
      { input: "6 0 -6", expectedOutput: "0", isHidden: true, description: "Exact full negative rotation" },
    ],
    hints: {
      hint1: "Plain `(pos + delta) % n` returns `-2` when `pos=1, delta=-3, n=7`.",
      hint2: "Use `Math.floorMod(pos + delta, n)` (Java 8+).",
      hint3: "Or equivalently `((pos + delta) % n + n) % n`.",
    },
    detailedExplanation: "`Math.floorMod(x, n)` always produces a result with the sign of `n` (so in `[0, n - 1]` for positive `n`), making circular indexing with negative offsets bug-free.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int pos = sc.nextInt();
        int delta = sc.nextInt();
        System.out.println(Math.floorMod(pos + delta, n));
    }
}`,
    relatedConcepts: ["Math.floorMod", "Circular Indexing", "Negative Modulo"],
    xpReward: 40,
  },
  {
    id: "q-m02-arith-09",
    moduleId: "mod-02",
    topicId: "mod02-arithmetic",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Exact Sum of Arithmetic Progression Without Overflow",
    description: "Read a positive integer `n` (up to `1_000_000_000`) and print the exact sum `1 + 2 + ... + n` using `long` arithmetic. Watch out for overflow if you use `int`, and remember `n * (n + 1)` can be computed cleanly before or after dividing the even factor by 2.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        // Print sum 1..n without overflow
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Single integer representing 1 + 2 + ... + n",
    constraints: "1 <= n <= 1,000,000,000",
    sampleInput: "100000",
    sampleOutput: "5000050000",
    testCases: [
      { input: "100000", expectedOutput: "5000050000", isHidden: false, description: "Exceeds 32-bit int" },
      { input: "1", expectedOutput: "1", isHidden: true, description: "Minimum n = 1" },
      { input: "1000000000", expectedOutput: "500000000500000000", isHidden: true, description: "Max constraint 10^9" },
    ],
    hints: {
      hint1: "Even for `n = 100,000`, `100,000 * 100,001 / 2` exceeds `Integer.MAX_VALUE` (`~2.14e9`).",
      hint2: "Use `long` for `n` and the result.",
      hint3: "`n * (n + 1) / 2` fits inside 64-bit `long` (`~9.22e18`) for `n <= 10^9` (`~5e17`).",
    },
    detailedExplanation: "Gauss's formula `n * (n + 1) / 2` computes the sum in `O(1)` time. Using `long` prevents overflow up to `n = 10^9` (`10^9 * 10^9 = 10^18 < 9.22 * 10^18`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        long sum = (n % 2 == 0) ? (n / 2) * (n + 1) : n * ((n + 1) / 2);
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["Arithmetic Progression", "Overflow Prevention", "long Arithmetic"],
    xpReward: 40,
  },

  // --- mod02-relational-logical (add 2E, 4M, 3H = 9) ---
  {
    id: "q-m02-rel-01",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Inclusive Range Membership Check",
    description: "Read three integers `x`, `low`, and `high`. Print `true` if `low <= x <= high`, and `false` otherwise.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        int low = sc.nextInt();
        int high = sc.nextInt();
        // Check if x is in [low, high] inclusive
    }
}`,
    inputFormat: "Three space-separated integers: x, low, high",
    outputFormat: "true or false",
    constraints: "-100000 <= low <= high <= 100000, -100000 <= x <= 100000",
    sampleInput: "15 10 20",
    sampleOutput: "true",
    testCases: [
      { input: "15 10 20", expectedOutput: "true", isHidden: false, description: "Strictly inside range" },
      { input: "10 10 20", expectedOutput: "true", isHidden: true, description: "On lower boundary" },
      { input: "21 10 20", expectedOutput: "false", isHidden: true, description: "Outside upper boundary" },
    ],
    hints: {
      hint1: "Java does NOT allow chained relational syntax `low <= x <= high`.",
      hint2: "Combine two comparisons with logical AND `&&`.",
      hint3: "`System.out.println(x >= low && x <= high);`",
    },
    detailedExplanation: "In Java, `low <= x <= high` fails to compile because `(low <= x)` yields a `boolean`, which cannot be compared to `int high`. Always split into `x >= low && x <= high`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        int low = sc.nextInt();
        int high = sc.nextInt();
        System.out.println(x >= low && x <= high);
    }
}`,
    relatedConcepts: ["Relational Operators", "Logical AND", "Range Check"],
    xpReward: 20,
  },
  {
    id: "q-m02-rel-02",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Logical Exclusive OR (^) on Booleans",
    description: "Given `boolean a = true;` and `boolean b = true;`, what is the value of `a ^ b` in Java?",
    options: ["false", "true", "Compilation error", "1"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "For `boolean` operands, `^` is logical XOR (exclusive OR).",
      hint2: "XOR is `true` only when the two booleans are DIFFERENT (`true ^ false` or `false ^ true`).",
      hint3: "Since both `a` and `b` are `true`, `a ^ b` evaluates to `false`.",
    },
    detailedExplanation: "Logical XOR (`^`) evaluates to `true` if and only if one operand is `true` and the other is `false`. When both are `true`, `true ^ true` is `false`.",
    optimizedSolution: "// Correct Answer: false",
    relatedConcepts: ["Boolean XOR", "Logical Operators"],
    xpReward: 15,
  },
  {
    id: "q-m02-rel-03",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Short-Circuit && vs Non-Short-Circuit &",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int a = 5, b = 5;
        boolean r1 = (a > 10) && (++a > 0);
        boolean r2 = (b > 10) & (++b > 0);
        System.out.println(a + " " + b + " " + r1 + " " + r2);
    }
}`,
    expectedTextAnswer: "5 6 false false",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`&&` short-circuits: when the left side `(a > 10)` is `false`, Java skips evaluating `(++a > 0)`.",
      hint2: "Single `&` on booleans does NOT short-circuit—it evaluates BOTH sides!",
      hint3: "So `a` remains `5`, while `b` increments to `6` -> `5 6 false false`.",
    },
    detailedExplanation: "`&&` and `||` are short-circuiting operators that skip the right-hand side once the result is determined (`false && ...` or `true || ...`). `&` and `|` on booleans always evaluate both operands.",
    optimizedSolution: "// Output: 5 6 false false",
    relatedConcepts: ["Short-Circuit Evaluation", "&& vs &", "Side Effects"],
    xpReward: 25,
  },
  {
    id: "q-m02-rel-04",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Null-Guard Order to Prevent NullPointerException",
    description: "The buggy code checks `s.length() > 0 && s != null`, which crashes with `NullPointerException` when `s` is `null`! Read a line from stdin (treat the literal text `NULL` as Java `null`) and fix the condition so it prints `VALID` if non-null and non-empty, else `INVALID`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.nextLine();
        String s = raw.equals("NULL") ? null : raw;
        if (s.length() > 0 && s != null) {
            System.out.println("VALID");
        } else {
            System.out.println("INVALID");
        }
    }
}`,
    inputFormat: "Single line of text (or the word NULL)",
    outputFormat: "VALID or INVALID",
    constraints: "Input has at least 1 line",
    sampleInput: "NULL",
    sampleOutput: "INVALID",
    testCases: [
      { input: "NULL", expectedOutput: "INVALID", isHidden: false, description: "Null guard test" },
      { input: "Hello", expectedOutput: "VALID", isHidden: true, description: "Valid non-empty string" },
      { input: "   ", expectedOutput: "VALID", isHidden: true, description: "Non-empty whitespace string" },
    ],
    hints: {
      hint1: "Short-circuit `&&` evaluates from left to right.",
      hint2: "Put the `s != null` guard BEFORE calling `s.length()`.",
      hint3: "`if (s != null && s.length() > 0)`",
    },
    detailedExplanation: "Putting `s != null` first in `s != null && s.length() > 0` exploits short-circuit evaluation: if `s` is `null`, the right operand `s.length()` is never invoked.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.nextLine();
        String s = raw.equals("NULL") ? null : raw;
        if (s != null && s.length() > 0) {
            System.out.println("VALID");
        } else {
            System.out.println("INVALID");
        }
    }
}`,
    relatedConcepts: ["Null Guard", "Short-Circuit &&", "NullPointerException"],
    xpReward: 30,
  },
  {
    id: "q-m02-rel-05",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Triangle Inequality Validity Checker",
    description: "Read three integers `a`, `b`, and `c` representing side lengths. Print `VALID` if all sides are strictly positive and satisfy the triangle inequality (`a + b > c`, `a + c > b`, `b + c > a`); otherwise print `INVALID`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        long c = sc.nextLong();
        // Check positive sides and triangle inequality
    }
}`,
    inputFormat: "Three space-separated integers a, b, c",
    outputFormat: "VALID or INVALID",
    constraints: "-1000000 <= a, b, c <= 1000000",
    sampleInput: "3 4 5",
    sampleOutput: "VALID",
    testCases: [
      { input: "3 4 5", expectedOutput: "VALID", isHidden: false, description: "Classic 3-4-5 triangle" },
      { input: "1 2 3", expectedOutput: "INVALID", isHidden: true, description: "Degenerate triangle (1+2 == 3)" },
      { input: "0 4 4", expectedOutput: "INVALID", isHidden: true, description: "Zero side length" },
    ],
    hints: {
      hint1: "Every side must be `> 0`.",
      hint2: "The sum of any two sides must be strictly greater than the third side.",
      hint3: "`a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a`.",
    },
    detailedExplanation: "A non-degenerate triangle exists if and only if all three sides are strictly positive and every pair sums to strictly more than the remaining side.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        long c = sc.nextLong();
        if (a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a) {
            System.out.println("VALID");
        } else {
            System.out.println("INVALID");
        }
    }
}`,
    relatedConcepts: ["Boolean Expressions", "Logical AND", "Triangle Inequality"],
    xpReward: 30,
  },
  {
    id: "q-m02-rel-06",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Exact One-of-Two Condition Using XOR",
    description: "A promo rule grants a bonus only when a customer has EITHER a coupon OR VIP status, but NOT both. Read two booleans `hasCoupon` and `isVip`, and print `true` if exactly one is `true`, otherwise `false`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean hasCoupon = sc.nextBoolean();
        boolean isVip = sc.nextBoolean();
        // TODO: Print true iff exactly one of hasCoupon or isVip is true
    }
}`,
    inputFormat: "Two booleans: hasCoupon and isVip",
    outputFormat: "true or false",
    constraints: "Both inputs are true or false",
    sampleInput: "true false",
    sampleOutput: "true",
    testCases: [
      { input: "true false", expectedOutput: "true", isHidden: false, description: "Only coupon" },
      { input: "true true", expectedOutput: "false", isHidden: true, description: "Both true -> excluded" },
      { input: "false false", expectedOutput: "false", isHidden: true, description: "Neither true" },
    ],
    hints: {
      hint1: "You can express 'exactly one of two booleans' in one operator.",
      hint2: "Use `hasCoupon ^ isVip` (or `hasCoupon != isVip`).",
      hint3: "`System.out.println(hasCoupon ^ isVip);`",
    },
    detailedExplanation: "Boolean XOR `hasCoupon ^ isVip` cleanly expresses 'one or the other, but not both' in a single readable expression.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean hasCoupon = sc.nextBoolean();
        boolean isVip = sc.nextBoolean();
        System.out.println(hasCoupon ^ isVip);
    }
}`,
    relatedConcepts: ["Logical XOR", "Boolean Logic"],
    xpReward: 25,
  },
  {
    id: "q-m02-rel-07",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "De Morgan's Law and Precedence of !, &&, ||",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        boolean a = true, b = false, c = false;
        boolean res1 = a || b && c;
        boolean res2 = !(a && b) == (!a || !b);
        System.out.println(res1 + " " + res2);
    }
}`,
    expectedTextAnswer: "true true",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`&&` has higher precedence than `||`, so `a || b && c` parses as `a || (b && c)`.",
      hint2: "Since `a` is `true`, `true || (false && false)` is `true`.",
      hint3: "By De Morgan's Law, `!(a && b)` always equals `!a || !b`, so `res2` is `true` -> `true true`.",
    },
    detailedExplanation: "`&&` binds tighter than `||` (`true || (false && false)` = `true`), and De Morgan's identity `!(A && B) == (!A || !B)` always holds for booleans.",
    optimizedSolution: "// Output: true true",
    relatedConcepts: ["De Morgan's Law", "Operator Precedence", "Boolean Algebra"],
    xpReward: 35,
  },
  {
    id: "q-m02-rel-08",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Axis-Aligned Rectangle Overlap Detector",
    description: "Given two axis-aligned rectangles `R1(x1, y1, x2, y2)` and `R2(x3, y3, x4, y4)` where `(x1, y1)` is bottom-left and `(x2, y2)` is top-right (`x1 < x2`, `y1 < y2`), read the 8 integers and print `OVERLAP` if they have a strictly positive-area intersection, or `DISJOINT` otherwise (touching on an edge or corner only counts as `DISJOINT`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x1 = sc.nextInt(), y1 = sc.nextInt(), x2 = sc.nextInt(), y2 = sc.nextInt();
        int x3 = sc.nextInt(), y3 = sc.nextInt(), x4 = sc.nextInt(), y4 = sc.nextInt();
        // Print OVERLAP if positive-area intersection exists, else DISJOINT
    }
}`,
    inputFormat: "8 space-separated integers: x1 y1 x2 y2 x3 y3 x4 y4",
    outputFormat: "OVERLAP or DISJOINT",
    constraints: "-10000 <= coordinates <= 10000, x1 < x2, y1 < y2, x3 < x4, y3 < y4",
    sampleInput: "0 0 4 4 2 2 6 6",
    sampleOutput: "OVERLAP",
    testCases: [
      { input: "0 0 4 4 2 2 6 6", expectedOutput: "OVERLAP", isHidden: false, description: "Overlapping squares" },
      { input: "0 0 4 4 4 0 8 4", expectedOutput: "DISJOINT", isHidden: true, description: "Edge touching only" },
      { input: "0 0 2 2 5 5 7 7", expectedOutput: "DISJOINT", isHidden: true, description: "Completely separate" },
    ],
    hints: {
      hint1: "It's easiest to test when they do NOT overlap: R1 is completely left of R2 (`x2 <= x3`), right of R2 (`x1 >= x4`), below (`y2 <= y3`), or above (`y1 >= y4`).",
      hint2: "Negating that (De Morgan's Law) gives `x1 < x4 && x3 < x2 && y1 < y4 && y3 < y2`.",
      hint3: "Equivalently, `Math.max(x1, x3) < Math.min(x2, x4) && Math.max(y1, y3) < Math.min(y2, y4)`.",
    },
    detailedExplanation: "Two open intervals `[a1, a2]` and `[b1, b2]` overlap with positive length iff `max(a1, b1) < min(a2, b2)`. Applying this to both X and Y axes gives a clean 4-comparison condition.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x1 = sc.nextInt(), y1 = sc.nextInt(), x2 = sc.nextInt(), y2 = sc.nextInt();
        int x3 = sc.nextInt(), y3 = sc.nextInt(), x4 = sc.nextInt(), y4 = sc.nextInt();
        boolean overlap = x1 < x4 && x3 < x2 && y1 < y4 && y3 < y2;
        System.out.println(overlap ? "OVERLAP" : "DISJOINT");
    }
}`,
    relatedConcepts: ["Relational Logic", "De Morgan's Law", "Interval Overlap"],
    xpReward: 40,
  },
  {
    id: "q-m02-rel-09",
    moduleId: "mod-02",
    topicId: "mod02-relational-logical",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Access Control Policy Evaluator",
    description: "A cloud service grants access if: (`isAdmin` is `true` AND `isSuspended` is `false`), OR (`hasToken` is `true` AND `isSuspended` is `false` AND `riskScore <= 30`). Read `isAdmin` (`boolean`), `hasToken` (`boolean`), `isSuspended` (`boolean`), and `riskScore` (`int`), and print `ALLOW` or `DENY`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean isAdmin = sc.nextBoolean();
        boolean hasToken = sc.nextBoolean();
        boolean isSuspended = sc.nextBoolean();
        int riskScore = sc.nextInt();
        // Evaluate access control boolean policy
    }
}`,
    inputFormat: "Three booleans (isAdmin, hasToken, isSuspended) and one integer riskScore",
    outputFormat: "ALLOW or DENY",
    constraints: "0 <= riskScore <= 100",
    sampleInput: "false true false 25",
    sampleOutput: "ALLOW",
    testCases: [
      { input: "false true false 25", expectedOutput: "ALLOW", isHidden: false, description: "Valid token and low risk" },
      { input: "true false true 0", expectedOutput: "DENY", isHidden: true, description: "Suspended admin denied" },
      { input: "false true false 45", expectedOutput: "DENY", isHidden: true, description: "High risk token denied" },
    ],
    hints: {
      hint1: "Factor out `!isSuspended` so suspended accounts are always denied.",
      hint2: "Inside that check, allow if `isAdmin || (hasToken && riskScore <= 30)`.",
      hint3: "`boolean allow = !isSuspended && (isAdmin || (hasToken && riskScore <= 30));`",
    },
    detailedExplanation: "Factoring `!isSuspended && (isAdmin || (hasToken && riskScore <= 30))` prevents operator-precedence mistakes and clearly expresses the security invariant.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean isAdmin = sc.nextBoolean();
        boolean hasToken = sc.nextBoolean();
        boolean isSuspended = sc.nextBoolean();
        int riskScore = sc.nextInt();
        boolean allow = !isSuspended && (isAdmin || (hasToken && riskScore <= 30));
        System.out.println(allow ? "ALLOW" : "DENY");
    }
}`,
    relatedConcepts: ["Boolean Policies", "Logical Grouping", "Access Control"],
    xpReward: 40,
  },

  // --- mod02-bitwise (add 3E, 4M, 2H = 9) ---
  {
    id: "q-m02-bit-01",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Even or Odd Check Using Bitwise AND",
    description: "Read an integer `n` and print `ODD` if `(n & 1) == 1` (or `!= 0`), otherwise print `EVEN`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Use bitwise & 1 to determine ODD or EVEN
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "ODD or EVEN",
    constraints: "-1000000 <= n <= 1000000",
    sampleInput: "13",
    sampleOutput: "ODD",
    testCases: [
      { input: "13", expectedOutput: "ODD", isHidden: false, description: "Positive odd" },
      { input: "-4", expectedOutput: "EVEN", isHidden: true, description: "Negative even" },
      { input: "-7", expectedOutput: "ODD", isHidden: true, description: "Negative odd" },
    ],
    hints: {
      hint1: "The least-significant bit (bit 0) of any binary integer determines parity.",
      hint2: "`n & 1` isolates bit 0 and works cleanly even for negative integers in two's complement!",
      hint3: "Print `((n & 1) != 0) ? \"ODD\" : \"EVEN\"`.",
    },
    detailedExplanation: "In two's complement, every odd integer (positive or negative) ends in bit `1`, and every even integer ends in `0`. Testing `(n & 1) != 0` avoids the `-7 % 2 == -1` pitfall.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(((n & 1) != 0) ? "ODD" : "EVEN");
    }
}`,
    relatedConcepts: ["Bitwise AND", "Parity Check", "Two's Complement"],
    xpReward: 20,
  },
  {
    id: "q-m02-bit-02",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Bitwise AND, OR, XOR on Binary Numbers",
    description: "Given `int a = 0b1010;` (10) and `int b = 0b1100;` (12), what are `a & b` and `a | b` in decimal?",
    options: [
      "8 and 14",
      "6 and 14",
      "8 and 12",
      "10 and 12",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Align bits vertically: `1010` and `1100`.",
      hint2: "Bitwise AND (`&`): `1010 & 1100 = 1000` (which is `8`).",
      hint3: "Bitwise OR (`|`): `1010 | 1100 = 1110` (which is `14`).",
    },
    detailedExplanation: "`1010 & 1100 = 1000` (8) because only the 8s bit is 1 in both; `1010 | 1100 = 1110` (14) because bits 8, 4, and 2 are 1 in at least one operand.",
    optimizedSolution: "// Correct Answer: 8 and 14",
    relatedConcepts: ["Bitwise AND", "Bitwise OR", "Binary Arithmetic"],
    xpReward: 15,
  },
  {
    id: "q-m02-bit-03",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Check, Set, and Clear the k-th Bit",
    description: "Read two integers `n` and `k` (`0 <= k <= 30`). Print three space-separated values:\n1. `1` if the `k`-th bit of `n` is set, else `0`\n2. `n` after setting its `k`-th bit\n3. `n` after clearing its `k`-th bit",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        // Compute isSet (0 or 1), withSet, and withCleared
    }
}`,
    inputFormat: "Two integers n and k",
    outputFormat: "<isSet> <withBitSet> <withBitCleared>",
    constraints: "0 <= n <= 1000000, 0 <= k <= 30",
    sampleInput: "10 2",
    sampleOutput: "0 14 10",
    testCases: [
      { input: "10 2", expectedOutput: "0 14 10", isHidden: false, description: "10 (1010) with k=2" },
      { input: "10 1", expectedOutput: "1 10 8", isHidden: true, description: "10 (1010) with k=1" },
      { input: "0 0", expectedOutput: "0 1 0", isHidden: true, description: "Zero with k=0" },
    ],
    hints: {
      hint1: "Create a mask for bit `k`: `int mask = 1 << k;`.",
      hint2: "Test bit `k`: `(n >> k) & 1`. Set bit `k`: `n | mask`.",
      hint3: "Clear bit `k`: `n & ~mask`.",
    },
    detailedExplanation: "Bit manipulation primitives use `mask = 1 << k`: `(n >> k) & 1` reads bit `k`, `n | mask` turns bit `k` on, and `n & ~mask` turns bit `k` off.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int mask = 1 << k;
        int isSet = (n >> k) & 1;
        int withSet = n | mask;
        int withClear = n & ~mask;
        System.out.println(isSet + " " + withSet + " " + withClear);
    }
}`,
    relatedConcepts: ["Bitmasks", "Left Shift", "Bitwise NOT"],
    xpReward: 25,
  },
  {
    id: "q-m02-bit-04",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Signed Right Shift (>>) vs Unsigned Right Shift (>>>)",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int x = -8;
        System.out.println((x >> 1) + " " + ((x >>> 31)));
    }
}`,
    expectedTextAnswer: "-4 1",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`>>` is arithmetic (signed) right shift: it fills vacated left bits with the sign bit (`1` for negative numbers).",
      hint2: "`-8 >> 1` divides `-8` by 2, giving `-4`.",
      hint3: "`>>>` is logical (unsigned) right shift: it fills left bits with `0`, shifting the sign bit `1` all the way to bit 0 (`-8 >>> 31 == 1`).",
    },
    detailedExplanation: "`>>` preserves the sign bit (`-8 >> 1 == -4`), whereas `>>>` shifts in zeros from the left—so shifting a negative 32-bit `int` right by 31 positions yields `1` (its sign bit).",
    optimizedSolution: "// Output: -4 1",
    relatedConcepts: ["Signed Right Shift", "Unsigned Right Shift", "Sign Bit"],
    xpReward: 30,
  },
  {
    id: "q-m02-bit-05",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Find the Single Non-Duplicate Element Using XOR",
    description: "Read an odd integer `n` followed by `n` integers where every value appears twice except for one unique integer. Find and print that unique integer in `O(1)` extra space using bitwise XOR (`^`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // XOR all n integers together
    }
}`,
    inputFormat: "Odd integer n followed by n space-separated integers",
    outputFormat: "The single integer appearing once",
    constraints: "1 <= n <= 10001, n is odd",
    sampleInput: "5 4 1 2 1 2",
    sampleOutput: "4",
    testCases: [
      { input: "5 4 1 2 1 2", expectedOutput: "4", isHidden: false, description: "Unique element at start" },
      { input: "7 -3 9 9 -3 5 11 5", expectedOutput: "11", isHidden: true, description: "Includes negative pairs" },
      { input: "1 99", expectedOutput: "99", isHidden: true, description: "Single element" },
    ],
    hints: {
      hint1: "Recall two XOR properties: `x ^ x == 0` and `x ^ 0 == x`.",
      hint2: "XOR is associative and commutative, so paired numbers cancel out regardless of order.",
      hint3: "Initialize `int ans = 0;`, loop `n` times doing `ans ^= sc.nextInt();`, then print `ans`.",
    },
    detailedExplanation: "Because `a ^ a = 0`, `a ^ 0 = a`, and XOR is commutative/associative, XORing all elements cancels every duplicate pair and leaves the unique number.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int ans = 0;
        for (int i = 0; i < n; i++) {
            ans ^= sc.nextInt();
        }
        System.out.println(ans);
    }
}`,
    relatedConcepts: ["Bitwise XOR", "Cancellation Property", "Constant Space"],
    xpReward: 30,
  },
  {
    id: "q-m02-bit-06",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Count Set Bits Using Brian Kernighan's Algorithm",
    description: "Read a non-negative integer `n` and count how many `1` bits exist in its binary representation using `n &= (n - 1)` (Brian Kernighan's trick). Print the count.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Count set bits using n = n & (n - 1)
    }
}`,
    inputFormat: "Single non-negative integer n",
    outputFormat: "Number of 1-bits in binary representation of n",
    constraints: "0 <= n <= Integer.MAX_VALUE",
    sampleInput: "29",
    sampleOutput: "4",
    testCases: [
      { input: "29", expectedOutput: "4", isHidden: false, description: "29 = 11101 (4 ones)" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero has 0 set bits" },
      { input: "1023", expectedOutput: "10", isHidden: true, description: "2^10 - 1 has 10 set bits" },
    ],
    hints: {
      hint1: "Subtracting 1 flips the rightmost `1` bit to `0` and all lower `0`s to `1`.",
      hint2: "Therefore `n & (n - 1)` clears the lowest set `1` bit of `n`.",
      hint3: "Loop `while (n != 0) { n &= (n - 1); count++; }`.",
    },
    detailedExplanation: "Brian Kernighan's algorithm runs only as many iterations as there are set bits in `n`, because `n & (n - 1)` drops the lowest `1` bit each step.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        System.out.println(count);
    }
}`,
    relatedConcepts: ["Brian Kernighan's Algorithm", "Popcount", "Bit Manipulation"],
    xpReward: 30,
  },
  {
    id: "q-m02-bit-07",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Bitwise NOT (~) Identity and Shift Distance Masking",
    description: "In Java, for 32-bit `int`, shift distance `k` in `1 << k` is masked modulo 32 (`k & 31`). What does the following code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = ~a;
        int c = 1 << 33;
        System.out.println(b + " " + c);
    }
}`,
    expectedTextAnswer: "-6 2",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "In two's complement, `~x` always equals `-(x + 1)`, so `~5 == -6`.",
      hint2: "For an `int` left operand, Java only uses the lowest 5 bits of the shift count (`33 & 31 == 1`).",
      hint3: "`1 << 33` behaves identically to `1 << 1 == 2` -> `-6 2`.",
    },
    detailedExplanation: "Bitwise complement `~a` flips all 32 bits, producing `-(a + 1) = -6`. Furthermore, JLS §15.19 specifies that for an `int` shift, only the low 5 bits of the shift distance are used (`33 % 32 = 1`), so `1 << 33 == 2`.",
    optimizedSolution: "// Output: -6 2",
    relatedConcepts: ["Bitwise Complement", "Shift Distance Masking", "JLS §15.19"],
    xpReward: 30,
  },
  {
    id: "q-m02-bit-08",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Pack and Unpack RGB Color Channels in 32-Bit int",
    description: "In graphics APIs, RGB values (`0..255`) are packed into a single 32-bit integer as `(r << 16) | (g << 8) | b`. Read three integers `r`, `g`, `b`, pack them into `rgb`, print `rgb` in decimal, then extract `r`, `g`, `b` back from `rgb` using shifts and `0xFF` masks and print `r g b` on the second line.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int g = sc.nextInt();
        int b = sc.nextInt();
        // Pack into rgb, print rgb, then unpack back to outR, outG, outB
    }
}`,
    inputFormat: "Three integers r, g, b",
    outputFormat: "Line 1: packed decimal int\nLine 2: unpacked r g b",
    constraints: "0 <= r, g, b <= 255",
    sampleInput: "255 128 16",
    sampleOutput: `16744464
255 128 16`,
    testCases: [
      { input: "255 128 16", expectedOutput: "16744464\n255 128 16", isHidden: false, description: "Sample RGB color" },
      { input: "0 0 0", expectedOutput: "0\n0 0 0", isHidden: true, description: "Black" },
      { input: "18 52 86", expectedOutput: "1193046\n18 52 86", isHidden: true, description: "0x123456" },
    ],
    hints: {
      hint1: "Pack with `int rgb = (r << 16) | (g << 8) | b;`.",
      hint2: "Unpack red with `(rgb >>> 16) & 0xFF`, green with `(rgb >>> 8) & 0xFF`, blue with `rgb & 0xFF`.",
      hint3: "Print `rgb` on line 1 and `outR + \" \" + outG + \" \" + outB` on line 2.",
    },
    detailedExplanation: "Packing places each 8-bit channel in its own byte lane using `<<` and `|`. Unpacking shifts each lane down to bits `0..7` and masks with `0xFF` (`0b11111111`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int g = sc.nextInt();
        int b = sc.nextInt();
        int rgb = (r << 16) | (g << 8) | b;
        int outR = (rgb >>> 16) & 0xFF;
        int outG = (rgb >>> 8) & 0xFF;
        int outB = rgb & 0xFF;
        System.out.println(rgb);
        System.out.println(outR + " " + outG + " " + outB);
    }
}`,
    relatedConcepts: ["Bit Packing", "Bit Masking", "RGB Encoding"],
    xpReward: 40,
  },
  {
    id: "q-m02-bit-09",
    moduleId: "mod-02",
    topicId: "mod02-bitwise",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Minimum Bit Flips to Convert Integer A to B",
    description: "Given two non-negative integers `a` and `b`, print the minimum number of bit flips needed to transform `a` into `b`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // Find differing bits using XOR and count them
    }
}`,
    inputFormat: "Two non-negative integers a and b",
    outputFormat: "Single integer representing Hamming distance in bits",
    constraints: "0 <= a, b <= Integer.MAX_VALUE",
    sampleInput: "10 7",
    sampleOutput: "3",
    testCases: [
      { input: "10 7", expectedOutput: "3", isHidden: false, description: "1010 vs 0111 differs in 3 bits" },
      { input: "42 42", expectedOutput: "0", isHidden: true, description: "Identical numbers" },
      { input: "0 255", expectedOutput: "8", isHidden: true, description: "8 bit flips" },
    ],
    hints: {
      hint1: "XOR produces a `1` bit at every position where `a` and `b` differ.",
      hint2: "Compute `int diff = a ^ b;`.",
      hint3: "Count set bits of `diff` using `Integer.bitCount(diff)` or Brian Kernighan's loop.",
    },
    detailedExplanation: "`a ^ b` isolates all differing bit positions (Hamming distance). Counting the `1` bits in `a ^ b` yields the exact minimum number of bit flips.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int diff = a ^ b;
        int flips = 0;
        while (diff != 0) {
            diff &= (diff - 1);
            flips++;
        }
        System.out.println(flips);
    }
}`,
    relatedConcepts: ["Hamming Distance", "XOR", "Popcount"],
    xpReward: 40,
  },

  // --- mod02-ternary-precedence (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m02-tern-01",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Absolute Value Using Ternary Operator",
    description: "Read an integer `n` and print its absolute value using the conditional ternary operator (`? :`) instead of `Math.abs` or `if`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Compute absolute value with ternary operator
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Non-negative absolute value of n",
    constraints: "-1000000 <= n <= 1000000",
    sampleInput: "-42",
    sampleOutput: "42",
    testCases: [
      { input: "-42", expectedOutput: "42", isHidden: false, description: "Negative integer" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero" },
      { input: "19", expectedOutput: "19", isHidden: true, description: "Positive integer" },
    ],
    hints: {
      hint1: "Ternary syntax is `condition ? valueIfTrue : valueIfFalse`.",
      hint2: "If `n < 0`, negate it (`-n`), otherwise keep `n`.",
      hint3: "`int abs = (n < 0) ? -n : n;`",
    },
    detailedExplanation: "The ternary operator `(n < 0) ? -n : n` evaluates to `-n` for negative numbers and `n` otherwise, returning an `int` expression.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int abs = (n < 0) ? -n : n;
        System.out.println(abs);
    }
}`,
    relatedConcepts: ["Ternary Operator", "Conditional Expression"],
    xpReward: 20,
  },
  {
    id: "q-m02-tern-02",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Arithmetic Precedence Over Addition",
    description: "What is the value of `int result = 2 + 3 * 4 - 8 / 2;` in Java?",
    options: ["10", "16", "6", "14"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`*` and `/` have higher precedence than `+` and `-`.",
      hint2: "First evaluate `3 * 4 = 12` and `8 / 2 = 4`.",
      hint3: "Then evaluate left-to-right: `2 + 12 - 4 = 10`.",
    },
    detailedExplanation: "Multiplicative operators (`*`, `/`, `%`) take precedence over additive operators (`+`, `-`). Thus `2 + (3 * 4) - (8 / 2) = 2 + 12 - 4 = 10`.",
    optimizedSolution: "// Correct Answer: 10",
    relatedConcepts: ["Operator Precedence", "Associativity"],
    xpReward: 15,
  },
  {
    id: "q-m02-tern-03",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Pass or Fail Label With Ternary Operator",
    description: "Read an integer exam `score` (`0..100`) and use a ternary expression to print `PASS` if `score >= 60`, otherwise `FAIL`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int score = sc.nextInt();
        // TODO: Assign label using ternary operator and print it
        String status = "";
        System.out.println(status);
    }
}`,
    inputFormat: "Single integer score",
    outputFormat: "PASS or FAIL",
    constraints: "0 <= score <= 100",
    sampleInput: "74",
    sampleOutput: "PASS",
    testCases: [
      { input: "74", expectedOutput: "PASS", isHidden: false, description: "Above threshold" },
      { input: "60", expectedOutput: "PASS", isHidden: true, description: "Exact boundary 60" },
      { input: "59", expectedOutput: "FAIL", isHidden: true, description: "Just below threshold" },
    ],
    hints: {
      hint1: "Compare `score >= 60`.",
      hint2: "Return `\"PASS\"` when true and `\"FAIL\"` when false.",
      hint3: "`String status = (score >= 60) ? \"PASS\" : \"FAIL\";`",
    },
    detailedExplanation: "A ternary expression can produce `String` values as long as both branches are type-compatible (`String` and `String`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int score = sc.nextInt();
        String status = (score >= 60) ? "PASS" : "FAIL";
        System.out.println(status);
    }
}`,
    relatedConcepts: ["Ternary Operator", "String Selection"],
    xpReward: 20,
  },
  {
    id: "q-m02-tern-04",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "String Concatenation Precedence Trap with +",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        System.out.println(1 + 2 + "Java" + 3 + 4);
    }
}`,
    expectedTextAnswer: "3Java34",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`+` is left-associative, evaluated strictly left to right.",
      hint2: "`1 + 2` adds two ints -> `3`. Then `3 + \"Java\"` converts `3` to string -> `\"3Java\"`.",
      hint3: "Once a `String` is on the left, `+ 3` and `+ 4` concatenate -> `3Java34`.",
    },
    detailedExplanation: "Because `+` has left-to-right associativity, `1 + 2` executes first as integer addition (`3`), then `\"3Java\"` triggers string concatenation for the remaining `+ 3` and `+ 4` (`\"3Java34\"`).",
    optimizedSolution: "// Output: 3Java34",
    relatedConcepts: ["Left Associativity", "String Concatenation", "Operator Overloading"],
    xpReward: 25,
  },
  {
    id: "q-m02-tern-05",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Ternary Right-Associativity Evaluation",
    description: "Nested ternary expressions group from right to left. What does the following code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int x = 5;
        String tag = x > 10 ? "HIGH" : x > 3 ? "MID" : "LOW";
        System.out.println(tag);
    }
}`,
    expectedTextAnswer: "MID",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The ternary operator is right-associative: `a ? b : (c ? d : e)`.",
      hint2: "`x > 10` is `false`, so Java evaluates the else branch `x > 3 ? \"MID\" : \"LOW\"`.",
      hint3: "Since `5 > 3` is `true`, `tag` becomes `\"MID\"`.",
    },
    detailedExplanation: "Unlike arithmetic operators, `? :` and assignment (`=`, `+=`) are right-associative, making `a ? b : c ? d : e` work like an `if / else if / else` chain.",
    optimizedSolution: "// Output: MID",
    relatedConcepts: ["Right Associativity", "Nested Ternary"],
    xpReward: 25,
  },
  {
    id: "q-m02-tern-06",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Grade Tier Classifier With Chained Ternary",
    description: "Read an integer percentage `p` (`0..100`) and classify it using a chained ternary expression: `A` if `p >= 90`, `B` if `p >= 80`, `C` if `p >= 70`, `D` if `p >= 60`, otherwise `F`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int p = sc.nextInt();
        // Classify using a chained ternary expression
    }
}`,
    inputFormat: "Single integer p",
    outputFormat: "One letter grade: A, B, C, D, or F",
    constraints: "0 <= p <= 100",
    sampleInput: "85",
    sampleOutput: "B",
    testCases: [
      { input: "85", expectedOutput: "B", isHidden: false, description: "80..89 range" },
      { input: "90", expectedOutput: "A", isHidden: true, description: "Boundary 90" },
      { input: "59", expectedOutput: "F", isHidden: true, description: "Below 60" },
      { input: "70", expectedOutput: "C", isHidden: true, description: "Boundary 70" },
    ],
    hints: {
      hint1: "Chain from highest threshold down to lowest.",
      hint2: "`p >= 90 ? \"A\" : p >= 80 ? \"B\" : ...`",
      hint3: "Finish with `: \"F\"`.",
    },
    detailedExplanation: "Right-associativity lets chained ternaries express ordered thresholds concisely without extra nesting parentheses.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int p = sc.nextInt();
        String grade = (p >= 90) ? "A"
                : (p >= 80) ? "B"
                : (p >= 70) ? "C"
                : (p >= 60) ? "D"
                : "F";
        System.out.println(grade);
    }
}`,
    relatedConcepts: ["Chained Ternary", "Threshold Classification"],
    xpReward: 30,
  },
  {
    id: "q-m02-tern-07",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Ternary Numeric Type Promotion Trap",
    description: "In Java, the ternary operator computes a common result type for its second and third operands (JLS §15.25). What does the following program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        boolean flag = true;
        System.out.println(flag ? 10 : 20.0);
        System.out.println(flag ? 'A' : 66);
    }
}`,
    expectedTextAnswer: `10.0
A`,
    inputFormat: "N/A",
    outputFormat: "Two lines of exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "For `flag ? 10 : 20.0`, `int` (10) and `double` (20.0) promote to common type `double`, so `10` prints as `10.0`!",
      hint2: "For `flag ? 'A' : 66`, `66` is a constant `int` that fits inside `char`, so JLS §15.25 gives the expression type `char`!",
      hint3: "Line 1 prints `10.0` and Line 2 prints `A`.",
    },
    detailedExplanation: "Ternary expressions harmonize both branch types at compile time: `int` + `double` widens to `double` (`10.0`), while `char` + compile-time constant `int` fitting in `0..65535` stays `char` (`A`).",
    optimizedSolution: "// Output:\n// 10.0\n// A",
    relatedConcepts: ["Ternary Type Promotion", "JLS §15.25", "Mixed Types"],
    xpReward: 35,
  },
  {
    id: "q-m02-tern-08",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Fix Ternary Precedence vs String Concatenation Bug",
    description: "The starter code writes `\"Result: \" + x > 0 ? \"POS\" : \"NON_POS\"`, which fails to compile because `+` has higher precedence than `>` and `? :`! Fix the parentheses so it prints `Result: POS` when `x > 0` and `Result: NON_POS` otherwise.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        System.out.println("Result: " + x > 0 ? "POS" : "NON_POS");
    }
}`,
    inputFormat: "Single integer x",
    outputFormat: "Result: POS or Result: NON_POS",
    constraints: "-100000 <= x <= 100000",
    sampleInput: "5",
    sampleOutput: "Result: POS",
    testCases: [
      { input: "5", expectedOutput: "Result: POS", isHidden: false, description: "Positive integer" },
      { input: "0", expectedOutput: "Result: NON_POS", isHidden: true, description: "Zero" },
      { input: "-9", expectedOutput: "Result: NON_POS", isHidden: true, description: "Negative integer" },
    ],
    hints: {
      hint1: "`+` binds tighter than `>` and `? :`.",
      hint2: "Java tries to evaluate `(\"Result: \" + x) > 0`, which compares a `String` to `0`!",
      hint3: "Wrap the entire ternary expression in parentheses: `\"Result: \" + (x > 0 ? \"POS\" : \"NON_POS\")`.",
    },
    detailedExplanation: "Because string `+` has higher precedence than relational (`>`) and conditional (`? :`) operators, inline ternaries inside `println` concatenations must be parenthesized.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        System.out.println("Result: " + (x > 0 ? "POS" : "NON_POS"));
    }
}`,
    relatedConcepts: ["Operator Precedence", "Parentheses", "Ternary in Concatenation"],
    xpReward: 40,
  },
  {
    id: "q-m02-tern-09",
    moduleId: "mod-02",
    topicId: "mod02-ternary-precedence",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Right-to-Left Assignment Chaining and Precedence",
    description: "What does the following Java code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int a = 2, b = 3, c = 4;
        a += b *= c + 1;
        System.out.println(a + " " + b + " " + c);
    }
}`,
    expectedTextAnswer: "17 15 4",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Additive `+` has higher precedence than compound assignments `+=` and `*=`.",
      hint2: "Compound assignments are right-associative, so `b *= (c + 1)` executes first: `b = 3 * 5 = 15`.",
      hint3: "Then `a += 15` executes: `a = 2 + 15 = 17` -> `17 15 4`.",
    },
    detailedExplanation: "Because `+` precedes `*=` and assignment operators associate right-to-left, `a += b *= c + 1` evaluates as `a += (b *= (c + 1))`, yielding `b = 15` and `a = 17` while `c` stays `4`.",
    optimizedSolution: "// Output: 17 15 4",
    relatedConcepts: ["Assignment Associativity", "Compound Assignment", "Precedence"],
    xpReward: 35,
  },

  // =====================================================================
  // MODULE 03: CONTROL FLOW AND LOOPING (52 new questions)
  // =====================================================================

  // --- mod03-if-else (add 2E, 3M, 3H = 8) ---
  {
    id: "q-m03-if-01",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Maximum of Two Integers",
    description: "Read two integers `a` and `b` and print the larger value using an `if-else` statement (if equal, print that value).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        // Print the maximum using if-else
    }
}`,
    inputFormat: "Two space-separated integers a and b",
    outputFormat: "Single integer equal to max(a, b)",
    constraints: "-100000 <= a, b <= 100000",
    sampleInput: "14 27",
    sampleOutput: "27",
    testCases: [
      { input: "14 27", expectedOutput: "27", isHidden: false, description: "Second larger" },
      { input: "-3 -10", expectedOutput: "-3", isHidden: true, description: "Negative numbers" },
      { input: "8 8", expectedOutput: "8", isHidden: true, description: "Equal numbers" },
    ],
    hints: {
      hint1: "Compare `if (a >= b)`.",
      hint2: "Print `a` in the `if` block and `b` in the `else` block.",
      hint3: "Keep both branches clear with curly braces `{}`.",
    },
    detailedExplanation: "A basic `if (a >= b) ... else ...` selects between two mutually exclusive execution paths.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        if (a >= b) {
            System.out.println(a);
        } else {
            System.out.println(b);
        }
    }
}`,
    relatedConcepts: ["if-else", "Comparison"],
    xpReward: 20,
  },
  {
    id: "q-m03-if-02",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Vowel or Consonant Character Classifier",
    description: "Read a single alphabetic English character (uppercase or lowercase) from stdin and print `VOWEL` if it is `a, e, i, o, u` (case-insensitive), otherwise print `CONSONANT`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char ch = sc.next().charAt(0);
        // Normalize case and check if vowel or consonant
    }
}`,
    inputFormat: "Single English letter",
    outputFormat: "VOWEL or CONSONANT",
    constraints: "Input character is in 'A'..'Z' or 'a'..'z'",
    sampleInput: "E",
    sampleOutput: "VOWEL",
    testCases: [
      { input: "E", expectedOutput: "VOWEL", isHidden: false, description: "Uppercase vowel" },
      { input: "k", expectedOutput: "CONSONANT", isHidden: true, description: "Lowercase consonant" },
      { input: "u", expectedOutput: "VOWEL", isHidden: true, description: "Lowercase vowel" },
    ],
    hints: {
      hint1: "Convert `ch` to lowercase first with `Character.toLowerCase(ch)`.",
      hint2: "Check `c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'`.",
      hint3: "Print `VOWEL` if true, `CONSONANT` otherwise.",
    },
    detailedExplanation: "Normalizing to lowercase with `Character.toLowerCase(ch)` cuts the number of equality comparisons in half.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char c = Character.toLowerCase(sc.next().charAt(0));
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            System.out.println("VOWEL");
        } else {
            System.out.println("CONSONANT");
        }
    }
}`,
    relatedConcepts: ["if-else", "Character.toLowerCase", "Logical OR"],
    xpReward: 20,
  },
  {
    id: "q-m03-if-03",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Dangling Else Binding Trap",
    description: "Without braces, which `if` does an `else` clause bind to in Java? Predict the exact output of this code (note the misleading indentation!).",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int a = 1, b = 10;
        if (a > 5)
            if (b > 5)
                System.out.println("X");
        else
            System.out.println("Y");
        System.out.println("Z");
    }
}`,
    expectedTextAnswer: "Z",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java ignores indentation completely and binds `else` to the nearest unmatched `if`.",
      hint2: "Here `else` belongs to `if (b > 5)`, NOT `if (a > 5)`!",
      hint3: "Because `a > 5` (`1 > 5`) is `false`, the inner `if-else` is completely skipped -> only `Z` prints.",
    },
    detailedExplanation: "In Java's grammar, a 'dangling else' always binds to the innermost enclosing `if` regardless of indentation. Because `a > 5` is false, neither `X` nor `Y` executes, and only `Z` prints.",
    optimizedSolution: "// Output: Z",
    relatedConcepts: ["Dangling Else", "Braces Best Practice"],
    xpReward: 25,
  },
  {
    id: "q-m03-if-04",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix String Equality Comparison Bug (== vs .equals)",
    description: "The buggy code compares two strings read from stdin using `==`, which compares object references rather than text content! Fix it so it prints `MATCH` when the two words are identical (case-sensitive) and `DIFFERENT` otherwise.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s1 = sc.next();
        String s2 = sc.next();
        if (s1 == s2) {
            System.out.println("MATCH");
        } else {
            System.out.println("DIFFERENT");
        }
    }
}`,
    inputFormat: "Two whitespace-separated words",
    outputFormat: "MATCH or DIFFERENT",
    constraints: "Each word has length 1..30",
    sampleInput: "Java Java",
    sampleOutput: "MATCH",
    testCases: [
      { input: "Java Java", expectedOutput: "MATCH", isHidden: false, description: "Same content from Scanner" },
      { input: "Java java", expectedOutput: "DIFFERENT", isHidden: true, description: "Case mismatch" },
      { input: "Spring Boot", expectedOutput: "DIFFERENT", isHidden: true, description: "Distinct strings" },
    ],
    hints: {
      hint1: "`Scanner.next()` constructs new `String` objects on the heap.",
      hint2: "`==` checks whether two references point to the exact same object in memory.",
      hint3: "Use `s1.equals(s2)` to compare character sequences.",
    },
    detailedExplanation: "Always compare `String` contents with `.equals()` (or `Objects.equals`), because `==` compares reference addresses and returns `false` for distinct `String` objects created at runtime.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s1 = sc.next();
        String s2 = sc.next();
        if (s1.equals(s2)) {
            System.out.println("MATCH");
        } else {
            System.out.println("DIFFERENT");
        }
    }
}`,
    relatedConcepts: ["String.equals", "Reference vs Value Equality"],
    xpReward: 30,
  },
  {
    id: "q-m03-if-05",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "INTERMEDIATE",
    format: "REAL_WORLD",
    title: "Progressive Electricity Slab Billing",
    description: "Compute an electricity bill from integer `units` consumed:\n- First 100 units: $1 per unit\n- Next 100 units (101..200): $2 per unit\n- Above 200 units: $5 per unit\nRead `units` and print the total integer bill.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long units = sc.nextLong();
        // Compute tiered progressive bill
    }
}`,
    inputFormat: "Single non-negative integer units",
    outputFormat: "Single integer total bill",
    constraints: "0 <= units <= 100000",
    sampleInput: "250",
    sampleOutput: "550",
    testCases: [
      { input: "250", expectedOutput: "550", isHidden: false, description: "100*1 + 100*2 + 50*5 = 550" },
      { input: "80", expectedOutput: "80", isHidden: true, description: "First slab only" },
      { input: "150", expectedOutput: "200", isHidden: true, description: "100*1 + 50*2 = 200" },
    ],
    hints: {
      hint1: "Break `units` into slabs rather than multiplying all units by the top bracket rate.",
      hint2: "If `units <= 100`: `units * 1`. Else if `units <= 200`: `100 + (units - 100) * 2`.",
      hint3: "Else: `100 + 200 + (units - 200) * 5`.",
    },
    detailedExplanation: "Progressive tax/utility brackets apply each rate only to the slice of units within that bracket.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long units = sc.nextLong();
        long bill;
        if (units <= 100) {
            bill = units;
        } else if (units <= 200) {
            bill = 100 + (units - 100) * 2;
        } else {
            bill = 300 + (units - 200) * 5;
        }
        System.out.println(bill);
    }
}`,
    relatedConcepts: ["else-if Ladder", "Progressive Tiers"],
    xpReward: 30,
  },
  {
    id: "q-m03-if-06",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Quadratic Equation Discriminant & Roots Classifier",
    description: "Given integers `a`, `b`, `c` (`a != 0`) for `ax^2 + bx + c = 0`, compute discriminant `d = b*b - 4*a*c`. Print:\n- `TWO_REAL` if `d > 0`\n- `ONE_REAL` if `d == 0`\n- `COMPLEX` if `d < 0`\nFollowed on the same line (space-separated) by `d` itself.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        long c = sc.nextLong();
        // Compute discriminant and classify root nature
    }
}`,
    inputFormat: "Three space-separated integers a, b, c (a != 0)",
    outputFormat: "<TWO_REAL|ONE_REAL|COMPLEX> <discriminant>",
    constraints: "-10000 <= a, b, c <= 10000, a != 0",
    sampleInput: "1 -5 6",
    sampleOutput: "TWO_REAL 1",
    testCases: [
      { input: "1 -5 6", expectedOutput: "TWO_REAL 1", isHidden: false, description: "Two distinct real roots" },
      { input: "1 2 1", expectedOutput: "ONE_REAL 0", isHidden: true, description: "Repeated real root" },
      { input: "2 1 3", expectedOutput: "COMPLEX -23", isHidden: true, description: "Negative discriminant" },
    ],
    hints: {
      hint1: "Compute `long d = b * b - 4 * a * c;`.",
      hint2: "Use an `if / else if / else` ladder comparing `d > 0`, `d == 0`, and `< 0`.",
      hint3: "Print the label and `d` separated by a single space.",
    },
    detailedExplanation: "Using `long` avoids overflow in `b*b - 4*a*c`, and the 3-way `if-else` classifies the root count directly from the sign of the discriminant.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        long c = sc.nextLong();
        long d = b * b - 4 * a * c;
        if (d > 0) {
            System.out.println("TWO_REAL " + d);
        } else if (d == 0) {
            System.out.println("ONE_REAL " + d);
        } else {
            System.out.println("COMPLEX " + d);
        }
    }
}`,
    relatedConcepts: ["if-else-if Ladder", "Discriminant", "Math Logic"],
    xpReward: 35,
  },
  {
    id: "q-m03-if-07",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Calendar Date Validator (Including Leap Years)",
    description: "Read three integers `day`, `month`, and `year`. Print `VALID` if `(day, month, year)` forms a valid Gregorian calendar date (`year >= 1`), taking February 29 in leap years (`year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)`) into account; otherwise print `INVALID`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int day = sc.nextInt();
        int month = sc.nextInt();
        int year = sc.nextInt();
        // Validate year, month (1..12), and day (1..maxDaysInMonth)
    }
}`,
    inputFormat: "Three integers: day month year",
    outputFormat: "VALID or INVALID",
    constraints: "-100 <= day, month <= 100, -100 <= year <= 9999",
    sampleInput: "29 2 2000",
    sampleOutput: "VALID",
    testCases: [
      { input: "29 2 2000", expectedOutput: "VALID", isHidden: false, description: "2000 is a leap year" },
      { input: "29 2 1900", expectedOutput: "INVALID", isHidden: true, description: "1900 is NOT a leap year" },
      { input: "31 4 2024", expectedOutput: "INVALID", isHidden: true, description: "April has 30 days" },
      { input: "15 13 2024", expectedOutput: "INVALID", isHidden: true, description: "Month 13 invalid" },
    ],
    hints: {
      hint1: "First guard: `year < 1 || month < 1 || month > 12 || day < 1` -> `INVALID`.",
      hint2: "Determine `maxDay`: 31 for Jan, Mar, May, Jul, Aug, Oct, Dec; 30 for Apr, Jun, Sep, Nov; 28 or 29 for Feb.",
      hint3: "Check `day <= maxDay`.",
    },
    detailedExplanation: "Validating boundaries (`year >= 1`, `1 <= month <= 12`, `1 <= day <= maxDay`) and applying the full Gregorian leap-year rule for month 2 catches century non-leap years like 1900.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int day = sc.nextInt();
        int month = sc.nextInt();
        int year = sc.nextInt();
        if (year < 1 || month < 1 || month > 12 || day < 1) {
            System.out.println("INVALID");
            return;
        }
        int maxDay;
        if (month == 2) {
            boolean leap = (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
            maxDay = leap ? 29 : 28;
        } else if (month == 4 || month == 6 || month == 9 || month == 11) {
            maxDay = 30;
        } else {
            maxDay = 31;
        }
        System.out.println(day <= maxDay ? "VALID" : "INVALID");
    }
}`,
    relatedConcepts: ["Guard Clauses", "Leap Year Rule", "Validation"],
    xpReward: 40,
  },
  {
    id: "q-m03-if-08",
    moduleId: "mod-03",
    topicId: "mod03-if-else",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "2D Point Quadrant and Axis Classifier",
    description: "Read integer coordinates `x` and `y` of a 2D point and print:\n- `ORIGIN` if `x == 0 && y == 0`\n- `X_AXIS` if `y == 0 && x != 0`\n- `Y_AXIS` if `x == 0 && y != 0`\n- `Q1`, `Q2`, `Q3`, or `Q4` for the four quadrants.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        int y = sc.nextInt();
        // Classify point into ORIGIN, X_AXIS, Y_AXIS, Q1..Q4
    }
}`,
    inputFormat: "Two integers x and y",
    outputFormat: "ORIGIN, X_AXIS, Y_AXIS, Q1, Q2, Q3, or Q4",
    constraints: "-100000 <= x, y <= 100000",
    sampleInput: "-4 7",
    sampleOutput: "Q2",
    testCases: [
      { input: "-4 7", expectedOutput: "Q2", isHidden: false, description: "Negative x, positive y" },
      { input: "0 0", expectedOutput: "ORIGIN", isHidden: true, description: "Origin" },
      { input: "5 0", expectedOutput: "X_AXIS", isHidden: true, description: "On X axis" },
      { input: "-2 -9", expectedOutput: "Q3", isHidden: true, description: "Quadrant 3" },
    ],
    hints: {
      hint1: "Check `x == 0 && y == 0` first before checking individual axes.",
      hint2: "If `y == 0` -> `X_AXIS`; if `x == 0` -> `Y_AXIS`.",
      hint3: "Otherwise `x > 0 && y > 0` is `Q1`, `x < 0 && y > 0` is `Q2`, `x < 0 && y < 0` is `Q3`, else `Q4`.",
    },
    detailedExplanation: "Ordering checks from most specific (`ORIGIN`) to axes (`X_AXIS`, `Y_AXIS`) to quadrants (`Q1..Q4`) guarantees unambiguous classification.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        int y = sc.nextInt();
        if (x == 0 && y == 0) {
            System.out.println("ORIGIN");
        } else if (y == 0) {
            System.out.println("X_AXIS");
        } else if (x == 0) {
            System.out.println("Y_AXIS");
        } else if (x > 0 && y > 0) {
            System.out.println("Q1");
        } else if (x < 0 && y > 0) {
            System.out.println("Q2");
        } else if (x < 0) {
            System.out.println("Q3");
        } else {
            System.out.println("Q4");
        }
    }
}`,
    relatedConcepts: ["Multi-Branch Conditionals", "Ordering Conditions"],
    xpReward: 35,
  },

  // --- mod03-switch (add 2E, 3M, 3H = 8) ---
  {
    id: "q-m03-sw-01",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Day of Week Name From Number (1..7)",
    description: "Read an integer `d` (`1..7`, where `1` = `Monday` through `7` = `Sunday`) and print the day name using a `switch` statement or expression. For any other number, print `INVALID`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int d = sc.nextInt();
        // Use switch to print Monday..Sunday or INVALID
    }
}`,
    inputFormat: "Single integer d",
    outputFormat: "Day name (Monday..Sunday) or INVALID",
    constraints: "-100 <= d <= 100",
    sampleInput: "3",
    sampleOutput: "Wednesday",
    testCases: [
      { input: "3", expectedOutput: "Wednesday", isHidden: false, description: "Midweek day" },
      { input: "7", expectedOutput: "Sunday", isHidden: true, description: "Last day" },
      { input: "9", expectedOutput: "INVALID", isHidden: true, description: "Out of range" },
    ],
    hints: {
      hint1: "You can use Java 14+ arrow syntax `case 1 -> \"Monday\";` or traditional `case 1: ... break;`.",
      hint2: "Include a `default` branch for `\"INVALID\"`.",
      hint3: "Arrow switch expressions return a `String` directly without fall-through.",
    },
    detailedExplanation: "Modern Java `switch` expressions with `->` map discrete cases cleanly and prevent accidental fall-through.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int d = sc.nextInt();
        String day = switch (d) {
            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            case 4 -> "Thursday";
            case 5 -> "Friday";
            case 6 -> "Saturday";
            case 7 -> "Sunday";
            default -> "INVALID";
        };
        System.out.println(day);
    }
}`,
    relatedConcepts: ["switch Expression", "Arrow Syntax"],
    xpReward: 20,
  },
  {
    id: "q-m03-sw-02",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Types Supported by Java switch Statements",
    description: "Which of the following types is NOT allowed as the selector expression of a classic Java `switch` statement?",
    options: ["double", "int", "String", "char"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`switch` works on `byte`, `short`, `char`, `int` (and their wrappers), `enum`, and `String` (since Java 7).",
      hint2: "Floating-point types (`float`, `double`) and `boolean` are forbidden in `switch`.",
      hint3: "`double` cannot be used in a `switch`.",
    },
    detailedExplanation: "Java disallows `float`, `double`, `long`, and `boolean` as classic `switch` selectors (though Java 21+ pattern matching supports reference types).",
    optimizedSolution: "// Correct Answer: double",
    relatedConcepts: ["switch Selector Types", "Language Rules"],
    xpReward: 15,
  },
  {
    id: "q-m03-sw-03",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Days in Month Using Grouped Switch Cases",
    description: "Read `month` (`1..12`) and `year` (`>= 1`). Use a `switch` expression with grouped comma-separated labels (`case 1, 3, 5, ... -> 31`) to print the number of days in that month (29 for Feb in leap years, 28 otherwise), or `-1` if `month` is invalid.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int month = sc.nextInt();
        int year = sc.nextInt();
        // TODO: Compute days using grouped switch expression
    }
}`,
    inputFormat: "Two integers: month and year",
    outputFormat: "Number of days (28, 29, 30, 31) or -1",
    constraints: "0 <= month <= 20, 1 <= year <= 9999",
    sampleInput: "4 2025",
    sampleOutput: "30",
    testCases: [
      { input: "4 2025", expectedOutput: "30", isHidden: false, description: "April has 30 days" },
      { input: "2 2024", expectedOutput: "29", isHidden: true, description: "Leap February" },
      { input: "13 2024", expectedOutput: "-1", isHidden: true, description: "Invalid month" },
    ],
    hints: {
      hint1: "Comma-separated labels in `switch` let you write `case 1, 3, 5, 7, 8, 10, 12 -> 31;`.",
      hint2: "For `case 2 ->` check `(year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) ? 29 : 28;`.",
      hint3: "Don't forget `default -> -1;` so the `switch` expression is exhaustive.",
    },
    detailedExplanation: "Java 14+ `switch` expressions allow multiple labels per `case` (`case 4, 6, 9, 11 -> 30;`) and enforce exhaustiveness at compile time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int month = sc.nextInt();
        int year = sc.nextInt();
        int days = switch (month) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) ? 29 : 28;
            default -> -1;
        };
        System.out.println(days);
    }
}`,
    relatedConcepts: ["Grouped Switch Labels", "Exhaustiveness", "Switch Expression"],
    xpReward: 30,
  },
  {
    id: "q-m03-sw-04",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Missing break Causing Fall-Through Bug",
    description: "The starter code maps HTTP status codes (`200` -> `OK`, `404` -> `NOT_FOUND`, `500` -> `SERVER_ERROR`, others -> `UNKNOWN`), but missing `break` statements cause multiple labels to print! Fix the `switch` statement.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int code = sc.nextInt();
        switch (code) {
            case 200:
                System.out.println("OK");
            case 404:
                System.out.println("NOT_FOUND");
            case 500:
                System.out.println("SERVER_ERROR");
            default:
                System.out.println("UNKNOWN");
        }
    }
}`,
    inputFormat: "Single integer HTTP status code",
    outputFormat: "Single status label",
    constraints: "100 <= code <= 599",
    sampleInput: "200",
    sampleOutput: "OK",
    testCases: [
      { input: "200", expectedOutput: "OK", isHidden: false, description: "200 OK without fall-through" },
      { input: "404", expectedOutput: "NOT_FOUND", isHidden: true, description: "404 Not Found" },
      { input: "301", expectedOutput: "UNKNOWN", isHidden: true, description: "Default case" },
    ],
    hints: {
      hint1: "In colon-style `switch`, execution falls through into subsequent cases until a `break;` or `}`.",
      hint2: "Add `break;` at the end of `case 200`, `case 404`, and `case 500`.",
      hint3: "Or refactor to `->` arrow syntax which never falls through.",
    },
    detailedExplanation: "Traditional colon-syntax `switch` cases fall through by default. Adding `break;` after each case prevents executing subsequent cases.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int code = sc.nextInt();
        switch (code) {
            case 200:
                System.out.println("OK");
                break;
            case 404:
                System.out.println("NOT_FOUND");
                break;
            case 500:
                System.out.println("SERVER_ERROR");
                break;
            default:
                System.out.println("UNKNOWN");
                break;
        }
    }
}`,
    relatedConcepts: ["Switch Fall-Through", "break Statement"],
    xpReward: 25,
  },
  {
    id: "q-m03-sw-05",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "String Command Router Using Switch",
    description: "Read a command word (`START`, `STOP`, `PAUSE`, `STATUS`, case-insensitive) and an integer `arg` from stdin. Using `switch` on the uppercased command, print:\n- `START`: `Starting on port <arg>`\n- `STOP`: `Stopping code <arg>`\n- `PAUSE`: `Paused for <arg>s`\n- `STATUS`: `Status code <arg>`\n- anything else: `Unknown command`",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String cmd = sc.next().toUpperCase();
        int arg = sc.nextInt();
        // Route command with switch
    }
}`,
    inputFormat: "Command string followed by integer arg",
    outputFormat: "Formatted status message",
    constraints: "0 <= arg <= 65535",
    sampleInput: "start 8080",
    sampleOutput: "Starting on port 8080",
    testCases: [
      { input: "start 8080", expectedOutput: "Starting on port 8080", isHidden: false, description: "Lowercase command normalized" },
      { input: "PAUSE 30", expectedOutput: "Paused for 30s", isHidden: true, description: "Uppercase command" },
      { input: "restart 1", expectedOutput: "Unknown command", isHidden: true, description: "Unrecognized command" },
    ],
    hints: {
      hint1: "Since `cmd` is already uppercased, match `\"START\"`, `\"STOP\"`, `\"PAUSE\"`, `\"STATUS\"`.",
      hint2: "Use `switch (cmd)` with `default` returning `\"Unknown command\"`.",
      hint3: "Beware: switching on a `null` `String` throws `NullPointerException`, though `sc.next()` is non-null.",
    },
    detailedExplanation: "String `switch` compares using `.equals()` (and `.hashCode()` under the hood) rather than `==`, making it safe and clean for routing text commands.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String cmd = sc.next().toUpperCase();
        int arg = sc.nextInt();
        String msg = switch (cmd) {
            case "START" -> "Starting on port " + arg;
            case "STOP" -> "Stopping code " + arg;
            case "PAUSE" -> "Paused for " + arg + "s";
            case "STATUS" -> "Status code " + arg;
            default -> "Unknown command";
        };
        System.out.println(msg);
    }
}`,
    relatedConcepts: ["String switch", "Command Routing"],
    xpReward: 30,
  },
  {
    id: "q-m03-sw-06",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Using yield Inside a Block-Bodied Switch Expression",
    description: "What does the following Java 14+ `switch` expression print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int tier = 2;
        int bonus = switch (tier) {
            case 1 -> 100;
            case 2 -> {
                int base = 200;
                yield base + 50;
            }
            default -> 0;
        };
        System.out.println(bonus);
    }
}`,
    expectedTextAnswer: "250",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "When a `switch` expression branch needs multiple statements, wrap them in `{ ... }`.",
      hint2: "Inside a `switch` expression block, `yield <value>;` returns the value from the `switch` expression (NOT `return`, which exits the method).",
      hint3: "For `tier = 2`, `base` is `200`, and `yield 200 + 50` yields `250`.",
    },
    detailedExplanation: "Multi-statement arms in a `switch` expression must use `yield` to produce the branch value (`return` is disallowed inside `switch` expressions because it exits the enclosing method).",
    optimizedSolution: "// Output: 250",
    relatedConcepts: ["yield Keyword", "Switch Expression Blocks"],
    xpReward: 35,
  },
  {
    id: "q-m03-sw-07",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Fix Non-Constant Case Label and Null Switch Selector",
    description: "The code tries to use a non-final variable `target` in a `case` label (which fails compilation because `case` values must be compile-time constants) and also risks `NullPointerException` when the input is `NULL`. Fix both issues so it prints `MATCHED` if input equals `ADMIN`, `EMPTY` if input is `NULL`, and `OTHER` otherwise.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.next();
        String role = raw.equals("NULL") ? null : raw;
        String target = "ADMIN";
        switch (role) {
            case target:
                System.out.println("MATCHED");
                break;
            default:
                System.out.println("OTHER");
        }
    }
}`,
    inputFormat: "Single token (e.g. ADMIN, NULL, GUEST)",
    outputFormat: "MATCHED, EMPTY, or OTHER",
    constraints: "Token length 1..20",
    sampleInput: "NULL",
    sampleOutput: "EMPTY",
    testCases: [
      { input: "NULL", expectedOutput: "EMPTY", isHidden: false, description: "Null selector guarded safely" },
      { input: "ADMIN", expectedOutput: "MATCHED", isHidden: true, description: "Constant case match" },
      { input: "GUEST", expectedOutput: "OTHER", isHidden: true, description: "Default case" },
    ],
    hints: {
      hint1: "Classic `case` labels require compile-time constant expressions (`final String TARGET = \"ADMIN\";`).",
      hint2: "In Java 21+, `case null ->` can handle `null` directly in `switch`, or you can guard `if (role == null)` before `switch`.",
      hint3: "Guard `role == null` -> print `EMPTY`, and mark `TARGET` as `static final` (or use `case \"ADMIN\"`).",
    },
    detailedExplanation: "`case` labels in Java `switch` must be compile-time constants (`final` initialized with a constant literal). Also, guarding `null` (or using Java 21 `case null`) prevents `NullPointerException`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.next();
        String role = raw.equals("NULL") ? null : raw;
        final String TARGET = "ADMIN";
        if (role == null) {
            System.out.println("EMPTY");
            return;
        }
        switch (role) {
            case TARGET:
                System.out.println("MATCHED");
                break;
            default:
                System.out.println("OTHER");
                break;
        }
    }
}`,
    relatedConcepts: ["Compile-Time Constants", "Null Safety in Switch"],
    xpReward: 40,
  },
  {
    id: "q-m03-sw-08",
    moduleId: "mod-03",
    topicId: "mod03-switch",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Roman Numeral Single-Symbol Evaluator with Switch",
    description: "Read a string of Roman numeral characters (each in `I, V, X, L, C, D, M`, e.g., `XIV`) and compute its integer value by looping through its characters and applying standard subtractive notation (if current value < next value, subtract; else add). Use a `switch` expression helper for each character's value.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int val(char c) {
        // Return 1, 5, 10, 50, 100, 500, 1000 using switch
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String roman = sc.next();
        // Convert Roman numeral to integer
    }
}`,
    inputFormat: "Valid uppercase Roman numeral string (length 1..15)",
    outputFormat: "Single integer value",
    constraints: "1 <= result <= 3999",
    sampleInput: "MCMXCIV",
    sampleOutput: "1994",
    testCases: [
      { input: "MCMXCIV", expectedOutput: "1994", isHidden: false, description: "Multiple subtractive pairs" },
      { input: "LVIII", expectedOutput: "58", isHidden: true, description: "Additive only" },
      { input: "IX", expectedOutput: "9", isHidden: true, description: "Single subtractive pair" },
    ],
    hints: {
      hint1: "Map `'I'->1, 'V'->5, 'X'->10, 'L'->50, 'C'->100, 'D'->500, 'M'->1000` in `val(char c)`.",
      hint2: "Iterate `i` from `0` to `roman.length() - 1`.",
      hint3: "If `i + 1 < roman.length() && val(roman.charAt(i)) < val(roman.charAt(i + 1))`, subtract `cur`, else add `cur`.",
    },
    detailedExplanation: "A `switch` expression maps each Roman symbol in `O(1)`. Comparing adjacent symbol values determines whether to add or subtract.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int val(char c) {
        return switch (c) {
            case 'I' -> 1;
            case 'V' -> 5;
            case 'X' -> 10;
            case 'L' -> 50;
            case 'C' -> 100;
            case 'D' -> 500;
            case 'M' -> 1000;
            default -> 0;
        };
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String roman = sc.next();
        int total = 0;
        for (int i = 0; i < roman.length(); i++) {
            int cur = val(roman.charAt(i));
            if (i + 1 < roman.length() && cur < val(roman.charAt(i + 1))) {
                total -= cur;
            } else {
                total += cur;
            }
        }
        System.out.println(total);
    }
}`,
    relatedConcepts: ["Switch Helper", "Roman Numerals", "Lookahead"],
    xpReward: 40,
  },

  // --- mod03-while-dowhile (add 2E, 4M, 3H = 9) ---
  {
    id: "q-m03-wh-01",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Countdown From N to 1 Using while Loop",
    description: "Read a positive integer `n` and print a countdown from `n` down to `1` separated by spaces on a single line, followed by `GO` (e.g., `3 2 1 GO`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Use a while loop to print n down to 1 then GO
    }
}`,
    inputFormat: "Single positive integer n",
    outputFormat: "Space-separated countdown followed by GO",
    constraints: "1 <= n <= 1000",
    sampleInput: "4",
    sampleOutput: "4 3 2 1 GO",
    testCases: [
      { input: "4", expectedOutput: "4 3 2 1 GO", isHidden: false, description: "Countdown from 4" },
      { input: "1", expectedOutput: "1 GO", isHidden: true, description: "Minimum n = 1" },
      { input: "6", expectedOutput: "6 5 4 3 2 1 GO", isHidden: true, description: "Countdown from 6" },
    ],
    hints: {
      hint1: "Loop `while (n >= 1)`.",
      hint2: "Print `n + \" \"` inside the loop and decrement `n--`.",
      hint3: "Print `\"GO\"` after the loop finishes.",
    },
    detailedExplanation: "A `while` loop tests `n >= 1` before each iteration, printing and decrementing `n` until it reaches `0`, then prints `GO`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        while (n >= 1) {
            sb.append(n).append(" ");
            n--;
        }
        sb.append("GO");
        System.out.println(sb);
    }
}`,
    relatedConcepts: ["while Loop", "Decrement"],
    xpReward: 20,
  },
  {
    id: "q-m03-wh-02",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Key Difference Between while and do-while",
    description: "What is the fundamental execution difference between a `while` loop and a `do-while` loop in Java?",
    options: [
      "`do-while` checks its condition after the body, guaranteeing at least 1 execution; `while` checks before",
      "`while` always executes at least once, whereas `do-while` may execute 0 times",
      "`do-while` does not require a semicolon at the end",
      "`while` can only iterate over arrays",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "One is entry-controlled and the other is exit-controlled.",
      hint2: "In `do { ... } while (cond);`, the body runs first before `cond` is tested.",
      hint3: "So `do-while` always executes at least once.",
    },
    detailedExplanation: "`while` is an entry-controlled loop (0 or more iterations), whereas `do { ... } while (condition);` is exit-controlled (1 or more iterations) and ends with a semicolon.",
    optimizedSolution: "// Correct Answer: do-while checks its condition after the body, guaranteeing at least 1 execution; while checks before",
    relatedConcepts: ["while vs do-while", "Exit-Controlled Loop"],
    xpReward: 15,
  },
  {
    id: "q-m03-wh-03",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Count Digits of Any Non-Negative Integer Using do-while",
    description: "Read a non-negative integer `n` (`0 <= n <= 10^18`) and count how many decimal digits it has using a `do-while` loop (note that `0` has `1` digit!).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        // Count digits using a do-while loop so 0 yields 1
    }
}`,
    inputFormat: "Single non-negative integer n",
    outputFormat: "Number of decimal digits",
    constraints: "0 <= n <= 1,000,000,000,000,000,000",
    sampleInput: "0",
    sampleOutput: "1",
    testCases: [
      { input: "0", expectedOutput: "1", isHidden: false, description: "Zero has 1 digit" },
      { input: "90450", expectedOutput: "5", isHidden: true, description: "5-digit number" },
      { input: "1000000000000", expectedOutput: "13", isHidden: true, description: "Large 64-bit integer" },
    ],
    hints: {
      hint1: "If you used `while (n > 0)`, input `0` would enter the loop 0 times and wrongly print `0`.",
      hint2: "A `do-while` loop runs once even when `n == 0`.",
      hint3: "`do { count++; n /= 10; } while (n > 0);`",
    },
    detailedExplanation: "`do-while` naturally handles `n == 0` as a 1-digit number without needing a separate `if (n == 0)` special case.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        int digits = 0;
        do {
            digits++;
            n /= 10;
        } while (n > 0);
        System.out.println(digits);
    }
}`,
    relatedConcepts: ["do-while Loop", "Digit Counting", "Edge Case 0"],
    xpReward: 30,
  },
  {
    id: "q-m03-wh-04",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Sentinel-Controlled Sum Until Zero",
    description: "Read a sequence of integers from stdin until the sentinel value `0` is encountered (do not include `0` or anything after it). Print the sum of all numbers read before `0`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read integers until 0 and print their sum
    }
}`,
    inputFormat: "Space-separated integers ending with 0",
    outputFormat: "Single integer sum",
    constraints: "At most 10000 integers before 0, each in [-100000, 100000]",
    sampleInput: "10 -3 8 0 99",
    sampleOutput: "15",
    testCases: [
      { input: "10 -3 8 0 99", expectedOutput: "15", isHidden: false, description: "Stops at 0 ignoring 99" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Immediate sentinel" },
      { input: "5 5 5 5 0", expectedOutput: "20", isHidden: true, description: "All positive" },
    ],
    hints: {
      hint1: "Read the first integer before the loop, or read inside `while (true)` and break on `0`.",
      hint2: "Use `long sum = 0;` and `int x = sc.nextInt(); while (x != 0) { sum += x; x = sc.nextInt(); }`.",
      hint3: "Stop immediately when `x == 0` so trailing tokens are ignored.",
    },
    detailedExplanation: "A sentinel-controlled `while` loop continues reading input until the sentinel (`0`) signals termination.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long sum = 0;
        int x = sc.nextInt();
        while (x != 0) {
            sum += x;
            x = sc.nextInt();
        }
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["Sentinel Loop", "while Loop", "Stream Input"],
    xpReward: 25,
  },
  {
    id: "q-m03-wh-05",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Infinite Loop Caused by Missing Update & Semicolon",
    description: "The buggy program has TWO classic `while` loop defects: an accidental semicolon right after `while (...)` and a missing update step on `n`. Fix it so it computes the Collatz step count to reach `1` from positive integer `n` (if even `n /= 2`, else `n = 3*n + 1`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        int steps = 0;
        while (n != 1); {
            if (n % 2 == 0) {
                n /= 2;
            }
            steps++;
        }
        System.out.println(steps);
    }
}`,
    inputFormat: "Single positive integer n",
    outputFormat: "Number of Collatz steps to reach 1",
    constraints: "1 <= n <= 100000",
    sampleInput: "6",
    sampleOutput: "8",
    testCases: [
      { input: "6", expectedOutput: "8", isHidden: false, description: "6 -> 3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1" },
      { input: "1", expectedOutput: "0", isHidden: true, description: "Already 1" },
      { input: "27", expectedOutput: "111", isHidden: true, description: "Famous 27 sequence" },
    ],
    hints: {
      hint1: "Notice the stray `;` at `while (n != 1);`—that creates an empty infinite loop!",
      hint2: "Also notice the `else` branch for odd `n` (`n = 3 * n + 1;`) is missing.",
      hint3: "Remove `;` after `while (n != 1)` and add `else { n = 3 * n + 1; }`.",
    },
    detailedExplanation: "A trailing semicolon after `while (cond);` turns the loop body into an empty statement, causing an infinite loop when `cond` is true. Adding the odd-case update `3*n + 1` ensures convergence for these inputs.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        int steps = 0;
        while (n != 1) {
            if (n % 2 == 0) {
                n /= 2;
            } else {
                n = 3 * n + 1;
            }
            steps++;
        }
        System.out.println(steps);
    }
}`,
    relatedConcepts: ["Infinite Loop Bug", "Stray Semicolon", "Collatz Sequence"],
    xpReward: 30,
  },
  {
    id: "q-m03-wh-06",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Reverse Digits and Check Numeric Palindrome",
    description: "Read a non-negative integer `n` and reverse its digits using a `while` loop (without converting to `String`). Print `<reversed> <YES|NO>` indicating whether `n` is a palindrome.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        // Reverse digits mathematically and compare with original n
    }
}`,
    inputFormat: "Single non-negative integer n",
    outputFormat: "<reversed> <YES|NO>",
    constraints: "0 <= n <= 1,000,000,000",
    sampleInput: "12321",
    sampleOutput: "12321 YES",
    testCases: [
      { input: "12321", expectedOutput: "12321 YES", isHidden: false, description: "Palindrome" },
      { input: "1200", expectedOutput: "21 NO", isHidden: true, description: "Trailing zeros dropped in integer reverse" },
      { input: "0", expectedOutput: "0 YES", isHidden: true, description: "Zero is palindrome" },
    ],
    hints: {
      hint1: "Keep a copy `long orig = n;` because the loop modifies `n`.",
      hint2: "Inside `while (temp > 0)`, update `rev = rev * 10 + (temp % 10); temp /= 10;`.",
      hint3: "Compare `rev == orig`.",
    },
    detailedExplanation: "Preserving `orig` before destructively extracting `temp % 10` and `temp /= 10` lets us reverse the integer and check palindrome equality in `O(digits)` time and `O(1)` space.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        long temp = n;
        long rev = 0;
        while (temp > 0) {
            rev = rev * 10 + (temp % 10);
            temp /= 10;
        }
        System.out.println(rev + " " + (rev == n ? "YES" : "NO"));
    }
}`,
    relatedConcepts: ["Digit Reversal", "Palindrome", "while Loop"],
    xpReward: 30,
  },
  {
    id: "q-m03-wh-07",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Euclidean GCD Using while Loop",
    description: "Read two non-negative integers `a` and `b` (not both zero) and compute their Greatest Common Divisor (GCD) using the iterative Euclidean algorithm (`while (b != 0)`). Print the GCD.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        // Implement iterative Euclidean GCD
    }
}`,
    inputFormat: "Two non-negative integers a and b",
    outputFormat: "Single integer GCD(a, b)",
    constraints: "0 <= a, b <= 10^12, a + b > 0",
    sampleInput: "48 18",
    sampleOutput: "6",
    testCases: [
      { input: "48 18", expectedOutput: "6", isHidden: false, description: "Standard GCD" },
      { input: "0 25", expectedOutput: "25", isHidden: true, description: "One operand is zero" },
      { input: "1000000007 998244353", expectedOutput: "1", isHidden: true, description: "Large coprime primes" },
    ],
    hints: {
      hint1: "`gcd(a, b) = gcd(b, a % b)` while `b != 0`.",
      hint2: "Inside `while (b != 0)`, compute `long r = a % b; a = b; b = r;`.",
      hint3: "When `b` reaches `0`, `a` is the GCD.",
    },
    detailedExplanation: "The iterative Euclidean algorithm runs in `O(log(min(a, b)))` time and `O(1)` stack space using a simple `while (b != 0)` loop.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        System.out.println(a);
    }
}`,
    relatedConcepts: ["Euclidean Algorithm", "GCD", "while Loop"],
    xpReward: 35,
  },
  {
    id: "q-m03-wh-08",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Integer Square Root via Binary Search while Loop",
    description: "Read a non-negative integer `n` (`0 <= n <= 10^16`) and compute `floor(sqrt(n))` using an integer binary search `while` loop (without `Math.sqrt`, which can suffer floating-point rounding on huge `long` values!).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        // Binary search floor(sqrt(n)) without floating-point precision loss
    }
}`,
    inputFormat: "Single non-negative integer n",
    outputFormat: "floor(sqrt(n))",
    constraints: "0 <= n <= 10^16",
    sampleInput: "27",
    sampleOutput: "5",
    testCases: [
      { input: "27", expectedOutput: "5", isHidden: false, description: "Non-perfect square" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero edge case" },
      { input: "9007199254740992", expectedOutput: "94906265", isHidden: true, description: "2^53 boundary where double precision matters" },
    ],
    hints: {
      hint1: "For `n <= 1`, return `n` directly.",
      hint2: "Set `long lo = 1, hi = Math.min(n, 3_000_000_000L), ans = 1;` so `mid * mid` never overflows `long`!",
      hint3: "If `mid <= n / mid`, `ans = mid; lo = mid + 1;`, else `hi = mid - 1;`.",
    },
    detailedExplanation: "Using `mid <= n / mid` instead of `mid * mid <= n` avoids `long` multiplication overflow completely, and binary search converges in at most ~32 iterations.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        if (n < 2) {
            System.out.println(n);
            return;
        }
        long lo = 1, hi = n / 2, ans = 1;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (mid <= n / mid) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
    }
}`,
    relatedConcepts: ["Binary Search", "Overflow-Safe Comparison", "while Loop"],
    xpReward: 40,
  },
  {
    id: "q-m03-wh-09",
    moduleId: "mod-03",
    topicId: "mod03-while-dowhile",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Digital Root (Repeated Digit Sum) Using Nested while",
    description: "Read a non-negative integer `n` (`0 <= n <= 10^18`). Repeatedly replace `n` with the sum of its decimal digits until `n` becomes a single-digit number (`< 10`), and print that single digit.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        // Repeatedly sum digits while n >= 10
    }
}`,
    inputFormat: "Single non-negative integer n",
    outputFormat: "Single digit (0..9)",
    constraints: "0 <= n <= 10^18",
    sampleInput: "9875",
    sampleOutput: "2",
    testCases: [
      { input: "9875", expectedOutput: "2", isHidden: false, description: "9+8+7+5=29 -> 2+9=11 -> 1+1=2" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero" },
      { input: "999999999999", expectedOutput: "9", isHidden: true, description: "Multiple of 9" },
    ],
    hints: {
      hint1: "Outer loop: `while (n >= 10)`.",
      hint2: "Inside, sum digits of `n` into `long sum = 0` with an inner `while (n > 0)` loop, then set `n = sum`.",
      hint3: "Print `n` after the outer loop finishes.",
    },
    detailedExplanation: "Each pass reduces a number with up to 19 digits to at most `19 * 9 = 171`, so at most 3 passes of the outer `while (n >= 10)` loop are needed.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        while (n >= 10) {
            long sum = 0;
            while (n > 0) {
                sum += n % 10;
                n /= 10;
            }
            n = sum;
        }
        System.out.println(n);
    }
}`,
    relatedConcepts: ["Digital Root", "Nested while Loops"],
    xpReward: 35,
  },

  // --- mod03-for-loop (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m03-for-01",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Sum of First N Natural Numbers with for Loop",
    description: "Read a positive integer `n` and compute `1 + 2 + ... + n` using a `for` loop. Print the sum.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Sum 1..n using a for loop
    }
}`,
    inputFormat: "Single positive integer n",
    outputFormat: "Single integer sum",
    constraints: "1 <= n <= 100000",
    sampleInput: "5",
    sampleOutput: "15",
    testCases: [
      { input: "5", expectedOutput: "15", isHidden: false, description: "1+2+3+4+5 = 15" },
      { input: "1", expectedOutput: "1", isHidden: true, description: "n = 1" },
      { input: "100000", expectedOutput: "5000050000", isHidden: true, description: "Use long accumulator" },
    ],
    hints: {
      hint1: "Initialize `long sum = 0;` so larger `n` up to 100,000 does not overflow `int`.",
      hint2: "Loop `for (int i = 1; i <= n; i++)`.",
      hint3: "Add `sum += i;` each iteration.",
    },
    detailedExplanation: "A counter-controlled `for` loop runs `n` times from `1` through `n`, accumulating into a 64-bit `long`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long sum = 0;
        for (int i = 1; i <= n; i++) {
            sum += i;
        }
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["for Loop", "Accumulator", "long"],
    xpReward: 20,
  },
  {
    id: "q-m03-for-02",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Print Multiplication Table of N",
    description: "Read an integer `n` and print its multiplication table from `1` to `10` in the format `n x i = result` on separate lines.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Print n x 1 .. n x 10
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "10 lines formatted as `n x i = (n * i)`",
    constraints: "1 <= n <= 100",
    sampleInput: "3",
    sampleOutput: `3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
3 x 6 = 18
3 x 7 = 21
3 x 8 = 24
3 x 9 = 27
3 x 10 = 30`,
    testCases: [
      { input: "3", expectedOutput: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30", isHidden: false, description: "Table of 3" },
      { input: "1", expectedOutput: "1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10", isHidden: true, description: "Table of 1" },
      { input: "7", expectedOutput: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70", isHidden: true, description: "Table of 7" },
    ],
    hints: {
      hint1: "Loop `for (int i = 1; i <= 10; i++)`.",
      hint2: "Use lowercase `x` with spaces around `x` and `=`.",
      hint3: "`System.out.println(n + \" x \" + i + \" = \" + (n * i));`",
    },
    detailedExplanation: "A `for` loop from `1` to `10` formats each multiplication row cleanly.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= 10; i++) {
            System.out.println(n + " x " + i + " = " + (n * i));
        }
    }
}`,
    relatedConcepts: ["for Loop", "String Formatting"],
    xpReward: 20,
  },
  {
    id: "q-m03-for-03",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Factorial Calculator Using for Loop",
    description: "Complete the program to read `n` (`0 <= n <= 20`) and print `n!` (`0! = 1`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long fact = 1;
        // TODO: Multiply fact by 2..n
        System.out.println(fact);
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Single integer n!",
    constraints: "0 <= n <= 20",
    sampleInput: "5",
    sampleOutput: "120",
    testCases: [
      { input: "5", expectedOutput: "120", isHidden: false, description: "5! = 120" },
      { input: "0", expectedOutput: "1", isHidden: true, description: "0! = 1" },
      { input: "20", expectedOutput: "2432902008176640000", isHidden: true, description: "Max long factorial 20!" },
    ],
    hints: {
      hint1: "Initialize `fact = 1` before the loop so `n = 0` or `1` naturally yields `1`.",
      hint2: "Loop `for (int i = 2; i <= n; i++)`.",
      hint3: "Update `fact *= i;`.",
    },
    detailedExplanation: "`20!` (`2.43e18`) fits inside a 64-bit signed `long` (`9.22e18`), whereas `int` overflows at `13!`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long fact = 1;
        for (int i = 2; i <= n; i++) {
            fact *= i;
        }
        System.out.println(fact);
    }
}`,
    relatedConcepts: ["Factorial", "for Loop", "long"],
    xpReward: 20,
  },
  {
    id: "q-m03-for-04",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Iterative Fibonacci Sequence N-th Term",
    description: "Read an integer `n` (`0 <= n <= 90`) and print the `n`-th Fibonacci number `F(n)` where `F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2)` using an iterative `for` loop.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Compute F(n) iteratively with long variables
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Single integer F(n)",
    constraints: "0 <= n <= 90",
    sampleInput: "10",
    sampleOutput: "55",
    testCases: [
      { input: "10", expectedOutput: "55", isHidden: false, description: "F(10) = 55" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "F(0) = 0" },
      { input: "50", expectedOutput: "12586269025", isHidden: true, description: "Large Fibonacci in long" },
    ],
    hints: {
      hint1: "Handle `n <= 1` by printing `n`.",
      hint2: "Keep two `long` variables `prev = 0, curr = 1;` and loop `for (int i = 2; i <= n; i++)`.",
      hint3: "`long next = prev + curr; prev = curr; curr = next;`",
    },
    detailedExplanation: "Iterative Fibonacci computes `F(n)` in `O(n)` time and `O(1)` space without recursion stack overhead, fitting in `long` up to `F(92)`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n <= 1) {
            System.out.println(n);
            return;
        }
        long prev = 0, curr = 1;
        for (int i = 2; i <= n; i++) {
            long next = prev + curr;
            prev = curr;
            curr = next;
        }
        System.out.println(curr);
    }
}`,
    relatedConcepts: ["Iterative Fibonacci", "for Loop", "Sliding Variables"],
    xpReward: 30,
  },
  {
    id: "q-m03-for-05",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Off-By-One Loop Bound & Enhanced For-Each Usage",
    description: "The starter code reads `n` integers into an array and tries to find their maximum value, but has two bugs: an `ArrayIndexOutOfBoundsException` (`i <= n`) and initializing `max` to `0` (which fails when all inputs are negative!). Fix both bugs using an enhanced `for-each` loop for finding the maximum.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i <= n; i++) {
            arr[i] = sc.nextInt();
        }
        int max = 0;
        for (int x : arr) {
            if (x > max) max = x;
        }
        System.out.println(max);
    }
}`,
    inputFormat: "Integer n followed by n space-separated integers",
    outputFormat: "Single integer maximum",
    constraints: "1 <= n <= 1000, -1000000 <= arr[i] <= 1000000",
    sampleInput: "4 -10 -3 -25 -7",
    sampleOutput: "-3",
    testCases: [
      { input: "4 -10 -3 -25 -7", expectedOutput: "-3", isHidden: false, description: "All negative elements" },
      { input: "1 -99", expectedOutput: "-99", isHidden: true, description: "Single negative element" },
      { input: "5 3 9 2 9 1", expectedOutput: "9", isHidden: true, description: "Repeated maximum" },
    ],
    hints: {
      hint1: "Valid indices for an array of length `n` are `0` through `n - 1` (`i < n`, not `i <= n`).",
      hint2: "Initializing `max = 0` wrongly returns `0` when every array element is negative.",
      hint3: "Initialize `int max = arr[0];` (or `Integer.MIN_VALUE`) before the enhanced `for (int x : arr)` loop.",
    },
    detailedExplanation: "Fixing `i < n` eliminates the off-by-one `ArrayIndexOutOfBoundsException`, and seeding `max = arr[0]` ensures negative-only arrays return the true maximum.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        int max = arr[0];
        for (int x : arr) {
            if (x > max) max = x;
        }
        System.out.println(max);
    }
}`,
    relatedConcepts: ["Off-By-One Bug", "Enhanced for-each", "Array Maximum"],
    xpReward: 30,
  },
  {
    id: "q-m03-for-06",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Multi-Variable for Loop Header Trace",
    description: "Java `for` headers can declare and update multiple comma-separated expressions. What does the following code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1, j = 10; i < j; i += 2, j -= 2) {
            sum += (i + j);
        }
        System.out.println(sum);
    }
}`,
    expectedTextAnswer: "33",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Trace `(i, j)` step by step while `i < j`.",
      hint2: "Step 1: `(1, 10)` -> `11`. Step 2: `(3, 8)` -> `11`. Step 3: `(5, 6)` -> `11`.",
      hint3: "Next `(7, 4)` fails `i < j` -> total `sum = 33`.",
    },
    detailedExplanation: "Comma-separated update expressions `i += 2, j -= 2` execute left-to-right at the end of each iteration. For `(1,10)`, `(3,8)`, `(5,6)`, each pair sums to `11`, totaling `33`.",
    optimizedSolution: "// Output: 33",
    relatedConcepts: ["Multi-Variable for Loop", "Two Pointers"],
    xpReward: 30,
  },
  {
    id: "q-m03-for-07",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Fast Modular Exponentiation (a^b mod m) with for Loop",
    description: "Read three non-negative integers `a`, `b`, and `m` (`m >= 1`). Compute `(a^b) % m` in `O(log b)` iterations using binary exponentiation inside a `for` loop (note `0^0 % m = 1 % m`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        long m = sc.nextLong();
        // Implement binary exponentiation (a^b % m)
    }
}`,
    inputFormat: "Three space-separated integers a, b, m",
    outputFormat: "Single integer (a^b) % m",
    constraints: "0 <= a, b <= 10^9, 1 <= m <= 10^9 + 7",
    sampleInput: "2 10 1000",
    sampleOutput: "24",
    testCases: [
      { input: "2 10 1000", expectedOutput: "24", isHidden: false, description: "1024 % 1000 = 24" },
      { input: "3 1000000000 1000000007", expectedOutput: "235939645", isHidden: true, description: "Large exponent requiring O(log b)" },
      { input: "5 0 7", expectedOutput: "1", isHidden: true, description: "Exponent 0" },
    ],
    hints: {
      hint1: "Reduce `a %= m` first and initialize `long res = 1 % m;`.",
      hint2: "Loop `for (; b > 0; b >>= 1)`.",
      hint3: "If `(b & 1) == 1`, `res = (res * a) % m;`, and always square `a = (a * a) % m;`.",
    },
    detailedExplanation: "Binary exponentiation processes the binary bits of `b` in a `for` loop, reducing time complexity from `O(b)` (which would time out for `b = 10^9`) to `O(log b)` (~30 steps).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        long m = sc.nextLong();
        long res = 1 % m;
        a %= m;
        for (; b > 0; b >>= 1) {
            if ((b & 1L) == 1L) {
                res = (res * a) % m;
            }
            a = (a * a) % m;
        }
        System.out.println(res);
    }
}`,
    relatedConcepts: ["Binary Exponentiation", "Modular Arithmetic", "for Loop"],
    xpReward: 40,
  },
  {
    id: "q-m03-for-08",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Maximum Subarray Sum (Kadane's Algorithm)",
    description: "Given an integer `n` followed by `n` integers (which may be negative), find the maximum sum of any contiguous non-empty subarray in a single `O(n)` `for` loop pass.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Implement Kadane's algorithm in O(n) time and O(1) space
    }
}`,
    inputFormat: "Integer n followed by n space-separated integers",
    outputFormat: "Single integer maximum contiguous subarray sum",
    constraints: "1 <= n <= 100000, -10^6 <= arr[i] <= 10^6",
    sampleInput: "9 -2 1 -3 4 -1 2 1 -5 4",
    sampleOutput: "6",
    testCases: [
      { input: "9 -2 1 -3 4 -1 2 1 -5 4", expectedOutput: "6", isHidden: false, description: "Subarray [4, -1, 2, 1] = 6" },
      { input: "4 -8 -3 -6 -2", expectedOutput: "-2", isHidden: true, description: "All negative numbers" },
      { input: "1 42", expectedOutput: "42", isHidden: true, description: "Single element" },
    ],
    hints: {
      hint1: "Seed both `curSum` and `bestSum` with the first input value so all-negative inputs work!",
      hint2: "For each subsequent value `x`, `curSum = Math.max(x, curSum + x);`.",
      hint3: "Update `bestSum = Math.max(bestSum, curSum);`.",
    },
    detailedExplanation: "Kadane's algorithm decides at each element whether to extend the running subarray (`curSum + x`) or start fresh at `x`, finding the optimal contiguous sum in `O(n)` time and `O(1)` space.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long first = sc.nextLong();
        long cur = first;
        long best = first;
        for (int i = 1; i < n; i++) {
            long x = sc.nextLong();
            cur = Math.max(x, cur + x);
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}`,
    relatedConcepts: ["Kadane's Algorithm", "Single-Pass for Loop", "Dynamic Programming"],
    xpReward: 40,
  },
  {
    id: "q-m03-for-09",
    moduleId: "mod-03",
    topicId: "mod03-for-loop",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Sieve of Eratosthenes Prime Count up to N",
    description: "Read an integer `n` (`1 <= n <= 1000000`) and count how many prime numbers exist in `[2, n]` using the Sieve of Eratosthenes (`for` loops).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Count primes <= n using Sieve of Eratosthenes
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Count of prime numbers <= n",
    constraints: "1 <= n <= 1,000,000",
    sampleInput: "10",
    sampleOutput: "4",
    testCases: [
      { input: "10", expectedOutput: "4", isHidden: false, description: "Primes: 2, 3, 5, 7" },
      { input: "1", expectedOutput: "0", isHidden: true, description: "No primes <= 1" },
      { input: "100000", expectedOutput: "9592", isHidden: true, description: "Large n performance check" },
    ],
    hints: {
      hint1: "Create a `boolean[] isComposite = new boolean[n + 1];`.",
      hint2: "Loop `p` from `2` while `p * p <= n`; if `!isComposite[p]`, mark `j = p * p; j <= n; j += p`.",
      hint3: "Count indices `i` from `2` to `n` where `!isComposite[i]`.",
    },
    detailedExplanation: "The Sieve of Eratosthenes marks multiples starting from `p * p` in `O(n log log n)` time, easily handling `n = 1,000,000` in milliseconds.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n < 2) {
            System.out.println(0);
            return;
        }
        boolean[] isComposite = new boolean[n + 1];
        for (int p = 2; p * p <= n; p++) {
            if (!isComposite[p]) {
                for (int j = p * p; j <= n; j += p) {
                    isComposite[j] = true;
                }
            }
        }
        int count = 0;
        for (int i = 2; i <= n; i++) {
            if (!isComposite[i]) count++;
        }
        System.out.println(count);
    }
}`,
    relatedConcepts: ["Sieve of Eratosthenes", "for Loops", "Prime Numbers"],
    xpReward: 40,
  },

  // --- mod03-nested-loops (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m03-nest-01",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Print Solid Rectangle of Stars",
    description: "Read two positive integers `rows` and `cols` and print a `rows x cols` rectangle of `*` characters (no spaces between stars on a line).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        // Print rows lines of cols '*' characters
    }
}`,
    inputFormat: "Two positive integers rows and cols",
    outputFormat: "rows lines each containing cols asterisks",
    constraints: "1 <= rows, cols <= 30",
    sampleInput: "3 5",
    sampleOutput: `*****
*****
*****`,
    testCases: [
      { input: "3 5", expectedOutput: "*****\n*****\n*****", isHidden: false, description: "3x5 star grid" },
      { input: "1 4", expectedOutput: "****", isHidden: true, description: "Single row" },
      { input: "4 1", expectedOutput: "*\n*\n*\n*", isHidden: true, description: "Single column" },
    ],
    hints: {
      hint1: "Outer loop controls `r` from `0` to `rows - 1`.",
      hint2: "Inner loop prints `cols` asterisks using `System.out.print('*')`.",
      hint3: "Call `System.out.println()` after the inner loop finishes each row.",
    },
    detailedExplanation: "The outer loop iterates over rows and the inner loop prints columns along the current row before emitting a newline.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                System.out.print('*');
            }
            System.out.println();
        }
    }
}`,
    relatedConcepts: ["Nested Loops", "Grid Printing"],
    xpReward: 20,
  },
  {
    id: "q-m03-nest-02",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Right-Angled Star Triangle",
    description: "Read a positive integer `n` and print a left-aligned right-angled triangle of `*` with `n` rows, where row `i` (`1..n`) has `i` stars.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Print right-angled triangle of height n
    }
}`,
    inputFormat: "Single positive integer n",
    outputFormat: "n lines with 1, 2, ..., n stars",
    constraints: "1 <= n <= 25",
    sampleInput: "4",
    sampleOutput: `*
**
***
****`,
    testCases: [
      { input: "4", expectedOutput: "*\n**\n***\n****", isHidden: false, description: "Height 4 triangle" },
      { input: "1", expectedOutput: "*", isHidden: true, description: "Height 1" },
      { input: "3", expectedOutput: "*\n**\n***", isHidden: true, description: "Height 3" },
    ],
    hints: {
      hint1: "Outer loop `i` goes from `1` to `n`.",
      hint2: "Inner loop `j` runs from `1` to `i` (bound depends on outer loop variable!).",
      hint3: "Print `*` in the inner loop and `println()` after it.",
    },
    detailedExplanation: "Binding the inner loop limit to the outer row index `i` produces a triangular iteration pattern of `n*(n+1)/2` total stars.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print('*');
            }
            System.out.println();
        }
    }
}`,
    relatedConcepts: ["Nested Loops", "Triangular Pattern"],
    xpReward: 20,
  },
  {
    id: "q-m03-nest-03",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Count Total Inner Loop Iterations",
    description: "How many times does `count++` execute, and what does the following code print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int count = 0;
        for (int i = 1; i <= 4; i++) {
            for (int j = i; j <= 4; j++) {
                count++;
            }
        }
        System.out.println(count);
    }
}`,
    expectedTextAnswer: "10",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Count iterations for each value of `i`: `i=1` -> `j=1..4` (4 times).",
      hint2: "`i=2` -> 3 times; `i=3` -> 2 times; `i=4` -> 1 time.",
      hint3: "Total = `4 + 3 + 2 + 1 = 10`.",
    },
    detailedExplanation: "When the inner loop starts at `j = i` up to `n`, the total executions equal `n + (n - 1) + ... + 1 = n*(n + 1)/2`. For `n = 4`, that is `10`.",
    optimizedSolution: "// Output: 10",
    relatedConcepts: ["Iteration Counting", "Nested Loop Complexity"],
    xpReward: 20,
  },
  {
    id: "q-m03-nest-04",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Hollow Square Border Pattern",
    description: "Read an integer `n` (`n >= 1`) and print an `n x n` hollow square of `*` on the border and spaces inside.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Print n x n hollow square
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "n lines forming a hollow square",
    constraints: "1 <= n <= 30",
    sampleInput: "4",
    sampleOutput: `****
*  *
*  *
****`,
    testCases: [
      { input: "4", expectedOutput: "****\n*  *\n*  *\n****", isHidden: false, description: "4x4 hollow square" },
      { input: "1", expectedOutput: "*", isHidden: true, description: "1x1 square" },
      { input: "3", expectedOutput: "***\n* *\n***", isHidden: true, description: "3x3 hollow square" },
    ],
    hints: {
      hint1: "A cell `(r, c)` (`0 <= r, c < n`) is on the border if `r == 0 || r == n - 1 || c == 0 || c == n - 1`.",
      hint2: "Print `'*'` on border cells and `' '` on interior cells.",
      hint3: "Print newline at the end of each row.",
    },
    detailedExplanation: "Checking boundary coordinates `r == 0 || r == n - 1 || c == 0 || c == n - 1` inside the nested loop prints the perimeter cleanly without duplicating special-case row loops.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (r == 0 || r == n - 1 || c == 0 || c == n - 1) {
                    System.out.print('*');
                } else {
                    System.out.print(' ');
                }
            }
            System.out.println();
        }
    }
}`,
    relatedConcepts: ["Boundary Conditions", "Hollow Pattern", "Nested Loops"],
    xpReward: 30,
  },
  {
    id: "q-m03-nest-05",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Count Pairs With Given Target Sum",
    description: "Read `n`, followed by `n` integers, followed by `target`. Using nested loops over index pairs `(i, j)` with `i < j`, count and print how many pairs satisfy `arr[i] + arr[j] == target`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();
        // Count pairs (i < j) whose sum equals target
    }
}`,
    inputFormat: "Integer n, then n integers, then integer target",
    outputFormat: "Count of pairs (i < j) summing to target",
    constraints: "1 <= n <= 1000, -100000 <= arr[i], target <= 100000",
    sampleInput: "5 1 5 7 -1 5 6",
    sampleOutput: "3",
    testCases: [
      { input: "5 1 5 7 -1 5 6", expectedOutput: "3", isHidden: false, description: "(1,5), (1,5), (7,-1) = 3 pairs" },
      { input: "3 2 2 2 4", expectedOutput: "3", isHidden: true, description: "All 3 pairs of 2s" },
      { input: "3 1 2 3 10", expectedOutput: "0", isHidden: true, description: "No valid pairs" },
    ],
    hints: {
      hint1: "Outer loop `for (int i = 0; i < n; i++)`.",
      hint2: "Inner loop starts at `j = i + 1` so each pair is counted once and never pairs an element with itself.",
      hint3: "Increment `count` whenever `arr[i] + arr[j] == target`.",
    },
    detailedExplanation: "Starting the inner loop at `j = i + 1` enumerates all `n*(n-1)/2` unordered index pairs `(i, j)` with `i < j`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (arr[i] + arr[j] == target) {
                    count++;
                }
            }
        }
        System.out.println(count);
    }
}`,
    relatedConcepts: ["Pair Enumeration", "Nested Loops", "Two Sum"],
    xpReward: 30,
  },
  {
    id: "q-m03-nest-06",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Transpose of an R x C Integer Matrix",
    description: "Read dimensions `r` and `c`, followed by `r * c` integers of matrix `A`. Print the transposed `c x r` matrix `A^T` (rows separated by newlines, values within a row separated by single spaces).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                mat[i][j] = sc.nextInt();
            }
        }
        // Print transposed c x r matrix
    }
}`,
    inputFormat: "Integers r and c followed by r*c integers",
    outputFormat: "c rows each with r space-separated integers",
    constraints: "1 <= r, c <= 50",
    sampleInput: "2 3 1 2 3 4 5 6",
    sampleOutput: `1 4
2 5
3 6`,
    testCases: [
      { input: "2 3 1 2 3 4 5 6", expectedOutput: "1 4\n2 5\n3 6", isHidden: false, description: "2x3 to 3x2 transpose" },
      { input: "1 3 7 8 9", expectedOutput: "7\n8\n9", isHidden: true, description: "Row vector to column" },
      { input: "2 2 1 0 0 1", expectedOutput: "1 0\n0 1", isHidden: true, description: "Identity matrix" },
    ],
    hints: {
      hint1: "In the transposed matrix, columns become rows and rows become columns.",
      hint2: "Outer loop iterates `j` from `0` to `c - 1`; inner loop iterates `i` from `0` to `r - 1`.",
      hint3: "Print `mat[i][j]` separated by spaces (avoid trailing space if desired).",
    },
    detailedExplanation: "Swapping the loop order (`j` outer over columns, `i` inner over rows) outputs `mat[i][j]` in transposed order without even allocating a second matrix.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                mat[i][j] = sc.nextInt();
            }
        }
        for (int j = 0; j < c; j++) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < r; i++) {
                if (i > 0) sb.append(' ');
                sb.append(mat[i][j]);
            }
            System.out.println(sb);
        }
    }
}`,
    relatedConcepts: ["2D Arrays", "Matrix Transpose", "Nested Loops"],
    xpReward: 30,
  },
  {
    id: "q-m03-nest-07",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Pascal's Triangle First N Rows",
    description: "Read a positive integer `n` (`1 <= n <= 20`) and print the first `n` rows of Pascal's triangle, with entries in each row separated by a single space.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Print first n rows of Pascal's Triangle
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "n lines of Pascal's triangle",
    constraints: "1 <= n <= 20",
    sampleInput: "5",
    sampleOutput: `1
1 1
1 2 1
1 3 3 1
1 4 6 4 1`,
    testCases: [
      { input: "5", expectedOutput: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1", isHidden: false, description: "5 rows" },
      { input: "1", expectedOutput: "1", isHidden: true, description: "Single row" },
      { input: "3", expectedOutput: "1\n1 1\n1 2 1", isHidden: true, description: "3 rows" },
    ],
    hints: {
      hint1: "Within row `i` (`0`-indexed), the binomial coefficient `C(i, j)` starts at `val = 1` for `j = 0`.",
      hint2: "Each next entry in the same row satisfies `val = val * (i - j) / (j + 1)`!",
      hint3: "Alternatively, maintain `long[][] tri = new long[n][n];` where `tri[i][j] = tri[i-1][j-1] + tri[i-1][j]`.",
    },
    detailedExplanation: "Using the recurrence `val = val * (i - j) / (j + 1)` prints each row in `O(n)` time and `O(1)` extra memory, avoiding overflow using `long`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            long val = 1;
            StringBuilder sb = new StringBuilder();
            for (int j = 0; j <= i; j++) {
                if (j > 0) sb.append(' ');
                sb.append(val);
                val = val * (i - j) / (j + 1);
            }
            System.out.println(sb);
        }
    }
}`,
    relatedConcepts: ["Pascal's Triangle", "Binomial Coefficients", "Nested Loops"],
    xpReward: 40,
  },
  {
    id: "q-m03-nest-08",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Hollow Diamond Star Pattern",
    description: "Read a positive integer `n` (`1 <= n <= 15`) and print a hollow diamond of height `2*n - 1`. Each row has leading spaces up to the left edge and a star at the left and right edges (single `*` on top and bottom rows, no trailing spaces needed).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Print hollow diamond of half-height n
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "2*n - 1 lines forming a hollow diamond",
    constraints: "1 <= n <= 15",
    sampleInput: "3",
    sampleOutput: `  *
 * *
*   *
 * *
  *`,
    testCases: [
      { input: "3", expectedOutput: "  *\n * *\n*   *\n * *\n  *", isHidden: false, description: "n = 3 diamond" },
      { input: "1", expectedOutput: "*", isHidden: true, description: "n = 1 single star" },
      { input: "2", expectedOutput: " *\n* *\n *", isHidden: true, description: "n = 2 diamond" },
    ],
    hints: {
      hint1: "Let distance from middle row be `d = Math.abs(row - (n - 1))` for `row = 0 .. 2*n - 2`.",
      hint2: "Leading spaces = `d`. If `d == n - 1`, print just `*`.",
      hint3: "Otherwise print `*`, then `2 * (n - 1 - d) - 1` inner spaces, then `*`.",
    },
    detailedExplanation: "Using symmetry `d = Math.abs(row - (n - 1))` merges both the upper and lower halves of the diamond into one clean nested loop structure.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int row = 0; row < 2 * n - 1; row++) {
            int d = Math.abs(row - (n - 1));
            StringBuilder sb = new StringBuilder();
            for (int s = 0; s < d; s++) sb.append(' ');
            sb.append('*');
            int inner = 2 * (n - 1 - d) - 1;
            if (inner > 0) {
                for (int s = 0; s < inner; s++) sb.append(' ');
                sb.append('*');
            }
            System.out.println(sb);
        }
    }
}`,
    relatedConcepts: ["Symmetry", "Hollow Diamond", "Nested Loops"],
    xpReward: 40,
  },
  {
    id: "q-m03-nest-09",
    moduleId: "mod-03",
    topicId: "mod03-nested-loops",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "2D Matrix Multiplication (A x B)",
    description: "Read `r1 c1` and `r1 * c1` elements of matrix `A`, then `r2 c2` (`c1 == r2`) and `r2 * c2` elements of matrix `B`. Compute and print the `r1 x c2` matrix product `A * B`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r1 = sc.nextInt(), c1 = sc.nextInt();
        long[][] a = new long[r1][c1];
        for (int i = 0; i < r1; i++)
            for (int j = 0; j < c1; j++) a[i][j] = sc.nextLong();
        int r2 = sc.nextInt(), c2 = sc.nextInt();
        long[][] b = new long[r2][c2];
        for (int i = 0; i < r2; i++)
            for (int j = 0; j < c2; j++) b[i][j] = sc.nextLong();
        // Compute and print r1 x c2 product matrix
    }
}`,
    inputFormat: "r1 c1, then matrix A, then r2 c2, then matrix B",
    outputFormat: "r1 lines each with c2 space-separated integers",
    constraints: "1 <= r1, c1, r2, c2 <= 30, c1 == r2",
    sampleInput: "2 2 1 2 3 4 2 2 5 6 7 8",
    sampleOutput: `19 22
43 50`,
    testCases: [
      { input: "2 2 1 2 3 4 2 2 5 6 7 8", expectedOutput: "19 22\n43 50", isHidden: false, description: "2x2 matrix multiplication" },
      { input: "1 3 2 3 4 3 1 5 6 7", expectedOutput: "56", isHidden: true, description: "Dot product 1x3 * 3x1" },
      { input: "2 3 1 0 2 -1 3 1 3 2 3 1 2 1 1 0", expectedOutput: "5 1\n4 2", isHidden: true, description: "Rectangular 2x3 * 3x2" },
    ],
    hints: {
      hint1: "Matrix multiplication requires triple nested loops: `i` over `0..r1-1`, `j` over `0..c2-1`, `k` over `0..c1-1`.",
      hint2: "Initialize `long sum = 0;` inside the `(i, j)` pair.",
      hint3: "Accumulate `sum += a[i][k] * b[k][j];`.",
    },
    detailedExplanation: "Each output entry `(i, j)` is the dot product of row `i` of `A` and column `j` of `B`, computed via a triple nested `for` loop in `O(r1 * c1 * c2)` time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r1 = sc.nextInt(), c1 = sc.nextInt();
        long[][] a = new long[r1][c1];
        for (int i = 0; i < r1; i++)
            for (int j = 0; j < c1; j++) a[i][j] = sc.nextLong();
        int r2 = sc.nextInt(), c2 = sc.nextInt();
        long[][] b = new long[r2][c2];
        for (int i = 0; i < r2; i++)
            for (int j = 0; j < c2; j++) b[i][j] = sc.nextLong();

        for (int i = 0; i < r1; i++) {
            StringBuilder sb = new StringBuilder();
            for (int j = 0; j < c2; j++) {
                long sum = 0;
                for (int k = 0; k < c1; k++) {
                    sum += a[i][k] * b[k][j];
                }
                if (j > 0) sb.append(' ');
                sb.append(sum);
            }
            System.out.println(sb);
        }
    }
}`,
    relatedConcepts: ["Matrix Multiplication", "Triple Nested Loop"],
    xpReward: 40,
  },

  // --- mod03-jump (add 2E, 4M, 3H = 9) ---
  {
    id: "q-m03-jump-01",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Skip Multiples of 3 Using continue",
    description: "Read a positive integer `n` and print all integers from `1` to `n` that are NOT divisible by `3`, separated by spaces, using `continue` inside a `for` loop.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Loop 1..n and skip multiples of 3 using continue
    }
}`,
    inputFormat: "Single positive integer n",
    outputFormat: "Space-separated integers not divisible by 3",
    constraints: "1 <= n <= 100",
    sampleInput: "7",
    sampleOutput: "1 2 4 5 7",
    testCases: [
      { input: "7", expectedOutput: "1 2 4 5 7", isHidden: false, description: "Skips 3 and 6" },
      { input: "2", expectedOutput: "1 2", isHidden: true, description: "No multiples of 3" },
      { input: "9", expectedOutput: "1 2 4 5 7 8", isHidden: true, description: "Ends on multiple of 3" },
    ],
    hints: {
      hint1: "Check `if (i % 3 == 0) continue;` at the top of the loop body.",
      hint2: "`continue` jumps straight to the `i++` update step.",
      hint3: "Collect or print remaining numbers separated by single spaces.",
    },
    detailedExplanation: "`continue` skips the rest of the current iteration and advances immediately to the loop's update expression (`i++`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            if (i % 3 == 0) continue;
            if (sb.length() > 0) sb.append(' ');
            sb.append(i);
        }
        System.out.println(sb);
    }
}`,
    relatedConcepts: ["continue Statement", "Loop Control"],
    xpReward: 20,
  },
  {
    id: "q-m03-jump-02",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Find First Target Index Using break",
    description: "Read `n`, followed by `n` integers, followed by `target`. Search from index `0` to `n-1`, `break` as soon as `target` is found, and print its first index (or `-1` if absent).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();
        // Find first index of target and break early
    }
}`,
    inputFormat: "n, followed by n integers, followed by target",
    outputFormat: "First 0-based index or -1",
    constraints: "1 <= n <= 1000",
    sampleInput: "6 4 9 2 9 7 9 9",
    sampleOutput: "1",
    testCases: [
      { input: "6 4 9 2 9 7 9 9", expectedOutput: "1", isHidden: false, description: "Breaks on first occurrence at index 1" },
      { input: "4 1 2 3 4 99", expectedOutput: "-1", isHidden: true, description: "Not found" },
      { input: "3 5 5 5 5", expectedOutput: "0", isHidden: true, description: "Found at index 0" },
    ],
    hints: {
      hint1: "Initialize `int foundIdx = -1;`.",
      hint2: "Inside the loop, if `arr[i] == target`, set `foundIdx = i; break;`.",
      hint3: "Without `break`, the loop would overwrite `foundIdx` with later duplicates!",
    },
    detailedExplanation: "`break` exits the loop immediately upon finding the first match, preserving index `1` and avoiding wasted comparisons.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();
        int foundIdx = -1;
        for (int i = 0; i < n; i++) {
            if (arr[i] == target) {
                foundIdx = i;
                break;
            }
        }
        System.out.println(foundIdx);
    }
}`,
    relatedConcepts: ["break Statement", "Early Exit", "Linear Search"],
    xpReward: 20,
  },
  {
    id: "q-m03-jump-03",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "continue Inside a while Loop Trap",
    description: "Trace carefully where the loop variable update occurs! What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int i = 0;
        String res = "";
        while (i < 5) {
            i++;
            if (i == 3) continue;
            res += i;
        }
        System.out.println(res);
    }
}`,
    expectedTextAnswer: "1245",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Because `i++` happens BEFORE `if (i == 3) continue;`, `i` never gets stuck at 3.",
      hint2: "When `i` becomes `3`, `continue` jumps back to `while (i < 5)`, skipping `res += i;`.",
      hint3: "Values appended are `1`, `2`, `4`, `5` -> `1245`.",
    },
    detailedExplanation: "In a `while` loop, `continue` jumps directly to the condition check (unlike `for`, which runs the update clause first). Putting `i++` before `continue` avoids an infinite loop and skips `3`.",
    optimizedSolution: "// Output: 1245",
    relatedConcepts: ["continue in while", "Loop Update Placement"],
    xpReward: 25,
  },
  {
    id: "q-m03-jump-04",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Labeled break Out of Nested Loops",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int sum = 0;
        outer:
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                if (i * j > 3) break outer;
                sum += i * j;
            }
        }
        System.out.println(sum);
    }
}`,
    expectedTextAnswer: "8",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Unlabeled `break` only exits the inner loop, whereas `break outer;` exits the labeled outer `for` loop completely.",
      hint2: "For `i=1`: `j=1` (`+1`), `j=2` (`+2`), `j=3` (`+3`) -> `sum = 6`.",
      hint3: "For `i=2, j=1`: `2*1=2 <= 3` (`+2` -> `sum = 8`), then `j=2` (`2*2=4 > 3`) triggers `break outer;` -> `8`.",
    },
    detailedExplanation: "Tracing step-by-step: for `i=1`, `j=1,2,3` add `1+2+3=6`. For `i=2`, `j=1` adds `2*1=2` (`sum=8`), then `j=2` (`2*2=4 > 3`) triggers `break outer;`, exiting both loops immediately.",
    optimizedSolution: "// Output: 8",
    relatedConcepts: ["Labeled break", "Nested Loops"],
    xpReward: 30,
  },
  {
    id: "q-m03-jump-05",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Search 2D Matrix With Labeled break",
    description: "Read `r`, `c`, an `r x c` matrix, and `target`. Using a labeled `outer:` loop with `break outer;`, locate the first occurrence (row-major order) of `target` and print `row col` (0-based), or `NOT_FOUND` if absent.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] grid = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) grid[i][j] = sc.nextInt();
        int target = sc.nextInt();
        // Search grid using labeled break outer
    }
}`,
    inputFormat: "r c, followed by r*c integers, followed by target",
    outputFormat: "<row> <col> or NOT_FOUND",
    constraints: "1 <= r, c <= 50",
    sampleInput: "2 3 10 20 30 40 20 60 20",
    sampleOutput: "0 1",
    testCases: [
      { input: "2 3 10 20 30 40 20 60 20", expectedOutput: "0 1", isHidden: false, description: "First 20 at (0, 1)" },
      { input: "2 2 1 2 3 4 9", expectedOutput: "NOT_FOUND", isHidden: true, description: "Target absent" },
      { input: "3 2 5 6 7 8 9 10 10", expectedOutput: "2 1", isHidden: true, description: "Bottom-right corner" },
    ],
    hints: {
      hint1: "Place `search:` right above `for (int i = 0; i < r; i++)`.",
      hint2: "When `grid[i][j] == target`, save `foundR = i; foundC = j; break search;`.",
      hint3: "If `foundR == -1`, print `NOT_FOUND`.",
    },
    detailedExplanation: "A labeled `break search;` escapes both the column and row loops simultaneously upon finding the first match.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] grid = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) grid[i][j] = sc.nextInt();
        int target = sc.nextInt();
        int foundR = -1, foundC = -1;
        search:
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                if (grid[i][j] == target) {
                    foundR = i;
                    foundC = j;
                    break search;
                }
            }
        }
        System.out.println(foundR == -1 ? "NOT_FOUND" : (foundR + " " + foundC));
    }
}`,
    relatedConcepts: ["Labeled break", "2D Search"],
    xpReward: 30,
  },
  {
    id: "q-m03-jump-06",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Behavior of return Inside a Loop",
    description: "Suppose a `return;` statement executes inside an inner `for` loop within a helper method `process()`. What happens?",
    options: [
      "Execution immediately exits the entire `process()` method (including all enclosing loops) and returns to its caller",
      "Execution only exits the inner loop and continues the outer loop",
      "Execution skips to the next iteration of the outer loop",
      "Compilation fails because `return` cannot appear inside a loop",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`break` exits a loop or switch; `continue` advances a loop.",
      hint2: "`return` operates at the method level, not the loop level.",
      hint3: "A `return` inside a loop immediately terminates the enclosing method.",
    },
    detailedExplanation: "`return` terminates the entire method immediately, unwinding any nested loops inside that method and returning control (and any return value) to the caller.",
    optimizedSolution: "// Correct Answer: Execution immediately exits the entire process() method (including all enclosing loops) and returns to its caller",
    relatedConcepts: ["return Statement", "Early Return", "Jump Statements"],
    xpReward: 25,
  },
  {
    id: "q-m03-jump-07",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Labeled continue in Nested Loops",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int total = 0;
        outer:
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                if (j == i) continue outer;
                total += j;
            }
            total += 100;
        }
        System.out.println(total);
    }
}`,
    expectedTextAnswer: "4",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`continue outer;` skips both the inner loop AND the `total += 100;` statement, jumping straight to `i++`!",
      hint2: "Because `j` starts at `1` and `i` goes `1..3`, `j == i` is ALWAYS hit in every `i` iteration!",
      hint3: "`i=1`: hits `j=1` immediately (`+0`). `i=2`: `j=1` (`+1`), then `j=2` (`continue outer`). `i=3`: `j=1` (`+1`), `j=2` (`+2`), then `j=3` (`continue outer`). Total = `1 + 1 + 2 = 4`!",
    },
    detailedExplanation: "Because `continue outer;` jumps directly to the outer loop's `i++` step, `total += 100;` is never reached for any `i` in `1..3`, and only `j < i` values (`1` for `i=2`, `1+2` for `i=3`) are added -> `4`.",
    optimizedSolution: "// Output: 4",
    relatedConcepts: ["Labeled continue", "Control Flow Trace"],
    xpReward: 35,
  },
  {
    id: "q-m03-jump-08",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Unreachable Statement After Unconditional break",
    description: "The code fails to compile with `unreachable statement` because of misplaced jump logic, and also mis-handles duplicate negative numbers. Fix it so it reads `n` integers and prints the sum of positive integers BEFORE the first `0` (ignoring negative integers using `continue`, and stopping at `0` using `break`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            if (val == 0) {
                break;
                sum += val;
            }
            if (val < 0) {
                continue;
            }
            sum += val;
        }
        System.out.println(sum);
    }
}`,
    inputFormat: "Integer n followed by n space-separated integers",
    outputFormat: "Sum of positive numbers appearing before the first 0",
    constraints: "1 <= n <= 1000, -100000 <= val <= 100000",
    sampleInput: "6 5 -2 8 0 10 3",
    sampleOutput: "13",
    testCases: [
      { input: "6 5 -2 8 0 10 3", expectedOutput: "13", isHidden: false, description: "Skips -2, stops at 0" },
      { input: "3 -5 -1 -9", expectedOutput: "0", isHidden: true, description: "All negative" },
      { input: "4 10 20 30 40", expectedOutput: "100", isHidden: true, description: "No zero or negatives" },
    ],
    hints: {
      hint1: "In Java, any statement immediately after `break;`, `continue;`, or `return;` in the same block is a compile error (`unreachable statement`).",
      hint2: "Adding `0` to `sum` before breaking is pointless anyway—remove `sum += val;` inside `if (val == 0)`.",
      hint3: "Keep `if (val == 0) break;` and `if (val < 0) continue;`.",
    },
    detailedExplanation: "`javac` enforces reachability rules (JLS §14.22) and rejects statements that can never execute, such as `sum += val;` placed directly after `break;`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            int val = sc.nextInt();
            if (val == 0) {
                break;
            }
            if (val < 0) {
                continue;
            }
            sum += val;
        }
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["Unreachable Code", "break and continue", "JLS §14.22"],
    xpReward: 35,
  },
  {
    id: "q-m03-jump-09",
    moduleId: "mod-03",
    topicId: "mod03-jump",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Print All Prime Numbers in [L, R] Using Labeled continue",
    description: "Read two integers `L` and `R` (`2 <= L <= R <= 10000`). Use a labeled outer `for` loop with `continue outer;` (when a divisor is found) to print all prime numbers in `[L, R]` separated by spaces, or `NONE` if no prime exists in the range.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int L = sc.nextInt();
        int R = sc.nextInt();
        // Use labeled continue outer when a divisor d is found
    }
}`,
    inputFormat: "Two integers L and R",
    outputFormat: "Space-separated primes in [L, R], or NONE",
    constraints: "2 <= L <= R <= 10000",
    sampleInput: "10 20",
    sampleOutput: "11 13 17 19",
    testCases: [
      { input: "10 20", expectedOutput: "11 13 17 19", isHidden: false, description: "Primes between 10 and 20" },
      { input: "24 28", expectedOutput: "NONE", isHidden: true, description: "Prime gap with no primes" },
      { input: "2 5", expectedOutput: "2 3 5", isHidden: true, description: "Starts at smallest prime 2" },
    ],
    hints: {
      hint1: "Label the outer candidate loop `outer: for (int num = L; num <= R; num++)`.",
      hint2: "Inner loop `for (int d = 2; d * d <= num; d++)`: if `num % d == 0`, execute `continue outer;`!",
      hint3: "If the inner loop finishes without jumping, append `num` to the output.",
    },
    detailedExplanation: "`continue outer;` eliminates the need for a boolean `isPrime` flag: any candidate with a divisor jumps straight to the next candidate, and candidates surviving the inner loop are prime.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int L = sc.nextInt();
        int R = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        outer:
        for (int num = L; num <= R; num++) {
            for (int d = 2; d * d <= num; d++) {
                if (num % d == 0) {
                    continue outer;
                }
            }
            if (sb.length() > 0) sb.append(' ');
            sb.append(num);
        }
        System.out.println(sb.length() == 0 ? "NONE" : sb.toString());
    }
}`,
    relatedConcepts: ["Labeled continue", "Primality Testing", "Jump Control"],
    xpReward: 40,
  },

  // =====================================================================
  // MODULE 04: METHODS AND MODULAR PROGRAMMING (54 new questions)
  // =====================================================================

  // --- mod04-defining-calling (add 2E, 4M, 3H = 9) ---
  {
    id: "q-m04-def-01",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Define and Call a Cube Helper Method",
    description: "Define a `static long cube(int n)` method that returns `n * n * n` (as `long`), read `n` in `main`, call `cube(n)`, and print the result.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Define static long cube(int n)

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // TODO: Call cube(n) and print the result
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Single integer n^3",
    constraints: "-10000 <= n <= 10000",
    sampleInput: "4",
    sampleOutput: "64",
    testCases: [
      { input: "4", expectedOutput: "64", isHidden: false, description: "Positive cube" },
      { input: "-3", expectedOutput: "-27", isHidden: true, description: "Negative cube" },
      { input: "10000", expectedOutput: "1000000000000", isHidden: true, description: "Exceeds 32-bit int" },
    ],
    hints: {
      hint1: "Cast `n` to `(long)` before multiplying so `10000 * 10000 * 10000` doesn't overflow `int`.",
      hint2: "`public static long cube(int n) { return (long) n * n * n; }`",
      hint3: "Call `System.out.println(cube(n));` from `main`.",
    },
    detailedExplanation: "Declaring `static` lets `main` invoke `cube(n)` directly without instantiating `Main`, and casting the first factor to `long` ensures 64-bit multiplication.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static long cube(int n) {
        return (long) n * n * n;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(cube(n));
    }
}`,
    relatedConcepts: ["static Methods", "Method Definition", "Method Call"],
    xpReward: 20,
  },
  {
    id: "q-m04-def-02",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Calling a Non-Static Method From main",
    description: "What happens when `public static void main(String[] args)` tries to call a non-static helper `greet()` directly via `greet();` inside the same class `Main`?",
    options: [
      "Compilation error: non-static method greet() cannot be referenced from a static context",
      "It compiles and creates an implicit `Main` instance automatically",
      "It throws `NullPointerException` at runtime",
      "Java treats all methods inside `Main` as static automatically",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`main` is `static`, meaning it runs without any `this` object instance.",
      hint2: "Instance (non-static) methods require an object reference like `new Main().greet()`.",
      hint3: "Calling `greet()` directly from `static main` produces a compile-time error.",
    },
    detailedExplanation: "A `static` method has no `this` reference, so calling an instance method directly without an object triggers `non-static method ... cannot be referenced from a static context`. Either mark the helper `static` or call it on `new Main()`.",
    optimizedSolution: "// Correct Answer: Compilation error: non-static method greet() cannot be referenced from a static context",
    relatedConcepts: ["Static Context", "Instance vs Static Methods"],
    xpReward: 15,
  },
  {
    id: "q-m04-def-03",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Modular Prime Checker Calling Helper From Loop",
    description: "Write a helper method `static boolean isPrime(int x)` and use it in `main` to read `n`, followed by `n` integers, and count how many of those `n` integers are prime.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Define static boolean isPrime(int x)

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Read n integers and count primes using isPrime(...)
    }
}`,
    inputFormat: "Integer n followed by n space-separated integers",
    outputFormat: "Count of prime integers",
    constraints: "1 <= n <= 1000, -100000 <= values <= 100000",
    sampleInput: "5 1 2 4 7 9",
    sampleOutput: "2",
    testCases: [
      { input: "5 1 2 4 7 9", expectedOutput: "2", isHidden: false, description: "2 and 7 are prime; 1 is not" },
      { input: "4 -3 0 1 15", expectedOutput: "0", isHidden: true, description: "Negatives, 0, 1, composite" },
      { input: "3 11 13 17", expectedOutput: "3", isHidden: true, description: "All primes" },
    ],
    hints: {
      hint1: "In `isPrime(int x)`, immediately `if (x < 2) return false;`.",
      hint2: "Loop `for (int d = 2; d * d <= x; d++)` and return `false` if `x % d == 0`.",
      hint3: "In `main`, call `if (isPrime(val)) count++;`.",
    },
    detailedExplanation: "Extracting `isPrime` into its own `boolean`-returning method keeps `main` clean, readable, and avoids nested-loop clutter.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static boolean isPrime(int x) {
        if (x < 2) return false;
        for (int d = 2; d * d <= x; d++) {
            if (x % d == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (isPrime(sc.nextInt())) {
                count++;
            }
        }
        System.out.println(count);
    }
}`,
    relatedConcepts: ["Modular Decomposition", "Boolean Helpers", "isPrime"],
    xpReward: 30,
  },
  {
    id: "q-m04-def-04",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Method Call Stack Execution Order Trace",
    description: "Trace the order of `println` calls across helper methods. What does the following program print?",
    codeSnippet: `public class Main {
    static void stepB() {
        System.out.print("B1 ");
        System.out.print("B2 ");
    }

    static void stepA() {
        System.out.print("A1 ");
        stepB();
        System.out.print("A2 ");
    }

    public static void main(String[] args) {
        System.out.print("M1 ");
        stepA();
        System.out.println("M2");
    }
}`,
    expectedTextAnswer: "M1 A1 B1 B2 A2 M2",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "When `main` calls `stepA()`, `main` pauses until `stepA()` returns.",
      hint2: "Inside `stepA()`, `stepB()` runs to completion before `A2` prints.",
      hint3: "Order: `M1 `, `A1 `, `B1 `, `B2 `, `A2 `, `M2`.",
    },
    detailedExplanation: "The JVM Call Stack executes methods LIFO (Last-In, First-Out): `main` pushes `stepA`, which pushes `stepB`; `stepB` finishes first (`B1 B2`), resumes `stepA` (`A2`), and resumes `main` (`M2`).",
    optimizedSolution: "// Output: M1 A1 B1 B2 A2 M2",
    relatedConcepts: ["Call Stack", "Method Execution Flow"],
    xpReward: 25,
  },
  {
    id: "q-m04-def-05",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Instance Method Call From Static Context",
    description: "The starter code defines a non-static `formatBadge(String user, int level)` method and fails to compile when called from `main`. Fix it so it reads `user` and `level` and prints `[L<level>] <user>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    String formatBadge(String user, int level) {
        return "[L" + level + "] " + user;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String user = sc.next();
        int level = sc.nextInt();
        System.out.println(formatBadge(user, level));
    }
}`,
    inputFormat: "String user followed by integer level",
    outputFormat: "[L<level>] <user>",
    constraints: "1 <= level <= 99",
    sampleInput: "Kira 12",
    sampleOutput: "[L12] Kira",
    testCases: [
      { input: "Kira 12", expectedOutput: "[L12] Kira", isHidden: false, description: "Formatted badge" },
      { input: "Alex 1", expectedOutput: "[L1] Alex", isHidden: true, description: "Level 1" },
      { input: "Dev99 99", expectedOutput: "[L99] Dev99", isHidden: true, description: "Level 99" },
    ],
    hints: {
      hint1: "`formatBadge` does not access any instance fields of `Main`.",
      hint2: "Add `static` to `formatBadge` (or invoke it on `new Main()`).",
      hint3: "`static String formatBadge(String user, int level)`",
    },
    detailedExplanation: "Stateless utility methods should be declared `static` so `main` and other static methods can invoke them without allocating an object.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static String formatBadge(String user, int level) {
        return "[L" + level + "] " + user;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String user = sc.next();
        int level = sc.nextInt();
        System.out.println(formatBadge(user, level));
    }
}`,
    relatedConcepts: ["static Modifier", "Utility Methods"],
    xpReward: 25,
  },
  {
    id: "q-m04-def-06",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Composing Two Helper Methods for LCM via GCD",
    description: "Define two helper methods `static long gcd(long a, long b)` and `static long lcm(long a, long b)` where `lcm` calls `gcd` using `(a / gcd(a, b)) * b` (divide before multiplying to prevent overflow!). Read positive integers `a` and `b` and print `gcd lcm`.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Define static long gcd(long a, long b)
    // TODO: Define static long lcm(long a, long b) calling gcd

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        System.out.println(gcd(a, b) + " " + lcm(a, b));
    }
}`,
    inputFormat: "Two positive integers a and b",
    outputFormat: "<gcd> <lcm>",
    constraints: "1 <= a, b <= 10^9",
    sampleInput: "12 18",
    sampleOutput: "6 36",
    testCases: [
      { input: "12 18", expectedOutput: "6 36", isHidden: false, description: "Standard GCD and LCM" },
      { input: "1000000000 999999999", expectedOutput: "1 999999999000000000", isHidden: true, description: "Large coprime integers" },
      { input: "15 15", expectedOutput: "15 15", isHidden: true, description: "Equal inputs" },
    ],
    hints: {
      hint1: "Implement `gcd` iteratively with `while (b != 0)`.",
      hint2: "In `lcm`, computing `(a * b) / gcd(a, b)` can overflow `long` when `a, b ~ 10^9`? Wait: `10^18` fits in `long`, and `(a / gcd(a, b)) * b` is even safer for values up to `3 * 10^9`!",
      hint3: "Return `(a / gcd(a, b)) * b;`.",
    },
    detailedExplanation: "Composing small, focused methods (`lcm` calling `gcd`) encourages reuse and keeps overflow safety (`a / gcd * b`) encapsulated in one place.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static long gcd(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    static long lcm(long a, long b) {
        return (a / gcd(a, b)) * b;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong();
        long b = sc.nextLong();
        System.out.println(gcd(a, b) + " " + lcm(a, b));
    }
}`,
    relatedConcepts: ["Method Composition", "GCD and LCM", "Overflow Safety"],
    xpReward: 30,
  },
  {
    id: "q-m04-def-07",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Modular Armstrong Number Range Finder",
    description: "An Armstrong (narcissistic) number of `d` digits equals the sum of its digits each raised to the `d`-th power (e.g., `153 = 1^3 + 5^3 + 3^3`). Write modular helpers `countDigits(int n)`, `intPow(int base, int exp)`, and `isArmstrong(int n)`. Read `L` and `R` and print all Armstrong numbers in `[L, R]` space-separated (or `NONE`).",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Write countDigits, intPow, and isArmstrong helpers

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int L = sc.nextInt();
        int R = sc.nextInt();
        // Print all Armstrong numbers in [L, R] or NONE
    }
}`,
    inputFormat: "Two integers L and R",
    outputFormat: "Space-separated Armstrong numbers in [L, R] or NONE",
    constraints: "0 <= L <= R <= 100000",
    sampleInput: "100 500",
    sampleOutput: "153 370 371 407",
    testCases: [
      { input: "100 500", expectedOutput: "153 370 371 407", isHidden: false, description: "3-digit Armstrong numbers" },
      { input: "0 10", expectedOutput: "0 1 2 3 4 5 6 7 8 9", isHidden: true, description: "Single-digit numbers" },
      { input: "500 1000", expectedOutput: "NONE", isHidden: true, description: "Empty range" },
    ],
    hints: {
      hint1: "`countDigits(0)` should return `1`.",
      hint2: "`intPow(base, exp)` avoids `Math.pow` floating-point rounding by multiplying `exp` times in `long`/`int`.",
      hint3: "`isArmstrong(n)` sums `intPow(digit, d)` over all digits and compares with `n`.",
    },
    detailedExplanation: "Breaking the problem into `countDigits`, `intPow`, and `isArmstrong` demonstrates clean single-responsibility method decomposition.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int countDigits(int n) {
        if (n == 0) return 1;
        int c = 0;
        while (n > 0) {
            c++;
            n /= 10;
        }
        return c;
    }

    static int intPow(int base, int exp) {
        int res = 1;
        for (int i = 0; i < exp; i++) {
            res *= base;
        }
        return res;
    }

    static boolean isArmstrong(int n) {
        int d = countDigits(n);
        int temp = n;
        int sum = 0;
        do {
            sum += intPow(temp % 10, d);
            temp /= 10;
        } while (temp > 0);
        return sum == n;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int L = sc.nextInt();
        int R = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int i = L; i <= R; i++) {
            if (isArmstrong(i)) {
                if (sb.length() > 0) sb.append(' ');
                sb.append(i);
            }
        }
        System.out.println(sb.length() == 0 ? "NONE" : sb.toString());
    }
}`,
    relatedConcepts: ["Single Responsibility", "Helper Decomposition", "Armstrong Numbers"],
    xpReward: 40,
  },
  {
    id: "q-m04-def-08",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Modular Password Strength Validator",
    description: "Write small predicate methods `hasMinLength(String s)`, `hasUpper(String s)`, `hasLower(String s)`, and `hasDigit(String s)`. A password is `STRONG` iff length >= 8 and it contains at least one uppercase letter, one lowercase letter, and one digit; otherwise `WEAK`. Read one password token and print `STRONG` or `WEAK`.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Write hasMinLength, hasUpper, hasLower, hasDigit, and isStrong

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String pwd = sc.next();
        // Print STRONG or WEAK
    }
}`,
    inputFormat: "Single non-whitespace password string",
    outputFormat: "STRONG or WEAK",
    constraints: "1 <= pwd.length() <= 50",
    sampleInput: "Java2025!",
    sampleOutput: "STRONG",
    testCases: [
      { input: "Java2025!", expectedOutput: "STRONG", isHidden: false, description: "Meets all 4 rules" },
      { input: "java2025", expectedOutput: "WEAK", isHidden: true, description: "Missing uppercase" },
      { input: "Ab1", expectedOutput: "WEAK", isHidden: true, description: "Too short" },
    ],
    hints: {
      hint1: "Use `Character.isUpperCase(c)`, `Character.isLowerCase(c)`, and `Character.isDigit(c)`.",
      hint2: "Each predicate returns `true` immediately when a matching character is found.",
      hint3: "`isStrong(s)` simply combines all four predicates with `&&`.",
    },
    detailedExplanation: "Small boolean predicates make validation rules declarative, easy to test independently, and trivial to extend.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static boolean hasMinLength(String s) {
        return s.length() >= 8;
    }

    static boolean hasUpper(String s) {
        for (int i = 0; i < s.length(); i++) {
            if (Character.isUpperCase(s.charAt(i))) return true;
        }
        return false;
    }

    static boolean hasLower(String s) {
        for (int i = 0; i < s.length(); i++) {
            if (Character.isLowerCase(s.charAt(i))) return true;
        }
        return false;
    }

    static boolean hasDigit(String s) {
        for (int i = 0; i < s.length(); i++) {
            if (Character.isDigit(s.charAt(i))) return true;
        }
        return false;
    }

    static boolean isStrong(String s) {
        return hasMinLength(s) && hasUpper(s) && hasLower(s) && hasDigit(s);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String pwd = sc.next();
        System.out.println(isStrong(pwd) ? "STRONG" : "WEAK");
    }
}`,
    relatedConcepts: ["Predicate Methods", "Validation", "Clean Code"],
    xpReward: 40,
  },
  {
    id: "q-m04-def-09",
    moduleId: "mod-04",
    topicId: "mod04-defining-calling",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Static Method Hiding vs Polymorphic Instance Dispatch",
    description: "Static methods belong to the class, not an instance, and are resolved using the declared reference type at compile time! What does the following code print?",
    codeSnippet: `class Base {
    static String kind() { return "BaseStatic"; }
    String name() { return "BaseInst"; }
}

class Child extends Base {
    static String kind() { return "ChildStatic"; }
    @Override
    String name() { return "ChildInst"; }
}

public class Main {
    public static void main(String[] args) {
        Base ref = new Child();
        System.out.println(ref.kind() + " " + ref.name());
    }
}`,
    expectedTextAnswer: "BaseStatic ChildInst",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Static methods are NOT overridden—they are hidden. Calling `ref.kind()` uses `ref`'s compile-time type (`Base`).",
      hint2: "Non-static instance methods ARE overridden and dispatched at runtime using the actual object (`Child`).",
      hint3: "Output is `BaseStatic ChildInst`.",
    },
    detailedExplanation: "Calling a `static` method on a reference variable binds statically to the declared reference type (`Base.kind()`), whereas instance methods bind dynamically to the runtime object (`Child.name()`).",
    optimizedSolution: "// Output: BaseStatic ChildInst",
    relatedConcepts: ["Method Hiding", "Static Binding", "Dynamic Dispatch"],
    xpReward: 40,
  },

  // --- mod04-parameters-return (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m04-par-01",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Rectangle Area and Perimeter Helper Methods",
    description: "Define two methods `static int area(int w, int h)` and `static int perimeter(int w, int h)`. Read `w` and `h` in `main` and print `<area> <perimeter>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Define area(int w, int h) and perimeter(int w, int h)

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int w = sc.nextInt();
        int h = sc.nextInt();
        System.out.println(area(w, h) + " " + perimeter(w, h));
    }
}`,
    inputFormat: "Two positive integers w and h",
    outputFormat: "<area> <perimeter>",
    constraints: "1 <= w, h <= 10000",
    sampleInput: "5 8",
    sampleOutput: "40 26",
    testCases: [
      { input: "5 8", expectedOutput: "40 26", isHidden: false, description: "5x8 rectangle" },
      { input: "1 1", expectedOutput: "1 4", isHidden: true, description: "Unit square" },
      { input: "12 3", expectedOutput: "36 30", isHidden: true, description: "12x3 rectangle" },
    ],
    hints: {
      hint1: "`area` returns `w * h`.",
      hint2: "`perimeter` returns `2 * (w + h)`.",
      hint3: "Both methods take `(int w, int h)` and have return type `int`.",
    },
    detailedExplanation: "Methods accept formal parameters `(int w, int h)` and return computed values via `return`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int area(int w, int h) {
        return w * h;
    }

    static int perimeter(int w, int h) {
        return 2 * (w + h);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int w = sc.nextInt();
        int h = sc.nextInt();
        System.out.println(area(w, h) + " " + perimeter(w, h));
    }
}`,
    relatedConcepts: ["Parameters", "Return Values"],
    xpReward: 20,
  },
  {
    id: "q-m04-par-02",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Using return Inside a void Method",
    description: "Can a `void` method in Java contain a `return` statement?",
    options: [
      "Yes, `return;` (with no expression) is allowed to exit the method early",
      "No, `return` is strictly forbidden inside `void` methods",
      "Yes, `return 0;` is required at the end of every `void` method",
      "Only if the `void` method has zero parameters",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A `void` method cannot return a value (`return 5;` fails to compile).",
      hint2: "However, bare `return;` acts as an early exit guard.",
      hint3: "Bare `return;` is valid and common in `void` methods.",
    },
    detailedExplanation: "In a `void` method, `return;` (without an expression) immediately exits the method and returns control to the caller—useful for early guard clauses.",
    optimizedSolution: "// Correct Answer: Yes, return; (with no expression) is allowed to exit the method early",
    relatedConcepts: ["void Return", "Guard Clause"],
    xpReward: 15,
  },
  {
    id: "q-m04-par-03",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Clamp Value Within [min, max] Method",
    description: "Complete `static int clamp(int val, int min, int max)` to return `min` if `val < min`, `max` if `val > max`, and `val` otherwise.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static int clamp(int val, int min, int max) {
        // TODO: Return clamped value using early returns
        return val;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int val = sc.nextInt();
        int min = sc.nextInt();
        int max = sc.nextInt();
        System.out.println(clamp(val, min, max));
    }
}`,
    inputFormat: "Three integers: val, min, max",
    outputFormat: "Clamped integer in [min, max]",
    constraints: "-100000 <= min <= max <= 100000, -100000 <= val <= 100000",
    sampleInput: "120 0 100",
    sampleOutput: "100",
    testCases: [
      { input: "120 0 100", expectedOutput: "100", isHidden: false, description: "Above max" },
      { input: "-5 0 100", expectedOutput: "0", isHidden: true, description: "Below min" },
      { input: "45 0 100", expectedOutput: "45", isHidden: true, description: "Within bounds" },
    ],
    hints: {
      hint1: "Check `if (val < min) return min;`.",
      hint2: "Check `if (val > max) return max;`.",
      hint3: "Otherwise `return val;`.",
    },
    detailedExplanation: "Early returns keep `clamp` flat and immediately document each boundary condition.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static int clamp(int val, int min, int max) {
        if (val < min) return min;
        if (val > max) return max;
        return val;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int val = sc.nextInt();
        int min = sc.nextInt();
        int max = sc.nextInt();
        System.out.println(clamp(val, min, max));
    }
}`,
    relatedConcepts: ["Early Return", "Multiple Parameters"],
    xpReward: 20,
  },
  {
    id: "q-m04-par-04",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Parameter Argument Evaluation Order in Java",
    description: "Unlike C/C++ (where argument evaluation order is unspecified), Java strictly evaluates method arguments left to right! What does the following program print?",
    codeSnippet: `public class Main {
    static int f(int x) {
        System.out.print(x + " ");
        return x * 2;
    }

    static int combine(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int res = combine(f(3), f(5));
        System.out.println(res);
    }
}`,
    expectedTextAnswer: "3 5 16",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "First `f(3)` runs: prints `3 ` and returns `6`.",
      hint2: "Second `f(5)` runs: prints `5 ` and returns `10`.",
      hint3: "`combine(6, 10)` returns `16` -> `3 5 16`.",
    },
    detailedExplanation: "Per JLS §15.12.4.2, Java guarantees argument expressions are evaluated strictly left-to-right before invoking the target method: `f(3)` prints `3 `, `f(5)` prints `5 `, and `combine(6, 10)` yields `16`.",
    optimizedSolution: "// Output: 3 5 16",
    relatedConcepts: ["Argument Evaluation Order", "JLS §15.12"],
    xpReward: 25,
  },
  {
    id: "q-m04-par-05",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Returning Multiple Values via Array From a Method",
    description: "Java methods return a single value, so multiple outputs are often returned in an array (or object/record). Write `static int[] minMax(int[] nums)` returning `{min, max}`, read `n` and `n` integers, and print `<min> <max>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Return int[] {min, max} from nums
    static int[] minMax(int[] nums) {
        return new int[]{0, 0};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int[] res = minMax(nums);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    inputFormat: "Integer n followed by n space-separated integers",
    outputFormat: "<min> <max>",
    constraints: "1 <= n <= 1000, -1000000 <= nums[i] <= 1000000",
    sampleInput: "5 8 -3 14 0 5",
    sampleOutput: "-3 14",
    testCases: [
      { input: "5 8 -3 14 0 5", expectedOutput: "-3 14", isHidden: false, description: "Mixed array" },
      { input: "1 -42", expectedOutput: "-42 -42", isHidden: true, description: "Single element" },
      { input: "4 -10 -20 -5 -99", expectedOutput: "-99 -5", isHidden: true, description: "All negative" },
    ],
    hints: {
      hint1: "Seed both `min = nums[0]` and `max = nums[0]`.",
      hint2: "Scan `nums` updating `min` and `max`.",
      hint3: "`return new int[]{min, max};`",
    },
    detailedExplanation: "Returning a 2-element `int[]` (or a Java `record MinMax(int min, int max)`) cleanly packages multiple computed results from one method call.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int[] minMax(int[] nums) {
        int min = nums[0], max = nums[0];
        for (int x : nums) {
            if (x < min) min = x;
            if (x > max) max = x;
        }
        return new int[]{min, max};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int[] res = minMax(nums);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    relatedConcepts: ["Returning Arrays", "Multiple Return Values"],
    xpReward: 30,
  },
  {
    id: "q-m04-par-06",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Return Type Mismatch and Incompatible Conversion",
    description: "The starter code declares `static int average(int a, int b)` but returns a `double` expression `(a + b) / 2.0`, causing a compile error! Fix `average` to return `double`, read `a` and `b`, and print the average formatted to 2 decimal places.",
    starterCode: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    static int average(int a, int b) {
        return (a + b) / 2.0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.printf(Locale.US, "%.2f%n", average(a, b));
    }
}`,
    inputFormat: "Two integers a and b",
    outputFormat: "Average rounded to 2 decimal places",
    constraints: "-100000 <= a, b <= 100000",
    sampleInput: "5 8",
    sampleOutput: "6.50",
    testCases: [
      { input: "5 8", expectedOutput: "6.50", isHidden: false, description: "Half integer" },
      { input: "-3 4", expectedOutput: "0.50", isHidden: true, description: "Mixed signs" },
      { input: "10 10", expectedOutput: "10.00", isHidden: true, description: "Whole integer" },
    ],
    hints: {
      hint1: "`(a + b) / 2.0` has type `double`.",
      hint2: "You cannot return a `double` from a method whose return type is `int`.",
      hint3: "Change the method signature to `static double average(int a, int b)` (and use `long` sum `(a + (long) b) / 2.0` if needed).",
    },
    detailedExplanation: "Java enforces strict return-type compatibility at compile time: changing the signature return type from `int` to `double` preserves fractional precision and satisfies `javac`.",
    optimizedSolution: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    static double average(int a, int b) {
        return ((long) a + b) / 2.0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.printf(Locale.US, "%.2f%n", average(a, b));
    }
}`,
    relatedConcepts: ["Return Type Compatibility", "Compile Errors"],
    xpReward: 25,
  },
  {
    id: "q-m04-par-07",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Returning a Custom Result Object (or Record) From Method",
    description: "Using a Java `record Stats(int count, long sum, double avg) {}` (or static class), implement `static Stats computeStats(int[] arr)` to compute the element count, sum, and average of `n` integers. Print `<count> <sum> <avg formatted to 2 decimals>`.",
    starterCode: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    record Stats(int count, long sum, double avg) {}

    static Stats computeStats(int[] arr) {
        // TODO: Compute count, sum, and average, then return new Stats(...)
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        Stats st = computeStats(arr);
        System.out.printf(Locale.US, "%d %d %.2f%n", st.count(), st.sum(), st.avg());
    }
}`,
    inputFormat: "Integer n followed by n integers",
    outputFormat: "<count> <sum> <avg_2dp>",
    constraints: "1 <= n <= 1000, -100000 <= arr[i] <= 100000",
    sampleInput: "4 10 20 30 41",
    sampleOutput: "4 101 25.25",
    testCases: [
      { input: "4 10 20 30 41", expectedOutput: "4 101 25.25", isHidden: false, description: "4 elements" },
      { input: "1 7", expectedOutput: "1 7 7.00", isHidden: true, description: "Single element" },
      { input: "3 -5 0 5", expectedOutput: "3 0 0.00", isHidden: true, description: "Zero sum" },
    ],
    hints: {
      hint1: "Accumulate `long sum = 0;` across `arr`.",
      hint2: "Compute `double avg = (double) sum / arr.length;`.",
      hint3: "`return new Stats(arr.length, sum, avg);`",
    },
    detailedExplanation: "Java `record` types provide concise immutable value carriers when a method needs to return heterogeneous named fields (`int`, `long`, `double`).",
    optimizedSolution: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    record Stats(int count, long sum, double avg) {}

    static Stats computeStats(int[] arr) {
        long sum = 0;
        for (int x : arr) sum += x;
        double avg = (double) sum / arr.length;
        return new Stats(arr.length, sum, avg);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        Stats st = computeStats(arr);
        System.out.printf(Locale.US, "%d %d %.2f%n", st.count(), st.sum(), st.avg());
    }
}`,
    relatedConcepts: ["Records", "Custom Return Types", "Immutable DTO"],
    xpReward: 35,
  },
  {
    id: "q-m04-par-08",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Covariant Return Types and Explicit vs Implicit Widening",
    description: "Which statement about Java method parameter passing and return values is TRUE?",
    options: [
      "A method returning `double` may `return` an `int` expression via implicit widening, and a call expecting `double` parameter can accept an `int` argument",
      "A method returning `int` can implicitly return a `double` expression without a cast",
      "Method return types participate in method overloading resolution alongside parameter lists",
      "A `final` parameter inside a method prevents the caller from modifying their own local variable after the call",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Return type alone CANNOT overload a method.",
      hint2: "Method invocation conversion and return assignment conversion both allow implicit widening (`int -> double`) but never implicit narrowing.",
      hint3: "`final` on a parameter only prevents reassigning that parameter inside the callee.",
    },
    detailedExplanation: "Java applies standard assignment/method-invocation conversions: widening conversions (`int` to `double`) happen implicitly for both arguments and `return` statements, while narrowing requires an explicit cast.",
    optimizedSolution: "// Correct Answer: A method returning double may return an int expression via implicit widening, and a call expecting double parameter can accept an int argument",
    relatedConcepts: ["Method Invocation Conversion", "Return Conversion"],
    xpReward: 35,
  },
  {
    id: "q-m04-par-09",
    moduleId: "mod-04",
    topicId: "mod04-parameters-return",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Null-Safe Parser Returning Default Value",
    description: "Write `static int parseOrDefault(String raw, int fallback)` that trims `raw` and parses it as an integer, returning `fallback` if `raw == null` or if `Integer.parseInt` throws `NumberFormatException`. Read line 1 (`raw`, treat `NULL` as Java `null`) and line 2 (`fallback`), then print `parseOrDefault(raw, fallback)`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int parseOrDefault(String raw, int fallback) {
        // TODO: Guard null and NumberFormatException
        return fallback;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        String raw = line.equals("NULL") ? null : line;
        int fallback = Integer.parseInt(sc.nextLine().trim());
        System.out.println(parseOrDefault(raw, fallback));
    }
}`,
    inputFormat: "Line 1: candidate integer string (or NULL)\nLine 2: integer fallback",
    outputFormat: "Parsed integer or fallback",
    constraints: "-100000 <= fallback <= 100000",
    sampleInput: `  42 
-1`,
    sampleOutput: "42",
    testCases: [
      { input: "  42 \n-1", expectedOutput: "42", isHidden: false, description: "Whitespace-padded valid integer" },
      { input: "abc\n99", expectedOutput: "99", isHidden: true, description: "Non-numeric input uses fallback" },
      { input: "NULL\n-5", expectedOutput: "-5", isHidden: true, description: "Null input uses fallback" },
    ],
    hints: {
      hint1: "Check `if (raw == null) return fallback;` before calling `raw.trim()`.",
      hint2: "Wrap `return Integer.parseInt(raw.trim());` in a `try { ... } catch (NumberFormatException e)` block.",
      hint3: "Return `fallback` inside the `catch` block.",
    },
    detailedExplanation: "Defensive parameter validation (`raw == null`) paired with exception handling lets `parseOrDefault` guarantee a safe integer return value for untrusted text input.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int parseOrDefault(String raw, int fallback) {
        if (raw == null) return fallback;
        try {
            return Integer.parseInt(raw.trim());
        } catch (NumberFormatException e) {
            return fallback;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        String raw = line.equals("NULL") ? null : line;
        int fallback = Integer.parseInt(sc.nextLine().trim());
        System.out.println(parseOrDefault(raw, fallback));
    }
}`,
    relatedConcepts: ["Defensive Programming", "Null Guard", "Return Paths"],
    xpReward: 40,
  },

  // --- mod04-pass-by-value (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m04-pbv-01",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Parameter Passing Mechanism in Java",
    description: "Which statement accurately describes how Java passes arguments (both primitives and object references) to methods?",
    options: [
      "Java is strictly pass-by-value for all types (primitives copy the value; objects copy the reference value)",
      "Java passes primitives by value and objects by reference",
      "Java passes all variables by reference unless marked `final`",
      "Java passes arrays by reference so reassigning `arr = new int[5]` inside a method replaces the caller's array variable",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "In true pass-by-reference, reassigning a parameter `p = ...` modifies the caller's variable.",
      hint2: "In Java, reassigning `obj = new Foo()` inside a method NEVER changes the caller's variable.",
      hint3: "Java copies the reference value (an address/pointer value)—that is strictly pass-by-value.",
    },
    detailedExplanation: "Java is 100% pass-by-value. For primitives, the primitive bit pattern is copied; for objects and arrays, a copy of the reference is passed, so mutating fields/elements affects the shared heap object, but reassigning the parameter does not affect the caller.",
    optimizedSolution: "// Correct Answer: Java is strictly pass-by-value for all types (primitives copy the value; objects copy the reference value)",
    relatedConcepts: ["Pass-by-Value", "Object References"],
    xpReward: 15,
  },
  {
    id: "q-m04-pbv-02",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Mutating Primitive Parameter Does Not Affect Caller",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    static void triple(int n) {
        n = n * 3;
    }

    public static void main(String[] args) {
        int val = 7;
        triple(val);
        System.out.println(val);
    }
}`,
    expectedTextAnswer: "7",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`triple` receives a copy of `val` in its own stack frame parameter `n`.",
      hint2: "Updating `n = n * 3` only changes `triple`'s local copy, and `triple` returns `void`.",
      hint3: "`val` in `main` stays `7`.",
    },
    detailedExplanation: "Because Java passes primitives by value, `triple` modifies its own local parameter `n` (`21`), leaving `main`'s `val` unchanged at `7`.",
    optimizedSolution: "// Output: 7",
    relatedConcepts: ["Primitive Pass-by-Value", "Stack Frames"],
    xpReward: 15,
  },
  {
    id: "q-m04-pbv-03",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Mutate Array Elements Inside a Helper Method",
    description: "Complete `static void scaleAll(int[] arr, int factor)` so it multiplies every element of `arr` in-place by `factor`. Read `n`, `n` integers, and `factor`, call `scaleAll`, and print the updated array space-separated.",
    starterCode: `import java.util.Scanner;

public class Main {
    static void scaleAll(int[] arr, int factor) {
        // TODO: Multiply each arr[i] in-place by factor
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int factor = sc.nextInt();
        scaleAll(arr, factor);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        System.out.println(sb);
    }
}`,
    inputFormat: "Integer n, followed by n integers, followed by factor",
    outputFormat: "Space-separated scaled array",
    constraints: "1 <= n <= 100, -1000 <= arr[i], factor <= 1000",
    sampleInput: "4 1 -2 3 4 5",
    sampleOutput: "5 -10 15 20",
    testCases: [
      { input: "4 1 -2 3 4 5", expectedOutput: "5 -10 15 20", isHidden: false, description: "Scale by 5" },
      { input: "3 10 20 30 0", expectedOutput: "0 0 0", isHidden: true, description: "Scale by 0" },
      { input: "2 -4 7 -2", expectedOutput: "8 -14", isHidden: true, description: "Negative factor" },
    ],
    hints: {
      hint1: "`arr` holds a copy of the reference pointing to the caller's array object on the heap.",
      hint2: "Loop `for (int i = 0; i < arr.length; i++)`.",
      hint3: "Update `arr[i] *= factor;`.",
    },
    detailedExplanation: "Because the copied reference points to the exact same heap array object, mutating `arr[i]` inside `scaleAll` is visible to `main`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static void scaleAll(int[] arr, int factor) {
        for (int i = 0; i < arr.length; i++) {
            arr[i] *= factor;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int factor = sc.nextInt();
        scaleAll(arr, factor);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        System.out.println(sb);
    }
}`,
    relatedConcepts: ["Array Mutation", "Reference Copy"],
    xpReward: 20,
  },
  {
    id: "q-m04-pbv-04",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Reassigning Object Reference vs Mutating Field",
    description: "What does the following Java program print?",
    codeSnippet: `class Box {
    int value;
    Box(int v) { this.value = v; }
}

public class Main {
    static void modify(Box b) {
        b.value += 10;
        b = new Box(999);
        b.value += 1;
    }

    public static void main(String[] args) {
        Box myBox = new Box(5);
        modify(myBox);
        System.out.println(myBox.value);
    }
}`,
    expectedTextAnswer: "15",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Initially `b` and `myBox` point to the same `Box(5)` heap object.",
      hint2: "`b.value += 10` mutates that shared heap object to `15`.",
      hint3: "Then `b = new Box(999);` points ONLY local parameter `b` to a new object—`myBox` still points to the `15` object!",
    },
    detailedExplanation: "Mutating `b.value` alters the shared `Box` object (`5 -> 15`), whereas reassigning `b = new Box(999)` only overwrites the local parameter copy `b`, leaving `main`'s `myBox` pointing to the original object (`15`).",
    optimizedSolution: "// Output: 15",
    relatedConcepts: ["Object Mutation vs Reassignment", "Pass-by-Value"],
    xpReward: 25,
  },
  {
    id: "q-m04-pbv-05",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Immutable String Parameter Trap vs StringBuilder",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    static void appendWorld(String s, StringBuilder sb) {
        s = s.concat("World");
        sb.append("World");
    }

    public static void main(String[] args) {
        String s = "Hello";
        StringBuilder sb = new StringBuilder("Hello");
        appendWorld(s, sb);
        System.out.println(s + " " + sb.toString());
    }
}`,
    expectedTextAnswer: "Hello HelloWorld",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`String` is immutable: `s.concat(\"World\")` creates a new `String`, and `s = ...` only reassigns the local parameter `s`.",
      hint2: "`StringBuilder` is mutable: `sb.append(\"World\")` modifies the shared `StringBuilder` buffer in place.",
      hint3: "Output is `Hello HelloWorld`.",
    },
    detailedExplanation: "`String` cannot be mutated in place, so `s` in `main` remains `\"Hello\"`. `StringBuilder` mutates its internal buffer via `.append(...)`, so `main` observes `\"HelloWorld\"`.",
    optimizedSolution: "// Output: Hello HelloWorld",
    relatedConcepts: ["Immutable String", "Mutable StringBuilder", "Pass-by-Value"],
    xpReward: 30,
  },
  {
    id: "q-m04-pbv-06",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Broken Array Element Swap Helper",
    description: "The starter code tries to swap `arr[i]` and `arr[j]` by calling `swapValues(arr[i], arr[j])`, which fails because `int` arguments are passed by value! Fix the helper to take `(int[] arr, int i, int j)` and swap the elements in-place. Read `n`, `n` integers, `i`, and `j`, perform the swap, and print the array.",
    starterCode: `import java.util.Scanner;

public class Main {
    static void swap(int x, int y) {
        int tmp = x;
        x = y;
        y = tmp;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int k = 0; k < n; k++) arr[k] = sc.nextInt();
        int i = sc.nextInt();
        int j = sc.nextInt();
        swap(arr[i], arr[j]);
        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) sb.append(' ');
            sb.append(arr[k]);
        }
        System.out.println(sb);
    }
}`,
    inputFormat: "n, followed by n integers, followed by indices i and j",
    outputFormat: "Space-separated array after swapping indices i and j",
    constraints: "2 <= n <= 100, 0 <= i, j < n",
    sampleInput: "4 10 20 30 40 0 3",
    sampleOutput: "40 20 30 10",
    testCases: [
      { input: "4 10 20 30 40 0 3", expectedOutput: "40 20 30 10", isHidden: false, description: "Swap first and last" },
      { input: "3 5 6 7 1 1", expectedOutput: "5 6 7", isHidden: true, description: "Swap same index" },
      { input: "2 99 11 0 1", expectedOutput: "11 99", isHidden: true, description: "Two-element swap" },
    ],
    hints: {
      hint1: "Passing `arr[i]` passes a copy of the `int` value stored at index `i`, not a pointer to the slot.",
      hint2: "Pass the array reference and indices: `static void swap(int[] arr, int i, int j)`.",
      hint3: "Inside `swap`, swap `arr[i]` and `arr[j]` directly.",
    },
    detailedExplanation: "Because Java has no C++-style `int&` reference parameters, swapping two array slots requires passing the array reference and both indices `(arr, i, j)`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static void swap(int[] arr, int i, int j) {
        int tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int k = 0; k < n; k++) arr[k] = sc.nextInt();
        int i = sc.nextInt();
        int j = sc.nextInt();
        swap(arr, i, j);
        StringBuilder sb = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) sb.append(' ');
            sb.append(arr[k]);
        }
        System.out.println(sb);
    }
}`,
    relatedConcepts: ["In-Place Swap", "Pass-by-Value Trap"],
    xpReward: 30,
  },
  {
    id: "q-m04-pbv-07",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Aliased Object References and Parameter Reassignment",
    description: "Trace every reference carefully! What does the following Java program print?",
    codeSnippet: `class Node {
    int val;
    Node(int v) { val = v; }
}

public class Main {
    static void trick(Node a, Node b) {
        a.val += 1;
        b = a;
        b.val += 2;
    }

    public static void main(String[] args) {
        Node n1 = new Node(10);
        Node n2 = new Node(20);
        trick(n1, n2);
        System.out.println(n1.val + " " + n2.val);
    }
}`,
    expectedTextAnswer: "13 20",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`a.val += 1` changes `n1.val` from `10` to `11`.",
      hint2: "`b = a;` redirects local parameter `b` to point to `n1`—it does NOT change `n2` in `main`!",
      hint3: "`b.val += 2` now modifies `n1.val` (`11 -> 13`), while `n2.val` stays `20` -> `13 20`.",
    },
    detailedExplanation: "Reassigning parameter `b = a` only makes local `b` alias `n1` without touching `main`'s `n2`. Both `a.val += 1` and `b.val += 2` mutate `n1`, giving `13 20`.",
    optimizedSolution: "// Output: 13 20",
    relatedConcepts: ["Aliasing", "Reference Reassignment", "Memory Model"],
    xpReward: 35,
  },
  {
    id: "q-m04-pbv-08",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Defensive Copy to Protect Caller Array From Mutation",
    description: "Write `static int[] sortedCopy(int[] input)` that returns a NEW sorted array in ascending order WITHOUT modifying the caller's original `input` array! Read `n` and `n` integers, call `sortedCopy`, and print the sorted copy on line 1 and the original untouched array on line 2.",
    starterCode: `import java.util.Scanner;
import java.util.Arrays;

public class Main {
    static int[] sortedCopy(int[] input) {
        // TODO: Return a new sorted array without mutating input
        return input;
    }

    static String join(int[] arr) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < arr.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] orig = new int[n];
        for (int i = 0; i < n; i++) orig[i] = sc.nextInt();
        int[] sorted = sortedCopy(orig);
        System.out.println(join(sorted));
        System.out.println(join(orig));
    }
}`,
    inputFormat: "Integer n followed by n integers",
    outputFormat: "Line 1: sorted copy\nLine 2: original untouched array",
    constraints: "1 <= n <= 100",
    sampleInput: "4 9 2 7 1",
    sampleOutput: `1 2 7 9
9 2 7 1`,
    testCases: [
      { input: "4 9 2 7 1", expectedOutput: "1 2 7 9\n9 2 7 1", isHidden: false, description: "Original preserved" },
      { input: "3 3 2 1", expectedOutput: "1 2 3\n3 2 1", isHidden: true, description: "Reverse input" },
      { input: "1 5", expectedOutput: "5\n5", isHidden: true, description: "Single element" },
    ],
    hints: {
      hint1: "Calling `Arrays.sort(input)` directly mutates the caller's array!",
      hint2: "First create a defensive copy via `Arrays.copyOf(input, input.length)` (or `input.clone()`).",
      hint3: "Sort the copy and return it.",
    },
    detailedExplanation: "Because array references are passed by value, any method that shouldn't mutate a caller's array must allocate a defensive copy (`Arrays.copyOf`) before sorting or modifying it.",
    optimizedSolution: `import java.util.Scanner;
import java.util.Arrays;

public class Main {
    static int[] sortedCopy(int[] input) {
        int[] copy = Arrays.copyOf(input, input.length);
        Arrays.sort(copy);
        return copy;
    }

    static String join(int[] arr) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < arr.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(arr[i]);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] orig = new int[n];
        for (int i = 0; i < n; i++) orig[i] = sc.nextInt();
        int[] sorted = sortedCopy(orig);
        System.out.println(join(sorted));
        System.out.println(join(orig));
    }
}`,
    relatedConcepts: ["Defensive Copying", "Arrays.copyOf", "Immutability"],
    xpReward: 40,
  },
  {
    id: "q-m04-pbv-09",
    moduleId: "mod-04",
    topicId: "mod04-pass-by-value",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Autoboxed Wrapper Integer Immutability Trap",
    description: "Wrapper types like `Integer` are immutable objects in Java. What does the following code print?",
    codeSnippet: `public class Main {
    static void addTen(Integer x) {
        x = x + 10;
    }

    public static void main(String[] args) {
        Integer a = 25;
        addTen(a);
        System.out.println(a);
    }
}`,
    expectedTextAnswer: "25",
    inputFormat: "N/A",
    outputFormat: "Exact integer output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`x + 10` unboxes `x` to `int` (`25`), adds `10`, and autoboxes `35` into a brand-new `Integer` object.",
      hint2: "`x = ...` reassigns only the local parameter reference `x` inside `addTen`.",
      hint3: "`a` in `main` still points to `Integer(25)` -> `25`.",
    },
    detailedExplanation: "`Integer` is immutable (its internal `value` field is `private final`). `x = x + 10` creates a new `Integer(35)` and reassigns the local parameter `x`, leaving `main`'s `a` untouched at `25`.",
    optimizedSolution: "// Output: 25",
    relatedConcepts: ["Wrapper Immutability", "Autoboxing", "Pass-by-Value"],
    xpReward: 35,
  },

  // --- mod04-overloading (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m04-ovl-01",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Overloaded area() for Square, Rectangle, and Circle",
    description: "Write three overloaded `area` methods:\n1. `static double area(int side)` -> `side * side`\n2. `static double area(int w, int h)` -> `w * h`\n3. `static double area(double r)` -> `Math.PI * r * r`\nRead `side`, `w`, `h`, and `r`, and print all three areas formatted to 2 decimal places separated by spaces.",
    starterCode: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    // TODO: Overload area(int), area(int, int), area(double)

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        int side = sc.nextInt();
        int w = sc.nextInt();
        int h = sc.nextInt();
        double r = sc.nextDouble();
        System.out.printf(Locale.US, "%.2f %.2f %.2f%n", area(side), area(w, h), area(r));
    }
}`,
    inputFormat: "Three ints (side, w, h) and one double (r)",
    outputFormat: "Three space-separated doubles formatted to 2 decimal places",
    constraints: "1 <= side, w, h <= 1000, 0.1 <= r <= 1000.0",
    sampleInput: "4 3 5 2.0",
    sampleOutput: "16.00 15.00 12.57",
    testCases: [
      { input: "4 3 5 2.0", expectedOutput: "16.00 15.00 12.57", isHidden: false, description: "Square, rectangle, circle" },
      { input: "1 2 3 1.0", expectedOutput: "1.00 6.00 3.14", isHidden: true, description: "Unit circle" },
      { input: "10 4 4 0.5", expectedOutput: "100.00 16.00 0.79", isHidden: true, description: "Radius 0.5" },
    ],
    hints: {
      hint1: "All three methods share the name `area` but differ in parameter count or parameter type.",
      hint2: "`area(int side)` returns `(double) side * side`.",
      hint3: "`area(double r)` returns `Math.PI * r * r`.",
    },
    detailedExplanation: "Method overloading binds each call at compile time based on the number and types of arguments (`int`, `(int, int)`, and `double`).",
    optimizedSolution: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    static double area(int side) {
        return (double) side * side;
    }

    static double area(int w, int h) {
        return (double) w * h;
    }

    static double area(double r) {
        return Math.PI * r * r;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        int side = sc.nextInt();
        int w = sc.nextInt();
        int h = sc.nextInt();
        double r = sc.nextDouble();
        System.out.printf(Locale.US, "%.2f %.2f %.2f%n", area(side), area(w, h), area(r));
    }
}`,
    relatedConcepts: ["Method Overloading", "Parameter Lists"],
    xpReward: 20,
  },
  {
    id: "q-m04-ovl-02",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Can Return Type Alone Overload a Method?",
    description: "Suppose a class defines both `int compute(int x)` and `double compute(int x)`. What happens?",
    options: [
      "Compilation error: method compute(int) is already defined",
      "Java selects the version matching the left-hand variable type",
      "Both compile, and `double compute(int)` overrides `int compute(int)`",
      "Throws `IncompatibleClassChangeError` at runtime",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A method's signature in Java source code consists of its name and parameter types—NOT its return type.",
      hint2: "Because `compute(5);` can be called as a standalone statement ignoring the return value, the compiler could not tell them apart.",
      hint3: "Defining two methods with identical name and parameter types causes a compile error.",
    },
    detailedExplanation: "Overloading requires differing parameter lists (count, types, or order of types). Differing only in return type or parameter names causes a duplicate-method compile error.",
    optimizedSolution: "// Correct Answer: Compilation error: method compute(int) is already defined",
    relatedConcepts: ["Method Signature", "Overloading Rules"],
    xpReward: 15,
  },
  {
    id: "q-m04-ovl-03",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Overload greet() With Default and Custom Title",
    description: "Implement two overloaded methods: `static String greet(String name)` returning `\"Hello, \" + name` and `static String greet(String title, String name)` returning `\"Hello, \" + title + \" \" + name` (have the 1-arg version or 2-arg version work cleanly). Read `name` and `title` from stdin and print both greetings on separate lines.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Overload greet(String name) and greet(String title, String name)

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        String title = sc.next();
        System.out.println(greet(name));
        System.out.println(greet(title, name));
    }
}`,
    inputFormat: "Two single-word strings: name and title",
    outputFormat: "Line 1: Hello, <name>\nLine 2: Hello, <title> <name>",
    constraints: "Each token 1..20 chars",
    sampleInput: "Sora Dr.",
    sampleOutput: `Hello, Sora
Hello, Dr. Sora`,
    testCases: [
      { input: "Sora Dr.", expectedOutput: "Hello, Sora\nHello, Dr. Sora", isHidden: false, description: "Name and title" },
      { input: "Lin Prof.", expectedOutput: "Hello, Lin\nHello, Prof. Lin", isHidden: true, description: "Prof title" },
      { input: "Max Mx.", expectedOutput: "Hello, Max\nHello, Mx. Max", isHidden: true, description: "Mx title" },
    ],
    hints: {
      hint1: "Java doesn't have default parameter values like Python/C++, so overloading simulates optional parameters.",
      hint2: "`greet(String name)` can delegate or return `\"Hello, \" + name`.",
      hint3: "`greet(String title, String name)` returns `\"Hello, \" + title + \" \" + name`.",
    },
    detailedExplanation: "Because Java lacks default argument syntax, overloading with different arities (1-arg vs 2-arg) is the idiomatic way to provide optional parameters.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static String greet(String name) {
        return "Hello, " + name;
    }

    static String greet(String title, String name) {
        return "Hello, " + title + " " + name;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        String title = sc.next();
        System.out.println(greet(name));
        System.out.println(greet(title, name));
    }
}`,
    relatedConcepts: ["Overloading for Optional Params", "Arity"],
    xpReward: 20,
  },
  {
    id: "q-m04-ovl-04",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Overload Resolution Order: Exact vs Widening vs Boxing vs Varargs",
    description: "When calling `probe(10)` (`10` is `int`) without an exact `probe(int)` overload, how does Java resolve among widening, autoboxing, and varargs? What does the following program print?",
    codeSnippet: `public class Main {
    static String probe(long x) { return "long"; }
    static String probe(Integer x) { return "Integer"; }
    static String probe(int... x) { return "varargs"; }

    public static void main(String[] args) {
        System.out.println(probe(10));
    }
}`,
    expectedTextAnswer: "long",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java resolves overloads in 3 phases for backward compatibility with pre-Java 5 code.",
      hint2: "Phase 1: exact match or primitive widening (no boxing, no varargs). Phase 2: autoboxing. Phase 3: varargs.",
      hint3: "`int -> long` succeeds in Phase 1, beating both `Integer` and `int...` -> `long`.",
    },
    detailedExplanation: "Java overload resolution prioritizes (1) exact/primitive widening (`long`), before (2) boxing/unboxing (`Integer`), and finally (3) variable-arity (`int...`), ensuring pre-Java 5 programs didn't change meaning when Java 5 added autoboxing and varargs.",
    optimizedSolution: "// Output: long",
    relatedConcepts: ["Overload Resolution Phases", "Widening vs Boxing", "Varargs"],
    xpReward: 30,
  },
  {
    id: "q-m04-ovl-05",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Overloading With Reference Hierarchy (String vs Object)",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    static String pick(Object o) { return "Object"; }
    static String pick(String s) { return "String"; }

    public static void main(String[] args) {
        Object objRef = "hello";
        System.out.println(pick("hello") + " " + pick(objRef) + " " + pick(null));
    }
}`,
    expectedTextAnswer: "String Object String",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Overloading is resolved at COMPILE TIME using the declared reference type, NOT the runtime object type!",
      hint2: "So `pick(objRef)` sees declared type `Object`, calling `pick(Object)` even though `objRef` holds a `String`!",
      hint3: "For `pick(null)`, Java picks the MOST SPECIFIC applicable type (`String` is a subtype of `Object`) -> `String Object String`.",
    },
    detailedExplanation: "Overload selection happens statically at compile time: `pick(\"hello\")` picks `String`, `pick(objRef)` uses declared type `Object`, and `pick(null)` resolves to the most specific subtype (`String`).",
    optimizedSolution: "// Output: String Object String",
    relatedConcepts: ["Compile-Time Binding", "Most Specific Method", "null Overload"],
    xpReward: 30,
  },
  {
    id: "q-m04-ovl-06",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Overloaded max() for int Pair, int Triple, and int Array",
    description: "Write three overloaded `max` methods: `max(int a, int b)`, `max(int a, int b, int c)`, and `max(int[] arr)`. Read 2 ints, then 3 ints, then `n` followed by `n` ints, and print the three maximums separated by spaces.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Write max(int, int), max(int, int, int), max(int[])

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        int c = sc.nextInt(), d = sc.nextInt(), e = sc.nextInt();
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(max(a, b) + " " + max(c, d, e) + " " + max(arr));
    }
}`,
    inputFormat: "2 ints, then 3 ints, then n followed by n ints",
    outputFormat: "<max2> <max3> <maxArr>",
    constraints: "1 <= n <= 100, -100000 <= values <= 100000",
    sampleInput: "4 9 12 3 7 4 -5 -2 -9 -4",
    sampleOutput: "9 12 -2",
    testCases: [
      { input: "4 9 12 3 7 4 -5 -2 -9 -4", expectedOutput: "9 12 -2", isHidden: false, description: "Includes negative array" },
      { input: "-1 -5 0 0 0 1 42", expectedOutput: "-1 0 42", isHidden: true, description: "Single-element array" },
      { input: "10 10 5 15 10 3 100 200 150", expectedOutput: "10 15 200", isHidden: true, description: "Ties and larger ints" },
    ],
    hints: {
      hint1: "`max(a, b, c)` can reuse `max(max(a, b), c)`!",
      hint2: "For `max(int[] arr)`, initialize `int m = arr[0];` so all-negative arrays work.",
      hint3: "Keep all three methods `static int`.",
    },
    detailedExplanation: "Overloading `max` across 2 ints, 3 ints, and `int[]` gives callers a unified name while reusing `max(a, b)` inside the 3-argument overload.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int max(int a, int b) {
        return a >= b ? a : b;
    }

    static int max(int a, int b, int c) {
        return max(max(a, b), c);
    }

    static int max(int[] arr) {
        int m = arr[0];
        for (int x : arr) {
            if (x > m) m = x;
        }
        return m;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        int c = sc.nextInt(), d = sc.nextInt(), e = sc.nextInt();
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(max(a, b) + " " + max(c, d, e) + " " + max(arr));
    }
}`,
    relatedConcepts: ["Method Overloading", "Method Reuse"],
    xpReward: 30,
  },
  {
    id: "q-m04-ovl-07",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Resolve Ambiguous Method Overload Compile Error",
    description: "Calling `calc(5, 10)` when both `calc(int, double)` and `calc(double, int)` exist causes an `ambiguous method call` compile error because neither overload is more specific! Fix the ambiguity by adding an exact `calc(int, int)` overload (or casting cleanly) so `calc(int, int)` prints `INT:<sum>`, `calc(int, double)` prints `MIX1:<sum>`, and `calc(double, int)` prints `MIX2:<sum>`. Read `a` (`int`), `b` (`int`), and `c` (`double`), and print the results of `calc(a, b)`, `calc(a, c)`, and `calc(c, b)` on three lines.",
    starterCode: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    static String calc(int x, double y) {
        return String.format(Locale.US, "MIX1:%.1f", x + y);
    }

    static String calc(double x, int y) {
        return String.format(Locale.US, "MIX2:%.1f", x + y);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        int a = sc.nextInt();
        int b = sc.nextInt();
        double c = sc.nextDouble();
        System.out.println(calc(a, b));
        System.out.println(calc(a, c));
        System.out.println(calc(c, b));
    }
}`,
    inputFormat: "Two ints a, b and one double c",
    outputFormat: "Three lines: INT:<sum>, MIX1:<sum>, MIX2:<sum>",
    constraints: "-1000 <= a, b <= 1000, -1000.0 <= c <= 1000.0",
    sampleInput: "3 4 2.5",
    sampleOutput: `INT:7
MIX1:5.5
MIX2:6.5`,
    testCases: [
      { input: "3 4 2.5", expectedOutput: "INT:7\nMIX1:5.5\nMIX2:6.5", isHidden: false, description: "All three overloads resolved" },
      { input: "0 0 1.0", expectedOutput: "INT:0\nMIX1:1.0\nMIX2:1.0", isHidden: true, description: "Zeros" },
      { input: "-2 5 3.2", expectedOutput: "INT:3\nMIX1:1.2\nMIX2:8.2", isHidden: true, description: "Negative int" },
    ],
    hints: {
      hint1: "Both `calc(int, double)` and `calc(double, int)` require one widening conversion for `(a, b)`, so `javac` cannot pick one over the other.",
      hint2: "Adding `static String calc(int x, int y)` gives `(a, b)` an exact match!",
      hint3: "`static String calc(int x, int y) { return \"INT:\" + (x + y); }`",
    },
    detailedExplanation: "Ambiguous overload errors occur when two candidates are equally applicable with symmetric conversions (`int->double` on different positions). Adding an exact `(int, int)` overload makes `calc(a, b)` unambiguous.",
    optimizedSolution: `import java.util.Scanner;
import java.util.Locale;

public class Main {
    static String calc(int x, int y) {
        return "INT:" + (x + y);
    }

    static String calc(int x, double y) {
        return String.format(Locale.US, "MIX1:%.1f", x + y);
    }

    static String calc(double x, int y) {
        return String.format(Locale.US, "MIX2:%.1f", x + y);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        int a = sc.nextInt();
        int b = sc.nextInt();
        double c = sc.nextDouble();
        System.out.println(calc(a, b));
        System.out.println(calc(a, c));
        System.out.println(calc(c, b));
    }
}`,
    relatedConcepts: ["Ambiguous Overload", "Exact Match Priority"],
    xpReward: 35,
  },
  {
    id: "q-m04-ovl-08",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Boxing + Widening Interaction in Overload Resolution",
    description: "Given ONLY `static void show(Long x)` and `static void show(int... x)`, what happens when you call `show(10)` where `10` is an `int`?",
    options: [
      "Calls `show(int...)` because Java does NOT widen `int` to `long` and then autobox to `Long`",
      "Calls `show(Long)` by widening `int` to `long` and boxing to `Long`",
      "Compilation error: ambiguous call",
      "Throws `ClassCastException` at runtime",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java allows boxing (`int -> Integer`), and widening (`int -> long`), and boxing+upcasting (`int -> Integer -> Number` or `Object`).",
      hint2: "However, Java NEVER widens one primitive to another primitive and then boxes (`int -> long -> Long` is illegal!).",
      hint3: "So `show(Long)` is NOT applicable to an `int` argument, leaving `show(int...)` as the only match.",
    },
    detailedExplanation: "JLS §5.3 forbids widening followed by boxing (`int -> long -> Long`). Since `show(Long)` is inapplicable to `int`, Java skips Phase 2 and resolves `show(10)` to the Phase 3 varargs method `show(int...)`.",
    optimizedSolution: "// Correct Answer: Calls show(int...) because Java does NOT widen int to long and then autobox to Long",
    relatedConcepts: ["Boxing Rules", "Widening vs Boxing", "Varargs Fallback"],
    xpReward: 40,
  },
  {
    id: "q-m04-ovl-09",
    moduleId: "mod-04",
    topicId: "mod04-overloading",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Overloaded Range Slice Helper on String and int[]",
    description: "Write two overloaded `slice` methods:\n1. `static String slice(String s, int start, int end)` returning substring `[start, end)` clamped safely to `[0, s.length()]` (or `\"\"` if `start >= end`).\n2. `static String slice(int[] arr, int start, int end)` returning space-separated elements in `[start, end)` clamped to `[0, arr.length]` (or `\"EMPTY\"` if empty).\nRead a word, `sStart sEnd`, then `n`, `n` ints, and `aStart aEnd`. Print both results on two lines.",
    starterCode: `import java.util.Scanner;

public class Main {
    // TODO: Overload slice(String, int, int) and slice(int[], int, int)

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        int s1 = sc.nextInt(), e1 = sc.nextInt();
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int s2 = sc.nextInt(), e2 = sc.nextInt();
        System.out.println(slice(word, s1, e1));
        System.out.println(slice(arr, s2, e2));
    }
}`,
    inputFormat: "word s1 e1 n (n ints) s2 e2",
    outputFormat: "Line 1: sliced string\nLine 2: sliced array elements or EMPTY",
    constraints: "1 <= word.length() <= 50, 1 <= n <= 50, -10 <= s1, e1, s2, e2 <= 100",
    sampleInput: "Programming 3 7 5 10 20 30 40 50 1 10",
    sampleOutput: `gram
20 30 40 50`,
    testCases: [
      { input: "Programming 3 7 5 10 20 30 40 50 1 10", expectedOutput: "gram\n20 30 40 50", isHidden: false, description: "End clamped on array" },
      { input: "Java -5 2 3 1 2 3 2 2", expectedOutput: "Ja\nEMPTY", isHidden: true, description: "Negative start clamped and empty slice" },
      { input: "Code 4 2 4 7 8 9 10 0 4", expectedOutput: "\n7 8 9 10", isHidden: true, description: "Empty string slice and full array" },
    ],
    hints: {
      hint1: "Clamp `start = Math.max(0, Math.min(start, len))` and `end = Math.max(0, Math.min(end, len))`.",
      hint2: "If `start >= end`, return `\"\"` for `String` and `\"EMPTY\"` for `int[]`.",
      hint3: "Otherwise return `s.substring(start, end)` and join `arr[start..end-1]`.",
    },
    detailedExplanation: "Safe clamping inside overloaded `slice` methods provides consistent half-open `[start, end)` semantics across both `String` and `int[]`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static String slice(String s, int start, int end) {
        int len = s.length();
        int lo = Math.max(0, Math.min(start, len));
        int hi = Math.max(0, Math.min(end, len));
        if (lo >= hi) return "";
        return s.substring(lo, hi);
    }

    static String slice(int[] arr, int start, int end) {
        int len = arr.length;
        int lo = Math.max(0, Math.min(start, len));
        int hi = Math.max(0, Math.min(end, len));
        if (lo >= hi) return "EMPTY";
        StringBuilder sb = new StringBuilder();
        for (int i = lo; i < hi; i++) {
            if (i > lo) sb.append(' ');
            sb.append(arr[i]);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        int s1 = sc.nextInt(), e1 = sc.nextInt();
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int s2 = sc.nextInt(), e2 = sc.nextInt();
        System.out.println(slice(word, s1, e1));
        System.out.println(slice(arr, s2, e2));
    }
}`,
    relatedConcepts: ["Overloaded APIs", "Bounds Clamping"],
    xpReward: 40,
  },

  // --- mod04-recursion (add 3E, 4M, 2H = 9) ---
  {
    id: "q-m04-rec-01",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Recursive Factorial (n!)",
    description: "Write a recursive method `static long factorial(int n)` that returns `1` for `n <= 1` and `n * factorial(n - 1)` otherwise. Read `n` and print `factorial(n)`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static long factorial(int n) {
        // TODO: Base case and recursive case
        return 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(factorial(n));
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "Single integer n!",
    constraints: "0 <= n <= 20",
    sampleInput: "6",
    sampleOutput: "720",
    testCases: [
      { input: "6", expectedOutput: "720", isHidden: false, description: "6! = 720" },
      { input: "0", expectedOutput: "1", isHidden: true, description: "Base case 0!" },
      { input: "15", expectedOutput: "1307674368000", isHidden: true, description: "Larger factorial in long" },
    ],
    hints: {
      hint1: "Base case: `if (n <= 1) return 1;`.",
      hint2: "Recursive case: `return n * factorial(n - 1);`.",
      hint3: "Ensure the return type is `long`.",
    },
    detailedExplanation: "Every recursive function needs a terminating base case (`n <= 1`) and a recursive step (`n - 1`) that moves closer to the base case.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static long factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(factorial(n));
    }
}`,
    relatedConcepts: ["Recursion", "Base Case", "Factorial"],
    xpReward: 20,
  },
  {
    id: "q-m04-rec-02",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Recursive Sum of Digits",
    description: "Write a recursive method `static int sumDigits(long n)` that returns the sum of decimal digits of a non-negative integer `n` without loops. Read `n` and print `sumDigits(n)`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int sumDigits(long n) {
        // TODO: Recursively compute sum of digits
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        System.out.println(sumDigits(n));
    }
}`,
    inputFormat: "Single non-negative integer n",
    outputFormat: "Sum of decimal digits",
    constraints: "0 <= n <= 10^18",
    sampleInput: "4729",
    sampleOutput: "22",
    testCases: [
      { input: "4729", expectedOutput: "22", isHidden: false, description: "4+7+2+9 = 22" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Base case 0" },
      { input: "999999999999", expectedOutput: "108", isHidden: true, description: "12 nines" },
    ],
    hints: {
      hint1: "If `n < 10`, return `(int) n`.",
      hint2: "Otherwise add the last digit `(int) (n % 10)` to `sumDigits(n / 10)`.",
      hint3: "`return (int) (n % 10) + sumDigits(n / 10);`",
    },
    detailedExplanation: "`sumDigits` splits off the units digit `n % 10` and delegates the remaining prefix `n / 10` recursively until a single digit remains.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int sumDigits(long n) {
        if (n < 10) return (int) n;
        return (int) (n % 10) + sumDigits(n / 10);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        System.out.println(sumDigits(n));
    }
}`,
    relatedConcepts: ["Recursion", "Digit Processing"],
    xpReward: 20,
  },
  {
    id: "q-m04-rec-03",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Error Thrown by Infinite Recursion",
    description: "If a recursive method is missing its base case (or never reaches it), which runtime error does the JVM throw when thread stack memory is exhausted?",
    options: [
      "StackOverflowError",
      "OutOfMemoryError",
      "ArithmeticException",
      "IllegalStateException",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Every recursive call pushes a new frame onto the calling thread's JVM Stack.",
      hint2: "When the stack fills up, the JVM throws an `Error` named after the stack.",
      hint3: "`java.lang.StackOverflowError`.",
    },
    detailedExplanation: "Unbounded recursion continuously pushes activation frames onto the thread's fixed-size JVM Stack until it overflows, throwing `StackOverflowError`.",
    optimizedSolution: "// Correct Answer: StackOverflowError",
    relatedConcepts: ["StackOverflowError", "Call Stack", "Base Case"],
    xpReward: 15,
  },
  {
    id: "q-m04-rec-04",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Pre-Recursive vs Post-Recursive Print Order",
    description: "Notice how statements BEFORE and AFTER the recursive call execute in opposite orders! What does the following code print?",
    codeSnippet: `public class Main {
    static void trace(int n) {
        if (n == 0) return;
        System.out.print(n + " ");
        trace(n - 1);
        System.out.print(n + " ");
    }

    public static void main(String[] args) {
        trace(3);
    }
}`,
    expectedTextAnswer: "3 2 1 1 2 3",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The first `print` executes as frames are pushed (`3`, `2`, `1`).",
      hint2: "At `n == 0`, the call returns and the second `print` executes as stack frames unwind!",
      hint3: "Unwinding prints `1`, `2`, `3` -> `3 2 1 1 2 3`.",
    },
    detailedExplanation: "Statements before the recursive call execute on the way down the call stack (`3 2 1`), and statements after the recursive call execute on the way back up (`1 2 3`).",
    optimizedSolution: "// Output: 3 2 1 1 2 3",
    relatedConcepts: ["Stack Unwinding", "Pre/Post Recursion"],
    xpReward: 25,
  },
  {
    id: "q-m04-rec-05",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Recursive String Palindrome Checker",
    description: "Write a recursive method `static boolean isPalindrome(String s, int left, int right)` (using no loops). Read a single word from stdin and print `YES` if it is a palindrome, else `NO`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static boolean isPalindrome(String s, int left, int right) {
        // TODO: Base case left >= right, mismatch check, recursive step
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        System.out.println(isPalindrome(s, 0, s.length() - 1) ? "YES" : "NO");
    }
}`,
    inputFormat: "Single non-empty token s",
    outputFormat: "YES or NO",
    constraints: "1 <= s.length() <= 200",
    sampleInput: "racecar",
    sampleOutput: "YES",
    testCases: [
      { input: "racecar", expectedOutput: "YES", isHidden: false, description: "Odd-length palindrome" },
      { input: "noon", expectedOutput: "YES", isHidden: true, description: "Even-length palindrome" },
      { input: "hello", expectedOutput: "NO", isHidden: true, description: "Non-palindrome" },
    ],
    hints: {
      hint1: "If `left >= right`, all pairs matched -> `return true;`.",
      hint2: "If `s.charAt(left) != s.charAt(right)`, `return false;`.",
      hint3: "Otherwise `return isPalindrome(s, left + 1, right - 1);`.",
    },
    detailedExplanation: "Passing `(left, right)` indices avoids allocating substrings (`s.substring(...)`) on every recursive call, keeping space `O(n)` call frames instead of `O(n^2)` string copies.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static boolean isPalindrome(String s, int left, int right) {
        if (left >= right) return true;
        if (s.charAt(left) != s.charAt(right)) return false;
        return isPalindrome(s, left + 1, right - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        System.out.println(isPalindrome(s, 0, s.length() - 1) ? "YES" : "NO");
    }
}`,
    relatedConcepts: ["Two-Pointer Recursion", "Palindrome"],
    xpReward: 30,
  },
  {
    id: "q-m04-rec-06",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Recursive Binary Search on Sorted Array",
    description: "Write `static int binarySearch(int[] arr, int target, int lo, int hi)` using recursion (no loops in `binarySearch`). Read `n`, `n` sorted integers, and `target`, and print the 0-based index of `target` or `-1` if absent.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int binarySearch(int[] arr, int target, int lo, int hi) {
        // TODO: Implement recursive binary search
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();
        System.out.println(binarySearch(arr, target, 0, n - 1));
    }
}`,
    inputFormat: "n, followed by n sorted ascending integers, followed by target",
    outputFormat: "0-based index of target or -1",
    constraints: "1 <= n <= 10000, distinct sorted elements",
    sampleInput: "6 2 5 9 14 20 31 14",
    sampleOutput: "3",
    testCases: [
      { input: "6 2 5 9 14 20 31 14", expectedOutput: "3", isHidden: false, description: "Target present at index 3" },
      { input: "5 1 3 5 7 9 4", expectedOutput: "-1", isHidden: true, description: "Target absent" },
      { input: "1 42 42", expectedOutput: "0", isHidden: true, description: "Single element match" },
    ],
    hints: {
      hint1: "Base case when search interval is empty: `if (lo > hi) return -1;`.",
      hint2: "Compute `int mid = lo + (hi - lo) / 2;`.",
      hint3: "Compare `arr[mid]` with `target` and recurse on `(lo, mid - 1)` or `(mid + 1, hi)`.",
    },
    detailedExplanation: "Recursive binary search halves the search interval `[lo, hi]` on each call, running in `O(log n)` time and `O(log n)` stack depth.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int binarySearch(int[] arr, int target, int lo, int hi) {
        if (lo > hi) return -1;
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) return binarySearch(arr, target, mid + 1, hi);
        return binarySearch(arr, target, lo, mid - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int target = sc.nextInt();
        System.out.println(binarySearch(arr, target, 0, n - 1));
    }
}`,
    relatedConcepts: ["Recursive Binary Search", "Divide and Conquer"],
    xpReward: 30,
  },
  {
    id: "q-m04-rec-07",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Infinite Recursion in Fast Power Method",
    description: "The starter code tries to compute `(base^exp) % mod` recursively in `O(log exp)` steps, but has two bugs: missing `exp == 0` base case and computing `powMod(base, exp / 2, mod)` twice (making it `O(exp)` instead of `O(log exp)`!) plus integer overflow when squaring. Fix it.",
    starterCode: `import java.util.Scanner;

public class Main {
    static long powMod(long base, long exp, long mod) {
        if (exp == 1) return base % mod;
        long half = powMod(base, exp / 2, mod);
        long sq = (half * half) % mod;
        if (exp % 2 == 1) {
            return (sq * base) % mod;
        }
        return sq;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long base = sc.nextLong();
        long exp = sc.nextLong();
        long mod = sc.nextLong();
        System.out.println(powMod(base % mod, exp, mod));
    }
}`,
    inputFormat: "Three integers: base, exp, mod",
    outputFormat: "(base^exp) % mod",
    constraints: "0 <= base, exp <= 10^9, 1 <= mod <= 10^9 + 7",
    sampleInput: "5 0 7",
    sampleOutput: "1",
    testCases: [
      { input: "5 0 7", expectedOutput: "1", isHidden: false, description: "exp == 0 previously caused infinite recursion!" },
      { input: "3 13 1000", expectedOutput: "323", isHidden: true, description: "Odd exponent" },
      { input: "2 30 1000000007", expectedOutput: "73741817", isHidden: true, description: "Large exponent mod 10^9+7" },
    ],
    hints: {
      hint1: "When `exp == 0` is passed, `0 / 2` is `0`, so `if (exp == 1)` never matches and `powMod(..., 0, ...)` recurses forever (`StackOverflowError`)!",
      hint2: "Change the base case to `if (exp == 0) return 1 % mod;`.",
      hint3: "Also ensure `(sq * (base % mod)) % mod` keeps intermediate products within `long`.",
    },
    detailedExplanation: "Fixing the base case to `exp == 0 -> 1 % mod` prevents infinite recursion on zero exponents and still terminates cleanly for `exp == 1` (`1 / 2 == 0`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static long powMod(long base, long exp, long mod) {
        if (exp == 0) return 1 % mod;
        long half = powMod(base, exp / 2, mod);
        long sq = (half * half) % mod;
        if (exp % 2 == 1) {
            return (sq * (base % mod)) % mod;
        }
        return sq;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long base = sc.nextLong();
        long exp = sc.nextLong();
        long mod = sc.nextLong();
        System.out.println(powMod(base % mod, exp, mod));
    }
}`,
    relatedConcepts: ["Base Case Bug", "Divide and Conquer", "Modular Exponentiation"],
    xpReward: 30,
  },
  {
    id: "q-m04-rec-08",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Tower of Hanoi Move Sequence",
    description: "Solve Tower of Hanoi for `n` disks (`1 <= n <= 10`) moving from peg `A` to peg `C` using auxiliary peg `B`. Print each move on a new line in the format `<from> -> <to>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static void hanoi(int n, char from, char to, char aux) {
        // TODO: Recursively print moves to transfer n disks
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        hanoi(n, 'A', 'C', 'B');
    }
}`,
    inputFormat: "Single positive integer n",
    outputFormat: "2^n - 1 lines of `<from> -> <to>`",
    constraints: "1 <= n <= 10",
    sampleInput: "2",
    sampleOutput: `A -> B
A -> C
B -> C`,
    testCases: [
      { input: "2", expectedOutput: "A -> B\nA -> C\nB -> C", isHidden: false, description: "2 disks" },
      { input: "1", expectedOutput: "A -> C", isHidden: true, description: "1 disk" },
      { input: "3", expectedOutput: "A -> C\nA -> B\nC -> B\nA -> C\nB -> A\nB -> C\nA -> C", isHidden: true, description: "3 disks (7 moves)" },
    ],
    hints: {
      hint1: "Base case: if `n == 0`, simply `return;`.",
      hint2: "Step 1: move `n - 1` disks from `from` to `aux` using `to`.",
      hint3: "Step 2: print `from + \" -> \" + to`. Step 3: move `n - 1` disks from `aux` to `to` using `from`.",
    },
    detailedExplanation: "Tower of Hanoi decomposes moving `n` disks into two subproblems of size `n - 1` around moving the largest bottom disk, generating the minimal `2^n - 1` moves.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static void hanoi(int n, char from, char to, char aux) {
        if (n == 0) return;
        hanoi(n - 1, from, aux, to);
        System.out.println(from + " -> " + to);
        hanoi(n - 1, aux, to, from);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        hanoi(n, 'A', 'C', 'B');
    }
}`,
    relatedConcepts: ["Tower of Hanoi", "Multiple Recursive Calls"],
    xpReward: 40,
  },
  {
    id: "q-m04-rec-09",
    moduleId: "mod-04",
    topicId: "mod04-recursion",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Generate All Binary Strings Without Consecutive Ones",
    description: "Read an integer `n` (`1 <= n <= 12`) and print in lexicographical order all binary strings of length `n` that do NOT contain adjacent `1`s (`\"11\"`), one per line.",
    starterCode: `import java.util.Scanner;

public class Main {
    static void generate(int n, String current, char prev) {
        // TODO: Backtrack/recurse appending '0' and (if prev != '1') '1'
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        generate(n, "", '0');
    }
}`,
    inputFormat: "Single integer n",
    outputFormat: "All valid length-n binary strings in lexicographical order",
    constraints: "1 <= n <= 12",
    sampleInput: "3",
    sampleOutput: `000
001
010
100
101`,
    testCases: [
      { input: "3", expectedOutput: "000\n001\n010\n100\n101", isHidden: false, description: "Length 3 (5 strings)" },
      { input: "1", expectedOutput: "0\n1", isHidden: true, description: "Length 1" },
      { input: "2", expectedOutput: "00\n01\n10", isHidden: true, description: "Length 2 (excludes 11)" },
    ],
    hints: {
      hint1: "Base case: when `current.length() == n`, print `current` and `return;`.",
      hint2: "To preserve lexicographical order, always try appending `'0'` FIRST: `generate(n, current + '0', '0');`.",
      hint3: "Then if `prev != '1'`, recurse with `'1'`: `generate(n, current + '1', '1');`.",
    },
    detailedExplanation: "Recursive backtracking explores valid prefixes in depth-first lexicographical order without wasting work generating invalid `11` branches.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static void generate(int n, String current, char prev) {
        if (current.length() == n) {
            System.out.println(current);
            return;
        }
        generate(n, current + '0', '0');
        if (prev != '1') {
            generate(n, current + '1', '1');
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        generate(n, "", '0');
    }
}`,
    relatedConcepts: ["Recursive Backtracking", "Combinatorics"],
    xpReward: 40,
  },

  // --- mod04-varargs (add 3E, 3M, 3H = 9) ---
  {
    id: "q-m04-var-01",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Sum Arbitrary Count of Integers With Varargs",
    description: "Write `static long sumAll(int... nums)` using Java varargs. In `main`, read `n` (`0 <= n <= 5`), read up to `n` integers into variables or an array and call `sumAll` (also verify calling `sumAll()` with 0 args returns `0`), printing `sumAll()`'s result on line 1 (`0`) and `sumAll(...)` for the input on line 2.",
    starterCode: `import java.util.Scanner;

public class Main {
    static long sumAll(int... nums) {
        // TODO: Sum all elements in varargs nums
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(sumAll());
        System.out.println(sumAll(arr));
    }
}`,
    inputFormat: "Integer n followed by n integers",
    outputFormat: "Line 1: 0 (result of sumAll())\nLine 2: sum of input integers",
    constraints: "0 <= n <= 100, -100000 <= arr[i] <= 100000",
    sampleInput: "3 10 20 30",
    sampleOutput: `0
60`,
    testCases: [
      { input: "3 10 20 30", expectedOutput: "0\n60", isHidden: false, description: "Empty call and 3-element array" },
      { input: "0", expectedOutput: "0\n0", isHidden: true, description: "Zero elements" },
      { input: "4 -5 10 -3 8", expectedOutput: "0\n10", isHidden: true, description: "Mixed signs" },
    ],
    hints: {
      hint1: "Inside `sumAll(int... nums)`, `nums` is treated by the compiler as an `int[]` array.",
      hint2: "Use an enhanced `for (int x : nums)` loop to accumulate into `long total`.",
      hint3: "Varargs accepts 0 args (`sumAll()`), multiple args (`sumAll(1, 2, 3)`), or an `int[]` directly (`sumAll(arr)`).",
    },
    detailedExplanation: "A varargs parameter `int... nums` compiles to `int[]` behind the scenes, letting callers pass 0 arguments, comma-separated arguments, or an `int[]`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static long sumAll(int... nums) {
        long total = 0;
        for (int x : nums) {
            total += x;
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(sumAll());
        System.out.println(sumAll(arr));
    }
}`,
    relatedConcepts: ["Varargs", "Enhanced for-each"],
    xpReward: 20,
  },
  {
    id: "q-m04-var-02",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Valid Varargs Parameter Position",
    description: "Which of the following method declarations compiles cleanly in Java?",
    options: [
      "void log(String prefix, int... ids)",
      "void log(int... ids, String prefix)",
      "void log(int... ids, String... tags)",
      "void log(int ...ids...)",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A method can have AT MOST ONE varargs parameter.",
      hint2: "The varargs parameter MUST be the very last parameter in the parameter list.",
      hint3: "`void log(String prefix, int... ids)` satisfies both rules.",
    },
    detailedExplanation: "Java allows at most one varargs parameter per method, and it must appear as the final parameter so the compiler knows where fixed arguments end.",
    optimizedSolution: "// Correct Answer: void log(String prefix, int... ids)",
    relatedConcepts: ["Varargs Rules", "Parameter Position"],
    xpReward: 15,
  },
  {
    id: "q-m04-var-03",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Join Strings With Delimiter Using Varargs",
    description: "Complete `static String joinWith(String delimiter, String... parts)` so it joins `parts` separated by `delimiter` (returning `\"\"` if `parts.length == 0`). Read `delimiter`, `n`, and `n` words from stdin and print `joinWith(delimiter, words)`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static String joinWith(String delimiter, String... parts) {
        // TODO: Join parts with delimiter
        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String delimiter = sc.next();
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        System.out.println(joinWith(delimiter, words));
    }
}`,
    inputFormat: "delimiter string, integer n, followed by n words",
    outputFormat: "Joined string",
    constraints: "0 <= n <= 50",
    sampleInput: "- 3 java core path",
    sampleOutput: "java-core-path",
    testCases: [
      { input: "- 3 java core path", expectedOutput: "java-core-path", isHidden: false, description: "Hyphen delimiter" },
      { input: ", 1 solo", expectedOutput: "solo", isHidden: true, description: "Single word" },
      { input: "| 0", expectedOutput: "", isHidden: true, description: "Zero parts" },
    ],
    hints: {
      hint1: "Check `if (parts.length == 0) return \"\";`.",
      hint2: "You can use `String.join(delimiter, parts)` or a `StringBuilder` loop.",
      hint3: "Notice `delimiter` is the fixed first parameter and `parts` is the trailing varargs parameter.",
    },
    detailedExplanation: "Combining a required leading parameter (`delimiter`) with a trailing varargs parameter (`String... parts`) is a classic Java API pattern (used by `String.join` and `String.format`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static String joinWith(String delimiter, String... parts) {
        return String.join(delimiter, parts);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String delimiter = sc.next();
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        System.out.println(joinWith(delimiter, words));
    }
}`,
    relatedConcepts: ["Varargs + Fixed Parameters", "String.join"],
    xpReward: 20,
  },
  {
    id: "q-m04-var-04",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Exact Fixed-Arity Overload vs Varargs Priority",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    static String tag(int a, int b) {
        return "fixed:" + (a + b);
    }

    static String tag(int... nums) {
        int s = 0;
        for (int x : nums) s += x;
        return "varargs:" + s;
    }

    public static void main(String[] args) {
        System.out.println(tag(2, 3) + " " + tag(2, 3, 4) + " " + tag());
    }
}`,
    expectedTextAnswer: "fixed:5 varargs:9 varargs:0",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Fixed-arity overloads ALWAYS win over varargs when the argument count matches.",
      hint2: "`tag(2, 3)` matches `tag(int, int)` -> `fixed:5`.",
      hint3: "`tag(2, 3, 4)` and `tag()` have 3 and 0 args, matching `tag(int...)` -> `varargs:9` and `varargs:0`.",
    },
    detailedExplanation: "Because varargs resolution happens in Phase 3 after fixed-arity resolution, `tag(2, 3)` selects `tag(int, int)` (`fixed:5`), while 3-arg and 0-arg calls fall back to `tag(int...)`.",
    optimizedSolution: "// Output: fixed:5 varargs:9 varargs:0",
    relatedConcepts: ["Overloading with Varargs", "Phase 3 Resolution"],
    xpReward: 25,
  },
  {
    id: "q-m04-var-05",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Passing null vs (int[]) null to Varargs",
    description: "What does the following Java program print?",
    codeSnippet: `public class Main {
    static int len(int... arr) {
        return arr == null ? -1 : arr.length;
    }

    public static void main(String[] args) {
        System.out.println(len() + " " + len((int[]) null) + " " + len(new int[]{7, 8}));
    }
}`,
    expectedTextAnswer: "0 -1 2",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`len()` passes a compiler-synthesized empty array `new int[0]` -> length `0`.",
      hint2: "`len((int[]) null)` passes a `null` array reference directly (no wrapper array created!) -> `-1`.",
      hint3: "`len(new int[]{7, 8})` has length `2` -> `0 -1 2`.",
    },
    detailedExplanation: "Calling `len()` passes a non-null empty array (`length == 0`). Passing `(int[]) null` passes `null` as the `arr` parameter itself (`-1`), which is why production varargs methods should guard against `null`!",
    optimizedSolution: "// Output: 0 -1 2",
    relatedConcepts: ["Null Varargs Trap", "Empty Array Synthesis"],
    xpReward: 30,
  },
  {
    id: "q-m04-var-06",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Require At Least One Argument Pattern (first, rest...)",
    description: "A classic Java pattern to enforce at least one argument at compile time is `(int first, int... rest)`. Implement `static int minAtLeastOne(int first, int... rest)` and call it from `main` after reading `n` (`n >= 1`) and `n` integers, passing `arr[0]` as `first` and `Arrays.copyOfRange(arr, 1, n)` as `rest`.",
    starterCode: `import java.util.Scanner;
import java.util.Arrays;

public class Main {
    static int minAtLeastOne(int first, int... rest) {
        // TODO: Compute minimum across first and rest
        return first;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(minAtLeastOne(arr[0], Arrays.copyOfRange(arr, 1, n)));
    }
}`,
    inputFormat: "Integer n (>= 1) followed by n integers",
    outputFormat: "Minimum integer",
    constraints: "1 <= n <= 100, -100000 <= arr[i] <= 100000",
    sampleInput: "4 15 3 22 9",
    sampleOutput: "3",
    testCases: [
      { input: "4 15 3 22 9", expectedOutput: "3", isHidden: false, description: "4 elements" },
      { input: "1 -8", expectedOutput: "-8", isHidden: true, description: "Single element (rest is empty)" },
      { input: "3 -5 -10 -2", expectedOutput: "-10", isHidden: true, description: "All negative" },
    ],
    hints: {
      hint1: "Initialize `int min = first;`—no empty-array exception needed!",
      hint2: "Loop `for (int x : rest)` and update `if (x < min) min = x;`.",
      hint3: "Return `min`.",
    },
    detailedExplanation: "Using `(int first, int... rest)` enforces non-empty arguments at compile time (`Effective Java` Item 53) while avoiding `0`-element runtime errors.",
    optimizedSolution: `import java.util.Scanner;
import java.util.Arrays;

public class Main {
    static int minAtLeastOne(int first, int... rest) {
        int min = first;
        for (int x : rest) {
            if (x < min) min = x;
        }
        return min;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        System.out.println(minAtLeastOne(arr[0], Arrays.copyOfRange(arr, 1, n)));
    }
}`,
    relatedConcepts: ["Effective Java Item 53", "Non-Empty Varargs"],
    xpReward: 30,
  },
  {
    id: "q-m04-var-07",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Fix Ambiguous Varargs Overload With Zero Arguments",
    description: "Defining both `log(int... nums)` and `log(String... msgs)` compiles, BUT calling `log()` with 0 arguments fails with `reference to log is ambiguous`! Add a 0-arg `log()` overload returning `\"EMPTY\"` (and keep `log(int...)` returning `\"INTS:<count>\"` and `log(String...)` returning `\"STRS:<count>\"`). Read `n` and `n` tokens (treat integer tokens if line starts with `I`, string tokens if `S`, or `E` for empty) and print the result.",
    starterCode: `import java.util.Scanner;

public class Main {
    static String log(int... nums) {
        return "INTS:" + nums.length;
    }

    static String log(String... msgs) {
        return "STRS:" + msgs.length;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String mode = sc.next();
        if (mode.equals("E")) {
            System.out.println(log());
        } else if (mode.equals("I")) {
            int n = sc.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = sc.nextInt();
            System.out.println(log(a));
        } else {
            int n = sc.nextInt();
            String[] s = new String[n];
            for (int i = 0; i < n; i++) s[i] = sc.next();
            System.out.println(log(s));
        }
    }
}`,
    inputFormat: "Mode E, or I n (n ints), or S n (n words)",
    outputFormat: "EMPTY, INTS:<n>, or STRS:<n>",
    constraints: "1 <= n <= 50 when mode is I or S",
    sampleInput: "E",
    sampleOutput: "EMPTY",
    testCases: [
      { input: "E", expectedOutput: "EMPTY", isHidden: false, description: "0-arg call disambiguated" },
      { input: "I 3 10 20 30", expectedOutput: "INTS:3", isHidden: true, description: "Int varargs" },
      { input: "S 2 hi there", expectedOutput: "STRS:2", isHidden: true, description: "String varargs" },
    ],
    hints: {
      hint1: "Both `log(int...)` and `log(String...)` match 0 arguments equally well, causing ambiguity at `log()`.",
      hint2: "Adding `static String log()` (0-arg fixed overload) wins Phase 1 resolution for `log()`!",
      hint3: "`static String log() { return \"EMPTY\"; }`",
    },
    detailedExplanation: "Overloading two varargs methods with disjoint element types still creates ambiguity on 0-arg calls (`log()`) and `null` calls. Adding a dedicated 0-parameter `log()` overload resolves `log()` unambiguously.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static String log() {
        return "EMPTY";
    }

    static String log(int... nums) {
        return "INTS:" + nums.length;
    }

    static String log(String... msgs) {
        return "STRS:" + msgs.length;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String mode = sc.next();
        if (mode.equals("E")) {
            System.out.println(log());
        } else if (mode.equals("I")) {
            int n = sc.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = sc.nextInt();
            System.out.println(log(a));
        } else {
            int n = sc.nextInt();
            String[] s = new String[n];
            for (int i = 0; i < n; i++) s[i] = sc.next();
            System.out.println(log(s));
        }
    }
}`,
    relatedConcepts: ["Varargs Ambiguity", "0-Arg Overload"],
    xpReward: 35,
  },
  {
    id: "q-m04-var-08",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Passing an int[] vs Object[] to Object... Varargs",
    description: "Primitive arrays like `int[]` are a single `Object` (not an `Object[]`), whereas `Integer[]` IS an `Object[]`! What does the following code print?",
    codeSnippet: `public class Main {
    static int count(Object... items) {
        return items.length;
    }

    public static void main(String[] args) {
        int[] primArr = {1, 2, 3};
        Integer[] boxArr = {1, 2, 3};
        System.out.println(count(primArr) + " " + count(boxArr));
    }
}`,
    expectedTextAnswer: "1 3",
    inputFormat: "N/A",
    outputFormat: "Exact console output",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`int[]` does NOT extend `Object[]`—it is a single `Object`!",
      hint2: "So `count(primArr)` wraps `primArr` inside a 1-element `Object[]{ primArr }` -> length `1`!",
      hint3: "`Integer[]` IS a subtype of `Object[]`, so `boxArr` is passed directly as the `items` array -> length `3`.",
    },
    detailedExplanation: "Because primitive arrays cannot be covariant with `Object[]`, passing an `int[]` to `Object...` wraps the entire array as 1 element (`length == 1`), whereas `Integer[]` unpacks as 3 varargs elements (`length == 3`).",
    optimizedSolution: "// Output: 1 3",
    relatedConcepts: ["Array Covariance", "Object... Varargs", "Primitive vs Wrapper Arrays"],
    xpReward: 40,
  },
  {
    id: "q-m04-var-09",
    moduleId: "mod-04",
    topicId: "mod04-varargs",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Flexible Query Filter Builder With Varargs",
    description: "Write `static int countMatching(int threshold, int... scores)` that counts how many values in `scores` are `>= threshold` (if `scores == null`, return `0`). Read `threshold`, `n`, and `n` scores, call `countMatching(threshold, scores)`, and print the count.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int countMatching(int threshold, int... scores) {
        // TODO: Guard null and count scores >= threshold
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int threshold = sc.nextInt();
        int n = sc.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) scores[i] = sc.nextInt();
        System.out.println(countMatching(threshold, scores));
    }
}`,
    inputFormat: "threshold, n, followed by n integer scores",
    outputFormat: "Count of scores >= threshold",
    constraints: "0 <= n <= 1000, -100000 <= threshold, scores[i] <= 100000",
    sampleInput: "70 5 65 70 88 42 95",
    sampleOutput: "3",
    testCases: [
      { input: "70 5 65 70 88 42 95", expectedOutput: "3", isHidden: false, description: "70, 88, 95 pass" },
      { input: "50 0", expectedOutput: "0", isHidden: true, description: "Zero scores" },
      { input: "100 3 99 98 97", expectedOutput: "0", isHidden: true, description: "None pass" },
    ],
    hints: {
      hint1: "Start with `if (scores == null) return 0;`.",
      hint2: "Loop `for (int s : scores)` and increment `count` when `s >= threshold`.",
      hint3: "Return `count`.",
    },
    detailedExplanation: "Null-guarding the varargs array and iterating with `for-each` yields a safe, clean helper usable with either `countMatching(70, 80, 90)` or an `int[]`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int countMatching(int threshold, int... scores) {
        if (scores == null) return 0;
        int count = 0;
        for (int s : scores) {
            if (s >= threshold) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int threshold = sc.nextInt();
        int n = sc.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) scores[i] = sc.nextInt();
        System.out.println(countMatching(threshold, scores));
    }
}`,
    relatedConcepts: ["Null-Safe Varargs", "Threshold Filtering"],
    xpReward: 35,
  },
];
