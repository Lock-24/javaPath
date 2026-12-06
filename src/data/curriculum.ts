import type { CurriculumModule, Topic } from "@/types";

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: "mod-01",
    number: 1,
    title: "Introduction",
    description: "Understand Java's philosophy, JVM/JRE/JDK architecture, bytecode compilation, and write your first Java program.",
    milestoneTitle: "Java Environment & First Program Mastery",
    estimatedHours: 2.5,
    prerequisites: [],
    chapters: [
      {
        id: "ch-01-01",
        moduleId: "mod-01",
        title: "Foundations of Java",
        order: 1,
        topics: [
          { id: "mod01-history", moduleId: "mod-01", chapterId: "ch-01-01", title: "History & Evolution of Java", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod01-history" },
          { id: "mod01-features", moduleId: "mod-01", chapterId: "ch-01-01", title: "Java Buzzwords & Features", order: 2, difficulty: "BEGINNER", lessonId: "lesson-mod01-features" },
          { id: "mod01-jdk-jre-jvm", moduleId: "mod-01", chapterId: "ch-01-01", title: "JDK, JRE, and JVM Architecture", order: 3, difficulty: "BEGINNER", lessonId: "lesson-mod01-jdk-jre-jvm" },
          { id: "mod01-bytecode", moduleId: "mod-01", chapterId: "ch-01-01", title: "Bytecode & Platform Independence", order: 4, difficulty: "BEGINNER", lessonId: "lesson-mod01-bytecode" },
          { id: "mod01-first-program", moduleId: "mod-01", chapterId: "ch-01-01", title: "Writing, Compiling & Running Your First Program", order: 5, difficulty: "BEGINNER", lessonId: "lesson-mod01-first-program" },
          { id: "mod01-comments", moduleId: "mod-01", chapterId: "ch-01-01", title: "Comments & Program Structure", order: 6, difficulty: "BEGINNER", lessonId: "lesson-mod01-comments" },
        ],
      },
    ],
  },
  {
    id: "mod-02",
    number: 2,
    title: "Types, Operators and Expressions",
    description: "Master primitive types, variables, casting, and every arithmetic, relational, logical, and bitwise operator.",
    milestoneTitle: "Data Representation & Expression Fluency",
    estimatedHours: 3.5,
    prerequisites: ["mod-01"],
    chapters: [
      {
        id: "ch-02-01",
        moduleId: "mod-02",
        title: "Data Types & Variables",
        order: 1,
        topics: [
          { id: "mod02-primitives", moduleId: "mod-02", chapterId: "ch-02-01", title: "Primitive Data Types", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod02-primitives" },
          { id: "mod02-variables", moduleId: "mod-02", chapterId: "ch-02-01", title: "Variables, Scope & Lifetime", order: 2, difficulty: "BEGINNER", lessonId: "lesson-mod02-variables" },
          { id: "mod02-literals", moduleId: "mod-02", chapterId: "ch-02-01", title: "Literals & Constants (final)", order: 3, difficulty: "BEGINNER", lessonId: "lesson-mod02-literals" },
          { id: "mod02-type-casting", moduleId: "mod-02", chapterId: "ch-02-01", title: "Type Conversion & Casting", order: 4, difficulty: "INTERMEDIATE", lessonId: "lesson-mod02-type-casting" },
        ],
      },
      {
        id: "ch-02-02",
        moduleId: "mod-02",
        title: "Operators & Expressions",
        order: 2,
        topics: [
          { id: "mod02-arithmetic", moduleId: "mod-02", chapterId: "ch-02-02", title: "Arithmetic & Unary Operators", order: 5, difficulty: "BEGINNER", lessonId: "lesson-mod02-arithmetic" },
          { id: "mod02-relational-logical", moduleId: "mod-02", chapterId: "ch-02-02", title: "Relational & Logical Operators", order: 6, difficulty: "BEGINNER", lessonId: "lesson-mod02-relational-logical" },
          { id: "mod02-bitwise", moduleId: "mod-02", chapterId: "ch-02-02", title: "Bitwise & Shift Operators", order: 7, difficulty: "INTERMEDIATE", lessonId: "lesson-mod02-bitwise" },
          { id: "mod02-ternary-precedence", moduleId: "mod-02", chapterId: "ch-02-02", title: "Ternary Operator & Operator Precedence", order: 8, difficulty: "INTERMEDIATE", lessonId: "lesson-mod02-ternary-precedence" },
        ],
      },
    ],
  },
  {
    id: "mod-03",
    number: 3,
    title: "Control Flow",
    description: "Control program execution with branching, modern switch expressions, loops, nested iterations, and jump statements.",
    milestoneTitle: "Algorithmic Control Flow Builder",
    estimatedHours: 4.0,
    prerequisites: ["mod-02"],
    chapters: [
      {
        id: "ch-03-01",
        moduleId: "mod-03",
        title: "Selection Statements",
        order: 1,
        topics: [
          { id: "mod03-if-else", moduleId: "mod-03", chapterId: "ch-03-01", title: "if, if-else, and else-if Ladder", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod03-if-else" },
          { id: "mod03-switch", moduleId: "mod-03", chapterId: "ch-03-01", title: "switch Statement & Switch Expressions", order: 2, difficulty: "BEGINNER", lessonId: "lesson-mod03-switch" },
        ],
      },
      {
        id: "ch-03-02",
        moduleId: "mod-03",
        title: "Iteration & Jump Statements",
        order: 2,
        topics: [
          { id: "mod03-while-dowhile", moduleId: "mod-03", chapterId: "ch-03-02", title: "while and do-while Loops", order: 3, difficulty: "BEGINNER", lessonId: "lesson-mod03-while-dowhile" },
          { id: "mod03-for-loop", moduleId: "mod-03", chapterId: "ch-03-02", title: "for Loop & Enhanced for-each Loop", order: 4, difficulty: "BEGINNER", lessonId: "lesson-mod03-for-loop" },
          { id: "mod03-nested-loops", moduleId: "mod-03", chapterId: "ch-03-02", title: "Nested Loops & Pattern Logic", order: 5, difficulty: "INTERMEDIATE", lessonId: "lesson-mod03-nested-loops" },
          { id: "mod03-jump", moduleId: "mod-03", chapterId: "ch-03-02", title: "break, continue, and return Statements", order: 6, difficulty: "BEGINNER", lessonId: "lesson-mod03-jump" },
        ],
      },
    ],
  },
  {
    id: "mod-04",
    number: 4,
    title: "Methods",
    description: "Decompose logic into reusable methods, understand call stacks, overloading, recursion, and varargs.",
    milestoneTitle: "Modular Decomposition & Recursion",
    estimatedHours: 3.5,
    prerequisites: ["mod-03"],
    chapters: [
      {
        id: "ch-04-01",
        moduleId: "mod-04",
        title: "Method Fundamentals",
        order: 1,
        topics: [
          { id: "mod04-defining-calling", moduleId: "mod-04", chapterId: "ch-04-01", title: "Defining & Calling Methods", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod04-defining-calling" },
          { id: "mod04-parameters-return", moduleId: "mod-04", chapterId: "ch-04-01", title: "Parameters, Arguments & Return Values", order: 2, difficulty: "BEGINNER", lessonId: "lesson-mod04-parameters-return" },
          { id: "mod04-pass-by-value", moduleId: "mod-04", chapterId: "ch-04-01", title: "Pass-by-Value & Call Stack", order: 3, difficulty: "INTERMEDIATE", lessonId: "lesson-mod04-pass-by-value" },
          { id: "mod04-overloading", moduleId: "mod-04", chapterId: "ch-04-01", title: "Method Overloading", order: 4, difficulty: "INTERMEDIATE", lessonId: "lesson-mod04-overloading" },
          { id: "mod04-recursion", moduleId: "mod-04", chapterId: "ch-04-01", title: "Recursion & Base Cases", order: 5, difficulty: "ADVANCED", lessonId: "lesson-mod04-recursion" },
          { id: "mod04-varargs", moduleId: "mod-04", chapterId: "ch-04-01", title: "Variable-Length Arguments (Varargs)", order: 6, difficulty: "INTERMEDIATE", lessonId: "lesson-mod04-varargs" },
        ],
      },
    ],
  },
  {
    id: "mod-05",
    number: 5,
    title: "Arrays",
    description: "Store and manipulate contiguous collections using 1D, 2D, jagged arrays, and java.util.Arrays.",
    milestoneTitle: "Indexed Data Structures & Matrix Algorithms",
    estimatedHours: 3.5,
    prerequisites: ["mod-04"],
    chapters: [
      {
        id: "ch-05-01",
        moduleId: "mod-05",
        title: "Working with Arrays",
        order: 1,
        topics: [
          { id: "mod05-1d-arrays", moduleId: "mod-05", chapterId: "ch-05-01", title: "1D Arrays: Declaration, Creation & Traversal", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod05-1d-arrays" },
          { id: "mod05-multidim-arrays", moduleId: "mod-05", chapterId: "ch-05-01", title: "2D & Multidimensional Arrays", order: 2, difficulty: "INTERMEDIATE", lessonId: "lesson-mod05-multidim-arrays" },
          { id: "mod05-jagged-arrays", moduleId: "mod-05", chapterId: "ch-05-01", title: "Jagged Arrays", order: 3, difficulty: "INTERMEDIATE", lessonId: "lesson-mod05-jagged-arrays" },
          { id: "mod05-arrays-utility", moduleId: "mod-05", chapterId: "ch-05-01", title: "java.util.Arrays & Common Algorithms", order: 4, difficulty: "INTERMEDIATE", lessonId: "lesson-mod05-arrays-utility" },
        ],
      },
    ],
  },
  {
    id: "mod-06",
    number: 6,
    title: "String",
    description: "Explore the String Constant Pool, immutability, string manipulation methods, and StringBuilder performance.",
    milestoneTitle: "Text Processing & Memory-Aware Strings",
    estimatedHours: 3.0,
    prerequisites: ["mod-05"],
    chapters: [
      {
        id: "ch-06-01",
        moduleId: "mod-06",
        title: "Strings in Java",
        order: 1,
        topics: [
          { id: "mod06-string-basics", moduleId: "mod-06", chapterId: "ch-06-01", title: "String Creation & String Constant Pool", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod06-string-basics" },
          { id: "mod06-immutability", moduleId: "mod-06", chapterId: "ch-06-01", title: "String Immutability", order: 2, difficulty: "INTERMEDIATE", lessonId: "lesson-mod06-immutability" },
          { id: "mod06-string-methods", moduleId: "mod-06", chapterId: "ch-06-01", title: "Essential String Methods", order: 3, difficulty: "BEGINNER", lessonId: "lesson-mod06-string-methods" },
          { id: "mod06-stringbuilder", moduleId: "mod-06", chapterId: "ch-06-01", title: "StringBuilder and StringBuffer", order: 4, difficulty: "INTERMEDIATE", lessonId: "lesson-mod06-stringbuilder" },
        ],
      },
    ],
  },
  {
    id: "mod-07",
    number: 7,
    title: "Object-Oriented Programming",
    description: "Design real-world systems using classes, objects, constructors, this, static members, encapsulation, and inner classes.",
    milestoneTitle: "Object-Oriented Architecture Designer",
    estimatedHours: 5.0,
    prerequisites: ["mod-06"],
    chapters: [
      {
        id: "ch-07-01",
        moduleId: "mod-07",
        title: "Classes & Objects",
        order: 1,
        topics: [
          { id: "mod07-classes-objects", moduleId: "mod-07", chapterId: "ch-07-01", title: "Classes, Objects & Memory Allocation", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod07-classes-objects" },
          { id: "mod07-constructors", moduleId: "mod-07", chapterId: "ch-07-01", title: "Constructors & Constructor Overloading", order: 2, difficulty: "BEGINNER", lessonId: "lesson-mod07-constructors" },
          { id: "mod07-this-keyword", moduleId: "mod-07", chapterId: "ch-07-01", title: "The this Keyword", order: 3, difficulty: "INTERMEDIATE", lessonId: "lesson-mod07-this-keyword" },
          { id: "mod07-static", moduleId: "mod-07", chapterId: "ch-07-01", title: "static Variables, Methods & Blocks", order: 4, difficulty: "INTERMEDIATE", lessonId: "lesson-mod07-static" },
          { id: "mod07-encapsulation", moduleId: "mod-07", chapterId: "ch-07-01", title: "Encapsulation & Access Modifiers", order: 5, difficulty: "INTERMEDIATE", lessonId: "lesson-mod07-encapsulation" },
          { id: "mod07-nested-classes", moduleId: "mod-07", chapterId: "ch-07-01", title: "Nested & Inner Classes", order: 6, difficulty: "ADVANCED", lessonId: "lesson-mod07-nested-classes" },
        ],
      },
    ],
  },
  {
    id: "mod-08",
    number: 8,
    title: "Inheritance",
    description: "Build class hierarchies with extends, super, method overriding, dynamic dispatch, abstract classes, and Object.",
    milestoneTitle: "Polymorphism & Class Hierarchy Architect",
    estimatedHours: 4.5,
    prerequisites: ["mod-07"],
    chapters: [
      {
        id: "ch-08-01",
        moduleId: "mod-08",
        title: "Inheritance & Polymorphism",
        order: 1,
        topics: [
          { id: "mod08-inheritance-basics", moduleId: "mod-08", chapterId: "ch-08-01", title: "extends & Types of Inheritance", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod08-inheritance-basics" },
          { id: "mod08-super-keyword", moduleId: "mod-08", chapterId: "ch-08-01", title: "The super Keyword & Constructor Chaining", order: 2, difficulty: "INTERMEDIATE", lessonId: "lesson-mod08-super-keyword" },
          { id: "mod08-overriding", moduleId: "mod-08", chapterId: "ch-08-01", title: "Method Overriding & @Override", order: 3, difficulty: "INTERMEDIATE", lessonId: "lesson-mod08-overriding" },
          { id: "mod08-dynamic-dispatch", moduleId: "mod-08", chapterId: "ch-08-01", title: "Dynamic Method Dispatch & Runtime Polymorphism", order: 4, difficulty: "ADVANCED", lessonId: "lesson-mod08-dynamic-dispatch" },
          { id: "mod08-abstract-final", moduleId: "mod-08", chapterId: "ch-08-01", title: "abstract Classes & final Classes/Methods", order: 5, difficulty: "INTERMEDIATE", lessonId: "lesson-mod08-abstract-final" },
          { id: "mod08-object-class", moduleId: "mod-08", chapterId: "ch-08-01", title: "The Object Class (toString, equals, hashCode)", order: 6, difficulty: "ADVANCED", lessonId: "lesson-mod08-object-class" },
        ],
      },
    ],
  },
  {
    id: "mod-09",
    number: 9,
    title: "Packages",
    description: "Organize large Java applications using packages, imports, static imports, and cross-package visibility.",
    milestoneTitle: "Modular Package & Namespace Organizer",
    estimatedHours: 2.0,
    prerequisites: ["mod-08"],
    chapters: [
      {
        id: "ch-09-01",
        moduleId: "mod-09",
        title: "Modularizing with Packages",
        order: 1,
        topics: [
          { id: "mod09-creating-packages", moduleId: "mod-09", chapterId: "ch-09-01", title: "Creating & Organizing Packages", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod09-creating-packages" },
          { id: "mod09-importing", moduleId: "mod-09", chapterId: "ch-09-01", title: "import, Static Imports & CLASSPATH", order: 2, difficulty: "BEGINNER", lessonId: "lesson-mod09-importing" },
          { id: "mod09-package-access", moduleId: "mod-09", chapterId: "ch-09-01", title: "Package-Private & protected Access", order: 3, difficulty: "INTERMEDIATE", lessonId: "lesson-mod09-package-access" },
        ],
      },
    ],
  },
  {
    id: "mod-10",
    number: 10,
    title: "Interfaces",
    description: "Design decoupled APIs with interfaces, multiple implementation, default/static methods, and functional interfaces.",
    milestoneTitle: "Contract-Driven & Functional Java Designer",
    estimatedHours: 3.5,
    prerequisites: ["mod-08"],
    chapters: [
      {
        id: "ch-10-01",
        moduleId: "mod-10",
        title: "Contracts & Multiple Inheritance",
        order: 1,
        topics: [
          { id: "mod10-interface-basics", moduleId: "mod-10", chapterId: "ch-10-01", title: "Defining & Implementing Interfaces", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod10-interface-basics" },
          { id: "mod10-multiple-interfaces", moduleId: "mod-10", chapterId: "ch-10-01", title: "Multiple Interface Implementation", order: 2, difficulty: "INTERMEDIATE", lessonId: "lesson-mod10-multiple-interfaces" },
          { id: "mod10-default-static", moduleId: "mod-10", chapterId: "ch-10-01", title: "default, static & private Interface Methods", order: 3, difficulty: "INTERMEDIATE", lessonId: "lesson-mod10-default-static" },
          { id: "mod10-functional-interfaces", moduleId: "mod-10", chapterId: "ch-10-01", title: "Functional Interfaces & Lambda Expressions", order: 4, difficulty: "ADVANCED", lessonId: "lesson-mod10-functional-interfaces" },
        ],
      },
    ],
  },
  {
    id: "mod-11",
    number: 11,
    title: "Enumerations",
    description: "Replace magic constants with type-safe enums, built-in enum methods, and rich enum constructors.",
    milestoneTitle: "Type-Safe Domain Modeling",
    estimatedHours: 2.0,
    prerequisites: ["mod-07"],
    chapters: [
      {
        id: "ch-11-01",
        moduleId: "mod-11",
        title: "Type-Safe Constants",
        order: 1,
        topics: [
          { id: "mod11-enum-basics", moduleId: "mod-11", chapterId: "ch-11-01", title: "Defining & Using enum", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod11-enum-basics" },
          { id: "mod11-enum-methods", moduleId: "mod-11", chapterId: "ch-11-01", title: "values(), valueOf(), ordinal() & switch", order: 2, difficulty: "INTERMEDIATE", lessonId: "lesson-mod11-enum-methods" },
          { id: "mod11-enum-constructors", moduleId: "mod-11", chapterId: "ch-11-01", title: "Enums with Fields, Constructors & Methods", order: 3, difficulty: "ADVANCED", lessonId: "lesson-mod11-enum-constructors" },
        ],
      },
    ],
  },
  {
    id: "mod-12",
    number: 12,
    title: "Autoboxing",
    description: "Understand wrapper classes, automatic boxing/unboxing, Integer caching, and null-unboxing pitfalls.",
    milestoneTitle: "Wrapper & Boxing Internals",
    estimatedHours: 2.0,
    prerequisites: ["mod-02", "mod-07"],
    chapters: [
      {
        id: "ch-12-01",
        moduleId: "mod-12",
        title: "Wrapper Classes & Boxing",
        order: 1,
        topics: [
          { id: "mod12-wrappers", moduleId: "mod-12", chapterId: "ch-12-01", title: "Wrapper Classes (Integer, Double, etc.)", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod12-wrappers" },
          { id: "mod12-autoboxing-unboxing", moduleId: "mod-12", chapterId: "ch-12-01", title: "Autoboxing & Auto-Unboxing", order: 2, difficulty: "INTERMEDIATE", lessonId: "lesson-mod12-autoboxing-unboxing" },
          { id: "mod12-caching-pitfalls", moduleId: "mod-12", chapterId: "ch-12-01", title: "Integer Caching (-128 to 127) & NPE Pitfalls", order: 3, difficulty: "ADVANCED", lessonId: "lesson-mod12-caching-pitfalls" },
        ],
      },
    ],
  },
  {
    id: "mod-13",
    number: 13,
    title: "Exception Handling",
    description: "Write resilient Java code using Throwable hierarchy, try-catch-finally, throw/throws, custom exceptions, and try-with-resources.",
    milestoneTitle: "Resilient Error-Handling Engineer",
    estimatedHours: 3.5,
    prerequisites: ["mod-08"],
    chapters: [
      {
        id: "ch-13-01",
        moduleId: "mod-13",
        title: "Errors & Exceptions",
        order: 1,
        topics: [
          { id: "mod13-hierarchy", moduleId: "mod-13", chapterId: "ch-13-01", title: "Exception Hierarchy: Checked vs Unchecked", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod13-hierarchy" },
          { id: "mod13-try-catch", moduleId: "mod-13", chapterId: "ch-13-01", title: "try, catch, Multi-Catch & finally", order: 2, difficulty: "BEGINNER", lessonId: "lesson-mod13-try-catch" },
          { id: "mod13-throw-throws", moduleId: "mod-13", chapterId: "ch-13-01", title: "throw, throws & Exception Propagation", order: 3, difficulty: "INTERMEDIATE", lessonId: "lesson-mod13-throw-throws" },
          { id: "mod13-custom-exceptions", moduleId: "mod-13", chapterId: "ch-13-01", title: "Custom Exceptions & Try-with-Resources", order: 4, difficulty: "ADVANCED", lessonId: "lesson-mod13-custom-exceptions" },
        ],
      },
    ],
  },
  {
    id: "mod-14",
    number: 14,
    title: "Multithreaded Programming",
    description: "Master concurrent execution: thread lifecycle, Runnable/Thread, synchronization, race conditions, and wait/notify.",
    milestoneTitle: "Java Concurrency & Multithreading Master",
    estimatedHours: 5.0,
    prerequisites: ["mod-10", "mod-13"],
    chapters: [
      {
        id: "ch-14-01",
        moduleId: "mod-14",
        title: "Concurrency Foundations",
        order: 1,
        topics: [
          { id: "mod14-thread-lifecycle", moduleId: "mod-14", chapterId: "ch-14-01", title: "Thread Lifecycle & States", order: 1, difficulty: "BEGINNER", lessonId: "lesson-mod14-thread-lifecycle" },
          { id: "mod14-creating-threads", moduleId: "mod-14", chapterId: "ch-14-01", title: "Creating Threads: Thread vs Runnable", order: 2, difficulty: "BEGINNER", lessonId: "lesson-mod14-creating-threads" },
          { id: "mod14-thread-methods", moduleId: "mod-14", chapterId: "ch-14-01", title: "sleep(), join(), Priorities & Daemon Threads", order: 3, difficulty: "INTERMEDIATE", lessonId: "lesson-mod14-thread-methods" },
          { id: "mod14-synchronization", moduleId: "mod-14", chapterId: "ch-14-01", title: "Race Conditions, synchronized & Locks", order: 4, difficulty: "ADVANCED", lessonId: "lesson-mod14-synchronization" },
          { id: "mod14-interthread", moduleId: "mod-14", chapterId: "ch-14-01", title: "Interthread Communication (wait, notify, notifyAll)", order: 5, difficulty: "ADVANCED", lessonId: "lesson-mod14-interthread" },
        ],
      },
    ],
  },
];

export function getAllTopics(): Topic[] {
  return CURRICULUM_MODULES.flatMap((m) => m.chapters.flatMap((c) => c.topics));
}

export function getModuleById(moduleId: string): CurriculumModule | undefined {
  return CURRICULUM_MODULES.find((m) => m.id === moduleId);
}

export function getTopicById(topicId: string): Topic | undefined {
  return getAllTopics().find((t) => t.id === topicId);
}
