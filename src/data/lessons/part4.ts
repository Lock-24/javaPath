import type { Lesson } from "@/types";

export const LESSONS_PART_4: Lesson[] = [
  // ================= MODULE 11: ENUMERATIONS =================
  {
    id: "lesson-mod11-enum-basics",
    moduleId: "mod-11",
    chapterId: "ch-11-01",
    topicId: "mod11-enum-basics",
    title: "Defining & Using enum",
    difficulty: "BEGINNER",
    estimatedMinutes: 7,
    prerequisites: ["lesson-mod07-classes-objects"],
    introduction:
      "An `enum` (enumeration) is a special Java type representing a fixed set of named constants, providing compile-time type safety.",
    simpleExplanation:
      "Instead of passing fragile strings like `\"PENDING\"` or integers like `1`, an `enum OrderStatus { PENDING, SHIPPED, DELIVERED }` guarantees only valid values can ever be used.",
    whyItMatters:
      "Eliminates invalid state bugs and makes `switch` statements self-documenting.",
    syntax: `enum Day { MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY }`,
    codeExamples: [
      {
        title: "Type-Safe Status Enum",
        code: `enum Status { PENDING, IN_PROGRESS, COMPLETED }

public class EnumDemo {
    public static void main(String[] args) {
        Status current = Status.IN_PROGRESS;
        System.out.println("Current status: " + current);
        System.out.println("Is done? " + (current == Status.COMPLETED));
    }
}`,
        lineByLine: [
          { line: "Status current = Status.IN_PROGRESS;", explanation: "Enum constants are accessed via the enum type name." },
          { line: "current == Status.COMPLETED", explanation: "Enums are singletons, so `==` comparison is safe and null-safe!" },
        ],
        expectedOutput: `Current status: IN_PROGRESS
Is done? false`,
      },
    ],
    realWorldApplications: [
      "Order states, user roles, HTTP methods, days/months, and difficulty levels.",
    ],
    visualExplanation: {
      summary: "Every enum constant is a `public static final` singleton instance of the enum class.",
      diagramType: "table",
      nodes: [
        { label: "Type-Safe", detail: "Compiler rejects invalid values." },
        { label: "`==` Safe", detail: "Each constant is a single JVM instance." },
      ],
    },
    commonMistakes: [
      { mistake: "Trying to instantiate an enum with `new Status()`.", fix: "Enum constructors are implicitly `private`; you cannot use `new`." },
    ],
    interviewConcepts: [
      "Can an enum extend a class? No (it implicitly extends `java.lang.Enum`), but it CAN implement interfaces.",
    ],
    quickRevisionNotes: [
      "Use `==` to compare enum values.",
    ],
    relatedQuestionIds: ["q-11-01"],
  },
  {
    id: "lesson-mod11-enum-methods",
    moduleId: "mod-11",
    chapterId: "ch-11-01",
    topicId: "mod11-enum-methods",
    title: "values(), valueOf(), ordinal() & switch",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod11-enum-basics"],
    introduction:
      "Every Java `enum` automatically receives `values()` (array of all constants), `valueOf(String)` (parses a string), and `ordinal()` (zero-based declaration index).",
    simpleExplanation:
      "`values()` lets you loop over every option, `valueOf(\"HIGH\")` converts text input into an enum constant, and `switch` works cleanly with enum constants.",
    whyItMatters:
      "Essential for serializing/deserializing API payloads and building dropdowns.",
    syntax: `for (Priority p : Priority.values()) { ... }
Priority p = Priority.valueOf("HIGH");`,
    codeExamples: [
      {
        title: "Iterating and Switching on Enums",
        code: `enum Level { LOW, MEDIUM, HIGH }

public class EnumMethodsDemo {
    public static void main(String[] args) {
        for (Level lvl : Level.values()) {
            System.out.println(lvl + " (ordinal " + lvl.ordinal() + ")");
        }
        Level parsed = Level.valueOf("HIGH");
        System.out.println("Parsed: " + parsed);
    }
}`,
        lineByLine: [
          { line: "Level.values()", explanation: "Returns `{LOW, MEDIUM, HIGH}` in declaration order." },
          { line: "lvl.ordinal()", explanation: "Returns 0, 1, 2." },
          { line: "Level.valueOf(\"HIGH\")", explanation: "Throws `IllegalArgumentException` if string doesn't match exactly." },
        ],
        expectedOutput: `LOW (ordinal 0)
MEDIUM (ordinal 1)
HIGH (ordinal 2)
Parsed: HIGH`,
      },
    ],
    realWorldApplications: [
      "Parsing JSON/CLI string flags into strongly typed enums.",
    ],
    visualExplanation: {
      summary: "Built-in enum methods: `values()`, `valueOf(name)`, `name()`, `ordinal()`.",
      diagramType: "table",
      nodes: [
        { label: "values()", detail: "Returns all constants as an array." },
        { label: "valueOf(str)", detail: "Case-sensitive lookup by constant name." },
        { label: "ordinal()", detail: "0-based position (avoid storing in DBs!)." },
      ],
    },
    commonMistakes: [
      { mistake: "Persisting `ordinal()` in a database.", fix: "Reordering enum constants shifts ordinals; store `.name()` or an explicit code field instead." },
    ],
    interviewConcepts: [
      "Why `ordinal()` should not be used for persistent storage.",
    ],
    quickRevisionNotes: [
      "`valueOf()` is case-sensitive and throws `IllegalArgumentException` on mismatch.",
    ],
    relatedQuestionIds: ["q-11-02"],
  },
  {
    id: "lesson-mod11-enum-constructors",
    moduleId: "mod-11",
    chapterId: "ch-11-01",
    topicId: "mod11-enum-constructors",
    title: "Enums with Fields, Constructors & Methods",
    difficulty: "ADVANCED",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod11-enum-methods"],
    introduction:
      "Java enums are full classes—they can have `private` constructors, instance fields, and custom methods.",
    simpleExplanation:
      "You can attach rich metadata to each constant, such as `Planet.EARTH` knowing its mass and radius, or `HttpStatus.NOT_FOUND` knowing code `404`.",
    whyItMatters:
      "Keeps domain constants and their associated data/behavior in one cohesive place.",
    syntax: `enum HttpCode {
    OK(200), NOT_FOUND(404);
    private final int code;
    HttpCode(int code) { this.code = code; }
    public int getCode() { return code; }
}`,
    codeExamples: [
      {
        title: "Rich Enum with Constructor and Method",
        code: `enum HttpStatus {
    OK(200, "Success"),
    NOT_FOUND(404, "Not Found"),
    SERVER_ERROR(500, "Internal Error");

    private final int code;
    private final String label;

    HttpStatus(int code, String label) {
        this.code = code;
        this.label = label;
    }

    public int getCode() { return code; }
    public String getLabel() { return label; }
}

public class RichEnumDemo {
    public static void main(String[] args) {
        HttpStatus s = HttpStatus.NOT_FOUND;
        System.out.println(s.getCode() + " - " + s.getLabel());
    }
}`,
        lineByLine: [
          { line: "OK(200, \"Success\"),", explanation: "Passes arguments to the private `HttpStatus` constructor." },
          { line: "private final int code;", explanation: "Stores per-constant data." },
        ],
        expectedOutput: `404 - Not Found`,
      },
    ],
    realWorldApplications: [
      "HTTP status codes, currency codes, error enums with error codes.",
    ],
    visualExplanation: {
      summary: "Constants must be listed first (ending with `;`) before any fields, constructors, or methods.",
      diagramType: "flow",
      nodes: [
        { label: "1. Enum Constants;", detail: "Must appear first, ending with semicolon." },
        { label: "2. Fields & Constructor", detail: "Constructor is implicitly private." },
        { label: "3. Methods", detail: "Expose getters or behavior." },
      ],
    },
    commonMistakes: [
      { mistake: "Forgetting the semicolon `;` after the constant list when adding fields.", fix: "End the constant list with `;` before declaring fields/methods." },
    ],
    interviewConcepts: [
      "Implementing Strategy pattern using abstract methods inside an enum.",
    ],
    quickRevisionNotes: [
      "Enum constructors are always `private` (explicitly or implicitly).",
    ],
    relatedQuestionIds: ["q-11-03"],
  },

  // ================= MODULE 12: AUTOBOXING =================
  {
    id: "lesson-mod12-wrappers",
    moduleId: "mod-12",
    chapterId: "ch-12-01",
    topicId: "mod12-wrappers",
    title: "Wrapper Classes (Integer, Double, etc.)",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod02-primitives", "lesson-mod07-classes-objects"],
    introduction:
      "Every primitive type has a corresponding **Wrapper Class** in `java.lang`: `Byte`, `Short`, `Integer`, `Long`, `Float`, `Double`, `Character`, and `Boolean`.",
    simpleExplanation:
      "Generics and collections like `ArrayList<Integer>` cannot store raw primitives like `int`—they need objects. Wrapper classes wrap a primitive inside an immutable object and also provide handy parsing methods like `Integer.parseInt(\"42\")`.",
    whyItMatters:
      "Required for Java Collections, Generics, nullable numbers, and string-to-number parsing.",
    syntax: `int n = Integer.parseInt("123");
double d = Double.parseDouble("3.14");`,
    codeExamples: [
      {
        title: "Parsing Strings with Wrapper Utilities",
        code: `public class WrapperDemo {
    public static void main(String[] args) {
        int age = Integer.parseInt("25");
        double price = Double.parseDouble("19.99");
        System.out.println("Next year: " + (age + 1));
        System.out.println("Price: " + price);
        System.out.println("Max int: " + Integer.MAX_VALUE);
    }
}`,
        lineByLine: [
          { line: "Integer.parseInt(\"25\")", explanation: "Converts a numeric String into a primitive `int`." },
          { line: "Integer.MAX_VALUE", explanation: "Constant holding 2,147,483,647." },
        ],
        expectedOutput: `Next year: 26
Price: 19.99
Max int: 2147483647`,
      },
    ],
    realWorldApplications: [
      "Parsing form inputs, CLI arguments, and storing numbers in `List<Integer>` / `Map<String, Integer>`.",
    ],
    visualExplanation: {
      summary: "All numeric wrappers extend `Number` and are immutable.",
      diagramType: "table",
      nodes: [
        { label: "int -> Integer", detail: "parseInt(), valueOf(), MAX_VALUE" },
        { label: "char -> Character", detail: "isDigit(), isLetter(), toUpperCase()" },
        { label: "double -> Double", detail: "parseDouble(), isNaN()" },
      ],
    },
    commonMistakes: [
      { mistake: "Calling `Integer.parseInt(\"12a\")` without handling `NumberFormatException`.", fix: "Validate input or wrap in `try-catch(NumberFormatException e)`." },
    ],
    interviewConcepts: [
      "Difference between `Integer.parseInt()` (returns `int`) and `Integer.valueOf()` (returns `Integer`).",
    ],
    quickRevisionNotes: [
      "Wrapper classes are immutable.",
    ],
    relatedQuestionIds: ["q-12-01"],
  },
  {
    id: "lesson-mod12-autoboxing-unboxing",
    moduleId: "mod-12",
    chapterId: "ch-12-01",
    topicId: "mod12-autoboxing-unboxing",
    title: "Autoboxing & Auto-Unboxing",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod12-wrappers"],
    introduction:
      "**Autoboxing** is the compiler's automatic conversion of a primitive to its wrapper (`int` -> `Integer`). **Auto-unboxing** converts a wrapper back to its primitive (`Integer` -> `int`).",
    simpleExplanation:
      "You can write `Integer obj = 10;` instead of `Integer.valueOf(10)`, and `int x = obj;` instead of `obj.intValue()`. The compiler inserts those calls behind the scenes.",
    whyItMatters:
      "Makes working with `List<Integer>` seamless, though hidden boxing inside hot loops can hurt performance.",
    syntax: `Integer boxed = 42;   // autoboxing: Integer.valueOf(42)
int unboxed = boxed;  // auto-unboxing: boxed.intValue()`,
    codeExamples: [
      {
        title: "Autoboxing in Collections & Arithmetic",
        code: `import java.util.ArrayList;

public class BoxingDemo {
    public static void main(String[] args) {
        ArrayList<Integer> list = new ArrayList<>();
        list.add(10); // autoboxes int 10 -> Integer
        list.add(20);
        int sum = list.get(0) + list.get(1); // auto-unboxes to int
        System.out.println("Sum: " + sum);
    }
}`,
        lineByLine: [
          { line: "list.add(10);", explanation: "Compiler rewrites as `list.add(Integer.valueOf(10))`." },
          { line: "list.get(0) + list.get(1)", explanation: "Unboxes both `Integer`s to `int` before `+`." },
        ],
        expectedOutput: `Sum: 30`,
      },
    ],
    realWorldApplications: [
      "Collections, Streams, and generic APIs.",
    ],
    visualExplanation: {
      summary: "Autoboxing happens at compile time via `Wrapper.valueOf()` and `wrapper.xxxValue()`.",
      diagramType: "flow",
      nodes: [
        { label: "int -> Integer", detail: "Autoboxing via Integer.valueOf(x)" },
        { label: "Integer -> int", detail: "Auto-unboxing via obj.intValue()" },
      ],
    },
    commonMistakes: [
      { mistake: "Using `Long sum = 0L; sum += i;` in a million-iteration loop.", fix: "Repeatedly unboxes and re-boxes! Use primitive `long sum = 0L;`." },
    ],
    interviewConcepts: [
      "Performance impact of unnecessary autoboxing in loops.",
    ],
    quickRevisionNotes: [
      "Use primitives for math-heavy loops; wrappers for Collections/Generics.",
    ],
    relatedQuestionIds: ["q-12-02"],
  },
  {
    id: "lesson-mod12-caching-pitfalls",
    moduleId: "mod-12",
    chapterId: "ch-12-01",
    topicId: "mod12-caching-pitfalls",
    title: "Integer Caching (-128 to 127) & NPE Pitfalls",
    difficulty: "ADVANCED",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod12-autoboxing-unboxing"],
    introduction:
      "Java caches `Integer` objects for values from **-128 to 127**. Comparing `Integer`s with `==` works inside that range by coincidence, and fails outside it! Also, unboxing a `null` wrapper throws `NullPointerException`.",
    simpleExplanation:
      "`Integer a = 100, b = 100; a == b` is `true` (cached!). `Integer x = 200, y = 200; x == y` is `false` (two separate objects!). Always use `.equals()` for wrappers.",
    whyItMatters:
      "Classic Java interview trap and a frequent source of subtle production bugs.",
    syntax: `Integer x = 200, y = 200;
System.out.println(x == y);      // false!
System.out.println(x.equals(y)); // true!`,
    codeExamples: [
      {
        title: "Integer Cache Behavior",
        code: `public class IntegerCacheDemo {
    public static void main(String[] args) {
        Integer a = 127, b = 127;
        Integer c = 128, d = 128;
        System.out.println("127 == 127: " + (a == b));
        System.out.println("128 == 128: " + (c == d));
        System.out.println("128 equals 128: " + c.equals(d));
    }
}`,
        lineByLine: [
          { line: "a == b", explanation: "127 is within [-128, 127], so `Integer.valueOf(127)` returns the same cached instance." },
          { line: "c == d", explanation: "128 is outside the cache, so two distinct objects are created -> `false`." },
        ],
        expectedOutput: `127 == 127: true
128 == 128: false
128 equals 128: true`,
      },
    ],
    realWorldApplications: [
      "Preventing bugs when comparing database IDs (`Long`/`Integer`) with `==`.",
    ],
    visualExplanation: {
      summary: "IntegerCache stores [-128, 127]. Outside this range, `new Integer` instances are allocated.",
      diagramType: "memory",
      nodes: [
        { label: "Cache [-128..127]", detail: "Shared singleton Integer objects." },
        { label: "Null Unboxing", detail: "Integer x = null; int y = x; -> NullPointerException!" },
      ],
    },
    commonMistakes: [
      { mistake: "Comparing `Integer` IDs with `==`.", fix: "Always use `.equals()` or `Objects.equals(a, b)`." },
    ],
    interviewConcepts: [
      "Why `127 == 127` is true and `128 == 128` is false for `Integer`.",
      "Why unboxing `null` throws `NullPointerException`.",
    ],
    quickRevisionNotes: [
      "NEVER use `==` to compare Wrapper objects.",
    ],
    relatedQuestionIds: ["q-12-03"],
  },

  // ================= MODULE 13: EXCEPTION HANDLING =================
  {
    id: "lesson-mod13-hierarchy",
    moduleId: "mod-13",
    chapterId: "ch-13-01",
    topicId: "mod13-hierarchy",
    title: "Exception Hierarchy: Checked vs Unchecked",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod08-inheritance-basics"],
    introduction:
      "All errors and exceptions inherit from `java.lang.Throwable`, which splits into `Error` (serious JVM failures) and `Exception` (recoverable conditions).",
    simpleExplanation:
      "**Checked exceptions** (like `IOException`) must be caught or declared with `throws`—the compiler checks! **Unchecked exceptions** (`RuntimeException` subclasses like `NullPointerException`, `ArithmeticException`) happen due to logic bugs and don't require `throws`.",
    whyItMatters:
      "Knowing the hierarchy tells you which failures to handle gracefully vs fix in code.",
    syntax: `// Checked: IOException, SQLException
// Unchecked: NullPointerException, ArrayIndexOutOfBoundsException
// Error: OutOfMemoryError, StackOverflowError`,
    codeExamples: [
      {
        title: "Handling an Unchecked ArithmeticException",
        code: `public class HierarchyDemo {
    public static void main(String[] args) {
        try {
            int res = 10 / 0;
            System.out.println(res);
        } catch (ArithmeticException e) {
            System.out.println("Caught unchecked exception: " + e.getMessage());
        }
    }
}`,
        lineByLine: [
          { line: "int res = 10 / 0;", explanation: "Throws `ArithmeticException` (subclass of `RuntimeException`)." },
          { line: "catch (ArithmeticException e)", explanation: "Gracefully catches the exception instead of crashing." },
        ],
        expectedOutput: `Caught unchecked exception: / by zero`,
      },
    ],
    realWorldApplications: [
      "Returning clean HTTP 400/500 responses instead of crashing a server.",
    ],
    visualExplanation: {
      summary: "Throwable -> Error | Exception (-> Checked | RuntimeException).",
      diagramType: "hierarchy",
      nodes: [
        { label: "Throwable", detail: "Root of all exceptions and errors." },
        { label: "Error", detail: "JVM-level (OutOfMemoryError) — do not catch." },
        { label: "Checked Exception", detail: "Compile-time enforced (IOException)." },
        { label: "RuntimeException (Unchecked)", detail: "Programming bugs (NPE, IndexOutOfBounds)." },
      ],
      visualizationId: "vis-exception-handling",
    },
    commonMistakes: [
      { mistake: "Catching `Throwable` or `Error`.", fix: "Only catch specific `Exception` types you can meaningfully handle." },
    ],
    interviewConcepts: [
      "Checked vs Unchecked exceptions vs Error.",
    ],
    quickRevisionNotes: [
      "Checked = compile-time enforced; Unchecked = `RuntimeException`.",
    ],
    relatedQuestionIds: ["q-13-01"],
  },
  {
    id: "lesson-mod13-try-catch",
    moduleId: "mod-13",
    chapterId: "ch-13-01",
    topicId: "mod13-try-catch",
    title: "try, catch, Multi-Catch & finally",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod13-hierarchy"],
    introduction:
      "`try` wraps risky code, `catch` handles specific exceptions, and `finally` runs cleanup code **always**—whether an exception occurred or not.",
    simpleExplanation:
      "When an exception occurs in `try`, remaining lines in `try` are skipped, the matching `catch` runs, and then `finally` executes.",
    whyItMatters:
      "Guarantees resources (locks, connections) are cleaned up even when errors occur.",
    syntax: `try {
    // risky code
} catch (NumberFormatException | ArithmeticException e) {
    // multi-catch
} finally {
    // always runs
}`,
    codeExamples: [
      {
        title: "try-catch-finally Flow",
        code: `public class TryCatchDemo {
    public static void main(String[] args) {
        try {
            int val = Integer.parseInt("abc");
            System.out.println(val);
        } catch (NumberFormatException e) {
            System.out.println("Invalid number format!");
        } finally {
            System.out.println("Cleanup complete.");
        }
    }
}`,
        lineByLine: [
          { line: "Integer.parseInt(\"abc\")", explanation: "Throws `NumberFormatException`." },
          { line: "finally { ... }", explanation: "Executes regardless of whether `try` succeeded or `catch` ran." },
        ],
        expectedOutput: `Invalid number format!
Cleanup complete.`,
      },
    ],
    realWorldApplications: [
      "Releasing locks, closing streams, and rolling back transactions.",
    ],
    visualExplanation: {
      summary: "Catch blocks must be ordered from most specific subclass to most general superclass.",
      diagramType: "flow",
      nodes: [
        { label: "try", detail: "Runs until exception or completion." },
        { label: "catch", detail: "First matching handler executes." },
        { label: "finally", detail: "Always executes (unless JVM exits)." },
      ],
    },
    commonMistakes: [
      { mistake: "Putting `catch (Exception e)` before `catch (ArithmeticException e)`.", fix: "Unreachable catch block compile error! Put specific exceptions first." },
    ],
    interviewConcepts: [
      "Does `finally` run if `try` has a `return` statement? Yes, `finally` runs right before returning.",
    ],
    quickRevisionNotes: [
      "Most specific `catch` first, general `Exception` last.",
    ],
    relatedQuestionIds: ["q-13-02"],
  },
  {
    id: "lesson-mod13-throw-throws",
    moduleId: "mod-13",
    chapterId: "ch-13-01",
    topicId: "mod13-throw-throws",
    title: "throw, throws & Exception Propagation",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod13-try-catch"],
    introduction:
      "`throw` explicitly throws an exception instance. `throws` in a method signature warns callers that the method might propagate a checked exception up the call stack.",
    simpleExplanation:
      "`throw` = actually throwing the ball (`throw new IllegalArgumentException(...)`). `throws` = putting a warning label on the method (`void readFile() throws IOException`).",
    whyItMatters:
      "Lets low-level helpers delegate error handling to higher-level controllers.",
    syntax: `static void validateAge(int age) throws IllegalArgumentException {
    if (age < 0) throw new IllegalArgumentException("Age cannot be negative");
}`,
    codeExamples: [
      {
        title: "Throwing and Propagating Exceptions",
        code: `public class ThrowDemo {
    static void checkPositive(int n) {
        if (n <= 0) {
            throw new IllegalArgumentException("Must be positive: " + n);
        }
        System.out.println("Valid: " + n);
    }

    public static void main(String[] args) {
        try {
            checkPositive(-5);
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,
        lineByLine: [
          { line: "throw new IllegalArgumentException(...);", explanation: "Creates and throws the exception, unwinding `checkPositive`." },
          { line: "catch (IllegalArgumentException e)", explanation: "Catches the propagated exception in `main`." },
        ],
        expectedOutput: `Error: Must be positive: -5`,
      },
    ],
    realWorldApplications: [
      "Input validation and REST API global exception handlers.",
    ],
    visualExplanation: {
      summary: "If a method doesn't catch an exception, it propagates down the Call Stack until a caller catches it.",
      diagramType: "flow",
      nodes: [
        { label: "throw", detail: "Used inside method body with an instance." },
        { label: "throws", detail: "Used in method signature with exception class names." },
      ],
    },
    commonMistakes: [
      { mistake: "Swallowing exceptions silently with an empty `catch (Exception e) {}`.", fix: "Always log, handle, or rethrow." },
    ],
    interviewConcepts: [
      "`throw` vs `throws`.",
      "Exception propagation across the call stack.",
    ],
    quickRevisionNotes: [
      "`throw` throws 1 object; `throws` declares 1+ classes.",
    ],
    relatedQuestionIds: ["q-13-03"],
  },
  {
    id: "lesson-mod13-custom-exceptions",
    moduleId: "mod-13",
    chapterId: "ch-13-01",
    topicId: "mod13-custom-exceptions",
    title: "Custom Exceptions & Try-with-Resources",
    difficulty: "ADVANCED",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod13-throw-throws"],
    introduction:
      "You can define domain-specific exceptions by extending `Exception` (checked) or `RuntimeException` (unchecked). **Try-with-resources** automatically closes `AutoCloseable` resources when the `try` block exits.",
    simpleExplanation:
      "`InsufficientFundsException` communicates business intent far better than a generic `RuntimeException`. And `try (Scanner sc = ...)` closes `sc` automatically without needing a `finally` block!",
    whyItMatters:
      "Clean domain error modeling and leak-free resource management.",
    syntax: `class InsufficientFundsException extends Exception {
    InsufficientFundsException(String msg) { super(msg); }
}`,
    codeExamples: [
      {
        title: "Custom Exception in Action",
        code: `class InsufficientFundsException extends RuntimeException {
    InsufficientFundsException(String msg) { super(msg); }
}

public class CustomExDemo {
    static void withdraw(double balance, double amt) {
        if (amt > balance) {
            throw new InsufficientFundsException("Short by $" + (amt - balance));
        }
        System.out.println("Withdrawn: $" + amt);
    }

    public static void main(String[] args) {
        try {
            withdraw(100, 150);
        } catch (InsufficientFundsException e) {
            System.out.println("Declined: " + e.getMessage());
        }
    }
}`,
        lineByLine: [
          { line: "extends RuntimeException", explanation: "Creates an unchecked custom exception." },
          { line: "super(msg);", explanation: "Passes message to `Throwable.getMessage()`." },
        ],
        expectedOutput: `Declined: Short by $50.0`,
      },
    ],
    realWorldApplications: [
      "Banking (`InsufficientFundsException`), Auth (`UnauthorizedException`), DB connections (`try (Connection c = ...)`).",
    ],
    visualExplanation: {
      summary: "Try-with-resources closes resources in reverse order of declaration.",
      diagramType: "flow",
      nodes: [
        { label: "try (Resource r = ...)", detail: "Resource must implement AutoCloseable." },
        { label: "Block exits", detail: "JVM calls r.close() automatically." },
      ],
    },
    commonMistakes: [
      { mistake: "Forgetting `super(msg)` in custom exception constructor.", fix: "Pass `msg` to `super(msg)` so `e.getMessage()` isn't `null`." },
    ],
    interviewConcepts: [
      "When to extend `Exception` vs `RuntimeException`.",
      "How `AutoCloseable` works in try-with-resources.",
    ],
    quickRevisionNotes: [
      "Prefer try-with-resources over manual `finally { close(); }`.",
    ],
    relatedQuestionIds: ["q-13-04"],
  },

  // ================= MODULE 14: MULTITHREADED PROGRAMMING =================
  {
    id: "lesson-mod14-thread-lifecycle",
    moduleId: "mod-14",
    chapterId: "ch-14-01",
    topicId: "mod14-thread-lifecycle",
    title: "Thread Lifecycle & States",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod13-try-catch"],
    introduction:
      "A thread is an independent path of execution within a process. In Java, every thread transitions through well-defined `Thread.State` values: `NEW`, `RUNNABLE`, `BLOCKED`, `WAITING`, `TIMED_WAITING`, and `TERMINATED`.",
    simpleExplanation:
      "When you create `new Thread()`, it is `NEW`. Calling `.start()` moves it to `RUNNABLE`. Waiting for a lock makes it `BLOCKED`; `sleep(1000)` makes it `TIMED_WAITING`; finishing `run()` moves it to `TERMINATED`.",
    whyItMatters:
      "Diagnosing deadlocks, thread starvation, and hangs requires reading thread states.",
    syntax: `Thread t = new Thread(() -> System.out.println("Hi"));
// t.getState() == Thread.State.NEW
t.start(); // transitions to RUNNABLE`,
    codeExamples: [
      {
        title: "Inspecting Thread States",
        code: `public class ThreadStateDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> System.out.println("Worker running"));
        System.out.println("Before start: " + t.getState());
        t.start();
        t.join();
        System.out.println("After join: " + t.getState());
    }
}`,
        lineByLine: [
          { line: "t.getState()", explanation: "Returns `NEW` before `start()`." },
          { line: "t.start();", explanation: "Schedules the thread with the OS/JVM." },
          { line: "t.join();", explanation: "Main thread waits until `t` finishes (`TERMINATED`)." },
        ],
        expectedOutput: `Before start: NEW
Worker running
After join: TERMINATED`,
      },
    ],
    realWorldApplications: [
      "Web servers handling concurrent HTTP requests, background job workers.",
    ],
    visualExplanation: {
      summary: "6 JVM Thread States: NEW -> RUNNABLE <-> (BLOCKED / WAITING / TIMED_WAITING) -> TERMINATED.",
      diagramType: "flow",
      nodes: [
        { label: "NEW", detail: "Thread created, start() not yet called." },
        { label: "RUNNABLE", detail: "Ready or actively running on CPU." },
        { label: "WAITING / TIMED_WAITING / BLOCKED", detail: "Paused for lock, wait(), or sleep()." },
        { label: "TERMINATED", detail: "run() completed." },
      ],
      visualizationId: "vis-thread-lifecycle",
    },
    commonMistakes: [
      { mistake: "Calling `t.start()` twice on the same `Thread`.", fix: "Throws `IllegalThreadStateException`." },
    ],
    interviewConcepts: [
      "All 6 states in `Thread.State`.",
    ],
    quickRevisionNotes: [
      "A terminated thread cannot be restarted.",
    ],
    relatedQuestionIds: ["q-14-01"],
  },
  {
    id: "lesson-mod14-creating-threads",
    moduleId: "mod-14",
    chapterId: "ch-14-01",
    topicId: "mod14-creating-threads",
    title: "Creating Threads: Thread vs Runnable",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod14-thread-lifecycle"],
    introduction:
      "You can create threads by extending `Thread` or by implementing `Runnable` (a functional interface) and passing it to `new Thread(runnable)`.",
    simpleExplanation:
      "Prefer `implements Runnable` (or a lambda `() -> ...`) because Java only allows extending ONE class, and `Runnable` cleanly separates the *task* from the *thread* running it.",
    whyItMatters:
      "CRITICAL: Always call `t.start()`, NEVER `t.run()` directly—calling `run()` executes synchronously on the current thread!",
    syntax: `Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()));
t.start();`,
    codeExamples: [
      {
        title: "Creating Threads with Runnable Lambda",
        code: `public class CreateThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        Runnable task = () -> System.out.println("Running in: " + Thread.currentThread().getName());
        Thread t1 = new Thread(task, "Worker-1");
        t1.start();
        t1.join();
        System.out.println("Back in: " + Thread.currentThread().getName());
    }
}`,
        lineByLine: [
          { line: "Runnable task = () -> ...;", explanation: "Defines the task using a lambda." },
          { line: "t1.start();", explanation: "Spawns a new OS/JVM call stack for `Worker-1`." },
        ],
        expectedOutput: `Running in: Worker-1
Back in: main`,
      },
    ],
    realWorldApplications: [
      "Submitting `Runnable` tasks to `ExecutorService` thread pools.",
    ],
    visualExplanation: {
      summary: "`t.start()` creates a new Call Stack; `t.run()` does NOT.",
      diagramType: "table",
      nodes: [
        { label: "extends Thread", detail: "Uses up your single class inheritance." },
        { label: "implements Runnable", detail: "Preferred; works with lambdas and thread pools." },
      ],
    },
    commonMistakes: [
      { mistake: "Calling `t.run()` instead of `t.start()`.", fix: "`t.run()` runs on the caller's thread without starting a new thread." },
    ],
    interviewConcepts: [
      "`Thread` vs `Runnable` vs `Callable`.",
      "`start()` vs `run()`.",
    ],
    quickRevisionNotes: [
      "Always call `.start()` to launch a thread.",
    ],
    relatedQuestionIds: ["q-14-02"],
  },
  {
    id: "lesson-mod14-thread-methods",
    moduleId: "mod-14",
    chapterId: "ch-14-01",
    topicId: "mod14-thread-methods",
    title: "sleep(), join(), Priorities & Daemon Threads",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod14-creating-threads"],
    introduction:
      "`Thread.sleep(ms)` pauses the current thread. `t.join()` makes the caller wait until `t` finishes. Daemon threads (`setDaemon(true)`) run in the background and don't prevent the JVM from exiting.",
    simpleExplanation:
      "`sleep` is a timed nap. `join` says 'wait for me to finish before you continue'. Daemon threads are like background housekeepers (e.g., Garbage Collector) that stop automatically when all user threads finish.",
    whyItMatters:
      "Coordinating worker threads cleanly without busy-waiting.",
    syntax: `t.setDaemon(true);
t.start();
t.join();`,
    codeExamples: [
      {
        title: "Coordinating Execution Order with join()",
        code: `public class JoinDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            try { Thread.sleep(50); } catch (InterruptedException ignored) {}
            System.out.println("1. Worker finished");
        });
        worker.start();
        worker.join();
        System.out.println("2. Main continues after worker");
    }
}`,
        lineByLine: [
          { line: "Thread.sleep(50);", explanation: "Pauses `worker` for 50ms (`TIMED_WAITING`)." },
          { line: "worker.join();", explanation: "`main` waits (`WAITING`) until `worker` terminates." },
        ],
        expectedOutput: `1. Worker finished
2. Main continues after worker`,
      },
    ],
    realWorldApplications: [
      "Waiting for parallel API/DB tasks to complete before aggregating results.",
    ],
    visualExplanation: {
      summary: "`sleep()` keeps any held locks; `join()` waits for another thread's termination.",
      diagramType: "table",
      nodes: [
        { label: "Thread.sleep(ms)", detail: "Static; pauses current thread; keeps locks." },
        { label: "t.join()", detail: "Current thread waits for `t` to finish." },
        { label: "setDaemon(true)", detail: "Must be called BEFORE `start()`." },
      ],
    },
    commonMistakes: [
      { mistake: "Calling `t.setDaemon(true)` after `t.start()`.", fix: "Throws `IllegalThreadStateException`." },
    ],
    interviewConcepts: [
      "User thread vs Daemon thread.",
      "Does `Thread.sleep()` release locks? No.",
    ],
    quickRevisionNotes: [
      "`setDaemon(true)` must precede `start()`.",
    ],
    relatedQuestionIds: ["q-14-03"],
  },
  {
    id: "lesson-mod14-synchronization",
    moduleId: "mod-14",
    chapterId: "ch-14-01",
    topicId: "mod14-synchronization",
    title: "Race Conditions, synchronized & Locks",
    difficulty: "ADVANCED",
    estimatedMinutes: 11,
    prerequisites: ["lesson-mod14-thread-methods"],
    introduction:
      "When two threads read and modify shared mutable state concurrently (`count++`), a **race condition** occurs because `count++` is actually 3 steps (read, add, write). `synchronized` ensures mutual exclusion using an intrinsic monitor lock.",
    simpleExplanation:
      "Think of a single-person restroom key: only one thread can hold the `synchronized` lock at a time, so `count++` completes atomically without another thread interleaving.",
    whyItMatters:
      "Prevents corrupted balances, lost updates, and subtle concurrency bugs.",
    syntax: `synchronized void increment() {
    count++;
}`,
    codeExamples: [
      {
        title: "Thread-Safe Counter with synchronized",
        code: `class SafeCounter {
    private int count = 0;
    public synchronized void increment() { count++; }
    public int getCount() { return count; }
}

public class SyncDemo {
    public static void main(String[] args) throws InterruptedException {
        SafeCounter c = new SafeCounter();
        Runnable r = () -> { for (int i = 0; i < 1000; i++) c.increment(); };
        Thread t1 = new Thread(r);
        Thread t2 = new Thread(r);
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println("Final count: " + c.getCount());
    }
}`,
        lineByLine: [
          { line: "public synchronized void increment()", explanation: "Acquires `this` monitor lock so only one thread increments at a time." },
        ],
        expectedOutput: `Final count: 2000`,
      },
    ],
    realWorldApplications: [
      "Thread-safe caches, inventory deduction, and `AtomicInteger` counters.",
    ],
    visualExplanation: {
      summary: "Only one thread enters the critical section at a time; others wait in `BLOCKED` state.",
      diagramType: "flow",
      nodes: [
        { label: "Thread 1 acquires lock", detail: "Enters `increment()` -> updates count." },
        { label: "Thread 2 waits (BLOCKED)", detail: "Enters only after Thread 1 releases lock." },
      ],
      visualizationId: "vis-synchronization",
    },
    commonMistakes: [
      { mistake: "Acquiring two locks in opposite orders across two threads.", fix: "Causes a **Deadlock**! Always acquire locks in a consistent global order." },
    ],
    interviewConcepts: [
      "Race condition, critical section, and monitor lock.",
      "Deadlock conditions and prevention.",
      "`synchronized` method vs `synchronized(lock)` block.",
    ],
    quickRevisionNotes: [
      "`synchronized` guarantees both mutual exclusion and memory visibility.",
    ],
    relatedQuestionIds: ["q-14-04"],
  },
  {
    id: "lesson-mod14-interthread",
    moduleId: "mod-14",
    chapterId: "ch-14-01",
    topicId: "mod14-interthread",
    title: "Interthread Communication (wait, notify, notifyAll)",
    difficulty: "ADVANCED",
    estimatedMinutes: 11,
    prerequisites: ["lesson-mod14-synchronization"],
    introduction:
      "`wait()`, `notify()`, and `notifyAll()` (defined on `Object`) let threads coordinate efficiently—such as a Producer thread signaling a Consumer thread when data is ready.",
    simpleExplanation:
      "Instead of spinning in a `while` loop wasting CPU, a Consumer calls `wait()` (which **releases** the lock and sleeps). When the Producer puts an item in, it calls `notify()` to wake the Consumer up.",
    whyItMatters:
      "Classic Producer-Consumer coordination and bounded blocking queues.",
    syntax: `synchronized (lock) {
    while (!ready) lock.wait();
    // consume
}`,
    codeExamples: [
      {
        title: "Producer-Consumer Signal with wait & notify",
        code: `class MessageBox {
    private String msg;
    private boolean hasMsg = false;

    public synchronized void put(String m) throws InterruptedException {
        while (hasMsg) wait();
        msg = m;
        hasMsg = true;
        notifyAll();
    }

    public synchronized String take() throws InterruptedException {
        while (!hasMsg) wait();
        hasMsg = false;
        notifyAll();
        return msg;
    }
}

public class InterthreadDemo {
    public static void main(String[] args) throws InterruptedException {
        MessageBox box = new MessageBox();
        Thread producer = new Thread(() -> {
            try { box.put("Hello Consumer"); } catch (InterruptedException ignored) {}
        });
        Thread consumer = new Thread(() -> {
            try { System.out.println("Received: " + box.take()); } catch (InterruptedException ignored) {}
        });
        consumer.start();
        producer.start();
        consumer.join();
        producer.join();
    }
}`,
        lineByLine: [
          { line: "while (!hasMsg) wait();", explanation: "Always use `while` (not `if`) to guard against spurious wakeups." },
          { line: "notifyAll();", explanation: "Wakes waiting threads so the consumer can proceed." },
        ],
        expectedOutput: `Received: Hello Consumer`,
      },
    ],
    realWorldApplications: [
      "Message queues, thread pools, and `BlockingQueue` implementations.",
    ],
    visualExplanation: {
      summary: "`wait()` releases the monitor lock; `sleep()` does NOT.",
      diagramType: "table",
      nodes: [
        { label: "wait()", detail: "Releases lock, enters WAITING until notify/notifyAll." },
        { label: "notify() / notifyAll()", detail: "Wakes one / all threads waiting on that object's monitor." },
      ],
      visualizationId: "vis-synchronization",
    },
    commonMistakes: [
      { mistake: "Calling `wait()` or `notify()` outside a `synchronized` block.", fix: "Throws `IllegalMonitorStateException`." },
      { mistake: "Using `if (!hasMsg)` instead of `while (!hasMsg)`.", fix: "Always use `while` to re-check the condition after wakeup." },
    ],
    interviewConcepts: [
      "Why `wait()`/`notify()` live on `Object`, not `Thread`.",
      "`wait()` vs `sleep()`.",
    ],
    quickRevisionNotes: [
      "`wait()`, `notify()`, `notifyAll()` MUST be called inside `synchronized`.",
    ],
    relatedQuestionIds: ["q-14-05"],
  },
];
