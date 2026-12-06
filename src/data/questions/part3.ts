import type { Question } from "@/types";

export const QUESTIONS_PART_3: Question[] = [
  // ================= MODULE 09: PACKAGES =================
  {
    id: "q-09-01",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Package Statement Position",
    description: "Where must the `package` declaration appear in a `.java` source file?",
    options: [
      "As the very first non-comment statement in the file",
      "Right after `import` statements",
      "Inside the `public class` body",
      "Anywhere before `main()`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "As the very first non-comment statement in the file",
    testCases: [],
    hints: {
      hint1: "Order in a `.java` file is strict.",
      hint2: "`package` -> `import` -> `class`.",
      hint3: "First non-comment line.",
    },
    detailedExplanation: "If present, `package` must be the first non-comment statement in a `.java` file.",
    optimizedSolution: "// Correct Answer: First non-comment statement",
    relatedConcepts: ["Packages"],
    xpReward: 15,
  },
  {
    id: "q-09-02",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Wildcard Import Scope",
    description: "Does `import java.util.*;` also import classes inside `java.util.stream`?",
    options: [
      "No, wildcard imports only import direct classes in `java.util`, not subpackages",
      "Yes, `*` recursively imports all subpackages",
      "Only if `java.util.stream` has `public` classes",
      "Yes, in Java 17+",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "No, wildcard imports only import direct classes in `java.util`, not subpackages",
    testCases: [],
    hints: {
      hint1: "Packages in Java are flat namespaces, not hierarchical for `import`.",
      hint2: "You still need `import java.util.stream.*;` separately.",
      hint3: "No, `*` does not recurse into subpackages.",
    },
    detailedExplanation: "`import pkg.*;` only imports types directly inside `pkg`, never nested subpackages.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["import", "Subpackages"],
    xpReward: 20,
  },
  {
    id: "q-09-03",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Cross-Package Subclass Visibility",
    description: "Which access modifier allows a field in `pkgA.Parent` to be accessed by `pkgB.Child extends Parent` in a DIFFERENT package?",
    options: ["`protected` (or `public`)", "package-private (no modifier)", "`private`", "None"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "`protected` (or `public`)",
    testCases: [],
    hints: {
      hint1: "Package-private is blocked across different packages.",
      hint2: "`protected` specifically grants access to subclasses in other packages.",
      hint3: "`protected` (or `public`).",
    },
    detailedExplanation: "`protected` members are visible within the same package AND to subclasses in any package.",
    optimizedSolution: "// Correct Answer: protected (or public)",
    relatedConcepts: ["protected", "Package-private"],
    xpReward: 20,
  },

  // ================= MODULE 10: INTERFACES =================
  {
    id: "q-10-01",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "BEGINNER",
    format: "FIND_ERROR",
    title: "Interface Method Visibility",
    description: "Fix the compilation error when `Printer` implements `Printable` so it prints `Printing...`.",
    starterCode: `interface Printable {
    void print();
}

class Printer implements Printable {
    void print() {
        System.out.println("Printing...");
    }
}

public class Main {
    public static void main(String[] args) {
        Printable p = new Printer();
        p.print();
    }
}`,
    inputFormat: "None",
    outputFormat: "Printing...",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "Printing...",
    testCases: [{ input: "", expectedOutput: "Printing..." }],
    hints: {
      hint1: "Interface methods are implicitly `public abstract`.",
      hint2: "`void print()` in `Printer` has package-private visibility—narrower than `public`!",
      hint3: "Add `public` before `void print()` in `Printer`.",
    },
    detailedExplanation: "Overriding/implementing an interface method cannot reduce its visibility from `public` to package-private.",
    optimizedSolution: `interface Printable {
    void print();
}

class Printer implements Printable {
    public void print() {
        System.out.println("Printing...");
    }
}

public class Main {
    public static void main(String[] args) {
        Printable p = new Printer();
        p.print();
    }
}`,
    relatedConcepts: ["Interfaces", "Visibility"],
    xpReward: 25,
  },
  {
    id: "q-10-02",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Multi-Capability Device",
    description: "Implement both `Camera` (`takePhoto()`) and `Phone` (`call(String num)`) in `SmartPhone`. Read a number from stdin and print `Photo taken` then `Calling <num>`.",
    starterCode: `import java.util.Scanner;

interface Camera { void takePhoto(); }
interface Phone { void call(String num); }

// Implement SmartPhone

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String num = sc.next();
        // Call takePhoto() and call(num)
    }
}`,
    inputFormat: "Phone number string",
    outputFormat: "Two lines",
    constraints: "N/A",
    sampleInput: "555-0199",
    sampleOutput: `Photo taken
Calling 555-0199`,
    testCases: [
      { input: "555-0199", expectedOutput: "Photo taken\nCalling 555-0199" },
    ],
    hints: {
      hint1: "`class SmartPhone implements Camera, Phone`",
      hint2: "Mark both `takePhoto()` and `call(String num)` as `public`.",
      hint3: "Instantiate `SmartPhone sp = new SmartPhone(); sp.takePhoto(); sp.call(num);`",
    },
    detailedExplanation: "A single class can implement multiple interfaces separated by commas.",
    optimizedSolution: `import java.util.Scanner;

interface Camera { void takePhoto(); }
interface Phone { void call(String num); }

class SmartPhone implements Camera, Phone {
    public void takePhoto() { System.out.println("Photo taken"); }
    public void call(String num) { System.out.println("Calling " + num); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String num = sc.next();
        SmartPhone sp = new SmartPhone();
        sp.takePhoto();
        sp.call(num);
    }
}`,
    relatedConcepts: ["Multiple Interfaces"],
    xpReward: 30,
  },
  {
    id: "q-10-03",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Default Method Inheritance",
    description: "What does this code print?",
    codeSnippet: `interface Greet {
    default void hello() { System.out.println("Hello from Interface"); }
}
class EnglishGreet implements Greet {}
public class Main {
    public static void main(String[] args) {
        new EnglishGreet().hello();
    }
}`,
    expectedTextAnswer: "Hello from Interface",
    inputFormat: "None",
    outputFormat: "String",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "Hello from Interface",
    testCases: [],
    hints: {
      hint1: "`EnglishGreet` does not override `hello()`.",
      hint2: "It inherits the `default` implementation from `Greet`.",
      hint3: "`Hello from Interface`.",
    },
    detailedExplanation: "`default` interface methods provide a fallback implementation automatically inherited by implementing classes.",
    optimizedSolution: "// Output: Hello from Interface",
    relatedConcepts: ["default methods"],
    xpReward: 20,
  },
  {
    id: "q-10-04",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Lambda Calculator",
    description: "Use the `MathOp` functional interface with a lambda to compute `a * b + 10` for two integers read from stdin.",
    starterCode: `import java.util.Scanner;

@FunctionalInterface
interface MathOp {
    int compute(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        // Define MathOp lambda and print result
    }
}`,
    inputFormat: "Two integers a b",
    outputFormat: "a * b + 10",
    constraints: "-1000 <= a, b <= 1000",
    sampleInput: "3 4",
    sampleOutput: "22",
    testCases: [
      { input: "3 4", expectedOutput: "22" },
      { input: "5 0", expectedOutput: "10", isHidden: true },
    ],
    hints: {
      hint1: "Write `MathOp op = (x, y) -> x * y + 10;`.",
      hint2: "Invoke `op.compute(a, b)`.",
      hint3: "`System.out.println(op.compute(a, b));`",
    },
    detailedExplanation: "A lambda expression provides an inline implementation of a functional interface's single abstract method.",
    optimizedSolution: `import java.util.Scanner;

@FunctionalInterface
interface MathOp {
    int compute(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        MathOp op = (x, y) -> x * y + 10;
        System.out.println(op.compute(a, b));
    }
}`,
    relatedConcepts: ["FunctionalInterface", "Lambdas"],
    xpReward: 35,
  },

  // ================= MODULE 11: ENUMERATIONS =================
  {
    id: "q-11-01",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Comparing Enum Constants",
    description: "Why is `status == Status.ACTIVE` safe for comparing Java enums?",
    options: [
      "Each enum constant is a single unique instance (singleton) in the JVM",
      "Enums are primitive integers under the hood",
      "Java auto-converts `==` to `.equals()` only for enums",
      "Enums cannot be null",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "Each enum constant is a single unique instance (singleton) in the JVM",
    testCases: [],
    hints: {
      hint1: "Can you call `new Status()`? No.",
      hint2: "Only one object exists per enum constant.",
      hint3: "Singletons mean reference equality `==` is always accurate and null-safe.",
    },
    detailedExplanation: "Enum constants are singleton instances created once at class-loading time, making `==` both fast and null-safe.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["enum", "Singleton"],
    xpReward: 15,
  },
  {
    id: "q-11-02",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Enum ordinal() and valueOf()",
    description: "What does this code print?",
    codeSnippet: `enum Color { RED, GREEN, BLUE }
public class Main {
    public static void main(String[] args) {
        Color c = Color.valueOf("BLUE");
        System.out.println(c + " " + c.ordinal());
    }
}`,
    expectedTextAnswer: "BLUE 2",
    inputFormat: "None",
    outputFormat: "Enum name and ordinal",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "BLUE 2",
    testCases: [],
    hints: {
      hint1: "`ordinal()` is 0-indexed.",
      hint2: "RED=0, GREEN=1, BLUE=2.",
      hint3: "`BLUE 2`.",
    },
    detailedExplanation: "`Color.valueOf(\"BLUE\")` returns `Color.BLUE`, whose 0-based ordinal is `2`.",
    optimizedSolution: "// Output: BLUE 2",
    relatedConcepts: ["valueOf", "ordinal"],
    xpReward: 20,
  },
  {
    id: "q-11-03",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Planet Gravity Enum",
    description: "Define an enum `Coin` with `PENNY(1)`, `NICKEL(5)`, `DIME(10)`, `QUARTER(25)` and a `getValue()` method. Read a coin name from stdin and print its value.",
    starterCode: `import java.util.Scanner;

enum Coin {
    PENNY(1), NICKEL(5), DIME(10), QUARTER(25);
    // Add field, constructor, and getValue()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Coin c = Coin.valueOf(sc.next().toUpperCase());
        // Print c.getValue()
    }
}`,
    inputFormat: "Coin name",
    outputFormat: "Integer cents value",
    constraints: "Valid coin name",
    sampleInput: "DIME",
    sampleOutput: "10",
    testCases: [
      { input: "DIME", expectedOutput: "10" },
      { input: "QUARTER", expectedOutput: "25", isHidden: true },
    ],
    hints: {
      hint1: "Add `private final int value;`.",
      hint2: "Add constructor `Coin(int value) { this.value = value; }`.",
      hint3: "Add `public int getValue() { return value; }` and print `c.getValue()`.",
    },
    detailedExplanation: "Enums with fields and private constructors associate rich data directly with each constant.",
    optimizedSolution: `import java.util.Scanner;

enum Coin {
    PENNY(1), NICKEL(5), DIME(10), QUARTER(25);
    private final int value;
    Coin(int value) { this.value = value; }
    public int getValue() { return value; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Coin c = Coin.valueOf(sc.next().toUpperCase());
        System.out.println(c.getValue());
    }
}`,
    relatedConcepts: ["Enum Constructors"],
    xpReward: 35,
  },

  // ================= MODULE 12: AUTOBOXING =================
  {
    id: "q-12-01",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Parse & Sum String Numbers",
    description: "Read two numeric strings from stdin, parse them with `Integer.parseInt()`, and print their sum.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s1 = sc.next(), s2 = sc.next();
        // Parse and print sum
    }
}`,
    inputFormat: "Two numeric strings",
    outputFormat: "Integer sum",
    constraints: "Valid 32-bit integers",
    sampleInput: "42 58",
    sampleOutput: "100",
    testCases: [
      { input: "42 58", expectedOutput: "100" },
      { input: "-10 25", expectedOutput: "15", isHidden: true },
    ],
    hints: {
      hint1: "`Integer.parseInt(s1)` converts a String to `int`.",
      hint2: "Do the same for `s2` and add them.",
      hint3: "`System.out.println(Integer.parseInt(s1) + Integer.parseInt(s2));`",
    },
    detailedExplanation: "`Integer.parseInt` parses a decimal string into a primitive `int`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s1 = sc.next(), s2 = sc.next();
        System.out.println(Integer.parseInt(s1) + Integer.parseInt(s2));
    }
}`,
    relatedConcepts: ["Wrapper Classes", "parseInt"],
    xpReward: 20,
  },
  {
    id: "q-12-02",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Autoboxing Behind the Scenes",
    description: "When you write `Integer x = 50;`, what method does the Java compiler call behind the scenes?",
    options: [
      "Integer.valueOf(50)",
      "new Integer(50)",
      "Integer.parseInt(\"50\")",
      "x.intValue()",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "Integer.valueOf(50)",
    testCases: [],
    hints: {
      hint1: "Autoboxing uses the Integer cache when possible.",
      hint2: "`new Integer(50)` is deprecated and bypasses the cache.",
      hint3: "`Integer.valueOf(50)`.",
    },
    detailedExplanation: "The compiler translates `Integer x = 50;` into `Integer x = Integer.valueOf(50);`, which leverages the IntegerCache.",
    optimizedSolution: "// Correct Answer: Integer.valueOf(50)",
    relatedConcepts: ["Autoboxing", "valueOf"],
    xpReward: 25,
  },
  {
    id: "q-12-03",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Integer Cache Boundary",
    description: "What does this classic Java snippet print?",
    codeSnippet: `Integer a = 127, b = 127;
Integer c = 128, d = 128;
System.out.println((a == b) + " " + (c == d));`,
    expectedTextAnswer: "true false",
    inputFormat: "None",
    outputFormat: "Two booleans",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "true false",
    testCases: [],
    hints: {
      hint1: "Java's `IntegerCache` caches values from `-128` to `127`.",
      hint2: "127 is cached (same object reference); 128 is NOT cached (two different objects).",
      hint3: "`true false`.",
    },
    detailedExplanation: "Within [-128, 127], `Integer.valueOf()` returns cached singletons (`a == b` is `true`). Outside that range, new objects are allocated (`c == d` is `false`).",
    optimizedSolution: "// Output: true false",
    relatedConcepts: ["IntegerCache", "Autoboxing"],
    xpReward: 35,
  },

  // ================= MODULE 13: EXCEPTION HANDLING =================
  {
    id: "q-13-01",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Checked vs Unchecked Exception",
    description: "Which of the following is a **Checked Exception** (enforced by the compiler)?",
    options: [
      "java.io.IOException",
      "java.lang.NullPointerException",
      "java.lang.ArithmeticException",
      "java.lang.ArrayIndexOutOfBoundsException",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "java.io.IOException",
    testCases: [],
    hints: {
      hint1: "Subclasses of `RuntimeException` are unchecked.",
      hint2: "NPE, ArithmeticException, and ArrayIndexOutOfBoundsException all extend `RuntimeException`.",
      hint3: "`IOException` extends `Exception` directly (checked).",
    },
    detailedExplanation: "`IOException` is a checked exception; the compiler requires you to handle it with `try-catch` or declare `throws IOException`.",
    optimizedSolution: "// Correct Answer: java.io.IOException",
    relatedConcepts: ["Checked Exceptions", "RuntimeException"],
    xpReward: 15,
  },
  {
    id: "q-13-02",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Safe Division Handler",
    description: "Read two integers `a` and `b`. Print `a / b` inside a `try` block, or print `Cannot divide by zero` if `ArithmeticException` is caught.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        // Use try-catch
    }
}`,
    inputFormat: "Two integers a b",
    outputFormat: "Quotient or Cannot divide by zero",
    constraints: "N/A",
    sampleInput: "10 0",
    sampleOutput: "Cannot divide by zero",
    testCases: [
      { input: "10 0", expectedOutput: "Cannot divide by zero" },
      { input: "20 4", expectedOutput: "5", isHidden: true },
    ],
    hints: {
      hint1: "Wrap `System.out.println(a / b);` in `try { ... }`.",
      hint2: "Catch `ArithmeticException e`.",
      hint3: "Print `\"Cannot divide by zero\"` inside the `catch` block.",
    },
    detailedExplanation: "Integer division by zero throws `ArithmeticException`, which `try-catch` handles gracefully.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        try {
            System.out.println(a / b);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}`,
    relatedConcepts: ["try-catch", "ArithmeticException"],
    xpReward: 25,
  },
  {
    id: "q-13-03",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "finally Block Execution",
    description: "What does this method print when called from `main`?",
    codeSnippet: `static int test() {
    try {
        System.out.print("Try ");
        return 1;
    } finally {
        System.out.print("Finally ");
    }
}
public static void main(String[] args) {
    System.out.print(test());
}`,
    expectedTextAnswer: "Try Finally 1",
    inputFormat: "None",
    outputFormat: "String",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "Try Finally 1",
    testCases: [],
    hints: {
      hint1: "`try` prints `Try ` and prepares to return `1`.",
      hint2: "Before the method actually returns, `finally` MUST run!",
      hint3: "`Try Finally 1`.",
    },
    detailedExplanation: "The `finally` block executes even when `try` hits a `return` statement, before control returns to `main`.",
    optimizedSolution: "// Output: Try Finally 1",
    relatedConcepts: ["finally"],
    xpReward: 30,
  },
  {
    id: "q-13-04",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Age Validation Custom Exception",
    description: "Create `InvalidAgeException extends Exception`. Write `validate(int age)` that throws it with message `Too young` if `age < 18`, else prints `Eligible`. Read `age` from stdin and handle it in `main`.",
    starterCode: `import java.util.Scanner;

// Define InvalidAgeException

public class Main {
    static void validate(int age) throws InvalidAgeException {
        // throw if age < 18
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int age = sc.nextInt();
        try {
            validate(age);
        } catch (InvalidAgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    inputFormat: "Integer age",
    outputFormat: "Eligible or Too young",
    constraints: "0 <= age <= 120",
    sampleInput: "15",
    sampleOutput: "Too young",
    testCases: [
      { input: "15", expectedOutput: "Too young" },
      { input: "21", expectedOutput: "Eligible", isHidden: true },
    ],
    hints: {
      hint1: "`class InvalidAgeException extends Exception { InvalidAgeException(String m) { super(m); } }`",
      hint2: "In `validate`: `if (age < 18) throw new InvalidAgeException(\"Too young\");`",
      hint3: "Otherwise `System.out.println(\"Eligible\");`.",
    },
    detailedExplanation: "Extending `Exception` creates a checked custom exception that carries a domain-specific message.",
    optimizedSolution: `import java.util.Scanner;

class InvalidAgeException extends Exception {
    InvalidAgeException(String msg) { super(msg); }
}

public class Main {
    static void validate(int age) throws InvalidAgeException {
        if (age < 18) throw new InvalidAgeException("Too young");
        System.out.println("Eligible");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            validate(sc.nextInt());
        } catch (InvalidAgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    relatedConcepts: ["Custom Exceptions", "throw", "throws"],
    xpReward: 40,
  },

  // ================= MODULE 14: MULTITHREADED PROGRAMMING =================
  {
    id: "q-14-01",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Initial Thread State",
    description: "After `Thread t = new Thread(() -> {});` (before calling `t.start()`), what does `t.getState()` return?",
    options: ["NEW", "RUNNABLE", "WAITING", "TERMINATED"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "NEW",
    testCases: [],
    hints: {
      hint1: "The thread has been instantiated, but `start()` has not been called yet.",
      hint2: "Look at the 6 `Thread.State` enum values.",
      hint3: "`NEW`.",
    },
    detailedExplanation: "A thread is in the `NEW` state until `start()` is invoked.",
    optimizedSolution: "// Correct Answer: NEW",
    relatedConcepts: ["Thread.State"],
    xpReward: 15,
  },
  {
    id: "q-14-02",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "start() vs run()",
    description: "What happens if you call `t.run()` directly instead of `t.start()`?",
    options: [
      "The `run()` method executes synchronously on the current thread without spawning a new thread",
      "A new OS thread is created normally",
      "It throws `IllegalThreadStateException`",
      "The JVM crashes",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "The `run()` method executes synchronously on the current thread without spawning a new thread",
    testCases: [],
    hints: {
      hint1: "`run()` is just a regular Java method on `Thread`.",
      hint2: "Only `start()` asks the JVM to allocate a new call stack and thread.",
      hint3: "Option 1.",
    },
    detailedExplanation: "Calling `t.run()` executes it like any normal method on the caller's thread; `t.start()` is required to launch a concurrent thread.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["start vs run"],
    xpReward: 25,
  },
  {
    id: "q-14-03",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Wait for Worker Thread with join()",
    description: "Create a worker `Thread` that prints `Worker Done`, start it, wait for it using `join()`, and then print `Main Done`.",
    starterCode: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> System.out.println("Worker Done"));
        // Start worker and wait with join()
        System.out.println("Main Done");
    }
}`,
    inputFormat: "None",
    outputFormat: "Worker Done\\nMain Done",
    constraints: "Must use join() so order is deterministic.",
    sampleInput: "",
    sampleOutput: `Worker Done
Main Done`,
    testCases: [
      { input: "", expectedOutput: "Worker Done\nMain Done" },
    ],
    hints: {
      hint1: "Call `worker.start();` first.",
      hint2: "Then call `worker.join();` before printing `Main Done`.",
      hint3: "`worker.start(); worker.join();`",
    },
    detailedExplanation: "`worker.join()` blocks the `main` thread until `worker` finishes execution.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> System.out.println("Worker Done"));
        worker.start();
        worker.join();
        System.out.println("Main Done");
    }
}`,
    relatedConcepts: ["join()", "Thread Coordination"],
    xpReward: 30,
  },
  {
    id: "q-14-04",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Thread-Safe Synchronized Counter",
    description: "Fix/complete `Counter.inc()` using `synchronized` so two threads each incrementing 1000 times always produce `2000`.",
    starterCode: `class Counter {
    int count = 0;
    // Make inc() thread-safe
    void inc() {
        count++;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter c = new Counter();
        Runnable task = () -> { for (int i = 0; i < 1000; i++) c.inc(); };
        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(c.count);
    }
}`,
    inputFormat: "None",
    outputFormat: "2000",
    constraints: "Must use synchronized",
    sampleInput: "",
    sampleOutput: "2000",
    testCases: [{ input: "", expectedOutput: "2000" }],
    hints: {
      hint1: "Without synchronization, `count++` is non-atomic and suffers race conditions.",
      hint2: "Add the `synchronized` keyword to `inc()`.",
      hint3: "`synchronized void inc() { count++; }`",
    },
    detailedExplanation: "`synchronized` acquires the intrinsic monitor lock on `c`, preventing concurrent read-modify-write races.",
    optimizedSolution: `class Counter {
    int count = 0;
    synchronized void inc() {
        count++;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter c = new Counter();
        Runnable task = () -> { for (int i = 0; i < 1000; i++) c.inc(); };
        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(c.count);
    }
}`,
    relatedConcepts: ["synchronized", "Race Condition"],
    xpReward: 45,
  },
  {
    id: "q-14-05",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "wait() vs sleep() Lock Behavior",
    description: "What is the key difference between `wait()` and `Thread.sleep()` regarding monitor locks?",
    options: [
      "`wait()` releases the monitor lock; `Thread.sleep()` keeps the lock",
      "`Thread.sleep()` releases the monitor lock; `wait()` keeps it",
      "Both release all held locks",
      "Neither can be interrupted",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "`wait()` releases the monitor lock; `Thread.sleep()` keeps the lock",
    testCases: [],
    hints: {
      hint1: "If `wait()` kept the lock, no other thread could ever enter `synchronized` to call `notify()`!",
      hint2: "So `wait()` MUST release the lock.",
      hint3: "Option 1.",
    },
    detailedExplanation: "`wait()` releases the object's monitor lock so another thread can acquire it and call `notify()`/`notifyAll()`; `sleep()` retains all locks.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["wait", "notify", "sleep"],
    xpReward: 30,
  },
];
