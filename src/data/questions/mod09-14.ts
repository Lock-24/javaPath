import type { Question } from "@/types";

export const QUESTIONS_MOD_09_14: Question[] = [
  // =========================================================================
  // MODULE 09: PACKAGES
  // =========================================================================

  // --- Topic: mod09-creating-packages (need 2E, 4M, 3H) ---
  {
    id: "q-m09-pkg-01",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Reverse Domain Naming Convention",
    description:
      "What is the standard Java package name for a `billing` module owned by a company whose domain is `acme.org`?",
    expectedTextAnswer: "org.acme.billing",
    inputFormat: "Short package identifier",
    outputFormat: "Lowercase dot-separated package name",
    constraints: "Follow standard Java reverse-domain naming convention",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Start by reversing the top-level domain and organization name.",
      hint2: "`acme.org` reversed becomes `org.acme`.",
      hint3: "Append the module name in lowercase: `org.acme.billing`.",
    },
    detailedExplanation:
      "Java uses reverse internet domain names in lowercase (e.g., `org.acme.billing`) to guarantee globally unique package namespaces and avoid naming collisions across libraries.",
    optimizedSolution: "// Answer: org.acme.billing",
    relatedConcepts: ["Packages", "Naming Conventions", "Namespaces"],
    xpReward: 15,
  },
  {
    id: "q-m09-pkg-02",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Directory Structure Mirroring Packages",
    description:
      "If a file `Invoice.java` declares `package com.shop.orders;`, where must `Invoice.class` be placed relative to the classpath root?",
    options: [
      "com/shop/orders/Invoice.class",
      "orders/shop/com/Invoice.class",
      "Directly in the classpath root as Invoice.class",
      "com.shop.orders/Invoice.class",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Each dot in a package name corresponds to a nested folder.",
      hint2: "Left-to-right package segments map to outer-to-inner directories.",
      hint3: "`com.shop.orders` maps to `com/shop/orders/Invoice.class`.",
    },
    detailedExplanation:
      "The JVM locates packaged `.class` files by translating each `.` in the package name into a directory separator (`/`) beneath a classpath root.",
    optimizedSolution: "// Correct Answer: com/shop/orders/Invoice.class",
    relatedConcepts: ["Packages", "Directory Hierarchy", "Classpath"],
    xpReward: 15,
  },
  {
    id: "q-m09-pkg-03",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Fully Qualified Names Without Imports",
    description: "What does this program print when compiled and run without any `import` statements?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        java.util.List<String> items = new java.util.ArrayList<>();
        items.add("Core");
        items.add("Packages");
        System.out.println(items.size() + "-" + items.get(1));
    }
}`,
    expectedTextAnswer: "2-Packages",
    inputFormat: "None",
    outputFormat: "Size and second element separated by a hyphen",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "You can reference any `public` class in another package using its fully qualified name.",
      hint2: "Two strings are added to `items`: index 0 is `Core`, index 1 is `Packages`.",
      hint3: "Output is `2-Packages`.",
    },
    detailedExplanation:
      "Imports are purely compile-time shorthand. Using fully qualified names like `java.util.List` and `java.util.ArrayList` works directly without any `import` statement.",
    optimizedSolution: "// Output: 2-Packages",
    relatedConcepts: ["Fully Qualified Name", "Packages", "java.util"],
    xpReward: 25,
  },
  {
    id: "q-m09-pkg-04",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Sorted List Using Qualified Package Names",
    description:
      "Without adding any `import` statements, read `n` followed by `n` integers using `java.util.Scanner`, store them in a `java.util.ArrayList<Integer>`, sort them with `java.util.Collections.sort(...)`, and print them space-separated on one line.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        java.util.Scanner sc = new java.util.Scanner(System.in);
        int n = sc.nextInt();
        // Use java.util.List, java.util.ArrayList, and java.util.Collections without imports
    }
}`,
    inputFormat: "Integer n followed by n integers",
    outputFormat: "Sorted integers separated by single spaces",
    constraints: "1 <= n <= 100",
    sampleInput: "4 9 2 7 1",
    sampleOutput: "1 2 7 9",
    testCases: [
      { input: "4 9 2 7 1", expectedOutput: "1 2 7 9", isHidden: false, description: "Four unsorted positives" },
      { input: "3 -5 0 -10", expectedOutput: "-10 -5 0", isHidden: true, description: "Negative and zero values" },
      { input: "1 42", expectedOutput: "42", isHidden: true, description: "Single element" },
    ],
    hints: {
      hint1: "Declare `java.util.List<Integer> list = new java.util.ArrayList<>();`.",
      hint2: "Read `n` integers in a loop and call `java.util.Collections.sort(list);`.",
      hint3: "Join or print elements separated by single spaces without a trailing space.",
    },
    detailedExplanation:
      "Every type from `java.util` (`Scanner`, `List`, `ArrayList`, `Collections`) can be referenced directly via its package prefix `java.util.`, demonstrating how packages uniquely identify classes.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        java.util.Scanner sc = new java.util.Scanner(System.in);
        int n = sc.nextInt();
        java.util.List<Integer> nums = new java.util.ArrayList<>();
        for (int i = 0; i < n; i++) {
            nums.add(sc.nextInt());
        }
        java.util.Collections.sort(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < nums.size(); i++) {
            if (i > 0) sb.append(" ");
            sb.append(nums.get(i));
        }
        System.out.println(sb.toString());
    }
}`,
    relatedConcepts: ["Fully Qualified Name", "java.util", "Packages"],
    xpReward: 30,
  },
  {
    id: "q-m09-pkg-05",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Unqualified Package Class References",
    description:
      "The code below attempts to use `Arrays` and `Scanner` without `import` statements, causing compilation errors. Fix the package qualifiers so it reads `n` strings and prints them in sorted order, comma-separated.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }
        Arrays.sort(words);
        System.out.println(String.join(",", words));
    }
}`,
    inputFormat: "Integer n followed by n single-word strings",
    outputFormat: "Sorted words joined by commas",
    constraints: "1 <= n <= 50",
    sampleInput: "3 pear apple mango",
    sampleOutput: "apple,mango,pear",
    testCases: [
      { input: "3 pear apple mango", expectedOutput: "apple,mango,pear", isHidden: false, description: "Three fruits" },
      { input: "2 zebra alpha", expectedOutput: "alpha,zebra", isHidden: true, description: "Two words" },
      { input: "1 java", expectedOutput: "java", isHidden: true, description: "Single word" },
    ],
    hints: {
      hint1: "`String` is in `java.lang` (auto-imported), but `Scanner` and `Arrays` are in `java.util`.",
      hint2: "Either add `import java.util.Scanner;` and `import java.util.Arrays;` or use `java.util.Scanner` and `java.util.Arrays`.",
      hint3: "Qualify `java.util.Scanner` and `java.util.Arrays.sort(words);`.",
    },
    detailedExplanation:
      "Only classes in `java.lang` are visible without qualification or import. `Scanner` and `Arrays` belong to `java.util`, so they must be imported or qualified with `java.util.`.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        java.util.Scanner sc = new java.util.Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }
        java.util.Arrays.sort(words);
        System.out.println(String.join(",", words));
    }
}`,
    relatedConcepts: ["java.lang", "java.util", "Package Qualification"],
    xpReward: 25,
  },
  {
    id: "q-m09-pkg-06",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Using javac -d for Package Output",
    description:
      "What does running `javac -d out src/com/app/Main.java` accomplish when `Main.java` declares `package com.app;`?",
    options: [
      "Creates `out/com/app/Main.class` automatically, generating missing package folders",
      "Deletes old `.class` files in `out` before compiling",
      "Bundles all classes into a JAR file named `out.jar`",
      "Ignores the `package` statement and places `Main.class` in `out/`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The `-d` flag stands for destination directory for class files.",
      hint2: "`javac` inspects the `package` declaration inside the `.java` file.",
      hint3: "It automatically builds the nested `com/app/` directory tree inside `out`.",
    },
    detailedExplanation:
      "`javac -d <dir>` instructs the Java compiler to place generated `.class` files into the directory hierarchy matching each file's `package` declaration inside `<dir>`.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["javac -d", "Packages", "Compilation"],
    xpReward: 25,
  },
  {
    id: "q-m09-pkg-07",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Precision Invoice Calculator Using Qualified Math & Locale",
    description:
      "In enterprise billing, package organization keeps monetary math (`java.math`) separate from formatting (`java.util`). Without `import` statements, read a unit price string, quantity `int`, and tax percentage string (e.g., `19.99 3 8.25`), compute `price * qty * (1 + tax/100)` using `java.math.BigDecimal` rounded to 2 decimal places with `java.math.RoundingMode.HALF_UP`, and print the plain decimal string.",
    starterCode: `public class Main {
    public static void main(String[] args) {
        java.util.Scanner sc = new java.util.Scanner(System.in);
        String priceStr = sc.next();
        int qty = sc.nextInt();
        String taxStr = sc.next();
        // Use java.math.BigDecimal and java.math.RoundingMode without imports
    }
}`,
    inputFormat: "priceString quantity taxPercentString",
    outputFormat: "Total rounded to 2 decimal places",
    constraints: "price > 0, 1 <= quantity <= 1000, 0 <= tax <= 50",
    sampleInput: "19.99 3 8.25",
    sampleOutput: "64.92",
    testCases: [
      { input: "19.99 3 8.25", expectedOutput: "64.92", isHidden: false, description: "Standard invoice" },
      { input: "10.00 2 0", expectedOutput: "20.00", isHidden: true, description: "Zero tax" },
      { input: "12.345 4 5.5", expectedOutput: "52.10", isHidden: true, description: "HALF_UP rounding check" },
    ],
    hints: {
      hint1: "Construct `new java.math.BigDecimal(priceStr)` and `new java.math.BigDecimal(qty)`.",
      hint2: "Tax multiplier is `java.math.BigDecimal.ONE.add(new java.math.BigDecimal(taxStr).divide(new java.math.BigDecimal(\"100\")))`.",
      hint3: "Call `.setScale(2, java.math.RoundingMode.HALF_UP).toPlainString()`.",
    },
    detailedExplanation:
      "Using `java.math.BigDecimal` avoids binary floating-point rounding errors in financial calculations, while explicit package qualifiers keep dependencies self-documenting.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) {
        java.util.Scanner sc = new java.util.Scanner(System.in);
        java.math.BigDecimal price = new java.math.BigDecimal(sc.next());
        java.math.BigDecimal qty = new java.math.BigDecimal(sc.nextInt());
        java.math.BigDecimal taxRate = new java.math.BigDecimal(sc.next())
                .divide(new java.math.BigDecimal("100"));
        java.math.BigDecimal total = price.multiply(qty)
                .multiply(java.math.BigDecimal.ONE.add(taxRate))
                .setScale(2, java.math.RoundingMode.HALF_UP);
        System.out.println(total.toPlainString());
    }
}`,
    relatedConcepts: ["java.math", "BigDecimal", "Package Qualification"],
    xpReward: 40,
  },
  {
    id: "q-m09-pkg-08",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "ADVANCED",
    format: "COMPLETE_CODE",
    title: "Disambiguating Same-Named Classes Across Packages",
    description:
      "Complete the program so it uses `java.util.Date` (epoch millis `0` -> `1970`) and a custom nested `Model.Date` class (`year-month-day`) in the same method without naming conflicts. Read `year month day` from stdin and print `<epochYear>|<year>-<month>-<day>`.",
    starterCode: `public class Main {
    static class Model {
        static class Date {
            int y, m, d;
            Date(int y, int m, int d) { this.y = y; this.m = m; this.d = d; }
            public String toString() { return y + "-" + m + "-" + d; }
        }
    }

    public static void main(String[] args) {
        java.util.Scanner sc = new java.util.Scanner(System.in);
        int y = sc.nextInt(), m = sc.nextInt(), d = sc.nextInt();
        // Create java.util.Date(0L) and extract UTC year via java.time.Instant
        // Create Model.Date(y, m, d) and print "<utcYear>|<modelDate>"
    }
}`,
    inputFormat: "Three integers: year month day",
    outputFormat: "UTC epoch year and formatted Model.Date separated by |",
    constraints: "1970 <= year <= 2100",
    sampleInput: "2026 8 18",
    sampleOutput: "1970|2026-8-18",
    testCases: [
      { input: "2026 8 18", expectedOutput: "1970|2026-8-18", isHidden: false, description: "Sample date" },
      { input: "2000 1 1", expectedOutput: "1970|2000-1-1", isHidden: true, description: "Y2K date" },
      { input: "1995 5 23", expectedOutput: "1970|1995-5-23", isHidden: true, description: "Java release date" },
    ],
    hints: {
      hint1: "Create `java.util.Date epoch = new java.util.Date(0L);`.",
      hint2: "Get its UTC year cleanly via `epoch.toInstant().atZone(java.time.ZoneOffset.UTC).getYear()`.",
      hint3: "Instantiate `Model.Date custom = new Model.Date(y, m, d);` and print `utcYear + \"|\" + custom`.",
    },
    detailedExplanation:
      "When two packages or namespaces define classes with the same simple name (`Date`), qualifying at least one (or both) with its full package/enclosing path eliminates ambiguity.",
    optimizedSolution: `public class Main {
    static class Model {
        static class Date {
            int y, m, d;
            Date(int y, int m, int d) { this.y = y; this.m = m; this.d = d; }
            public String toString() { return y + "-" + m + "-" + d; }
        }
    }

    public static void main(String[] args) {
        java.util.Scanner sc = new java.util.Scanner(System.in);
        int y = sc.nextInt(), m = sc.nextInt(), d = sc.nextInt();
        java.util.Date epoch = new java.util.Date(0L);
        int utcYear = epoch.toInstant().atZone(java.time.ZoneOffset.UTC).getYear();
        Model.Date custom = new Model.Date(y, m, d);
        System.out.println(utcYear + "|" + custom);
    }
}`,
    relatedConcepts: ["Name Collisions", "Packages", "Fully Qualified Name"],
    xpReward: 40,
  },
  {
    id: "q-m09-pkg-09",
    moduleId: "mod-09",
    topicId: "mod09-creating-packages",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Unnamed Package Restrictions",
    description:
      "Why can a class inside `package com.app;` NOT import a class declared in the unnamed (default) package?",
    options: [
      "Java syntax forbids importing types from the unnamed package into any named package",
      "Classes in the unnamed package are always `private`",
      "The unnamed package is compiled only after all named packages",
      "The unnamed package cannot contain `public` methods",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think about `import ClassName;` syntax—what happens when there is no package prefix?",
      hint2: "The Java Language Specification prohibits named packages from referencing types in the unnamed package.",
      hint3: "Option 1 states this exact JLS rule.",
    },
    detailedExplanation:
      "Per the Java Language Specification (JLS 7.5), `import` declarations must specify a named package; classes in a named package cannot import or access types in the unnamed package.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Unnamed Package", "JLS", "Import Rules"],
    xpReward: 35,
  },

  // --- Topic: mod09-importing (need 3E, 3M, 3H) ---
  {
    id: "q-m09-imp-01",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Auto-Imported Package in Java",
    description: "Which package is automatically imported by the Java compiler into every `.java` source file?",
    options: ["java.lang", "java.util", "java.io", "java.math"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Classes like `String`, `System`, and `Math` never require an `import` statement.",
      hint2: "Check which package holds `String` and `System`.",
      hint3: "`java.lang`.",
    },
    detailedExplanation:
      "Every Java source file implicitly has `import java.lang.*;`, making core types like `String`, `Object`, `System`, and `Math` directly available.",
    optimizedSolution: "// Correct Answer: java.lang",
    relatedConcepts: ["java.lang", "Implicit Import"],
    xpReward: 15,
  },
  {
    id: "q-m09-imp-02",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Static Import for Circle Area",
    description:
      "Use `import static java.lang.Math.*;` so you can write `PI` and `pow` directly without `Math.`. Read radius `r` (double) and print the circle area formatted to 2 decimal places (`%.2f`).",
    starterCode: `import java.util.Scanner;
// Add static import for java.lang.Math

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double r = sc.nextDouble();
        // Compute area using PI and pow(r, 2) without Math. prefix
    }
}`,
    inputFormat: "Double radius r",
    outputFormat: "Area rounded to 2 decimal places",
    constraints: "0 < r <= 1000",
    sampleInput: "3.0",
    sampleOutput: "28.27",
    testCases: [
      { input: "3.0", expectedOutput: "28.27", isHidden: false, description: "Radius 3.0" },
      { input: "1.0", expectedOutput: "3.14", isHidden: true, description: "Unit circle" },
      { input: "10.5", expectedOutput: "346.36", isHidden: true, description: "Decimal radius" },
    ],
    hints: {
      hint1: "Add `import static java.lang.Math.*;` at the top.",
      hint2: "Compute `double area = PI * pow(r, 2);`.",
      hint3: "Print using `System.out.printf(\"%.2f%n\", area);`.",
    },
    detailedExplanation:
      "`import static java.lang.Math.*;` imports all public static fields (`PI`) and methods (`pow`) of `Math` so they can be used unqualified.",
    optimizedSolution: `import java.util.Scanner;
import static java.lang.Math.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double r = sc.nextDouble();
        double area = PI * pow(r, 2);
        System.out.printf("%.2f%n", area);
    }
}`,
    relatedConcepts: ["Static Import", "Math.PI", "Math.pow"],
    xpReward: 20,
  },
  {
    id: "q-m09-imp-03",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Runtime Impact of Wildcard Imports",
    description:
      "Does `import java.util.*;` instead of `import java.util.Scanner;` increase the compiled `.class` bytecode size or slow down runtime performance?",
    expectedTextAnswer: "No",
    inputFormat: "Yes or No",
    outputFormat: "Yes or No",
    constraints: "Single word answer",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`import` statements are resolved by `javac` during compilation, not by the JVM at runtime.",
      hint2: "The compiler only records references to classes you actually use in bytecode.",
      hint3: "So the answer is `No`.",
    },
    detailedExplanation:
      "No. Wildcard imports only instruct the compiler where to search for simple names at compile time; unused classes are never linked or loaded into the `.class` file.",
    optimizedSolution: "// Answer: No",
    relatedConcepts: ["Wildcard Import", "Bytecode", "Compile Time"],
    xpReward: 15,
  },
  {
    id: "q-m09-imp-04",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Right Triangle Hypotenuse via Static Import",
    description:
      "Using `import static java.lang.Math.hypot;` and `import static java.lang.Math.round;`, read two legs `a` and `b` (doubles) and print the rounded integer hypotenuse.",
    starterCode: `import java.util.Scanner;
// Add targeted static imports for hypot and round

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double a = sc.nextDouble(), b = sc.nextDouble();
        // Print round(hypot(a, b))
    }
}`,
    inputFormat: "Two doubles a and b",
    outputFormat: "Nearest integer hypotenuse",
    constraints: "0 < a, b <= 10000",
    sampleInput: "3 4",
    sampleOutput: "5",
    testCases: [
      { input: "3 4", expectedOutput: "5", isHidden: false, description: "3-4-5 triangle" },
      { input: "5 12", expectedOutput: "13", isHidden: true, description: "5-12-13 triangle" },
      { input: "2.5 2.5", expectedOutput: "4", isHidden: true, description: "Rounded decimal legs" },
    ],
    hints: {
      hint1: "Write `import static java.lang.Math.hypot;` and `import static java.lang.Math.round;`.",
      hint2: "Call `hypot(a, b)` directly without `Math.`.",
      hint3: "Wrap it in `round(...)` and print with `System.out.println(...)`.",
    },
    detailedExplanation:
      "Targeted static imports bring in only the specific static members (`hypot` and `round`) needed, keeping namespace pollution minimal.",
    optimizedSolution: `import java.util.Scanner;
import static java.lang.Math.hypot;
import static java.lang.Math.round;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double a = sc.nextDouble(), b = sc.nextDouble();
        System.out.println(round(hypot(a, b)));
    }
}`,
    relatedConcepts: ["Static Import", "Math.hypot", "Math.round"],
    xpReward: 25,
  },
  {
    id: "q-m09-imp-05",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Incorrect Static Import & Missing Utility Import",
    description:
      "Fix the two import mistakes in this program so it reads `n` integers and prints their absolute maximum using `abs` and `Arrays.sort`.",
    starterCode: `static import java.lang.Math.abs;
import java.util;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = abs(sc.nextInt());
        }
        Arrays.sort(arr);
        System.out.println(arr[n - 1]);
    }
}`,
    inputFormat: "Integer n followed by n integers",
    outputFormat: "Maximum absolute value",
    constraints: "1 <= n <= 100",
    sampleInput: "4 -12 5 9 -3",
    sampleOutput: "12",
    testCases: [
      { input: "4 -12 5 9 -3", expectedOutput: "12", isHidden: false, description: "Negative largest magnitude" },
      { input: "3 0 -1 4", expectedOutput: "4", isHidden: true, description: "Positive largest" },
      { input: "1 -99", expectedOutput: "99", isHidden: true, description: "Single negative" },
    ],
    hints: {
      hint1: "The keyword order is `import static`, never `static import`.",
      hint2: "Wildcard package imports must end with `.*`, i.e., `import java.util.*;`.",
      hint3: "Change line 1 to `import static java.lang.Math.abs;` and line 2 to `import java.util.*;`.",
    },
    detailedExplanation:
      "Java requires `import static` (not `static import`), and package wildcard imports require `.*` (`import java.util.*;`).",
    optimizedSolution: `import static java.lang.Math.abs;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = abs(sc.nextInt());
        }
        Arrays.sort(arr);
        System.out.println(arr[n - 1]);
    }
}`,
    relatedConcepts: ["import static", "Wildcard Import", "Syntax Errors"],
    xpReward: 25,
  },
  {
    id: "q-m09-imp-06",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Ambiguous Wildcard Import Resolution",
    description:
      "Suppose both `pkgA` and `pkgB` contain a `public class Logger`. You write `import pkgA.*;` and `import pkgB.*;`, and then use `Logger`. How do you resolve the resulting ambiguity while keeping both wildcard imports?",
    options: [
      "Add a single-type import `import pkgA.Logger;` (or use the fully qualified name)",
      "Put `import pkgA.*;` above `import pkgB.*;` so `pkgA` wins",
      "Add `import static pkgA.Logger;`",
      "Remove `public` from `pkgB.Logger`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Order of `import` statements does not affect precedence.",
      hint2: "An explicit single-type import takes precedence over on-demand wildcard imports.",
      hint3: "`import pkgA.Logger;` resolves `Logger` to `pkgA.Logger`.",
    },
    detailedExplanation:
      "Single-type imports (`import pkgA.Logger;`) always take precedence over wildcard imports (`import pkgB.*;`), resolving ambiguity cleanly.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Import Precedence", "Ambiguity", "Single-Type Import"],
    xpReward: 25,
  },
  {
    id: "q-m09-imp-07",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Static Import Shadowing Bug",
    description:
      "The developer used `import static java.lang.Math.max;`, expecting `max(a, b)` to call `Math.max`, but `Main` defines a conflicting `max(int, int)` method that returns the minimum instead! Fix the bug so the program prints the true maximum of three input integers.",
    starterCode: `import java.util.Scanner;
import static java.lang.Math.max;

public class Main {
    static int max(int x, int y) {
        return x < y ? x : y; // Bug: local method shadows Math.max and returns min!
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        System.out.println(max(a, max(b, c)));
    }
}`,
    inputFormat: "Three integers a b c",
    outputFormat: "Largest of the three integers",
    constraints: "-100000 <= a, b, c <= 100000",
    sampleInput: "12 45 9",
    sampleOutput: "45",
    testCases: [
      { input: "12 45 9", expectedOutput: "45", isHidden: false, description: "Middle largest" },
      { input: "-10 -3 -25", expectedOutput: "-3", isHidden: true, description: "All negatives" },
      { input: "7 7 7", expectedOutput: "7", isHidden: true, description: "All equal" },
    ],
    hints: {
      hint1: "Class-declared static methods take precedence over static imports.",
      hint2: "Either fix `Main.max` / remove the shadowing method, or call `Math.max` explicitly.",
      hint3: "Removing the buggy local `max` lets `import static java.lang.Math.max;` work, or calling `Math.max` directly fixes it.",
    },
    detailedExplanation:
      "In Java name resolution, a static member declared in the enclosing class always shadows a statically imported member of the same name. Calling `Math.max` explicitly (or removing the shadowing method) restores `Math.max`.",
    optimizedSolution: `import java.util.Scanner;
import static java.lang.Math.max;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
        System.out.println(max(a, max(b, c)));
    }
}`,
    relatedConcepts: ["Static Import", "Shadowing", "Name Resolution"],
    xpReward: 35,
  },
  {
    id: "q-m09-imp-08",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Static Import Conflict Resolution Order",
    description: "What does this code print?",
    codeSnippet: `import static java.lang.Integer.MAX_VALUE;

public class Main {
    static final int MAX_VALUE = 999;

    public static void main(String[] args) {
        System.out.println(MAX_VALUE + ":" + Long.valueOf(Integer.MAX_VALUE > MAX_VALUE ? 1 : 0));
    }
}`,
    expectedTextAnswer: "999:1",
    inputFormat: "None",
    outputFormat: "Two numbers separated by a colon",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Main.MAX_VALUE` is declared inside the class itself.",
      hint2: "Local class members shadow static imports, so unqualified `MAX_VALUE` is `999`.",
      hint3: "`Integer.MAX_VALUE` (2147483647) > `999` is true, producing `999:1`.",
    },
    detailedExplanation:
      "The class field `Main.MAX_VALUE` (`999`) shadows the static import `Integer.MAX_VALUE`, while qualified `Integer.MAX_VALUE` still accesses `2147483647`.",
    optimizedSolution: "// Output: 999:1",
    relatedConcepts: ["Shadowing", "Static Import", "Precedence"],
    xpReward: 35,
  },
  {
    id: "q-m09-imp-09",
    moduleId: "mod-09",
    topicId: "mod09-importing",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Compound Interest Engine with Targeted Imports",
    description:
      "Using single-type imports for `BigDecimal` and `Scanner` and static imports for `RoundingMode.HALF_UP` and `BigDecimal.ONE`, read principal `P`, annual rate percentage `r`, and years `n`. Compute `P * (1 + r/100)^n` rounded to 2 decimal places (`HALF_UP`).",
    starterCode: `import java.math.BigDecimal;
import java.util.Scanner;
// Add static imports for BigDecimal.ONE and RoundingMode.HALF_UP

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        BigDecimal p = new BigDecimal(sc.next());
        BigDecimal r = new BigDecimal(sc.next());
        int n = sc.nextInt();
        // Compute P * (ONE + r/100)^n scaled to 2 with HALF_UP
    }
}`,
    inputFormat: "principalString ratePercentString yearsInt",
    outputFormat: "Compounded amount to 2 decimal places",
    constraints: "0 < P <= 1000000, 0 <= r <= 100, 0 <= n <= 30",
    sampleInput: "1000 5 2",
    sampleOutput: "1102.50",
    testCases: [
      { input: "1000 5 2", expectedOutput: "1102.50", isHidden: false, description: "2 years at 5%" },
      { input: "2500.50 4.5 3", expectedOutput: "2853.49", isHidden: true, description: "Decimal principal and rate" },
      { input: "500 10 0", expectedOutput: "500.00", isHidden: true, description: "Zero years" },
    ],
    hints: {
      hint1: "Add `import static java.math.BigDecimal.ONE;` and `import static java.math.RoundingMode.HALF_UP;`.",
      hint2: "Factor = `ONE.add(r.divide(new BigDecimal(\"100\")))`.",
      hint3: "Multiply `p` by `factor.pow(n)`, then call `.setScale(2, HALF_UP).toPlainString()`.",
    },
    detailedExplanation:
      "Combining targeted class imports with static enum constant imports makes `BigDecimal` formulas concise (`ONE`, `HALF_UP`) without wildcard clutter.",
    optimizedSolution: `import java.math.BigDecimal;
import java.util.Scanner;
import static java.math.BigDecimal.ONE;
import static java.math.RoundingMode.HALF_UP;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        BigDecimal p = new BigDecimal(sc.next());
        BigDecimal r = new BigDecimal(sc.next());
        int n = sc.nextInt();
        BigDecimal factor = ONE.add(r.divide(new BigDecimal("100")));
        BigDecimal result = p.multiply(factor.pow(n)).setScale(2, HALF_UP);
        System.out.println(result.toPlainString());
    }
}`,
    relatedConcepts: ["Static Import", "RoundingMode", "BigDecimal"],
    xpReward: 45,
  },

  // --- Topic: mod09-package-access (need 3E, 3M, 3H) ---
  {
    id: "q-m09-acc-01",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Package-Private Visibility Scope",
    description:
      "When a class member has NO explicit access modifier (`int count;`), which code can access it?",
    options: [
      "Only classes in the same package",
      "Any class in any package",
      "Only subclasses in any package",
      "Only methods inside the same class",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Omitting `public`, `protected`, and `private` gives default (package-private) access.",
      hint2: "Subclasses in OTHER packages cannot see package-private members.",
      hint3: "Only classes inside the exact same package have access.",
    },
    detailedExplanation:
      "Default (package-private) visibility restricts access exclusively to classes residing in the same package.",
    optimizedSolution: "// Correct Answer: Only classes in the same package",
    relatedConcepts: ["Package-Private", "Access Modifiers"],
    xpReward: 15,
  },
  {
    id: "q-m09-acc-02",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Allowed Modifiers for Top-Level Classes",
    description:
      "Which two access levels are legal for a top-level (non-nested) class in Java? (Answer with the two names separated by `and`, e.g., `X and Y`.)",
    expectedTextAnswer: "public and package-private",
    inputFormat: "Two access level names",
    outputFormat: "public and package-private",
    constraints: "Do not include private or protected",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Can a top-level file class be `private` or `protected`? No.",
      hint2: "You can either write `public class Foo` or just `class Foo`.",
      hint3: "`public and package-private`.",
    },
    detailedExplanation:
      "Top-level classes can only be `public` (accessible everywhere) or package-private (no modifier, accessible only within the same package). `private` and `protected` apply only to members or nested classes.",
    optimizedSolution: "// Answer: public and package-private",
    relatedConcepts: ["Top-Level Class", "Access Control"],
    xpReward: 20,
  },
  {
    id: "q-m09-acc-03",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Package-Private Helper Collaboration",
    description:
      "Complete `AuditHelper` (a package-private helper class in the same package as `Main`) with a package-private `formatTag(String user)` method returning `[PKG:<user>]`. Read a username from stdin and print the formatted tag.",
    starterCode: `import java.util.Scanner;

class AuditHelper {
    // Add package-private String formatTag(String user)
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String user = sc.next();
        // Call AuditHelper.formatTag via an instance and print result
    }
}`,
    inputFormat: "Single username string",
    outputFormat: "[PKG:<username>]",
    constraints: "Username has no spaces",
    sampleInput: "alice",
    sampleOutput: "[PKG:alice]",
    testCases: [
      { input: "alice", expectedOutput: "[PKG:alice]", isHidden: false, description: "Standard username" },
      { input: "bob_99", expectedOutput: "[PKG:bob_99]", isHidden: true, description: "Underscore and digits" },
      { input: "admin", expectedOutput: "[PKG:admin]", isHidden: true, description: "Admin user" },
    ],
    hints: {
      hint1: "In `AuditHelper`, write `String formatTag(String user) { return \"[PKG:\" + user + \"]\"; }` (no modifier).",
      hint2: "Because `Main` and `AuditHelper` share the same package, `Main` can instantiate `new AuditHelper()`.",
      hint3: "Print `new AuditHelper().formatTag(user)`.",
    },
    detailedExplanation:
      "Package-private classes and methods allow internal helpers in the same package to collaborate freely while hiding implementation details from external packages.",
    optimizedSolution: `import java.util.Scanner;

class AuditHelper {
    String formatTag(String user) {
        return "[PKG:" + user + "]";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String user = sc.next();
        System.out.println(new AuditHelper().formatTag(user));
    }
}`,
    relatedConcepts: ["Package-Private", "Helper Classes"],
    xpReward: 20,
  },
  {
    id: "q-m09-acc-04",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Protected & Package-Private Inheritance in Same Package",
    description: "What does this program print?",
    codeSnippet: `class Base {
    private int secret = 10;
    int pkgVal = 20;
    protected int protVal = 30;
    int getSecret() { return secret; }
}

class Sub extends Base {
    int sumAccessible() {
        return pkgVal + protVal + getSecret();
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Sub().sumAccessible());
    }
}`,
    expectedTextAnswer: "60",
    inputFormat: "None",
    outputFormat: "Integer sum",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Sub` is in the same package as `Base`, so it can access both `pkgVal` (20) and `protVal` (30).",
      hint2: "`secret` is `private` to `Base`, so `Sub` accesses it indirectly via package-private `getSecret()` (10).",
      hint3: "20 + 30 + 10 = `60`.",
    },
    detailedExplanation:
      "`Sub` directly inherits `pkgVal` and `protVal`, and invokes package-private `getSecret()` to obtain `secret`, summing to `60`.",
    optimizedSolution: "// Output: 60",
    relatedConcepts: ["protected", "private", "Package-Private"],
    xpReward: 25,
  },
  {
    id: "q-m09-acc-05",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Private Field Accessed by Package Peer",
    description:
      "`Main` tries to read `cfg.retries` directly from `ServiceConfig`, which fails because `retries` is `private`. Update `ServiceConfig` so `retries` has package-private (or `protected`) access—without making `ServiceConfig` or `retries` `public`—and print `retries * 2`.",
    starterCode: `import java.util.Scanner;

class ServiceConfig {
    private int retries;
    ServiceConfig(int retries) { this.retries = retries; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ServiceConfig cfg = new ServiceConfig(sc.nextInt());
        System.out.println(cfg.retries * 2);
    }
}`,
    inputFormat: "Integer retries",
    outputFormat: "retries * 2",
    constraints: "0 <= retries <= 100",
    sampleInput: "5",
    sampleOutput: "10",
    testCases: [
      { input: "5", expectedOutput: "10", isHidden: false, description: "Five retries" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero retries" },
      { input: "12", expectedOutput: "24", isHidden: true, description: "Twelve retries" },
    ],
    hints: {
      hint1: "`private` restricts access strictly to `ServiceConfig` itself.",
      hint2: "Remove `private` (making `retries` package-private) or use `protected`.",
      hint3: "Change `private int retries;` to `int retries;`.",
    },
    detailedExplanation:
      "Changing `private int retries;` to package-private `int retries;` grants access to package peers like `Main` while keeping it hidden from outside packages.",
    optimizedSolution: `import java.util.Scanner;

class ServiceConfig {
    int retries;
    ServiceConfig(int retries) { this.retries = retries; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ServiceConfig cfg = new ServiceConfig(sc.nextInt());
        System.out.println(cfg.retries * 2);
    }
}`,
    relatedConcepts: ["private", "Package-Private", "Encapsulation"],
    xpReward: 25,
  },
  {
    id: "q-m09-acc-06",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Internal Package Ledger with Private Balance",
    description:
      "Create a package-private class `Ledger` with a `private int balance` initialized from stdin, a `protected void applyFee(int fee)` that subtracts `fee` only if `balance >= fee`, and a `public int getBalance()`. Read `initialBalance` and `fee`, call `applyFee(fee)`, and print the final balance.",
    starterCode: `import java.util.Scanner;

// Define package-private class Ledger with private balance, protected applyFee, public getBalance

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int bal = sc.nextInt(), fee = sc.nextInt();
        // Instantiate Ledger, call applyFee, and print getBalance()
    }
}`,
    inputFormat: "Two integers: initialBalance fee",
    outputFormat: "Final balance",
    constraints: "0 <= initialBalance, fee <= 10000",
    sampleInput: "500 75",
    sampleOutput: "425",
    testCases: [
      { input: "500 75", expectedOutput: "425", isHidden: false, description: "Sufficient balance" },
      { input: "50 100", expectedOutput: "50", isHidden: true, description: "Insufficient balance unchanged" },
      { input: "100 100", expectedOutput: "0", isHidden: true, description: "Exact balance deducted" },
    ],
    hints: {
      hint1: "Declare `class Ledger { private int balance; ... }`.",
      hint2: "Implement `protected void applyFee(int fee) { if (balance >= fee) balance -= fee; }`.",
      hint3: "Because `Main` is in the same package, it can call `ledger.applyFee(fee)`.",
    },
    detailedExplanation:
      "`protected` grants access to both subclasses in any package and all classes within the same package, while keeping `balance` `private`.",
    optimizedSolution: `import java.util.Scanner;

class Ledger {
    private int balance;
    Ledger(int balance) { this.balance = balance; }
    protected void applyFee(int fee) {
        if (balance >= fee) balance -= fee;
    }
    public int getBalance() { return balance; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int bal = sc.nextInt(), fee = sc.nextInt();
        Ledger ledger = new Ledger(bal);
        ledger.applyFee(fee);
        System.out.println(ledger.getBalance());
    }
}`,
    relatedConcepts: ["protected", "private", "Package Access"],
    xpReward: 30,
  },
  {
    id: "q-m09-acc-07",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Protected Member Access via Superclass Reference Across Packages",
    description:
      "`pkgA.Parent` has `protected int code = 7;`. Inside `pkgB.Child extends pkgA.Parent` (a DIFFERENT package), which expression fails to compile?",
    options: [
      "`Parent p = new Parent(); int x = p.code;`",
      "`Child c = new Child(); int x = c.code;`",
      "`int x = this.code;`",
      "`int x = super.code;`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Across packages, `protected` only permits inheritance-based access through the subclass type.",
      hint2: "A `Child` cannot reach into an arbitrary `Parent` instance's `protected` field.",
      hint3: "`Parent p = new Parent(); int x = p.code;` fails to compile.",
    },
    detailedExplanation:
      "Per JLS 6.6.2, a subclass in another package can access a `protected` member only via an expression whose type is the subclass (e.g., `this`, `super`, or `Child`), not through a `Parent` reference.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["protected", "Cross-Package Inheritance", "JLS 6.6.2"],
    xpReward: 40,
  },
  {
    id: "q-m09-acc-08",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Weakened Visibility in Overridden Protected Method",
    description:
      "`SecureNode` overrides `protected String sign(String data)` with package-private visibility, causing a compile error (`attempting to assign weaker access privileges`). Fix the override visibility and verify it returns `SIG:<data>`.",
    starterCode: `import java.util.Scanner;

class Node {
    protected String sign(String data) {
        return "RAW:" + data;
    }
}

class SecureNode extends Node {
    @Override
    String sign(String data) {
        return "SIG:" + data;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Node n = new SecureNode();
        System.out.println(n.sign(sc.next()));
    }
}`,
    inputFormat: "Single payload token",
    outputFormat: "SIG:<payload>",
    constraints: "Non-empty token without spaces",
    sampleInput: "tx101",
    sampleOutput: "SIG:tx101",
    testCases: [
      { input: "tx101", expectedOutput: "SIG:tx101", isHidden: false, description: "Transaction token" },
      { input: "ok", expectedOutput: "SIG:ok", isHidden: true, description: "Short token" },
      { input: "batch_9", expectedOutput: "SIG:batch_9", isHidden: true, description: "Underscore token" },
    ],
    hints: {
      hint1: "You cannot reduce visibility when overriding a method (`protected` -> package-private is illegal).",
      hint2: "Package-private is narrower than `protected`.",
      hint3: "Mark `sign` in `SecureNode` as `protected` (or `public`).",
    },
    detailedExplanation:
      "An overriding method must be at least as accessible as the overridden method (`protected` or `public` when overriding `protected`).",
    optimizedSolution: `import java.util.Scanner;

class Node {
    protected String sign(String data) {
        return "RAW:" + data;
    }
}

class SecureNode extends Node {
    @Override
    protected String sign(String data) {
        return "SIG:" + data;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Node n = new SecureNode();
        System.out.println(n.sign(sc.next()));
    }
}`,
    relatedConcepts: ["Method Overriding", "protected", "Access Privileges"],
    xpReward: 35,
  },
  {
    id: "q-m09-acc-09",
    moduleId: "mod-09",
    topicId: "mod09-package-access",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Facade Pattern with Package-Private Engine",
    description:
      "Design a clean package boundary: create a package-private `ScoringEngine` with a `private int multiplier = 3;` and a package-private method `int compute(int raw)` returning `raw * multiplier`. Create a `public` facade class `ScoreService` with `public int evaluate(int raw)` delegating to `ScoringEngine`. Read `raw` and print `ScoreService.evaluate(raw)`.",
    starterCode: `import java.util.Scanner;

// Package-private ScoringEngine

// Public-like facade ScoreService (non-public top-level in single file, with public evaluate)

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int raw = sc.nextInt();
        // Use ScoreService to evaluate raw and print
    }
}`,
    inputFormat: "Integer raw score",
    outputFormat: "Evaluated score (raw * 3)",
    constraints: "0 <= raw <= 10000",
    sampleInput: "14",
    sampleOutput: "42",
    testCases: [
      { input: "14", expectedOutput: "42", isHidden: false, description: "Sample raw score" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero score" },
      { input: "250", expectedOutput: "750", isHidden: true, description: "Larger score" },
    ],
    hints: {
      hint1: "`class ScoringEngine` holds `private int multiplier = 3;` and `int compute(int raw)`.",
      hint2: "`ScoreService` creates `private final ScoringEngine engine = new ScoringEngine();`.",
      hint3: "`public int evaluate(int raw)` returns `engine.compute(raw)`.",
    },
    detailedExplanation:
      "Package-private classes let library authors hide internal engines (`ScoringEngine`) behind a clean `public` API (`ScoreService`), enforcing encapsulation at the package level.",
    optimizedSolution: `import java.util.Scanner;

class ScoringEngine {
    private int multiplier = 3;
    int compute(int raw) {
        return raw * multiplier;
    }
}

class ScoreService {
    private final ScoringEngine engine = new ScoringEngine();
    public int evaluate(int raw) {
        return engine.compute(raw);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int raw = sc.nextInt();
        ScoreService svc = new ScoreService();
        System.out.println(svc.evaluate(raw));
    }
}`,
    relatedConcepts: ["Facade Pattern", "Package Encapsulation", "Access Control"],
    xpReward: 40,
  },

  // =========================================================================
  // MODULE 10: INTERFACES
  // =========================================================================

  // --- Topic: mod10-interface-basics (need 2E, 4M, 3H) ---
  {
    id: "q-m10-int-01",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Implicit Modifiers on Interface Fields",
    description:
      "Inside an interface `interface Config { int MAX_RETRIES = 3; }`, what modifiers does the compiler implicitly apply to `MAX_RETRIES`?",
    options: [
      "public static final",
      "private static final",
      "protected final",
      "package-private non-final",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Interfaces cannot hold per-instance mutable state.",
      hint2: "Every field declared in an interface is a compile-time/class-level constant.",
      hint3: "All interface fields are implicitly `public static final`.",
    },
    detailedExplanation:
      "Every variable declared in an interface is implicitly `public static final` (a constant), regardless of whether those modifiers are written.",
    optimizedSolution: "// Correct Answer: public static final",
    relatedConcepts: ["Interfaces", "Constants", "public static final"],
    xpReward: 15,
  },
  {
    id: "q-m10-int-02",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Rectangle Implementing Shape Interface",
    description:
      "Create an interface `Shape` with `int area();` and `int perimeter();`. Implement it in `Rectangle(int w, int h)`. Read `w` and `h` from stdin and print `<area> <perimeter>`.",
    starterCode: `import java.util.Scanner;

interface Shape {
    int area();
    int perimeter();
}

// Implement Rectangle

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int w = sc.nextInt(), h = sc.nextInt();
        // Instantiate Shape s = new Rectangle(w, h) and print area and perimeter
    }
}`,
    inputFormat: "Two integers w h",
    outputFormat: "area perimeter",
    constraints: "1 <= w, h <= 1000",
    sampleInput: "4 5",
    sampleOutput: "20 18",
    testCases: [
      { input: "4 5", expectedOutput: "20 18", isHidden: false, description: "4x5 rectangle" },
      { input: "1 1", expectedOutput: "1 4", isHidden: true, description: "Unit square" },
      { input: "10 3", expectedOutput: "30 26", isHidden: true, description: "10x3 rectangle" },
    ],
    hints: {
      hint1: "`class Rectangle implements Shape` stores `w` and `h`.",
      hint2: "Mark both `public int area()` and `public int perimeter()` as `public`.",
      hint3: "Print `s.area() + \" \" + s.perimeter()`.",
    },
    detailedExplanation:
      "A class implementing `Shape` must provide `public` implementations for every abstract method in the interface.",
    optimizedSolution: `import java.util.Scanner;

interface Shape {
    int area();
    int perimeter();
}

class Rectangle implements Shape {
    private final int w, h;
    Rectangle(int w, int h) { this.w = w; this.h = h; }
    public int area() { return w * h; }
    public int perimeter() { return 2 * (w + h); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int w = sc.nextInt(), h = sc.nextInt();
        Shape s = new Rectangle(w, h);
        System.out.println(s.area() + " " + s.perimeter());
    }
}`,
    relatedConcepts: ["Interfaces", "implements", "Polymorphism"],
    xpReward: 20,
  },
  {
    id: "q-m10-int-03",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Polymorphic Payment Method",
    description:
      "Complete `CardPayment` and `UpiPayment` implementing `Payable` (`String pay(int amount)`). Read a mode (`CARD` or `UPI`) and an integer `amount`, select the implementation via a `Payable` reference, and print the returned receipt.",
    starterCode: `import java.util.Scanner;

interface Payable {
    String pay(int amount);
}

// CardPayment returns "CARD:<amount>"
// UpiPayment returns "UPI:<amount>"

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String mode = sc.next();
        int amount = sc.nextInt();
        // Assign Payable p based on mode and print p.pay(amount)
    }
}`,
    inputFormat: "Mode (CARD or UPI) and integer amount",
    outputFormat: "CARD:<amount> or UPI:<amount>",
    constraints: "amount > 0",
    sampleInput: "UPI 250",
    sampleOutput: "UPI:250",
    testCases: [
      { input: "UPI 250", expectedOutput: "UPI:250", isHidden: false, description: "UPI payment" },
      { input: "CARD 1200", expectedOutput: "CARD:1200", isHidden: true, description: "Card payment" },
      { input: "UPI 1", expectedOutput: "UPI:1", isHidden: true, description: "Minimum payment" },
    ],
    hints: {
      hint1: "Implement `public String pay(int amount)` in both classes.",
      hint2: "Declare `Payable p = mode.equals(\"CARD\") ? new CardPayment() : new UpiPayment();`.",
      hint3: "Print `p.pay(amount)`.",
    },
    detailedExplanation:
      "Programming to the `Payable` interface decouples caller code from concrete payment providers.",
    optimizedSolution: `import java.util.Scanner;

interface Payable {
    String pay(int amount);
}

class CardPayment implements Payable {
    public String pay(int amount) { return "CARD:" + amount; }
}

class UpiPayment implements Payable {
    public String pay(int amount) { return "UPI:" + amount; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String mode = sc.next();
        int amount = sc.nextInt();
        Payable p = mode.equals("CARD") ? new CardPayment() : new UpiPayment();
        System.out.println(p.pay(amount));
    }
}`,
    relatedConcepts: ["Polymorphism", "Program to an Interface"],
    xpReward: 25,
  },
  {
    id: "q-m10-int-04",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Interface Constant & Dynamic Dispatch",
    description: "What does this program print?",
    codeSnippet: `interface Sensor {
    int SCALE = 10;
    int read(int raw);
}

class TempSensor implements Sensor {
    public int read(int raw) { return raw * SCALE; }
}

public class Main {
    public static void main(String[] args) {
        Sensor s = new TempSensor();
        System.out.println(Sensor.SCALE + ":" + s.read(4));
    }
}`,
    expectedTextAnswer: "10:40",
    inputFormat: "None",
    outputFormat: "Two integers separated by :",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Sensor.SCALE` is `10`.",
      hint2: "`s.read(4)` dynamically dispatches to `TempSensor.read(4)` returning `4 * 10`.",
      hint3: "Output is `10:40`.",
    },
    detailedExplanation:
      "`Sensor.SCALE` accesses the `public static final` constant directly on the interface, while `s.read(4)` invokes `TempSensor`'s implementation.",
    optimizedSolution: "// Output: 10:40",
    relatedConcepts: ["Dynamic Dispatch", "Interface Constants"],
    xpReward: 25,
  },
  {
    id: "q-m10-int-05",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Unimplemented Interface Contract",
    description:
      "`BasicCache` implements `Cache` (`put` and `get`), but forgets `get` and tries to instantiate `new Cache()`. Fix the class and instantiation so it stores key/value and prints the retrieved value.",
    starterCode: `import java.util.Scanner;

interface Cache {
    void put(String k, int v);
    int get(String k);
}

class BasicCache implements Cache {
    private java.util.Map<String, Integer> map = new java.util.HashMap<>();
    public void put(String k, int v) { map.put(k, v); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cache c = new Cache();
        String k = sc.next();
        int v = sc.nextInt();
        c.put(k, v);
        System.out.println(c.get(k));
    }
}`,
    inputFormat: "String key and integer value",
    outputFormat: "Stored integer value",
    constraints: "Key has no spaces",
    sampleInput: "tokens 42",
    sampleOutput: "42",
    testCases: [
      { input: "tokens 42", expectedOutput: "42", isHidden: false, description: "Sample entry" },
      { input: "score 0", expectedOutput: "0", isHidden: true, description: "Zero value" },
      { input: "ttl 3600", expectedOutput: "3600", isHidden: true, description: "Larger integer" },
    ],
    hints: {
      hint1: "Interfaces cannot be instantiated with `new Cache()`.",
      hint2: "`BasicCache` must implement `public int get(String k)`.",
      hint3: "Add `public int get(String k) { return map.getOrDefault(k, -1); }` and change `new Cache()` to `new BasicCache()`.",
    },
    detailedExplanation:
      "A concrete class implementing an interface must implement all abstract methods, and you instantiate the concrete class (`new BasicCache()`), not the interface.",
    optimizedSolution: `import java.util.Scanner;

interface Cache {
    void put(String k, int v);
    int get(String k);
}

class BasicCache implements Cache {
    private java.util.Map<String, Integer> map = new java.util.HashMap<>();
    public void put(String k, int v) { map.put(k, v); }
    public int get(String k) { return map.getOrDefault(k, -1); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cache c = new BasicCache();
        String k = sc.next();
        int v = sc.nextInt();
        c.put(k, v);
        System.out.println(c.get(k));
    }
}`,
    relatedConcepts: ["Abstract Methods", "Instantiation", "Interfaces"],
    xpReward: 30,
  },
  {
    id: "q-m10-int-06",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "INTERMEDIATE",
    format: "CONCEPTUAL",
    title: "Can an Interface Declare Constructors?",
    description:
      "Can a Java interface define a constructor to initialize fields?",
    expectedTextAnswer: "No",
    inputFormat: "Yes or No",
    outputFormat: "Yes or No",
    constraints: "Single word answer",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Interfaces cannot be directly instantiated with `new`.",
      hint2: "Interfaces also cannot have instance fields (all fields are `public static final`).",
      hint3: "Therefore, the answer is `No`.",
    },
    detailedExplanation:
      "No. Interfaces have no instance state to initialize and cannot be instantiated directly, so constructors are prohibited in interfaces.",
    optimizedSolution: "// Answer: No",
    relatedConcepts: ["Interfaces", "Constructors", "Abstract Classes"],
    xpReward: 20,
  },
  {
    id: "q-m10-int-07",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Pluggable Notification Router",
    description:
      "Build a `Notifier` interface with `String send(String recipient, String msg)`. Implement `EmailNotifier` (returns `EMAIL->recipient:msg`) and `SmsNotifier` (returns `SMS->recipient:msg`). Read `n`, then `n` lines of `<channel> <recipient> <msg>`, dispatch via a `Notifier[]` or helper, and print each line.",
    starterCode: `import java.util.Scanner;

interface Notifier {
    String send(String recipient, String msg);
}

// Implement EmailNotifier and SmsNotifier

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Process n notifications (channel is EMAIL or SMS)
    }
}`,
    inputFormat: "n followed by n triples: channel recipient msg",
    outputFormat: "n formatted dispatch lines",
    constraints: "1 <= n <= 50; recipient and msg have no spaces",
    sampleInput: "2 EMAIL bob@x.com Hi SMS 5551234 OTP",
    sampleOutput: `EMAIL->bob@x.com:Hi
SMS->5551234:OTP`,
    testCases: [
      { input: "2 EMAIL bob@x.com Hi SMS 5551234 OTP", expectedOutput: "EMAIL->bob@x.com:Hi\nSMS->5551234:OTP", isHidden: false, description: "Two channels" },
      { input: "1 SMS 999 Alert", expectedOutput: "SMS->999:Alert", isHidden: true, description: "Single SMS" },
      { input: "3 EMAIL a@b.c M1 EMAIL d@e.f M2 SMS 100 M3", expectedOutput: "EMAIL->a@b.c:M1\nEMAIL->d@e.f:M2\nSMS->100:M3", isHidden: true, description: "Three notifications" },
    ],
    hints: {
      hint1: "Create `EmailNotifier` and `SmsNotifier` implementing `Notifier`.",
      hint2: "Choose `Notifier ntf = channel.equals(\"EMAIL\") ? email : sms;` inside the loop.",
      hint3: "Print `ntf.send(recipient, msg)` on each iteration.",
    },
    detailedExplanation:
      "Using a shared `Notifier` interface lets the dispatcher route messages polymorphically without coupling business logic to individual delivery backends.",
    optimizedSolution: `import java.util.Scanner;

interface Notifier {
    String send(String recipient, String msg);
}

class EmailNotifier implements Notifier {
    public String send(String recipient, String msg) {
        return "EMAIL->" + recipient + ":" + msg;
    }
}

class SmsNotifier implements Notifier {
    public String send(String recipient, String msg) {
        return "SMS->" + recipient + ":" + msg;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Notifier email = new EmailNotifier();
        Notifier sms = new SmsNotifier();
        for (int i = 0; i < n; i++) {
            String ch = sc.next();
            String rec = sc.next();
            String msg = sc.next();
            Notifier target = ch.equals("EMAIL") ? email : sms;
            System.out.println(target.send(rec, msg));
        }
    }
}`,
    relatedConcepts: ["Strategy Pattern", "Interfaces", "Polymorphism"],
    xpReward: 40,
  },
  {
    id: "q-m10-int-08",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Fix Reassignment of Implicitly Final Interface Constant",
    description:
      "`LimitedBuffer` tries to overwrite `Buffer.LIMIT = cap;` inside its constructor, failing because interface fields are `final`. Fix the class by storing an instance field `capacity` (capped at `Buffer.LIMIT`) and printing the effective capacity.",
    starterCode: `import java.util.Scanner;

interface Buffer {
    int LIMIT = 100;
    int getCapacity();
}

class LimitedBuffer implements Buffer {
    LimitedBuffer(int cap) {
        LIMIT = cap;
    }
    public int getCapacity() {
        return LIMIT;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Buffer b = new LimitedBuffer(sc.nextInt());
        System.out.println(b.getCapacity());
    }
}`,
    inputFormat: "Requested integer capacity",
    outputFormat: "Effective capacity capped at Buffer.LIMIT (100)",
    constraints: "1 <= cap <= 1000",
    sampleInput: "150",
    sampleOutput: "100",
    testCases: [
      { input: "150", expectedOutput: "100", isHidden: false, description: "Exceeds limit" },
      { input: "64", expectedOutput: "64", isHidden: true, description: "Within limit" },
      { input: "100", expectedOutput: "100", isHidden: true, description: "Exact limit" },
    ],
    hints: {
      hint1: "`Buffer.LIMIT` is `public static final`, so it cannot be assigned.",
      hint2: "Add `private final int capacity;` to `LimitedBuffer`.",
      hint3: "Set `this.capacity = Math.min(cap, LIMIT);` and return `capacity` in `getCapacity()`.",
    },
    detailedExplanation:
      "Interface constants are immutable (`public static final`). Configurable state belongs in instance fields of the implementing class.",
    optimizedSolution: `import java.util.Scanner;

interface Buffer {
    int LIMIT = 100;
    int getCapacity();
}

class LimitedBuffer implements Buffer {
    private final int capacity;
    LimitedBuffer(int cap) {
        this.capacity = Math.min(cap, LIMIT);
    }
    public int getCapacity() {
        return capacity;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Buffer b = new LimitedBuffer(sc.nextInt());
        System.out.println(b.getCapacity());
    }
}`,
    relatedConcepts: ["final", "Interface Constants", "Encapsulation"],
    xpReward: 35,
  },
  {
    id: "q-m10-int-09",
    moduleId: "mod-10",
    topicId: "mod10-interface-basics",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Generic Winner Finder Using Scorable Interface",
    description:
      "Define `interface Scorable { int score(); String label(); }`. Implement `Player(String name, int points)` and write `static Scorable topScorer(Scorable[] items)` that returns the first item with the maximum `score()`. Read `n` players (`name points`) and print `<label>:<score>` of the winner.",
    starterCode: `import java.util.Scanner;

interface Scorable {
    int score();
    String label();
}

// Implement Player and Main.topScorer

public class Main {
    static Scorable topScorer(Scorable[] items) {
        // Return item with highest score()
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Scorable[] items = new Scorable[n];
        for (int i = 0; i < n; i++) {
            items[i] = new Player(sc.next(), sc.nextInt());
        }
        Scorable best = topScorer(items);
        System.out.println(best.label() + ":" + best.score());
    }
}`,
    inputFormat: "n followed by n pairs of (name, integerPoints)",
    outputFormat: "<winnerName>:<winnerPoints>",
    constraints: "1 <= n <= 100",
    sampleInput: "3 Mia 85 Leo 92 Ava 92",
    sampleOutput: "Leo:92",
    testCases: [
      { input: "3 Mia 85 Leo 92 Ava 92", expectedOutput: "Leo:92", isHidden: false, description: "Tie breaks to first" },
      { input: "2 Sam 10 Kim 20", expectedOutput: "Kim:20", isHidden: true, description: "Two players" },
      { input: "1 Solo -5", expectedOutput: "Solo:-5", isHidden: true, description: "Single negative score" },
    ],
    hints: {
      hint1: "In `Player`, store `name` and `points`, returning them from `label()` and `score()`.",
      hint2: "In `topScorer`, initialize `Scorable best = items[0];`.",
      hint3: "Only update `best` when `items[i].score() > best.score()` (strict `>` preserves first on ties).",
    },
    detailedExplanation:
      "`topScorer` depends solely on the `Scorable` abstraction, allowing it to rank any future class that implements `Scorable`.",
    optimizedSolution: `import java.util.Scanner;

interface Scorable {
    int score();
    String label();
}

class Player implements Scorable {
    private final String name;
    private final int points;
    Player(String name, int points) {
        this.name = name;
        this.points = points;
    }
    public int score() { return points; }
    public String label() { return name; }
}

public class Main {
    static Scorable topScorer(Scorable[] items) {
        Scorable best = items[0];
        for (int i = 1; i < items.length; i++) {
            if (items[i].score() > best.score()) {
                best = items[i];
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Scorable[] items = new Scorable[n];
        for (int i = 0; i < n; i++) {
            items[i] = new Player(sc.next(), sc.nextInt());
        }
        Scorable best = topScorer(items);
        System.out.println(best.label() + ":" + best.score());
    }
}`,
    relatedConcepts: ["Abstraction", "Interfaces", "Polymorphic Algorithms"],
    xpReward: 40,
  },

  // --- Topic: mod10-multiple-interfaces (need 3E, 3M, 3H) ---
  {
    id: "q-m10-mul-01",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Extending Multiple Interfaces",
    description:
      "How does an interface `SmartPrinter` inherit contracts from both `Printable` and `Scannable`?",
    options: [
      "interface SmartPrinter extends Printable, Scannable {}",
      "interface SmartPrinter implements Printable, Scannable {}",
      "interface SmartPrinter extends Printable implements Scannable {}",
      "An interface cannot inherit from more than one interface",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Classes `implements` interfaces, whereas interfaces `extends` other interfaces.",
      hint2: "Multiple parent interfaces are separated by commas.",
      hint3: "`interface SmartPrinter extends Printable, Scannable {}`.",
    },
    detailedExplanation:
      "An interface uses `extends` (never `implements`) to inherit from one or more parent interfaces separated by commas.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Interface Inheritance", "extends"],
    xpReward: 15,
  },
  {
    id: "q-m10-mul-02",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Fitness Tracker Implementing Two Interfaces",
    description:
      "Complete `SmartWatch` to implement both `StepCounter` (`int steps()`) and `HeartMonitor` (`int bpm()`). Read `steps` and `bpm` from stdin and print `Steps=<steps>,BPM=<bpm>`.",
    starterCode: `import java.util.Scanner;

interface StepCounter { int steps(); }
interface HeartMonitor { int bpm(); }

// Define SmartWatch implementing StepCounter, HeartMonitor

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int s = sc.nextInt(), b = sc.nextInt();
        SmartWatch w = new SmartWatch(s, b);
        System.out.println("Steps=" + w.steps() + ",BPM=" + w.bpm());
    }
}`,
    inputFormat: "Two integers: steps bpm",
    outputFormat: "Steps=<steps>,BPM=<bpm>",
    constraints: "0 <= steps <= 100000, 30 <= bpm <= 220",
    sampleInput: "8400 72",
    sampleOutput: "Steps=8400,BPM=72",
    testCases: [
      { input: "8400 72", expectedOutput: "Steps=8400,BPM=72", isHidden: false, description: "Normal reading" },
      { input: "0 60", expectedOutput: "Steps=0,BPM=60", isHidden: true, description: "Resting reading" },
      { input: "15000 145", expectedOutput: "Steps=15000,BPM=145", isHidden: true, description: "Running reading" },
    ],
    hints: {
      hint1: "Write `class SmartWatch implements StepCounter, HeartMonitor`.",
      hint2: "Add a constructor `SmartWatch(int s, int b)` storing both values.",
      hint3: "Implement `public int steps()` and `public int bpm()`.",
    },
    detailedExplanation:
      "Listing multiple interfaces after `implements` lets `SmartWatch` satisfy both `StepCounter` and `HeartMonitor` contracts simultaneously.",
    optimizedSolution: `import java.util.Scanner;

interface StepCounter { int steps(); }
interface HeartMonitor { int bpm(); }

class SmartWatch implements StepCounter, HeartMonitor {
    private final int s, b;
    SmartWatch(int s, int b) { this.s = s; this.b = b; }
    public int steps() { return s; }
    public int bpm() { return b; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int s = sc.nextInt(), b = sc.nextInt();
        SmartWatch w = new SmartWatch(s, b);
        System.out.println("Steps=" + w.steps() + ",BPM=" + w.bpm());
    }
}`,
    relatedConcepts: ["Multiple Interfaces", "implements"],
    xpReward: 20,
  },
  {
    id: "q-m10-mul-03",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Why Multiple Interfaces Avoid the Diamond State Problem",
    description:
      "What keyword/thing do classes have—that interfaces lack—which causes the classic 'diamond problem' for multiple class inheritance in C++?",
    expectedTextAnswer: "instance fields",
    inputFormat: "Short phrase (2 words)",
    outputFormat: "Short phrase",
    constraints: "2 words",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Classes carry mutable per-object state; interfaces only carry `static final` constants.",
      hint2: "If two parent classes both held a field `x`, the child would inherit conflicting state layouts.",
      hint3: "Answer: `instance fields`.",
    },
    detailedExplanation:
      "Interfaces cannot declare instance fields (mutable per-object state) or constructors, avoiding state duplication and ambiguity in multiple inheritance.",
    optimizedSolution: "// Answer: instance fields",
    relatedConcepts: ["Diamond Problem", "Multiple Inheritance"],
    xpReward: 20,
  },
  {
    id: "q-m10-mul-04",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Amphibious Vehicle Mode Switcher",
    description:
      "Define `Landable` (`String drive()`) and `Floatable` (`String sail()`). Implement both in `Amphibian(String name)` returning `<name> driving` and `<name> sailing`. Read `name` and `mode` (`LAND` or `WATER`), pass the object via the matching interface parameter, and print the result.",
    starterCode: `import java.util.Scanner;

interface Landable { String drive(); }
interface Floatable { String sail(); }

// Implement Amphibian

public class Main {
    static void testLand(Landable l) { System.out.println(l.drive()); }
    static void testWater(Floatable f) { System.out.println(f.sail()); }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next(), mode = sc.next();
        // Instantiate Amphibian and pass to testLand or testWater
    }
}`,
    inputFormat: "Vehicle name and mode (LAND or WATER)",
    outputFormat: "<name> driving or <name> sailing",
    constraints: "Single-token name",
    sampleInput: "Duck WATER",
    sampleOutput: "Duck sailing",
    testCases: [
      { input: "Duck WATER", expectedOutput: "Duck sailing", isHidden: false, description: "Water mode" },
      { input: "Rover LAND", expectedOutput: "Rover driving", isHidden: true, description: "Land mode" },
      { input: "Amphi WATER", expectedOutput: "Amphi sailing", isHidden: true, description: "Another water mode" },
    ],
    hints: {
      hint1: "`class Amphibian implements Landable, Floatable` stores `name`.",
      hint2: "Because `Amphibian` implements both, a single `Amphibian` instance can be passed to both `testLand` and `testWater`.",
      hint3: "Check `if (mode.equals(\"LAND\")) testLand(a); else testWater(a);`.",
    },
    detailedExplanation:
      "Implementing multiple interfaces allows a single object to act as multiple distinct capability views (`Landable` and `Floatable`).",
    optimizedSolution: `import java.util.Scanner;

interface Landable { String drive(); }
interface Floatable { String sail(); }

class Amphibian implements Landable, Floatable {
    private final String name;
    Amphibian(String name) { this.name = name; }
    public String drive() { return name + " driving"; }
    public String sail() { return name + " sailing"; }
}

public class Main {
    static void testLand(Landable l) { System.out.println(l.drive()); }
    static void testWater(Floatable f) { System.out.println(f.sail()); }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next(), mode = sc.next();
        Amphibian a = new Amphibian(name);
        if (mode.equals("LAND")) testLand(a);
        else testWater(a);
    }
}`,
    relatedConcepts: ["Multiple Interfaces", "Role Interfaces"],
    xpReward: 30,
  },
  {
    id: "q-m10-mul-05",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Interface Extending Interfaces Syntax",
    description:
      "Fix the syntax errors in `ReadWriteDevice` and `Terminal` so the program reads a word from stdin and prints `R:<word>|W:<word>`.",
    starterCode: `import java.util.Scanner;

interface Readable { String read(); }
interface Writable { String write(); }
interface ReadWriteDevice implements Readable, Writable {}

class Terminal extends ReadWriteDevice {
    private String data;
    Terminal(String data) { this.data = data; }
    public String read() { return "R:" + data; }
    public String write() { return "W:" + data; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ReadWriteDevice d = new Terminal(sc.next());
        System.out.println(d.read() + "|" + d.write());
    }
}`,
    inputFormat: "Single word string",
    outputFormat: "R:<word>|W:<word>",
    constraints: "Word has no spaces",
    sampleInput: "ping",
    sampleOutput: "R:ping|W:ping",
    testCases: [
      { input: "ping", expectedOutput: "R:ping|W:ping", isHidden: false, description: "Sample word" },
      { input: "ack", expectedOutput: "R:ack|W:ack", isHidden: true, description: "Ack word" },
      { input: "sync", expectedOutput: "R:sync|W:sync", isHidden: true, description: "Sync word" },
    ],
    hints: {
      hint1: "An interface uses `extends` (not `implements`) to combine other interfaces.",
      hint2: "A class uses `implements` (not `extends`) to implement an interface.",
      hint3: "Swap `implements` and `extends` on lines 5 and 7.",
    },
    detailedExplanation:
      "Interfaces `extends` other interfaces; classes `implements` interfaces (and `extends` classes).",
    optimizedSolution: `import java.util.Scanner;

interface Readable { String read(); }
interface Writable { String write(); }
interface ReadWriteDevice extends Readable, Writable {}

class Terminal implements ReadWriteDevice {
    private String data;
    Terminal(String data) { this.data = data; }
    public String read() { return "R:" + data; }
    public String write() { return "W:" + data; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ReadWriteDevice d = new Terminal(sc.next());
        System.out.println(d.read() + "|" + d.write());
    }
}`,
    relatedConcepts: ["extends vs implements", "Interface Hierarchy"],
    xpReward: 25,
  },
  {
    id: "q-m10-mul-06",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Identical Abstract Method in Two Interfaces",
    description: "What does this program print?",
    codeSnippet: `interface Alpha { String tag(); }
interface Beta { String tag(); }

class Dual implements Alpha, Beta {
    public String tag() { return "DUAL"; }
}

public class Main {
    public static void main(String[] args) {
        Dual d = new Dual();
        Alpha a = d;
        Beta b = d;
        System.out.println(a.tag() + "-" + b.tag());
    }
}`,
    expectedTextAnswer: "DUAL-DUAL",
    inputFormat: "None",
    outputFormat: "Two strings joined by -",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "When two interfaces declare the exact same abstract method signature and return type, they merge cleanly.",
      hint2: "One `public String tag()` in `Dual` satisfies both `Alpha` and `Beta`.",
      hint3: "Both `a.tag()` and `b.tag()` return `DUAL`, yielding `DUAL-DUAL`.",
    },
    detailedExplanation:
      "If two interfaces declare abstract methods with identical signatures and compatible return types, a single implementation method satisfies both contracts.",
    optimizedSolution: "// Output: DUAL-DUAL",
    relatedConcepts: ["Multiple Interfaces", "Method Signatures"],
    xpReward: 25,
  },
  {
    id: "q-m10-mul-07",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Interface Reference Narrowing Bug",
    description:
      "`Main` holds a `Flyable` reference to a `Drone` and tries to call `f.record()` (which belongs to `Recordable`, not `Flyable`), causing a compilation error. Fix `Main` using safe `instanceof` pattern matching so it prints `Flying` then `Recording:<id>`.",
    starterCode: `import java.util.Scanner;

interface Flyable { void fly(); }
interface Recordable { void record(); }

class Drone implements Flyable, Recordable {
    private final int id;
    Drone(int id) { this.id = id; }
    public void fly() { System.out.println("Flying"); }
    public void record() { System.out.println("Recording:" + id); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Flyable f = new Drone(sc.nextInt());
        f.fly();
        f.record();
    }
}`,
    inputFormat: "Integer drone id",
    outputFormat: "Two lines: Flying and Recording:<id>",
    constraints: "1 <= id <= 9999",
    sampleInput: "7",
    sampleOutput: `Flying
Recording:7`,
    testCases: [
      { input: "7", expectedOutput: "Flying\nRecording:7", isHidden: false, description: "Drone 7" },
      { input: "42", expectedOutput: "Flying\nRecording:42", isHidden: true, description: "Drone 42" },
      { input: "100", expectedOutput: "Flying\nRecording:100", isHidden: true, description: "Drone 100" },
    ],
    hints: {
      hint1: "A `Flyable` variable only exposes methods declared in `Flyable`.",
      hint2: "Use `if (f instanceof Recordable r) { r.record(); }` (or cast `((Recordable) f).record()`).",
      hint3: "Keep `f.fly();` and add the `instanceof Recordable` check before calling `record()`.",
    },
    detailedExplanation:
      "The reference type (`Flyable`) determines which methods the compiler allows at compile time; accessing `Recordable` capabilities requires checking and narrowing to `Recordable`.",
    optimizedSolution: `import java.util.Scanner;

interface Flyable { void fly(); }
interface Recordable { void record(); }

class Drone implements Flyable, Recordable {
    private final int id;
    Drone(int id) { this.id = id; }
    public void fly() { System.out.println("Flying"); }
    public void record() { System.out.println("Recording:" + id); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Flyable f = new Drone(sc.nextInt());
        f.fly();
        if (f instanceof Recordable r) {
            r.record();
        }
    }
}`,
    relatedConcepts: ["Reference Types", "instanceof", "Multiple Interfaces"],
    xpReward: 35,
  },
  {
    id: "q-m10-mul-08",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Secure Document Processing Pipeline",
    description:
      "Implement `Validatable` (`boolean isValid(String s)`), `Transformable` (`String transform(String s)`), and `Exportable` (`String export(String s)`) in `SecureDoc`. `isValid` returns true if non-empty and length >= 3; `transform` reverses the string; `export` wraps it as `[SEC:<transformed>]`. Read one word: print `INVALID` if not valid, else print the exported string.",
    starterCode: `import java.util.Scanner;

interface Validatable { boolean isValid(String s); }
interface Transformable { String transform(String s); }
interface Exportable { String export(String s); }

// Implement SecureDoc

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        SecureDoc doc = new SecureDoc();
        // Validate, transform, export
    }
}`,
    inputFormat: "Single string token",
    outputFormat: "INVALID or [SEC:<reversed>]",
    constraints: "1 <= length <= 100",
    sampleInput: "java",
    sampleOutput: "[SEC:avaj]",
    testCases: [
      { input: "java", expectedOutput: "[SEC:avaj]", isHidden: false, description: "Valid 4-char word" },
      { input: "hi", expectedOutput: "INVALID", isHidden: true, description: "Too short" },
      { input: "abc", expectedOutput: "[SEC:cba]", isHidden: true, description: "Exact min length 3" },
    ],
    hints: {
      hint1: "`class SecureDoc implements Validatable, Transformable, Exportable`.",
      hint2: "Use `new StringBuilder(s).reverse().toString()` inside `transform`.",
      hint3: "Check `doc.isValid(s)` first; if true, print `doc.export(doc.transform(s))`.",
    },
    detailedExplanation:
      "Separating validation, transformation, and export into small role interfaces (Interface Segregation Principle) allows `SecureDoc` to compose all three stages cleanly.",
    optimizedSolution: `import java.util.Scanner;

interface Validatable { boolean isValid(String s); }
interface Transformable { String transform(String s); }
interface Exportable { String export(String s); }

class SecureDoc implements Validatable, Transformable, Exportable {
    public boolean isValid(String s) { return s != null && s.length() >= 3; }
    public String transform(String s) { return new StringBuilder(s).reverse().toString(); }
    public String export(String s) { return "[SEC:" + s + "]"; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        SecureDoc doc = new SecureDoc();
        if (!doc.isValid(s)) {
            System.out.println("INVALID");
        } else {
            System.out.println(doc.export(doc.transform(s)));
        }
    }
}`,
    relatedConcepts: ["Interface Segregation", "Multiple Interfaces"],
    xpReward: 40,
  },
  {
    id: "q-m10-mul-09",
    moduleId: "mod-10",
    topicId: "mod10-multiple-interfaces",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Conflicting Constants Across Two Interfaces",
    description:
      "`interface A { int X = 10; }` and `interface B { int X = 20; }`. `class C implements A, B` tries to execute `System.out.println(X);` inside a method. What happens?",
    options: [
      "Compile-time error: reference to X is ambiguous",
      "Prints 20 because B is listed second",
      "Prints 10 because A is listed first",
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
      hint1: "Both `A.X` and `B.X` are inherited into `C`'s scope with equal priority.",
      hint2: "Unqualified `X` cannot be resolved by the compiler.",
      hint3: "You must qualify as `A.X` or `B.X`, otherwise compilation fails with an ambiguity error.",
    },
    detailedExplanation:
      "Inheriting two interface constants with the same name causes a compile-time ambiguity error on unqualified access; you must qualify them as `A.X` or `B.X`.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Ambiguous Constants", "Multiple Interfaces"],
    xpReward: 35,
  },

  // --- Topic: mod10-default-static (need 3E, 3M, 3H) ---
  {
    id: "q-m10-def-01",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Calling a Static Interface Method",
    description:
      "Given `interface MathHelper { static int square(int n) { return n * n; } }` and `class Calc implements MathHelper {}`, which call is valid?",
    options: [
      "MathHelper.square(5)",
      "new Calc().square(5)",
      "Calc.square(5)",
      "MathHelper h = new Calc(); h.square(5)",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`static` methods in interfaces are NOT inherited by implementing classes.",
      hint2: "Neither `Calc.square` nor an instance reference `new Calc().square` works.",
      hint3: "Only `MathHelper.square(5)` is legal.",
    },
    detailedExplanation:
      "Static interface methods belong strictly to the interface itself and are NOT inherited by implementing classes or sub-interfaces; they must be called as `InterfaceName.method()`.",
    optimizedSolution: "// Correct Answer: MathHelper.square(5)",
    relatedConcepts: ["Static Interface Methods", "Interfaces"],
    xpReward: 15,
  },
  {
    id: "q-m10-def-02",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Default Audit Tag Method",
    description:
      "Add a `default String format(String msg)` method to `Logger` that returns `\"[INFO] \" + msg`. `ConsoleLogger` implements `Logger` without overriding `format`. Read a single-word message and print `logger.format(msg)`.",
    starterCode: `import java.util.Scanner;

interface Logger {
    // Add default String format(String msg)
}

class ConsoleLogger implements Logger {}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Logger logger = new ConsoleLogger();
        System.out.println(logger.format(sc.next()));
    }
}`,
    inputFormat: "Single word message",
    outputFormat: "[INFO] <msg>",
    constraints: "Message has no spaces",
    sampleInput: "Started",
    sampleOutput: "[INFO] Started",
    testCases: [
      { input: "Started", expectedOutput: "[INFO] Started", isHidden: false, description: "Started message" },
      { input: "OK", expectedOutput: "[INFO] OK", isHidden: true, description: "OK message" },
      { input: "Ready", expectedOutput: "[INFO] Ready", isHidden: true, description: "Ready message" },
    ],
    hints: {
      hint1: "Use the `default` keyword in `Logger`.",
      hint2: "`default String format(String msg) { return \"[INFO] \" + msg; }`.",
      hint3: "`ConsoleLogger` automatically inherits `format`.",
    },
    detailedExplanation:
      "`default` methods let interfaces provide reusable concrete behavior that implementing classes inherit automatically unless they override it.",
    optimizedSolution: `import java.util.Scanner;

interface Logger {
    default String format(String msg) {
        return "[INFO] " + msg;
    }
}

class ConsoleLogger implements Logger {}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Logger logger = new ConsoleLogger();
        System.out.println(logger.format(sc.next()));
    }
}`,
    relatedConcepts: ["default methods", "Interfaces"],
    xpReward: 20,
  },
  {
    id: "q-m10-def-03",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Backward Compatibility Motivation for Default Methods",
    description:
      "In Java 8, what key compatibility goal motivated adding `default` methods to existing interfaces like `java.util.Collection` (e.g., `stream()`)?",
    expectedTextAnswer: "backward compatibility",
    inputFormat: "Short phrase (2 words)",
    outputFormat: "Short phrase",
    constraints: "2 words",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Adding an abstract method to `Collection` would break millions of existing implementations.",
      hint2: "Giving new methods a `default` body ensures older classes still compile without changes.",
      hint3: "Answer: `backward compatibility`.",
    },
    detailedExplanation:
      "`default` methods enabled Java 8 to evolve core interfaces like `Collection` and `List` (adding `stream()`, `forEach()`, `sort()`) while maintaining full backward compatibility with pre-Java 8 classes.",
    optimizedSolution: "// Answer: backward compatibility",
    relatedConcepts: ["Java 8", "Interface Evolution", "Backward Compatibility"],
    xpReward: 15,
  },
  {
    id: "q-m10-def-04",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Validator with Default Negation & Static Factory",
    description:
      "Create `interface IntRule { boolean test(int x); default boolean testNot(int x) { return !test(x); } static IntRule positive() { return x -> x > 0; } }`. Read an integer `x` and print `pos:<true/false> notPos:<true/false>` using `IntRule.positive()`.",
    starterCode: `import java.util.Scanner;

// Define IntRule with test, default testNot, and static positive()

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        // Use IntRule rule = IntRule.positive();
    }
}`,
    inputFormat: "Integer x",
    outputFormat: "pos:<bool> notPos:<bool>",
    constraints: "-1000 <= x <= 1000",
    sampleInput: "5",
    sampleOutput: "pos:true notPos:false",
    testCases: [
      { input: "5", expectedOutput: "pos:true notPos:false", isHidden: false, description: "Positive number" },
      { input: "0", expectedOutput: "pos:false notPos:true", isHidden: true, description: "Zero boundary" },
      { input: "-12", expectedOutput: "pos:false notPos:true", isHidden: true, description: "Negative number" },
    ],
    hints: {
      hint1: "`IntRule` has a single abstract method `boolean test(int x);`.",
      hint2: "`default boolean testNot(int x)` calls `!test(x)`.",
      hint3: "`static IntRule positive()` returns `x -> x > 0`.",
    },
    detailedExplanation:
      "Combining `static` factory methods with `default` combinator methods on interfaces creates expressive, fluent APIs (similar to `java.util.function.Predicate`).",
    optimizedSolution: `import java.util.Scanner;

interface IntRule {
    boolean test(int x);
    default boolean testNot(int x) { return !test(x); }
    static IntRule positive() { return x -> x > 0; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt();
        IntRule rule = IntRule.positive();
        System.out.println("pos:" + rule.test(x) + " notPos:" + rule.testNot(x));
    }
}`,
    relatedConcepts: ["static methods", "default methods", "Factory Method"],
    xpReward: 30,
  },
  {
    id: "q-m10-def-05",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Static Interface Method Called on Reference",
    description:
      "`Main` calls `c.doubleIt(n)` on an instance reference `c`, which fails because `doubleIt` is `static` on `Converter`. Fix the call so it reads `n` and prints `n * 2`.",
    starterCode: `import java.util.Scanner;

interface Converter {
    static int doubleIt(int n) { return n * 2; }
}

class SimpleConverter implements Converter {}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Converter c = new SimpleConverter();
        System.out.println(c.doubleIt(sc.nextInt()));
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "n * 2",
    constraints: "-10000 <= n <= 10000",
    sampleInput: "14",
    sampleOutput: "28",
    testCases: [
      { input: "14", expectedOutput: "28", isHidden: false, description: "Positive input" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero input" },
      { input: "-9", expectedOutput: "-18", isHidden: true, description: "Negative input" },
    ],
    hints: {
      hint1: "Unlike class static methods, interface static methods cannot be invoked via an object reference.",
      hint2: "You must use the interface name directly.",
      hint3: "Replace `c.doubleIt(...)` with `Converter.doubleIt(...)`.",
    },
    detailedExplanation:
      "Java disallows calling a `static` interface method via an implementing class or instance variable—it must be invoked directly through `InterfaceName.method()`.",
    optimizedSolution: `import java.util.Scanner;

interface Converter {
    static int doubleIt(int n) { return n * 2; }
}

class SimpleConverter implements Converter {}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(Converter.doubleIt(sc.nextInt()));
    }
}`,
    relatedConcepts: ["Static Interface Methods", "Compile Error"],
    xpReward: 25,
  },
  {
    id: "q-m10-def-06",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Resolve Diamond Default Method Conflict",
    description:
      "`Hybrid` implements both `EngineA` and `EngineB`, each defining `default String sound()`. This causes a compile error (`unrelated defaults for sound()`). Override `sound()` in `Hybrid` to combine `EngineA.super.sound()` + `\"+\"` + `EngineB.super.sound()`.",
    starterCode: `interface EngineA {
    default String sound() { return "VROOM"; }
}

interface EngineB {
    default String sound() { return "HUM"; }
}

class Hybrid implements EngineA, EngineB {
    // Resolve conflict by overriding sound()
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Hybrid().sound());
    }
}`,
    inputFormat: "None",
    outputFormat: "VROOM+HUM",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "VROOM+HUM",
    testCases: [
      { input: "", expectedOutput: "VROOM+HUM", isHidden: false, description: "Combined sounds" },
      { input: "ignored", expectedOutput: "VROOM+HUM", isHidden: true, description: "Deterministic output" },
      { input: "test", expectedOutput: "VROOM+HUM", isHidden: true, description: "Repeat check" },
    ],
    hints: {
      hint1: "When two interfaces supply conflicting `default` methods, the implementing class MUST override the method.",
      hint2: "Use `InterfaceName.super.method()` to delegate to a specific interface's default implementation.",
      hint3: "Return `EngineA.super.sound() + \"+\" + EngineB.super.sound()`.",
    },
    detailedExplanation:
      "Java forces explicit resolution of conflicting `default` methods; `InterfaceName.super.method()` lets you invoke either or both parent defaults.",
    optimizedSolution: `interface EngineA {
    default String sound() { return "VROOM"; }
}

interface EngineB {
    default String sound() { return "HUM"; }
}

class Hybrid implements EngineA, EngineB {
    public String sound() {
        return EngineA.super.sound() + "+" + EngineB.super.sound();
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Hybrid().sound());
    }
}`,
    relatedConcepts: ["Diamond Conflict", "Interface.super", "default methods"],
    xpReward: 30,
  },
  {
    id: "q-m10-def-07",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Class Wins Rule Over Interface Default Method",
    description: "What does this code print?",
    codeSnippet: `interface I {
    default String who() { return "Interface"; }
}

class Base {
    public String who() { return "Class"; }
}

class Child extends Base implements I {}

public class Main {
    public static void main(String[] args) {
        I obj = new Child();
        System.out.println(obj.who());
    }
}`,
    expectedTextAnswer: "Class",
    inputFormat: "None",
    outputFormat: "String",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Child` inherits `who()` from both superclass `Base` and interface `I`.",
      hint2: "Remember Java's default method resolution Rule #1: 'Class wins!'",
      hint3: "`Base.who()` takes precedence over `I.who()`, printing `Class`.",
    },
    detailedExplanation:
      "Under Java's 'Class Wins' rule, a concrete method inherited from a superclass (`Base`) always takes priority over a `default` method from an interface (`I`).",
    optimizedSolution: "// Output: Class",
    relatedConcepts: ["Class Wins Rule", "default methods", "Precedence"],
    xpReward: 35,
  },
  {
    id: "q-m10-def-08",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Pricing Interface with Java 9 Private Helper Method",
    description:
      "Build a `Priceable` interface that uses a `private int roundCents(double val)` helper method (Java 9+) shared by two `default` methods: `withTax(int cents)` (adds 10% tax) and `withDiscount(int cents)` (subtracts 15% discount). Read `cents` from stdin and print `<withTax> <withDiscount>`.",
    starterCode: `import java.util.Scanner;

interface Priceable {
    // Add private int roundCents(double val)
    // Add default int withTax(int cents) -> 10% increase
    // Add default int withDiscount(int cents) -> 15% decrease
}

class Item implements Priceable {}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int cents = sc.nextInt();
        Priceable p = new Item();
        System.out.println(p.withTax(cents) + " " + p.withDiscount(cents));
    }
}`,
    inputFormat: "Integer cents",
    outputFormat: "<withTax> <withDiscount>",
    constraints: "0 <= cents <= 100000",
    sampleInput: "1000",
    sampleOutput: "1100 850",
    testCases: [
      { input: "1000", expectedOutput: "1100 850", isHidden: false, description: "1000 cents" },
      { input: "255", expectedOutput: "281 217", isHidden: true, description: "Rounding case" },
      { input: "0", expectedOutput: "0 0", isHidden: true, description: "Zero cents" },
    ],
    hints: {
      hint1: "Write `private int roundCents(double val) { return (int) Math.round(val); }` inside `Priceable`.",
      hint2: "`withTax(int cents)` returns `roundCents(cents * 1.10)`.",
      hint3: "`withDiscount(int cents)` returns `roundCents(cents * 0.85)`.",
    },
    detailedExplanation:
      "Java 9 introduced `private` methods in interfaces so multiple `default` methods can share internal helper logic without exposing it to implementing classes.",
    optimizedSolution: `import java.util.Scanner;

interface Priceable {
    private int roundCents(double val) {
        return (int) Math.round(val);
    }
    default int withTax(int cents) {
        return roundCents(cents * 1.10);
    }
    default int withDiscount(int cents) {
        return roundCents(cents * 0.85);
    }
}

class Item implements Priceable {}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int cents = sc.nextInt();
        Priceable p = new Item();
        System.out.println(p.withTax(cents) + " " + p.withDiscount(cents));
    }
}`,
    relatedConcepts: ["private Interface Methods", "Java 9", "default methods"],
    xpReward: 40,
  },
  {
    id: "q-m10-def-09",
    moduleId: "mod-10",
    topicId: "mod10-default-static",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Selective Default Super Dispatch",
    description:
      "`Left` has `default String dir() { return \"LEFT\"; }` and `Right` has `default String dir() { return \"RIGHT\"; }`. Implement `Router implements Left, Right` with constructor `Router(String choice)` and override `dir()` to delegate to `Left.super.dir()` if choice is `L`, else `Right.super.dir()`. Read `choice` from stdin and print `dir()`.",
    starterCode: `import java.util.Scanner;

interface Left { default String dir() { return "LEFT"; } }
interface Right { default String dir() { return "RIGHT"; } }

// Implement Router

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Router r = new Router(sc.next());
        System.out.println(r.dir());
    }
}`,
    inputFormat: "Single token L or R",
    outputFormat: "LEFT or RIGHT",
    constraints: "Input is L or R",
    sampleInput: "L",
    sampleOutput: "LEFT",
    testCases: [
      { input: "L", expectedOutput: "LEFT", isHidden: false, description: "Choose Left" },
      { input: "R", expectedOutput: "RIGHT", isHidden: true, description: "Choose Right" },
      { input: "X", expectedOutput: "RIGHT", isHidden: true, description: "Fallback Right" },
    ],
    hints: {
      hint1: "Store `choice` in `Router`.",
      hint2: "Override `public String dir()` in `Router`.",
      hint3: "Use `if (choice.equals(\"L\")) return Left.super.dir(); return Right.super.dir();`.",
    },
    detailedExplanation:
      "`Left.super.dir()` and `Right.super.dir()` allow runtime conditional delegation to a chosen interface's `default` method.",
    optimizedSolution: `import java.util.Scanner;

interface Left { default String dir() { return "LEFT"; } }
interface Right { default String dir() { return "RIGHT"; } }

class Router implements Left, Right {
    private final String choice;
    Router(String choice) { this.choice = choice; }
    public String dir() {
        return choice.equals("L") ? Left.super.dir() : Right.super.dir();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Router r = new Router(sc.next());
        System.out.println(r.dir());
    }
}`,
    relatedConcepts: ["Interface.super", "default methods", "Disambiguation"],
    xpReward: 40,
  },

  // --- Topic: mod10-functional-interfaces (need 3E, 4M, 2H) ---
  {
    id: "q-m10-fn-01",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Defining Requirement of a Functional Interface",
    description: "What makes an interface a valid Functional Interface in Java?",
    options: [
      "It has exactly one abstract method (SAM)",
      "It has zero methods",
      "It must be annotated with `@FunctionalInterface` or it cannot be used with lambdas",
      "It cannot contain any `default` or `static` methods",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "SAM stands for Single Abstract Method.",
      hint2: "`@FunctionalInterface` is optional (though recommended for compiler checks).",
      hint3: "Option 1 defines a functional interface accurately.",
    },
    detailedExplanation:
      "A functional interface has exactly one abstract method (SAM). It may also have any number of `default`, `static`, or `Object`-inherited methods.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["FunctionalInterface", "SAM", "Lambdas"],
    xpReward: 15,
  },
  {
    id: "q-m10-fn-02",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "String Formatter Lambda",
    description:
      "Complete `Main` by assigning a lambda to `TextOp` that converts a word to uppercase and appends its length (e.g., `\"java\"` -> `\"JAVA:4\"`). Read one word and print the result.",
    starterCode: `import java.util.Scanner;

@FunctionalInterface
interface TextOp {
    String apply(String s);
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        // Define TextOp lambda and print op.apply(word)
    }
}`,
    inputFormat: "Single word string",
    outputFormat: "<UPPERCASE>:<length>",
    constraints: "1 <= word.length() <= 50",
    sampleInput: "java",
    sampleOutput: "JAVA:4",
    testCases: [
      { input: "java", expectedOutput: "JAVA:4", isHidden: false, description: "Lowercase input" },
      { input: "Lambda", expectedOutput: "LAMBDA:6", isHidden: true, description: "Mixed case input" },
      { input: "A", expectedOutput: "A:1", isHidden: true, description: "Single char" },
    ],
    hints: {
      hint1: "Write `TextOp op = s -> ...;`.",
      hint2: "Use `s.toUpperCase() + \":\" + s.length()`.",
      hint3: "Print `op.apply(word)`.",
    },
    detailedExplanation:
      "A single-parameter lambda `s -> s.toUpperCase() + \":\" + s.length()` implements `TextOp.apply(String)` concisely.",
    optimizedSolution: `import java.util.Scanner;

@FunctionalInterface
interface TextOp {
    String apply(String s);
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        TextOp op = s -> s.toUpperCase() + ":" + s.length();
        System.out.println(op.apply(word));
    }
}`,
    relatedConcepts: ["Lambdas", "FunctionalInterface"],
    xpReward: 20,
  },
  {
    id: "q-m10-fn-03",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Object Methods in a Functional Interface",
    description:
      "If a `@FunctionalInterface` declares `void run();` and ALSO redeclares `String toString();` from `java.lang.Object`, does it remain a valid functional interface?",
    expectedTextAnswer: "Yes",
    inputFormat: "Yes or No",
    outputFormat: "Yes or No",
    constraints: "Single word answer",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Every implementation of an interface automatically inherits `public` methods from `java.lang.Object`.",
      hint2: "Does `Comparator<T>` declare `boolean equals(Object obj);` and still have `@FunctionalInterface`?",
      hint3: "Yes! Abstract methods matching public `Object` methods don't count toward the SAM limit.",
    },
    detailedExplanation:
      "Yes. Public methods of `java.lang.Object` (like `toString()`, `equals(Object)`, `hashCode()`) declared in an interface do not count against the single abstract method rule.",
    optimizedSolution: "// Answer: Yes",
    relatedConcepts: ["FunctionalInterface", "Object Methods", "Comparator"],
    xpReward: 20,
  },
  {
    id: "q-m10-fn-04",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Function Composition with andThen vs compose",
    description: "What does this code print?",
    codeSnippet: `import java.util.function.Function;

public class Main {
    public static void main(String[] args) {
        Function<Integer, Integer> add2 = x -> x + 2;
        Function<Integer, Integer> mul3 = x -> x * 3;
        System.out.println(add2.andThen(mul3).apply(4) + " " + add2.compose(mul3).apply(4));
    }
}`,
    expectedTextAnswer: "18 14",
    inputFormat: "None",
    outputFormat: "Two integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`f.andThen(g)` computes `g(f(x))`: first `add2(4)=6`, then `mul3(6)=18`.",
      hint2: "`f.compose(g)` computes `f(g(x))`: first `mul3(4)=12`, then `add2(12)=14`.",
      hint3: "Output is `18 14`.",
    },
    detailedExplanation:
      "`andThen` runs the receiver first and the argument second (`(4 + 2) * 3 = 18`); `compose` runs the argument first and the receiver second (`(4 * 3) + 2 = 14`).",
    optimizedSolution: "// Output: 18 14",
    relatedConcepts: ["Function", "andThen", "compose"],
    xpReward: 25,
  },
  {
    id: "q-m10-fn-05",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Invalid @FunctionalInterface with Two Abstract Methods",
    description:
      "`DiscountPolicy` is annotated with `@FunctionalInterface` but declares two abstract methods (`apply` and `describe`), causing a compile error. Make `describe(int pct)` a `default` method returning `\"Discount=\" + pct + \"%\"` so the lambda compiles and runs.",
    starterCode: `import java.util.Scanner;

@FunctionalInterface
interface DiscountPolicy {
    int apply(int price);
    String describe(int pct);
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int price = sc.nextInt(), pct = sc.nextInt();
        DiscountPolicy policy = p -> p - (p * pct / 100);
        System.out.println(policy.describe(pct) + " Final=" + policy.apply(price));
    }
}`,
    inputFormat: "Two integers: price pct",
    outputFormat: "Discount=<pct>% Final=<discountedPrice>",
    constraints: "0 <= price <= 100000, 0 <= pct <= 100",
    sampleInput: "200 15",
    sampleOutput: "Discount=15% Final=170",
    testCases: [
      { input: "200 15", expectedOutput: "Discount=15% Final=170", isHidden: false, description: "15% off 200" },
      { input: "100 0", expectedOutput: "Discount=0% Final=100", isHidden: true, description: "0% discount" },
      { input: "500 50", expectedOutput: "Discount=50% Final=250", isHidden: true, description: "50% discount" },
    ],
    hints: {
      hint1: "`@FunctionalInterface` rejects any interface with more than one abstract method.",
      hint2: "Convert `describe(int pct)` into a `default` method.",
      hint3: "`default String describe(int pct) { return \"Discount=\" + pct + \"%\"; }`.",
    },
    detailedExplanation:
      "`default` methods have an implementation body, so they do not count as abstract methods—preserving the SAM contract of `@FunctionalInterface`.",
    optimizedSolution: `import java.util.Scanner;

@FunctionalInterface
interface DiscountPolicy {
    int apply(int price);
    default String describe(int pct) {
        return "Discount=" + pct + "%";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int price = sc.nextInt(), pct = sc.nextInt();
        DiscountPolicy policy = p -> p - (p * pct / 100);
        System.out.println(policy.describe(pct) + " Final=" + policy.apply(price));
    }
}`,
    relatedConcepts: ["@FunctionalInterface", "default methods", "Lambdas"],
    xpReward: 25,
  },
  {
    id: "q-m10-fn-06",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Count Matching Elements with Predicate Lambda",
    description:
      "Write `static int countIf(int[] nums, java.util.function.IntPredicate pred)` that counts elements satisfying `pred`. Read `n`, then `n` integers, then `threshold`. Use a lambda to count how many integers are strictly greater than `threshold` and even.",
    starterCode: `import java.util.Scanner;
import java.util.function.IntPredicate;

public class Main {
    static int countIf(int[] nums, IntPredicate pred) {
        // Count elements matching pred.test(x)
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int threshold = sc.nextInt();
        // Pass IntPredicate lambda for (x > threshold && x % 2 == 0)
    }
}`,
    inputFormat: "n, n integers, then threshold",
    outputFormat: "Count of even numbers > threshold",
    constraints: "1 <= n <= 100",
    sampleInput: "5 2 8 11 14 6 5",
    sampleOutput: "3",
    testCases: [
      { input: "5 2 8 11 14 6 5", expectedOutput: "3", isHidden: false, description: "8, 14, 6 match" },
      { input: "4 1 3 5 7 0", expectedOutput: "0", isHidden: true, description: "No evens" },
      { input: "3 -4 -2 0 -5", expectedOutput: "3", isHidden: true, description: "Negative threshold" },
    ],
    hints: {
      hint1: "Loop over `nums` and increment a counter whenever `pred.test(v)` is true.",
      hint2: "Pass `x -> x > threshold && x % 2 == 0` as the second argument.",
      hint3: "Note `threshold` is effectively final, so the lambda can capture it.",
    },
    detailedExplanation:
      "`IntPredicate` avoids autoboxing overhead when filtering primitive `int` values via lambdas.",
    optimizedSolution: `import java.util.Scanner;
import java.util.function.IntPredicate;

public class Main {
    static int countIf(int[] nums, IntPredicate pred) {
        int count = 0;
        for (int v : nums) {
            if (pred.test(v)) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int threshold = sc.nextInt();
        System.out.println(countIf(nums, x -> x > threshold && x % 2 == 0));
    }
}`,
    relatedConcepts: ["IntPredicate", "Lambdas", "Higher-Order Methods"],
    xpReward: 30,
  },
  {
    id: "q-m10-fn-07",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Effectively-Final Capture Error in Lambda",
    description:
      "The code fails to compile because the lambda attempts to mutate local variable `sum` (`sum += x;`). Fix it using an `int[]` holder (or `AtomicInteger` / return value) so it sums all `n` input integers with `Consumer<Integer>` and prints the total.",
    starterCode: `import java.util.Scanner;
import java.util.function.Consumer;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int sum = 0;
        Consumer<Integer> acc = x -> { sum += x; };
        for (int i = 0; i < n; i++) {
            acc.accept(sc.nextInt());
        }
        System.out.println(sum);
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Sum of all n integers",
    constraints: "1 <= n <= 100",
    sampleInput: "4 10 20 30 5",
    sampleOutput: "65",
    testCases: [
      { input: "4 10 20 30 5", expectedOutput: "65", isHidden: false, description: "Positive sum" },
      { input: "3 -5 5 12", expectedOutput: "12", isHidden: true, description: "Mixed signs" },
      { input: "1 0", expectedOutput: "0", isHidden: true, description: "Single zero" },
    ],
    hints: {
      hint1: "Local variables captured by a lambda must be `final` or effectively final.",
      hint2: "Reassigning `sum` makes it not effectively final.",
      hint3: "Use `int[] sum = {0};` and `sum[0] += x;` (since `sum` reference itself never changes).",
    },
    detailedExplanation:
      "Lambdas capture local variables by value, so Java requires them to be effectively final. Mutating an element inside a single-element `int[]` (or `AtomicInteger`) keeps the reference itself effectively final.",
    optimizedSolution: `import java.util.Scanner;
import java.util.function.Consumer;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] sum = {0};
        Consumer<Integer> acc = x -> { sum[0] += x; };
        for (int i = 0; i < n; i++) {
            acc.accept(sc.nextInt());
        }
        System.out.println(sum[0]);
    }
}`,
    relatedConcepts: ["Effectively Final", "Lambda Capture", "Consumer"],
    xpReward: 30,
  },
  {
    id: "q-m10-fn-08",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Composable Slug Normalization Pipeline",
    description:
      "Use `UnaryOperator<String>` steps composed with `.andThen(...)` to normalize a raw title line into a URL slug: (1) `String::trim`, (2) `String::toLowerCase`, (3) replace spaces with `'-'`, (4) prefix with `\"/docs/\"`. Read a full line with `sc.nextLine()` and print the resulting slug.",
    starterCode: `import java.util.Scanner;
import java.util.function.Function;
import java.util.function.UnaryOperator;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.nextLine();
        // Build pipeline using Function / UnaryOperator and print pipeline.apply(raw)
    }
}`,
    inputFormat: "One line of text",
    outputFormat: "/docs/<normalized-slug>",
    constraints: "Non-empty after trim",
    sampleInput: "  Java Interfaces Guide  ",
    sampleOutput: "/docs/java-interfaces-guide",
    testCases: [
      { input: "  Java Interfaces Guide  ", expectedOutput: "/docs/java-interfaces-guide", isHidden: false, description: "Leading/trailing spaces" },
      { input: "Lambda Expressions", expectedOutput: "/docs/lambda-expressions", isHidden: true, description: "Two words" },
      { input: "API", expectedOutput: "/docs/api", isHidden: true, description: "Single uppercase word" },
    ],
    hints: {
      hint1: "Define `UnaryOperator<String> trim = String::trim;` and `UnaryOperator<String> lower = String::toLowerCase;`.",
      hint2: "Add `UnaryOperator<String> dash = s -> s.replaceAll(\"\\\\s+\", \"-\");` and `prefix = s -> \"/docs/\" + s`.",
      hint3: "Chain with `Function<String, String> pipe = trim.andThen(lower).andThen(dash).andThen(prefix);`.",
    },
    detailedExplanation:
      "Method references (`String::trim`, `String::toLowerCase`) paired with `Function.andThen` build clean, declarative transformation pipelines.",
    optimizedSolution: `import java.util.Scanner;
import java.util.function.Function;
import java.util.function.UnaryOperator;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.nextLine();
        UnaryOperator<String> trim = String::trim;
        UnaryOperator<String> lower = String::toLowerCase;
        UnaryOperator<String> dash = s -> s.replaceAll("\\\\s+", "-");
        UnaryOperator<String> prefix = s -> "/docs/" + s;
        Function<String, String> pipeline = trim.andThen(lower).andThen(dash).andThen(prefix);
        System.out.println(pipeline.apply(raw));
    }
}`,
    relatedConcepts: ["Method References", "UnaryOperator", "Function Composition"],
    xpReward: 40,
  },
  {
    id: "q-m10-fn-09",
    moduleId: "mod-10",
    topicId: "mod10-functional-interfaces",
    difficulty: "ADVANCED",
    format: "COMPLETE_CODE",
    title: "Custom Functional Reducer with Method Reference",
    description:
      "Complete `reduce(int[] arr, int identity, Reducer r)` using `@FunctionalInterface interface Reducer { int combine(int acc, int next); }`. Read `n` followed by `n` integers, then use `Integer::sum` for sum and a lambda `(a, b) -> a * b` for product, printing `<sum> <product>`.",
    starterCode: `import java.util.Scanner;

@FunctionalInterface
interface Reducer {
    int combine(int acc, int next);
}

public class Main {
    static int reduce(int[] arr, int identity, Reducer r) {
        // Fold arr starting from identity using r.combine
        return identity;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        // Compute sum with Integer::sum and product with (a, b) -> a * b
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "<sum> <product>",
    constraints: "1 <= n <= 10, -10 <= arr[i] <= 10",
    sampleInput: "4 2 3 4 5",
    sampleOutput: "14 120",
    testCases: [
      { input: "4 2 3 4 5", expectedOutput: "14 120", isHidden: false, description: "Four positives" },
      { input: "3 5 0 2", expectedOutput: "7 0", isHidden: true, description: "Includes zero" },
      { input: "2 -3 4", expectedOutput: "1 -12", isHidden: true, description: "Negative number" },
    ],
    hints: {
      hint1: "In `reduce`: `int acc = identity; for (int x : arr) acc = r.combine(acc, x); return acc;`.",
      hint2: "`Integer::sum` matches `(int, int) -> int`.",
      hint3: "Pass `0` as identity for sum and `1` as identity for product.",
    },
    detailedExplanation:
      "Both method references (`Integer::sum`) and lambdas (`(a, b) -> a * b`) bind seamlessly to any matching `@FunctionalInterface` signature.",
    optimizedSolution: `import java.util.Scanner;

@FunctionalInterface
interface Reducer {
    int combine(int acc, int next);
}

public class Main {
    static int reduce(int[] arr, int identity, Reducer r) {
        int acc = identity;
        for (int x : arr) {
            acc = r.combine(acc, x);
        }
        return acc;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int sum = reduce(arr, 0, Integer::sum);
        int prod = reduce(arr, 1, (a, b) -> a * b);
        System.out.println(sum + " " + prod);
    }
}`,
    relatedConcepts: ["Method References", "FunctionalInterface", "Reduce"],
    xpReward: 45,
  },

  // =========================================================================
  // MODULE 11: ENUMERATIONS
  // =========================================================================

  // --- Topic: mod11-enum-basics (need 2E, 4M, 3H) ---
  {
    id: "q-m11-bas-01",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Implicit Superclass of Every Java Enum",
    description:
      "What abstract class in `java.lang` does every Java `enum` implicitly extend?",
    expectedTextAnswer: "java.lang.Enum",
    inputFormat: "Fully qualified or simple class name",
    outputFormat: "java.lang.Enum",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "It lives in `java.lang` and provides `name()`, `ordinal()`, and `compareTo()`.",
      hint2: "Because enums extend it implicitly, an enum cannot extend any other class.",
      hint3: "`java.lang.Enum`.",
    },
    detailedExplanation:
      "Every `enum` declaration implicitly extends `java.lang.Enum<E>`, which is why an `enum` cannot use `extends` to inherit from another class.",
    optimizedSolution: "// Answer: java.lang.Enum",
    relatedConcepts: ["java.lang.Enum", "Inheritance", "enum"],
    xpReward: 15,
  },
  {
    id: "q-m11-bas-02",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Traffic Signal Action Mapper",
    description:
      "Define `enum Signal { RED, YELLOW, GREEN }`. Read a signal string from stdin, convert it to `Signal`, and print `STOP` for `RED`, `SLOW` for `YELLOW`, and `GO` for `GREEN`.",
    starterCode: `import java.util.Scanner;

// Define enum Signal

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next().toUpperCase();
        // Convert to Signal and print STOP, SLOW, or GO
    }
}`,
    inputFormat: "One signal name (RED, YELLOW, or GREEN)",
    outputFormat: "STOP, SLOW, or GO",
    constraints: "Input matches one of the three signals",
    sampleInput: "GREEN",
    sampleOutput: "GO",
    testCases: [
      { input: "GREEN", expectedOutput: "GO", isHidden: false, description: "Green light" },
      { input: "RED", expectedOutput: "STOP", isHidden: true, description: "Red light" },
      { input: "yellow", expectedOutput: "SLOW", isHidden: true, description: "Lowercase yellow" },
    ],
    hints: {
      hint1: "Declare `enum Signal { RED, YELLOW, GREEN }`.",
      hint2: "Parse with `Signal sig = Signal.valueOf(s);`.",
      hint3: "Use `if`/`else` with `==` or a `switch (sig)` statement to print the action.",
    },
    detailedExplanation:
      "Enums replace error-prone magic strings or integers with a fixed, type-safe set of constants.",
    optimizedSolution: `import java.util.Scanner;

enum Signal { RED, YELLOW, GREEN }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Signal sig = Signal.valueOf(sc.next().toUpperCase());
        switch (sig) {
            case RED -> System.out.println("STOP");
            case YELLOW -> System.out.println("SLOW");
            case GREEN -> System.out.println("GO");
        }
    }
}`,
    relatedConcepts: ["enum", "Type Safety", "switch"],
    xpReward: 20,
  },
  {
    id: "q-m11-bas-03",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Role Permission Switch",
    description:
      "Complete `accessLevel(Role r)` using an enum `switch` so `ADMIN` returns `ALL`, `EDITOR` returns `WRITE`, and `VIEWER` returns `READ`. Read a role from stdin and print its access level.",
    starterCode: `import java.util.Scanner;

enum Role { ADMIN, EDITOR, VIEWER }

public class Main {
    static String accessLevel(Role r) {
        // Return ALL, WRITE, or READ using switch on r
        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Role r = Role.valueOf(sc.next().toUpperCase());
        System.out.println(accessLevel(r));
    }
}`,
    inputFormat: "Role name (ADMIN, EDITOR, or VIEWER)",
    outputFormat: "ALL, WRITE, or READ",
    constraints: "Valid role name",
    sampleInput: "EDITOR",
    sampleOutput: "WRITE",
    testCases: [
      { input: "EDITOR", expectedOutput: "WRITE", isHidden: false, description: "Editor role" },
      { input: "ADMIN", expectedOutput: "ALL", isHidden: true, description: "Admin role" },
      { input: "VIEWER", expectedOutput: "READ", isHidden: true, description: "Viewer role" },
    ],
    hints: {
      hint1: "In `switch (r)`, case labels use unqualified constant names (`case ADMIN:`, not `case Role.ADMIN:`).",
      hint2: "Use an arrow switch expression: `return switch (r) { case ADMIN -> \"ALL\"; ... };`.",
      hint3: "All three `Role` constants are covered exhaustively.",
    },
    detailedExplanation:
      "Switch expressions over an `enum` are checked by the compiler for exhaustiveness when all constants are covered.",
    optimizedSolution: `import java.util.Scanner;

enum Role { ADMIN, EDITOR, VIEWER }

public class Main {
    static String accessLevel(Role r) {
        return switch (r) {
            case ADMIN -> "ALL";
            case EDITOR -> "WRITE";
            case VIEWER -> "READ";
        };
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Role r = Role.valueOf(sc.next().toUpperCase());
        System.out.println(accessLevel(r));
    }
}`,
    relatedConcepts: ["Enum Switch", "Exhaustiveness", "Role"],
    xpReward: 25,
  },
  {
    id: "q-m11-bas-04",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Overriding toString() vs Calling name()",
    description: "What does this program print?",
    codeSnippet: `enum Size {
    S, M, L;
    @Override
    public String toString() {
        return "Size-" + name();
    }
}

public class Main {
    public static void main(String[] args) {
        Size sz = Size.M;
        System.out.println(sz + "|" + sz.name());
    }
}`,
    expectedTextAnswer: "Size-M|M",
    inputFormat: "None",
    outputFormat: "String",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`name()` is `final` in `java.lang.Enum` and always returns the exact declared constant identifier.",
      hint2: "String concatenation `sz + ...` invokes `sz.toString()`, which is overridden.",
      hint3: "`Size-M|M`.",
    },
    detailedExplanation:
      "`Enum.name()` is `final` and always returns `\"M\"`, while `toString()` can be overridden to return `\"Size-M\"`.",
    optimizedSolution: "// Output: Size-M|M",
    relatedConcepts: ["toString", "name()", "java.lang.Enum"],
    xpReward: 25,
  },
  {
    id: "q-m11-bas-05",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Enum Attempting to Extend a Class",
    description:
      "`AlertLevel` tries to `extends BaseTag`, which is illegal because enums already extend `java.lang.Enum`. Refactor `BaseTag` into an `interface` so `AlertLevel implements BaseTag` compiles and prints `[HIGH]`.",
    starterCode: `import java.util.Scanner;

abstract class BaseTag {
    public abstract String tag();
}

enum AlertLevel extends BaseTag {
    LOW, MEDIUM, HIGH;
    public String tag() { return "[" + name() + "]"; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        AlertLevel lvl = AlertLevel.valueOf(sc.next().toUpperCase());
        System.out.println(lvl.tag());
    }
}`,
    inputFormat: "AlertLevel name (LOW, MEDIUM, or HIGH)",
    outputFormat: "[<LEVEL>]",
    constraints: "Valid AlertLevel",
    sampleInput: "HIGH",
    sampleOutput: "[HIGH]",
    testCases: [
      { input: "HIGH", expectedOutput: "[HIGH]", isHidden: false, description: "High alert" },
      { input: "LOW", expectedOutput: "[LOW]", isHidden: true, description: "Low alert" },
      { input: "medium", expectedOutput: "[MEDIUM]", isHidden: true, description: "Lowercase medium" },
    ],
    hints: {
      hint1: "An `enum` cannot `extends` any class, even an `abstract` one.",
      hint2: "An `enum` CAN `implements` one or more interfaces.",
      hint3: "Change `abstract class BaseTag` to `interface BaseTag` and `extends BaseTag` to `implements BaseTag`.",
    },
    detailedExplanation:
      "Because all enums implicitly extend `java.lang.Enum`, they cannot extend another class; however, they can freely implement interfaces.",
    optimizedSolution: `import java.util.Scanner;

interface BaseTag {
    String tag();
}

enum AlertLevel implements BaseTag {
    LOW, MEDIUM, HIGH;
    public String tag() { return "[" + name() + "]"; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        AlertLevel lvl = AlertLevel.valueOf(sc.next().toUpperCase());
        System.out.println(lvl.tag());
    }
}`,
    relatedConcepts: ["enum", "implements", "Single Inheritance"],
    xpReward: 30,
  },
  {
    id: "q-m11-bas-06",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Inheriting From a Java Enum",
    description: "Can another class or enum write `class ExtendedColor extends Color`?",
    options: [
      "No, enum types are implicitly final (unless a constant has a class body, in which case it is sealed to those constants) and cannot be subclassed",
      "Yes, if the enum does not have a private constructor",
      "Yes, only another enum can extend an enum",
      "Yes, if the enum is declared `public`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Enum constants form a closed, fixed set known at compile time.",
      hint2: "Allowing subclasses would break the guarantee of a fixed set of constants.",
      hint3: "No, enums cannot be extended by any class or enum.",
    },
    detailedExplanation:
      "Enums cannot be subclassed externally; the set of instances is fixed strictly to the declared enum constants.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["enum", "final", "Closed Set"],
    xpReward: 25,
  },
  {
    id: "q-m11-bas-07",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Order Workflow State Machine",
    description:
      "Model `enum OrderStatus { NEW, PAID, SHIPPED, DELIVERED, CANCELLED }` with `boolean canTransitionTo(OrderStatus next)`. Valid transitions: `NEW -> PAID` or `CANCELLED`; `PAID -> SHIPPED` or `CANCELLED`; `SHIPPED -> DELIVERED`; `DELIVERED` and `CANCELLED` are terminal (no transitions). Read `from` and `to` status strings and print `ALLOWED` or `DENIED`.",
    starterCode: `import java.util.Scanner;

enum OrderStatus {
    NEW, PAID, SHIPPED, DELIVERED, CANCELLED;

    public boolean canTransitionTo(OrderStatus next) {
        // Implement transition rules
        return false;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        OrderStatus from = OrderStatus.valueOf(sc.next().toUpperCase());
        OrderStatus to = OrderStatus.valueOf(sc.next().toUpperCase());
        System.out.println(from.canTransitionTo(to) ? "ALLOWED" : "DENIED");
    }
}`,
    inputFormat: "Two status strings: from to",
    outputFormat: "ALLOWED or DENIED",
    constraints: "Valid OrderStatus constants",
    sampleInput: "PAID SHIPPED",
    sampleOutput: "ALLOWED",
    testCases: [
      { input: "PAID SHIPPED", expectedOutput: "ALLOWED", isHidden: false, description: "Paid to Shipped" },
      { input: "SHIPPED CANCELLED", expectedOutput: "DENIED", isHidden: true, description: "Cannot cancel after shipping" },
      { input: "DELIVERED NEW", expectedOutput: "DENIED", isHidden: true, description: "Terminal state" },
    ],
    hints: {
      hint1: "Switch on `this` inside `canTransitionTo(OrderStatus next)`.",
      hint2: "For `NEW`: `return next == PAID || next == CANCELLED;`.",
      hint3: "For `DELIVERED` and `CANCELLED`, return `false`.",
    },
    detailedExplanation:
      "Encoding state-machine transitions directly inside an enum keeps domain rules type-safe, centralized, and self-documenting.",
    optimizedSolution: `import java.util.Scanner;

enum OrderStatus {
    NEW, PAID, SHIPPED, DELIVERED, CANCELLED;

    public boolean canTransitionTo(OrderStatus next) {
        return switch (this) {
            case NEW -> next == PAID || next == CANCELLED;
            case PAID -> next == SHIPPED || next == CANCELLED;
            case SHIPPED -> next == DELIVERED;
            case DELIVERED, CANCELLED -> false;
        };
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        OrderStatus from = OrderStatus.valueOf(sc.next().toUpperCase());
        OrderStatus to = OrderStatus.valueOf(sc.next().toUpperCase());
        System.out.println(from.canTransitionTo(to) ? "ALLOWED" : "DENIED");
    }
}`,
    relatedConcepts: ["State Machine", "enum", "Domain Modeling"],
    xpReward: 40,
  },
  {
    id: "q-m11-bas-08",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix NullPointerException in Enum Comparison",
    description:
      "`isPriorityHigh(Priority p)` calls `p.equals(Priority.HIGH)`, which throws `NullPointerException` when `p` is `null` (when input is `NONE`). Fix the comparison using null-safe `==` (or `Priority.HIGH.equals(p)`) so `NONE` prints `false` and `HIGH` prints `true`.",
    starterCode: `import java.util.Scanner;

enum Priority { LOW, MEDIUM, HIGH }

public class Main {
    static boolean isPriorityHigh(Priority p) {
        return p.equals(Priority.HIGH);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String token = sc.next().toUpperCase();
        Priority p = token.equals("NONE") ? null : Priority.valueOf(token);
        System.out.println(isPriorityHigh(p));
    }
}`,
    inputFormat: "LOW, MEDIUM, HIGH, or NONE",
    outputFormat: "true or false",
    constraints: "Valid token",
    sampleInput: "NONE",
    sampleOutput: "false",
    testCases: [
      { input: "NONE", expectedOutput: "false", isHidden: false, description: "Null enum input" },
      { input: "HIGH", expectedOutput: "true", isHidden: true, description: "High priority" },
      { input: "LOW", expectedOutput: "false", isHidden: true, description: "Low priority" },
    ],
    hints: {
      hint1: "Calling `.equals(...)` on a `null` reference throws `NullPointerException`.",
      hint2: "Enum comparison with `==` is completely null-safe.",
      hint3: "Change `p.equals(Priority.HIGH)` to `p == Priority.HIGH`.",
    },
    detailedExplanation:
      "Using `==` for enum equality is not only compile-time type-checked, it also safely evaluates `null == Priority.HIGH` to `false` without throwing a `NullPointerException`.",
    optimizedSolution: `import java.util.Scanner;

enum Priority { LOW, MEDIUM, HIGH }

public class Main {
    static boolean isPriorityHigh(Priority p) {
        return p == Priority.HIGH;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String token = sc.next().toUpperCase();
        Priority p = token.equals("NONE") ? null : Priority.valueOf(token);
        System.out.println(isPriorityHigh(p));
    }
}`,
    relatedConcepts: ["Null Safety", "Enum Equality", "=="],
    xpReward: 35,
  },
  {
    id: "q-m11-bas-09",
    moduleId: "mod-11",
    topicId: "mod11-enum-basics",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Enum Implementing PriceStrategy Interface",
    description:
      "Create `interface PriceStrategy { int apply(int basePrice); }` and `enum Tier implements PriceStrategy { BRONZE, SILVER, GOLD }` where `BRONZE` gives 0% off, `SILVER` gives 10% off, and `GOLD` gives 25% off (integer division `basePrice * pct / 100`). Read `tier` and `basePrice`, assign it to a `PriceStrategy` reference, and print `strategy.apply(basePrice)`.",
    starterCode: `import java.util.Scanner;

interface PriceStrategy {
    int apply(int basePrice);
}

// Implement enum Tier implements PriceStrategy

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        PriceStrategy strategy = Tier.valueOf(sc.next().toUpperCase());
        int price = sc.nextInt();
        System.out.println(strategy.apply(price));
    }
}`,
    inputFormat: "Tier name and integer basePrice",
    outputFormat: "Discounted integer price",
    constraints: "0 <= basePrice <= 100000",
    sampleInput: "GOLD 200",
    sampleOutput: "150",
    testCases: [
      { input: "GOLD 200", expectedOutput: "150", isHidden: false, description: "25% off" },
      { input: "SILVER 100", expectedOutput: "90", isHidden: true, description: "10% off" },
      { input: "BRONZE 350", expectedOutput: "350", isHidden: true, description: "0% off" },
    ],
    hints: {
      hint1: "Declare `enum Tier implements PriceStrategy { BRONZE, SILVER, GOLD; ... }`.",
      hint2: "Implement `public int apply(int basePrice)` using a `switch (this)`.",
      hint3: "Compute `basePrice - (basePrice * discountPct / 100)`.",
    },
    detailedExplanation:
      "Enums implementing interfaces provide a clean Strategy Pattern implementation with a fixed, singleton set of strategies.",
    optimizedSolution: `import java.util.Scanner;

interface PriceStrategy {
    int apply(int basePrice);
}

enum Tier implements PriceStrategy {
    BRONZE, SILVER, GOLD;
    public int apply(int basePrice) {
        int pct = switch (this) {
            case BRONZE -> 0;
            case SILVER -> 10;
            case GOLD -> 25;
        };
        return basePrice - (basePrice * pct / 100);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        PriceStrategy strategy = Tier.valueOf(sc.next().toUpperCase());
        int price = sc.nextInt();
        System.out.println(strategy.apply(price));
    }
}`,
    relatedConcepts: ["Strategy Pattern", "Enum Interfaces"],
    xpReward: 40,
  },

  // --- Topic: mod11-enum-methods (need 3E, 3M, 3H) ---
  {
    id: "q-m11-mth-01",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Order of Elements Returned by Enum.values()",
    description: "In what order does `MyEnum.values()` return the enum constants?",
    options: [
      "The exact order in which the constants are declared in the enum",
      "Alphabetical order by constant name",
      "Reverse declaration order",
      "Arbitrary hash-based order",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Each constant's `ordinal()` matches its index in `values()`.",
      hint2: "`ordinal()` starts at 0 for the first declared constant.",
      hint3: "They are returned in declaration order.",
    },
    detailedExplanation:
      "The compiler-generated `values()` method returns a fresh array of all enum constants in the exact order they appear in source code.",
    optimizedSolution: "// Correct Answer: Declaration order",
    relatedConcepts: ["values()", "ordinal()"],
    xpReward: 15,
  },
  {
    id: "q-m11-mth-02",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Enum Directory Printer Using values()",
    description:
      "Complete the loop using `Direction.values()` so it prints each direction and its 0-based ordinal as `<NAME>:<ordinal>`, space-separated on one line.",
    starterCode: `enum Direction { NORTH, EAST, SOUTH, WEST }

public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        // Iterate Direction.values() and append "<name>:<ordinal>" separated by spaces
        System.out.println(sb.toString());
    }
}`,
    inputFormat: "None",
    outputFormat: "NORTH:0 EAST:1 SOUTH:2 WEST:3",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "NORTH:0 EAST:1 SOUTH:2 WEST:3",
    testCases: [
      { input: "", expectedOutput: "NORTH:0 EAST:1 SOUTH:2 WEST:3", isHidden: false, description: "All four directions" },
      { input: "x", expectedOutput: "NORTH:0 EAST:1 SOUTH:2 WEST:3", isHidden: true, description: "Ignores unused input" },
      { input: "y", expectedOutput: "NORTH:0 EAST:1 SOUTH:2 WEST:3", isHidden: true, description: "Deterministic order" },
    ],
    hints: {
      hint1: "Use `for (Direction d : Direction.values())`.",
      hint2: "Append `\" \"` before every element except when `d.ordinal() == 0`.",
      hint3: "Append `d.name() + \":\" + d.ordinal()`.",
    },
    detailedExplanation:
      "`Direction.values()` lets you iterate all enum constants cleanly, and `d.ordinal()` returns each constant's 0-based position.",
    optimizedSolution: `enum Direction { NORTH, EAST, SOUTH, WEST }

public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (Direction d : Direction.values()) {
            if (d.ordinal() > 0) sb.append(" ");
            sb.append(d.name()).append(":").append(d.ordinal());
        }
        System.out.println(sb.toString());
    }
}`,
    relatedConcepts: ["values()", "ordinal()", "name()"],
    xpReward: 20,
  },
  {
    id: "q-m11-mth-03",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Exception Thrown by Invalid Enum.valueOf()",
    description:
      "What runtime exception class (simple name) is thrown if you call `Color.valueOf(\"PURPLE\")` when `PURPLE` is not a declared constant of `Color`?",
    expectedTextAnswer: "IllegalArgumentException",
    inputFormat: "Exception class name",
    outputFormat: "IllegalArgumentException",
    constraints: "Simple class name",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "It is an unchecked `RuntimeException` in `java.lang`.",
      hint2: "Passing an invalid string argument violates the method's argument contract.",
      hint3: "`IllegalArgumentException`.",
    },
    detailedExplanation:
      "`Enum.valueOf()` throws `IllegalArgumentException` whenever the given string does not exactly match any constant name (and `NullPointerException` if `null` is passed).",
    optimizedSolution: "// Answer: IllegalArgumentException",
    relatedConcepts: ["valueOf()", "IllegalArgumentException"],
    xpReward: 15,
  },
  {
    id: "q-m11-mth-04",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Safe Case-Insensitive Season Parser",
    description:
      "Define `enum Season { SPRING, SUMMER, AUTUMN, WINTER }`. Write `static String parseSeason(String raw)` that matches `raw` case-insensitively using `Season.values()` and returns `VALID:<NAME>` if found, or `UNKNOWN` if no constant matches. Read one token from stdin and print the result.",
    starterCode: `import java.util.Scanner;

enum Season { SPRING, SUMMER, AUTUMN, WINTER }

public class Main {
    static String parseSeason(String raw) {
        // Iterate Season.values() and compare case-insensitively
        return "UNKNOWN";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(parseSeason(sc.next()));
    }
}`,
    inputFormat: "Single string token",
    outputFormat: "VALID:<SEASON> or UNKNOWN",
    constraints: "Token has no spaces",
    sampleInput: "autumn",
    sampleOutput: "VALID:AUTUMN",
    testCases: [
      { input: "autumn", expectedOutput: "VALID:AUTUMN", isHidden: false, description: "Lowercase match" },
      { input: "MONSOON", expectedOutput: "UNKNOWN", isHidden: true, description: "Unknown season" },
      { input: "Winter", expectedOutput: "VALID:WINTER", isHidden: true, description: "Mixed case match" },
    ],
    hints: {
      hint1: "Loop `for (Season s : Season.values())`.",
      hint2: "Compare `s.name().equalsIgnoreCase(raw)`.",
      hint3: "Return `\"VALID:\" + s.name()` on match; otherwise return `\"UNKNOWN\"`.",
    },
    detailedExplanation:
      "Scanning `values()` with `equalsIgnoreCase` avoids throwing `IllegalArgumentException` on invalid user input and cleanly handles mixed casing.",
    optimizedSolution: `import java.util.Scanner;

enum Season { SPRING, SUMMER, AUTUMN, WINTER }

public class Main {
    static String parseSeason(String raw) {
        for (Season s : Season.values()) {
            if (s.name().equalsIgnoreCase(raw)) {
                return "VALID:" + s.name();
            }
        }
        return "UNKNOWN";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(parseSeason(sc.next()));
    }
}`,
    relatedConcepts: ["values()", "Safe Parsing", "equalsIgnoreCase"],
    xpReward: 25,
  },
  {
    id: "q-m11-mth-05",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Case-Sensitive valueOf() Crash",
    description:
      "`Main` passes raw lowercase input directly into `Day.valueOf(input)`, which throws `IllegalArgumentException`. Fix it so `\"mon\"` maps to `MON` and prints the day's 1-based number (`ordinal() + 1`).",
    starterCode: `import java.util.Scanner;

enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.next();
        Day d = Day.valueOf(input);
        System.out.println(d.ordinal() + 1);
    }
}`,
    inputFormat: "Three-letter day code (any case)",
    outputFormat: "1-based day number (1..7)",
    constraints: "Valid 3-letter day code",
    sampleInput: "fri",
    sampleOutput: "5",
    testCases: [
      { input: "fri", expectedOutput: "5", isHidden: false, description: "Lowercase fri" },
      { input: "Mon", expectedOutput: "1", isHidden: true, description: "Mixed case Mon" },
      { input: "SUN", expectedOutput: "7", isHidden: true, description: "Uppercase SUN" },
    ],
    hints: {
      hint1: "`Enum.valueOf()` performs an exact case-sensitive match.",
      hint2: "Enum constants in `Day` are all uppercase.",
      hint3: "Normalize input with `input.toUpperCase()` (using `java.util.Locale.ROOT`) before `Day.valueOf(...)`.",
    },
    detailedExplanation:
      "`Enum.valueOf()` is strictly case-sensitive. Calling `.toUpperCase(java.util.Locale.ROOT)` normalizes user input before lookup.",
    optimizedSolution: `import java.util.Locale;
import java.util.Scanner;

enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.next().toUpperCase(Locale.ROOT);
        Day d = Day.valueOf(input);
        System.out.println(d.ordinal() + 1);
    }
}`,
    relatedConcepts: ["valueOf()", "Case Sensitivity", "ordinal()"],
    xpReward: 25,
  },
  {
    id: "q-m11-mth-06",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Enum Natural Ordering with compareTo()",
    description: "What does this program print?",
    codeSnippet: `enum Level { LOW, MEDIUM, HIGH, CRITICAL }

public class Main {
    public static void main(String[] args) {
        int diff = Level.CRITICAL.compareTo(Level.MEDIUM);
        System.out.println(diff + " " + (Level.LOW.compareTo(Level.HIGH) < 0));
    }
}`,
    expectedTextAnswer: "2 true",
    inputFormat: "None",
    outputFormat: "Integer and boolean",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Enum.compareTo` compares constants by `this.ordinal() - other.ordinal()`.",
      hint2: "`CRITICAL` is ordinal 3, `MEDIUM` is ordinal 1 -> `3 - 1 = 2`.",
      hint3: "`LOW` (0) < `HIGH` (2), so `compareTo` returns negative -> `true`.",
    },
    detailedExplanation:
      "Every enum implements `Comparable<E>` using declaration order: `compareTo` returns `this.ordinal() - other.ordinal()` (`3 - 1 = 2`, and `0 - 2 < 0` is `true`).",
    optimizedSolution: "// Output: 2 true",
    relatedConcepts: ["compareTo()", "Comparable", "ordinal()"],
    xpReward: 25,
  },
  {
    id: "q-m11-mth-07",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Workflow Range Filter Using EnumSet.range()",
    description:
      "Given `enum Stage { INIT, BUILD, TEST, STAGE, PROD }`, read two stage names `start` and `end` (where `start.ordinal() <= end.ordinal()`). Use `java.util.EnumSet.range(start, end)` to print the selected stages joined by `->`.",
    starterCode: `import java.util.EnumSet;
import java.util.Scanner;

enum Stage { INIT, BUILD, TEST, STAGE, PROD }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Stage start = Stage.valueOf(sc.next().toUpperCase());
        Stage end = Stage.valueOf(sc.next().toUpperCase());
        // Use EnumSet.range(start, end) and print joined by "->"
    }
}`,
    inputFormat: "Two Stage names: start end",
    outputFormat: "Stages joined by ->",
    constraints: "start.ordinal() <= end.ordinal()",
    sampleInput: "BUILD STAGE",
    sampleOutput: "BUILD->TEST->STAGE",
    testCases: [
      { input: "BUILD STAGE", expectedOutput: "BUILD->TEST->STAGE", isHidden: false, description: "Middle range" },
      { input: "TEST TEST", expectedOutput: "TEST", isHidden: true, description: "Single-element range" },
      { input: "INIT PROD", expectedOutput: "INIT->BUILD->TEST->STAGE->PROD", isHidden: true, description: "Full pipeline" },
    ],
    hints: {
      hint1: "`EnumSet<Stage> range = EnumSet.range(start, end);` returns the inclusive subset in declaration order.",
      hint2: "Use a `StringBuilder` or `String.join` after mapping `Stage::name`.",
      hint3: "Iterating `for (Stage s : range)` preserves enum declaration order.",
    },
    detailedExplanation:
      "`EnumSet` uses an ultra-fast bit vector under the hood, and `EnumSet.range(from, to)` produces an ordered inclusive range of enum constants.",
    optimizedSolution: `import java.util.EnumSet;
import java.util.Scanner;

enum Stage { INIT, BUILD, TEST, STAGE, PROD }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Stage start = Stage.valueOf(sc.next().toUpperCase());
        Stage end = Stage.valueOf(sc.next().toUpperCase());
        EnumSet<Stage> set = EnumSet.range(start, end);
        StringBuilder sb = new StringBuilder();
        for (Stage s : set) {
            if (sb.length() > 0) sb.append("->");
            sb.append(s.name());
        }
        System.out.println(sb.toString());
    }
}`,
    relatedConcepts: ["EnumSet", "EnumSet.range", "Pipeline"],
    xpReward: 40,
  },
  {
    id: "q-m11-mth-08",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Fragile ordinal() Lookup Bug After Enum Reordering",
    description:
      "A legacy decoder stored codes `10=READ, 20=WRITE, 30=EXEC`, but someone mistakenly looked them up via `Perm.values()[code / 10 - 1]`, which broke when `NONE` was inserted at index 0! Fix `fromCode(int code)` to match an explicit `code` field cleanly instead of relying on `ordinal()`.",
    starterCode: `import java.util.Scanner;

enum Perm {
    NONE(0), READ(10), WRITE(20), EXEC(30);
    final int code;
    Perm(int code) { this.code = code; }

    static Perm fromCode(int code) {
        return Perm.values()[code / 10 - 1]; // Bug: relies on fragile ordinal math!
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(Perm.fromCode(sc.nextInt()).name());
    }
}`,
    inputFormat: "Integer code (0, 10, 20, or 30)",
    outputFormat: "Perm name",
    constraints: "Code is 0, 10, 20, or 30",
    sampleInput: "20",
    sampleOutput: "WRITE",
    testCases: [
      { input: "20", expectedOutput: "WRITE", isHidden: false, description: "Code 20" },
      { input: "0", expectedOutput: "NONE", isHidden: true, description: "Code 0 previously threw ArrayIndexOutOfBoundsException" },
      { input: "30", expectedOutput: "EXEC", isHidden: true, description: "Code 30" },
    ],
    hints: {
      hint1: "Effective Java Item 35 warns: never derive persisted values from `ordinal()`.",
      hint2: "Loop over `Perm.values()` in `fromCode` and check `p.code == code`.",
      hint3: "Throw `IllegalArgumentException` if no constant matches.",
    },
    detailedExplanation:
      "Relying on `ordinal()` breaks whenever constants are reordered or inserted. Storing an explicit `code` field and searching `values()` makes lookups resilient.",
    optimizedSolution: `import java.util.Scanner;

enum Perm {
    NONE(0), READ(10), WRITE(20), EXEC(30);
    final int code;
    Perm(int code) { this.code = code; }

    static Perm fromCode(int code) {
        for (Perm p : Perm.values()) {
            if (p.code == code) return p;
        }
        throw new IllegalArgumentException("Unknown code: " + code);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(Perm.fromCode(sc.nextInt()).name());
    }
}`,
    relatedConcepts: ["ordinal() Pitfall", "values()", "Effective Java"],
    xpReward: 35,
  },
  {
    id: "q-m11-mth-09",
    moduleId: "mod-11",
    topicId: "mod11-enum-methods",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Circular Next-Day Calculator Using values() and ordinal()",
    description:
      "Given `enum Weekday { MON, TUE, WED, THU, FRI, SAT, SUN }`, read a `Weekday` name and an integer `offset >= 0`. Compute the day after `offset` days using `(start.ordinal() + offset) % Weekday.values().length` and print its name.",
    starterCode: `import java.util.Scanner;

enum Weekday { MON, TUE, WED, THU, FRI, SAT, SUN }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Weekday start = Weekday.valueOf(sc.next().toUpperCase());
        int offset = sc.nextInt();
        // Compute target weekday using values() and ordinal()
    }
}`,
    inputFormat: "Weekday name and non-negative integer offset",
    outputFormat: "Target Weekday name",
    constraints: "0 <= offset <= 100000",
    sampleInput: "FRI 4",
    sampleOutput: "TUE",
    testCases: [
      { input: "FRI 4", expectedOutput: "TUE", isHidden: false, description: "Wraps past Sunday" },
      { input: "MON 0", expectedOutput: "MON", isHidden: true, description: "Zero offset" },
      { input: "WED 14", expectedOutput: "WED", isHidden: true, description: "Exact two weeks" },
    ],
    hints: {
      hint1: "Cache `Weekday[] all = Weekday.values();`.",
      hint2: "Compute `int idx = (start.ordinal() + offset) % all.length;`.",
      hint3: "Print `all[idx].name()`.",
    },
    detailedExplanation:
      "Combining `ordinal()` with `values()` and modulo arithmetic implements cyclic wrap-around over any fixed enum sequence.",
    optimizedSolution: `import java.util.Scanner;

enum Weekday { MON, TUE, WED, THU, FRI, SAT, SUN }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Weekday start = Weekday.valueOf(sc.next().toUpperCase());
        int offset = sc.nextInt();
        Weekday[] all = Weekday.values();
        Weekday target = all[(start.ordinal() + offset) % all.length];
        System.out.println(target.name());
    }
}`,
    relatedConcepts: ["values()", "ordinal()", "Modular Arithmetic"],
    xpReward: 35,
  },

  // --- Topic: mod11-enum-constructors (need 3E, 4M, 2H) ---
  {
    id: "q-m11-con-01",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Legal Visibility of Enum Constructors",
    description: "What happens if you declare an enum constructor as `public` (e.g., `public Coin(int v)`)?",
    options: [
      "Compile-time error: enum constructors can only be private or package-private",
      "It compiles normally and allows `new Coin(5)` outside the enum",
      "It compiles but throws `IllegalAccessError` at runtime",
      "Only `protected` and `public` are allowed",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Can external code ever call `new` on an enum?",
      hint2: "No—so `public` and `protected` constructors are forbidden.",
      hint3: "Even if omitted, an enum constructor is implicitly `private`.",
    },
    detailedExplanation:
      "Enum constructors are always `private` (implicitly if no modifier is written). Declaring `public` or `protected` on an enum constructor is a compile-time error.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Enum Constructors", "private"],
    xpReward: 15,
  },
  {
    id: "q-m11-con-02",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "HTTP Status Enum with Code and Reason",
    description:
      "Complete `enum HttpStatus` with constants `OK(200, \"OK\")`, `CREATED(201, \"Created\")`, `NOT_FOUND(404, \"Not Found\")`, storing `private final int code` and `private final String reason` with getters. Read a status name and print `<code> <reason>`.",
    starterCode: `import java.util.Scanner;

enum HttpStatus {
    OK(200, "OK"),
    CREATED(201, "Created"),
    NOT_FOUND(404, "Not Found");

    // Add private final fields, constructor, getCode(), and getReason()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        HttpStatus s = HttpStatus.valueOf(sc.next().toUpperCase());
        System.out.println(s.getCode() + " " + s.getReason());
    }
}`,
    inputFormat: "HttpStatus constant name",
    outputFormat: "<code> <reason>",
    constraints: "OK, CREATED, or NOT_FOUND",
    sampleInput: "NOT_FOUND",
    sampleOutput: "404 Not Found",
    testCases: [
      { input: "NOT_FOUND", expectedOutput: "404 Not Found", isHidden: false, description: "404 status" },
      { input: "OK", expectedOutput: "200 OK", isHidden: true, description: "200 status" },
      { input: "CREATED", expectedOutput: "201 Created", isHidden: true, description: "201 status" },
    ],
    hints: {
      hint1: "Declare `private final int code; private final String reason;`.",
      hint2: "Add `HttpStatus(int code, String reason) { this.code = code; this.reason = reason; }`.",
      hint3: "Add `public int getCode()` and `public String getReason()`.",
    },
    detailedExplanation:
      "Enum fields should be `private final`, initialized once by the enum constructor for each declared constant.",
    optimizedSolution: `import java.util.Scanner;

enum HttpStatus {
    OK(200, "OK"),
    CREATED(201, "Created"),
    NOT_FOUND(404, "Not Found");

    private final int code;
    private final String reason;

    HttpStatus(int code, String reason) {
        this.code = code;
        this.reason = reason;
    }

    public int getCode() { return code; }
    public String getReason() { return reason; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        HttpStatus s = HttpStatus.valueOf(sc.next().toUpperCase());
        System.out.println(s.getCode() + " " + s.getReason());
    }
}`,
    relatedConcepts: ["Enum Constructors", "Final Fields"],
    xpReward: 20,
  },
  {
    id: "q-m11-con-03",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "How Often an Enum Constructor Executes",
    description:
      "If an `enum Color` has 3 constants (`RED`, `GREEN`, `BLUE`), how many times does its constructor run during the lifetime of a normal JVM run (single classloader)?",
    expectedTextAnswer: "3",
    inputFormat: "Integer",
    outputFormat: "Integer",
    constraints: "Exact count",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Each constant is created exactly once when the enum class is initialized.",
      hint2: "There are 3 constants.",
      hint3: "`3`.",
    },
    detailedExplanation:
      "An enum constructor runs once per declared constant during enum class initialization—so for 3 constants, it runs exactly 3 times.",
    optimizedSolution: "// Answer: 3",
    relatedConcepts: ["Enum Lifecycle", "Class Initialization"],
    xpReward: 15,
  },
  {
    id: "q-m11-con-04",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Enum Constructor Initialization Order",
    description: "What does this program print?",
    codeSnippet: `enum Step {
    FIRST(1), SECOND(2);
    Step(int n) { System.out.print("C" + n + " "); }
    static { System.out.print("S "); }
}

public class Main {
    public static void main(String[] args) {
        System.out.print(Step.SECOND.name());
    }
}`,
    expectedTextAnswer: "C1 C2 S SECOND",
    inputFormat: "None",
    outputFormat: "Space-separated trace",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Enum constants are `public static final` fields declared at the top of the enum.",
      hint2: "Static fields (the constants) initialize in textual order BEFORE the `static { ... }` block!",
      hint3: "So constructors print `C1 C2 `, then static block prints `S `, then `main` prints `SECOND`.",
    },
    detailedExplanation:
      "In an enum, all enum constants are initialized first (invoking `C1 `, `C2 `), followed by any `static` initializer blocks (`S `), and finally `main` prints `SECOND`.",
    optimizedSolution: "// Output: C1 C2 S SECOND",
    relatedConcepts: ["Static Initialization", "Enum Constructors"],
    xpReward: 30,
  },
  {
    id: "q-m11-con-05",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Missing Semicolon and Public Enum Constructor",
    description:
      "Fix the two syntax/compile errors in `Unit` so it converts input meters (`double`) to the chosen unit (`CM` or `MM`) and prints the integer result.",
    starterCode: `import java.util.Scanner;

enum Unit {
    CM(100), MM(1000)

    private final int factor;
    public Unit(int factor) {
        this.factor = factor;
    }
    public int fromMeters(double m) {
        return (int) Math.round(m * factor);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double meters = sc.nextDouble();
        Unit u = Unit.valueOf(sc.next().toUpperCase());
        System.out.println(u.fromMeters(meters));
    }
}`,
    inputFormat: "Double meters and Unit name (CM or MM)",
    outputFormat: "Rounded integer value in target unit",
    constraints: "0 <= meters <= 10000",
    sampleInput: "2.5 CM",
    sampleOutput: "250",
    testCases: [
      { input: "2.5 CM", expectedOutput: "250", isHidden: false, description: "2.5m to cm" },
      { input: "1.25 MM", expectedOutput: "1250", isHidden: true, description: "1.25m to mm" },
      { input: "0 CM", expectedOutput: "0", isHidden: true, description: "Zero meters" },
    ],
    hints: {
      hint1: "When an enum has fields or methods after its constant list, the constant list MUST end with a semicolon `;`.",
      hint2: "Enum constructors cannot be `public`.",
      hint3: "Add `;` after `MM(1000)` and remove `public` from `Unit(int factor)`.",
    },
    detailedExplanation:
      "Two classic enum syntax rules: a semicolon `;` must terminate the constants list before any members, and constructors must be `private` or package-private.",
    optimizedSolution: `import java.util.Scanner;

enum Unit {
    CM(100), MM(1000);

    private final int factor;
    private Unit(int factor) {
        this.factor = factor;
    }
    public int fromMeters(double m) {
        return (int) Math.round(m * factor);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double meters = sc.nextDouble();
        Unit u = Unit.valueOf(sc.next().toUpperCase());
        System.out.println(u.fromMeters(meters));
    }
}`,
    relatedConcepts: ["Enum Syntax", "Private Constructor"],
    xpReward: 25,
  },
  {
    id: "q-m11-con-06",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Solar System Gravity Enum",
    description:
      "Create `enum Planet` with `MERCURY(0.38)`, `EARTH(1.00)`, `MARS(0.38)`, `JUPITER(2.34)` storing `surfaceMultiplier`. Add `double weightOn(double earthWeight)` returning `earthWeight * surfaceMultiplier`. Read `planetName` and `earthWeight`, and print the resulting weight formatted to 2 decimal places (`%.2f`).",
    starterCode: `import java.util.Scanner;

// Define enum Planet with MERCURY(0.38), EARTH(1.00), MARS(0.38), JUPITER(2.34)

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Planet p = Planet.valueOf(sc.next().toUpperCase());
        double earthWeight = sc.nextDouble();
        System.out.printf("%.2f%n", p.weightOn(earthWeight));
    }
}`,
    inputFormat: "Planet name and double earthWeight",
    outputFormat: "Weight formatted to 2 decimal places",
    constraints: "0 < earthWeight <= 10000",
    sampleInput: "JUPITER 70.0",
    sampleOutput: "163.80",
    testCases: [
      { input: "JUPITER 70.0", expectedOutput: "163.80", isHidden: false, description: "Jupiter weight" },
      { input: "MARS 100", expectedOutput: "38.00", isHidden: true, description: "Mars weight" },
      { input: "EARTH 65.5", expectedOutput: "65.50", isHidden: true, description: "Earth weight" },
    ],
    hints: {
      hint1: "Store `private final double surfaceMultiplier;` initialized in `Planet(double m)`.",
      hint2: "`public double weightOn(double earthWeight) { return earthWeight * surfaceMultiplier; }`.",
      hint3: "Make sure the constants list ends with `;`.",
    },
    detailedExplanation:
      "Attaching domain-specific physical constants and behavior methods directly to each `Planet` enum constant eliminates separate lookup tables.",
    optimizedSolution: `import java.util.Scanner;

enum Planet {
    MERCURY(0.38),
    EARTH(1.00),
    MARS(0.38),
    JUPITER(2.34);

    private final double surfaceMultiplier;

    Planet(double surfaceMultiplier) {
        this.surfaceMultiplier = surfaceMultiplier;
    }

    public double weightOn(double earthWeight) {
        return earthWeight * surfaceMultiplier;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Planet p = Planet.valueOf(sc.next().toUpperCase());
        double earthWeight = sc.nextDouble();
        System.out.printf("%.2f%n", p.weightOn(earthWeight));
    }
}`,
    relatedConcepts: ["Enum Constructors", "Rich Enums"],
    xpReward: 30,
  },
  {
    id: "q-m11-con-07",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Overloaded Enum Constructor Assignment Bug",
    description:
      "`Shipping` has a two-argument constructor `(int baseFee, boolean express)` and a one-argument constructor `(int baseFee)` that is supposed to chain `this(baseFee, false)`, but instead does nothing—leaving `baseFee` as `0`! Fix the constructor chaining and print `<fee>:<express>`.",
    starterCode: `import java.util.Scanner;

enum Shipping {
    STANDARD(5),
    PRIORITY(12),
    OVERNIGHT(25, true);

    private final int baseFee;
    private final boolean express;

    Shipping(int baseFee) {
        // Bug: forgot to delegate to Shipping(int, boolean)!
        this.baseFee = 0;
        this.express = false;
    }

    Shipping(int baseFee, boolean express) {
        this.baseFee = baseFee;
        this.express = express;
    }

    public String summary() { return baseFee + ":" + express; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Shipping s = Shipping.valueOf(sc.next().toUpperCase());
        System.out.println(s.summary());
    }
}`,
    inputFormat: "Shipping constant name",
    outputFormat: "<baseFee>:<express>",
    constraints: "STANDARD, PRIORITY, or OVERNIGHT",
    sampleInput: "PRIORITY",
    sampleOutput: "12:false",
    testCases: [
      { input: "PRIORITY", expectedOutput: "12:false", isHidden: false, description: "One-arg constructor" },
      { input: "OVERNIGHT", expectedOutput: "25:true", isHidden: true, description: "Two-arg constructor" },
      { input: "STANDARD", expectedOutput: "5:false", isHidden: true, description: "Standard shipping" },
    ],
    hints: {
      hint1: "Enums can overload constructors just like regular classes.",
      hint2: "Use `this(baseFee, false);` inside the single-argument constructor.",
      hint3: "Remove the hardcoded `this.baseFee = 0;`.",
    },
    detailedExplanation:
      "Overloaded enum constructors can delegate via `this(...)` to a primary constructor, keeping field initialization consistent.",
    optimizedSolution: `import java.util.Scanner;

enum Shipping {
    STANDARD(5),
    PRIORITY(12),
    OVERNIGHT(25, true);

    private final int baseFee;
    private final boolean express;

    Shipping(int baseFee) {
        this(baseFee, false);
    }

    Shipping(int baseFee, boolean express) {
        this.baseFee = baseFee;
        this.express = express;
    }

    public String summary() { return baseFee + ":" + express; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Shipping s = Shipping.valueOf(sc.next().toUpperCase());
        System.out.println(s.summary());
    }
}`,
    relatedConcepts: ["Overloaded Constructors", "Constructor Chaining"],
    xpReward: 30,
  },
  {
    id: "q-m11-con-08",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Constant-Specific Abstract Methods in Arithmetic Enum",
    description:
      "Implement `enum ArithOp` with constants `ADD(\"+\")`, `SUB(\"-\")`, `MUL(\"*\")`, `DIV(\"/\")`, each providing a constant-specific implementation of `public abstract int eval(int a, int b);`. Read `opName a b` (e.g., `MUL 6 7`) and print `6 * 7 = 42` using `op.symbol()` and `op.eval(a, b)`.",
    starterCode: `import java.util.Scanner;

enum ArithOp {
    // Define ADD, SUB, MUL, DIV with symbol and constant-specific eval(a, b)
    ;
    private final String sym;
    ArithOp(String sym) { this.sym = sym; }
    public String symbol() { return sym; }
    public abstract int eval(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArithOp op = ArithOp.valueOf(sc.next().toUpperCase());
        int a = sc.nextInt(), b = sc.nextInt();
        System.out.println(a + " " + op.symbol() + " " + b + " = " + op.eval(a, b));
    }
}`,
    inputFormat: "opName integerA integerB",
    outputFormat: "<a> <sym> <b> = <result>",
    constraints: "For DIV, b != 0",
    sampleInput: "MUL 6 7",
    sampleOutput: "6 * 7 = 42",
    testCases: [
      { input: "MUL 6 7", expectedOutput: "6 * 7 = 42", isHidden: false, description: "Multiplication" },
      { input: "SUB 15 9", expectedOutput: "15 - 9 = 6", isHidden: true, description: "Subtraction" },
      { input: "DIV 20 4", expectedOutput: "20 / 4 = 5", isHidden: true, description: "Division" },
    ],
    hints: {
      hint1: "Each constant can open `{ public int eval(int a, int b) { ... } }` right after its constructor arguments.",
      hint2: "Example: `ADD(\"+\") { public int eval(int a, int b) { return a + b; } },`.",
      hint3: "Repeat for `SUB`, `MUL`, and `DIV`, ending the constant list with `;`.",
    },
    detailedExplanation:
      "Constant-specific class bodies allow each enum constant to override an `abstract` method directly, guaranteeing every constant provides its own behavior at compile time.",
    optimizedSolution: `import java.util.Scanner;

enum ArithOp {
    ADD("+") { public int eval(int a, int b) { return a + b; } },
    SUB("-") { public int eval(int a, int b) { return a - b; } },
    MUL("*") { public int eval(int a, int b) { return a * b; } },
    DIV("/") { public int eval(int a, int b) { return a / b; } };

    private final String sym;
    ArithOp(String sym) { this.sym = sym; }
    public String symbol() { return sym; }
    public abstract int eval(int a, int b);
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArithOp op = ArithOp.valueOf(sc.next().toUpperCase());
        int a = sc.nextInt(), b = sc.nextInt();
        System.out.println(a + " " + op.symbol() + " " + b + " = " + op.eval(a, b));
    }
}`,
    relatedConcepts: ["Constant-Specific Methods", "Abstract Enum Methods"],
    xpReward: 40,
  },
  {
    id: "q-m11-con-09",
    moduleId: "mod-11",
    topicId: "mod11-enum-constructors",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "O(1) Static Reverse-Lookup Map in Currency Enum",
    description:
      "Create `enum Currency` with `USD(\"$\")`, `EUR(\"E\")`, `JPY(\"Y\")` and a `private static final Map<String, Currency> BY_SYMBOL` populated in a `static` block. Implement `static Currency fromSymbol(String sym)` (returning `null` if unknown). Read a symbol token and print the enum name or `INVALID`.",
    starterCode: `import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

// Define enum Currency with static lookup map BY_SYMBOL and fromSymbol(String)

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Currency c = Currency.fromSymbol(sc.next());
        System.out.println(c == null ? "INVALID" : c.name());
    }
}`,
    inputFormat: "Single currency symbol string",
    outputFormat: "Enum constant name or INVALID",
    constraints: "Symbol has no spaces",
    sampleInput: "E",
    sampleOutput: "EUR",
    testCases: [
      { input: "E", expectedOutput: "EUR", isHidden: false, description: "Euro symbol" },
      { input: "$", expectedOutput: "USD", isHidden: true, description: "Dollar symbol" },
      { input: "GBP", expectedOutput: "INVALID", isHidden: true, description: "Unknown symbol" },
    ],
    hints: {
      hint1: "Do NOT touch `BY_SYMBOL` inside the enum constructor—the `static` field isn't initialized yet when constants run!",
      hint2: "Instead, populate `BY_SYMBOL` inside a `static { for (Currency c : values()) BY_SYMBOL.put(c.symbol, c); }` block AFTER the constants.",
      hint3: "`fromSymbol(String sym)` simply returns `BY_SYMBOL.get(sym)`.",
    },
    detailedExplanation:
      "Because enum constructors execute BEFORE `static` fields of the enum are initialized, populating a reverse-lookup `Map` inside a `static` initializer block avoids a `NullPointerException` and provides O(1) lookup.",
    optimizedSolution: `import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

enum Currency {
    USD("$"), EUR("E"), JPY("Y");

    private final String symbol;
    private static final Map<String, Currency> BY_SYMBOL = new HashMap<>();

    static {
        for (Currency c : values()) {
            BY_SYMBOL.put(c.symbol, c);
        }
    }

    Currency(String symbol) {
        this.symbol = symbol;
    }

    public static Currency fromSymbol(String sym) {
        return BY_SYMBOL.get(sym);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Currency c = Currency.fromSymbol(sc.next());
        System.out.println(c == null ? "INVALID" : c.name());
    }
}`,
    relatedConcepts: ["Static Initializer", "Reverse Lookup", "Enum Initialization Order"],
    xpReward: 45,
  },

  // =========================================================================
  // MODULE 12: AUTOBOXING & WRAPPER CLASSES
  // =========================================================================

  // --- Topic: mod12-wrappers (need 2E, 4M, 3H) ---
  {
    id: "q-m12-wrp-01",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Exact Wrapper Class Names for char and int",
    description: "Which pair correctly lists the `java.lang` wrapper classes for `char` and `int`?",
    options: [
      "Character and Integer",
      "Char and Int",
      "Character and Int",
      "Char and Integer",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Six primitive wrappers match the capitalized primitive name (`Byte`, `Short`, `Long`, `Float`, `Double`, `Boolean`).",
      hint2: "Only `char` and `int` use their full English words.",
      hint3: "`Character` and `Integer`.",
    },
    detailedExplanation:
      "`char` maps to `java.lang.Character` and `int` maps to `java.lang.Integer`; the other six primitive types simply capitalize their keyword.",
    optimizedSolution: "// Correct Answer: Character and Integer",
    relatedConcepts: ["Wrapper Classes", "Character", "Integer"],
    xpReward: 15,
  },
  {
    id: "q-m12-wrp-02",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Character Type Counter Using Character Wrapper",
    description:
      "Use `Character.isLetter(ch)` and `Character.isDigit(ch)` to count letters and digits in a single-word input string. Print `<letters> <digits>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int letters = 0, digits = 0;
        // Loop over chars and use Character.isLetter / Character.isDigit
        System.out.println(letters + " " + digits);
    }
}`,
    inputFormat: "Single token string",
    outputFormat: "<letters> <digits>",
    constraints: "1 <= length <= 100",
    sampleInput: "Java26!",
    sampleOutput: "4 2",
    testCases: [
      { input: "Java26!", expectedOutput: "4 2", isHidden: false, description: "Letters, digits, symbol" },
      { input: "12345", expectedOutput: "0 5", isHidden: true, description: "Digits only" },
      { input: "abc_XYZ", expectedOutput: "6 0", isHidden: true, description: "Letters and underscore" },
    ],
    hints: {
      hint1: "Loop `for (char ch : s.toCharArray())`.",
      hint2: "`if (Character.isLetter(ch)) letters++;`.",
      hint3: "`else if (Character.isDigit(ch)) digits++;`.",
    },
    detailedExplanation:
      "`Character` provides Unicode-aware static utility methods (`isLetter`, `isDigit`, `isWhitespace`, `toUpperCase`) for inspecting `char` values.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int letters = 0, digits = 0;
        for (char ch : s.toCharArray()) {
            if (Character.isLetter(ch)) letters++;
            else if (Character.isDigit(ch)) digits++;
        }
        System.out.println(letters + " " + digits);
    }
}`,
    relatedConcepts: ["Character Wrapper", "Static Utility Methods"],
    xpReward: 20,
  },
  {
    id: "q-m12-wrp-03",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Integer Static Utility Methods",
    description: "What does this snippet print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        int a = Integer.parseInt("1010", 2);
        int b = Integer.bitCount(a);
        int cmp = Integer.compare(10, 20);
        System.out.println(a + " " + b + " " + cmp);
    }
}`,
    expectedTextAnswer: "10 2 -1",
    inputFormat: "None",
    outputFormat: "Three integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Binary `1010` equals decimal `10`.",
      hint2: "`Integer.bitCount(10)` counts the `1` bits in `1010` -> `2`.",
      hint3: "`Integer.compare(10, 20)` returns `-1` since `10 < 20`.",
    },
    detailedExplanation:
      "`Integer.parseInt(\"1010\", 2)` parses radix-2 binary to `10`; `bitCount(10)` returns `2`; and `Integer.compare(10, 20)` returns `-1` without overflow risk.",
    optimizedSolution: "// Output: 10 2 -1",
    relatedConcepts: ["Integer.parseInt", "bitCount", "Integer.compare"],
    xpReward: 25,
  },
  {
    id: "q-m12-wrp-04",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Radix Conversion Pipeline",
    description:
      "Read a hexadecimal string (e.g., `1F`) from stdin. Parse it into an `int` using `Integer.parseInt(hex, 16)`, and print `<decimal> <binary> <octal>` using `Integer.toBinaryString` and `Integer.toOctalString`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String hex = sc.next();
        // Parse base-16 and print decimal, binary, octal
    }
}`,
    inputFormat: "Hexadecimal string",
    outputFormat: "<decimal> <binary> <octal>",
    constraints: "Valid non-negative hex integer fitting in 32-bit signed int",
    sampleInput: "1F",
    sampleOutput: "31 11111 37",
    testCases: [
      { input: "1F", expectedOutput: "31 11111 37", isHidden: false, description: "Hex 1F" },
      { input: "A", expectedOutput: "10 1010 12", isHidden: true, description: "Hex A" },
      { input: "FF", expectedOutput: "255 11111111 377", isHidden: true, description: "Hex FF" },
    ],
    hints: {
      hint1: "`int n = Integer.parseInt(hex, 16);`.",
      hint2: "Convert via `Integer.toBinaryString(n)` and `Integer.toOctalString(n)`.",
      hint3: "Print `n + \" \" + bin + \" \" + oct`.",
    },
    detailedExplanation:
      "`Integer` provides radix-aware parsing (`parseInt(str, radix)`) and formatting (`toBinaryString`, `toOctalString`, `toHexString`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String hex = sc.next();
        int n = Integer.parseInt(hex, 16);
        System.out.println(n + " " + Integer.toBinaryString(n) + " " + Integer.toOctalString(n));
    }
}`,
    relatedConcepts: ["Radix Parsing", "Integer", "Binary & Octal"],
    xpReward: 25,
  },
  {
    id: "q-m12-wrp-05",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Unhandled NumberFormatException & Wrong Parse Type",
    description:
      "`Main` tries to assign `Integer.valueOf(\"12.5\")` to a `double`, which throws `NumberFormatException` on decimals. Fix it by using `Double.parseDouble` inside a `try-catch(NumberFormatException)` so valid numbers print rounded to 1 decimal place (`%.1f`), and invalid tokens like `abc` print `INVALID`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.next();
        double val = Integer.valueOf(raw);
        System.out.printf("%.1f%n", val);
    }
}`,
    inputFormat: "Single string token",
    outputFormat: "Value formatted as %.1f or INVALID",
    constraints: "Token has no spaces",
    sampleInput: "12.5",
    sampleOutput: "12.5",
    testCases: [
      { input: "12.5", expectedOutput: "12.5", isHidden: false, description: "Decimal string" },
      { input: "abc", expectedOutput: "INVALID", isHidden: true, description: "Non-numeric string" },
      { input: "42", expectedOutput: "42.0", isHidden: true, description: "Integer string" },
    ],
    hints: {
      hint1: "`Integer.valueOf` cannot parse decimal points.",
      hint2: "Use `Double.parseDouble(raw)` inside `try { ... } catch (NumberFormatException e)`.",
      hint3: "In `catch`, print `INVALID`.",
    },
    detailedExplanation:
      "`Double.parseDouble` handles decimal representations, while catching `NumberFormatException` safely guards against malformed text.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.next();
        try {
            double val = Double.parseDouble(raw);
            System.out.printf("%.1f%n", val);
        } catch (NumberFormatException e) {
            System.out.println("INVALID");
        }
    }
}`,
    relatedConcepts: ["Double.parseDouble", "NumberFormatException"],
    xpReward: 25,
  },
  {
    id: "q-m12-wrp-06",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "INTERMEDIATE",
    format: "CONCEPTUAL",
    title: "Mutability of Java Wrapper Objects",
    description:
      "Are Java wrapper classes (`Integer`, `Double`, `Boolean`, etc.) mutable or immutable?",
    expectedTextAnswer: "immutable",
    inputFormat: "One word (mutable or immutable)",
    outputFormat: "immutable",
    constraints: "Single word",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Can you change the `int` stored inside an existing `Integer` object?",
      hint2: "When you write `x = x + 1;` on an `Integer`, it creates/fetches a new `Integer` reference.",
      hint3: "Answer: `immutable`.",
    },
    detailedExplanation:
      "All Java wrapper classes are `final` and `immutable`: their internal primitive `value` field is `private final`, making them safe for caching and sharing across threads.",
    optimizedSolution: "// Answer: immutable",
    relatedConcepts: ["Immutability", "Wrapper Classes"],
    xpReward: 20,
  },
  {
    id: "q-m12-wrp-07",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Telemetry Stream Finite-Value Filter",
    description:
      "Sensor streams sometimes emit `NaN`, `Infinity`, `-Infinity`, or corrupt strings. Read `n` followed by `n` string tokens. Parse each with `Double.parseDouble`, keep only values that are valid numbers AND `Double.isFinite(val)` (rejecting `NaN`, `Infinity`, and non-numeric strings), and print `<validCount> <sumRoundedTo2Decimals>` (`0 0.00` if none).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Parse tokens, reject NaN/Infinity/NumberFormatException, sum finite values
    }
}`,
    inputFormat: "n followed by n string tokens",
    outputFormat: "<validCount> <sum:.2f>",
    constraints: "1 <= n <= 100",
    sampleInput: "5 10.5 NaN 4.5 Infinity abc",
    sampleOutput: "2 15.00",
    testCases: [
      { input: "5 10.5 NaN 4.5 Infinity abc", expectedOutput: "2 15.00", isHidden: false, description: "Mixed valid and bad readings" },
      { input: "3 NaN -Infinity err", expectedOutput: "0 0.00", isHidden: true, description: "All invalid" },
      { input: "2 -2.25 5.25", expectedOutput: "2 3.00", isHidden: true, description: "All finite" },
    ],
    hints: {
      hint1: "Wrap `Double.parseDouble(tok)` in `try-catch (NumberFormatException e)`.",
      hint2: "`Double.isFinite(d)` returns `false` for both `NaN` and `+/-Infinity`.",
      hint3: "Format with `System.out.printf(\"%d %.2f%n\", count, sum);`.",
    },
    detailedExplanation:
      "`Double.parseDouble(\"NaN\")` and `Double.parseDouble(\"Infinity\")` succeed without throwing! Checking `Double.isFinite(d)` is essential to prevent `NaN` from poisoning sums.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int count = 0;
        double sum = 0.0;
        for (int i = 0; i < n; i++) {
            String tok = sc.next();
            try {
                double d = Double.parseDouble(tok);
                if (Double.isFinite(d)) {
                    count++;
                    sum += d;
                }
            } catch (NumberFormatException ignored) {
            }
        }
        System.out.printf("%d %.2f%n", count, sum);
    }
}`,
    relatedConcepts: ["Double.isFinite", "NaN", "NumberFormatException"],
    xpReward: 40,
  },
  {
    id: "q-m12-wrp-08",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Integer.getInteger() vs Integer.valueOf() Trap",
    description:
      "A developer wrote `Integer.getInteger(token)` intending to parse `\"42\"`, but `Integer.getInteger` looks up a JVM system property by name and returns `null`! Replace it with `Integer.valueOf(token)` (or `Integer.parseInt`) so the program prints `token * 2`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String token = sc.next();
        Integer n = Integer.getInteger(token);
        System.out.println(n * 2);
    }
}`,
    inputFormat: "Numeric string",
    outputFormat: "n * 2",
    constraints: "Valid integer in [-10000, 10000]",
    sampleInput: "21",
    sampleOutput: "42",
    testCases: [
      { input: "21", expectedOutput: "42", isHidden: false, description: "Sample 21" },
      { input: "-7", expectedOutput: "-14", isHidden: true, description: "Negative integer" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero" },
    ],
    hints: {
      hint1: "`Integer.getInteger(String nm)` reads `System.getProperty(nm)`—it does NOT parse `nm`!",
      hint2: "Because no system property named `\"21\"` exists, `getInteger(\"21\")` returns `null`, causing NPE on `n * 2`.",
      hint3: "Replace `Integer.getInteger(token)` with `Integer.valueOf(token)`.",
    },
    detailedExplanation:
      "One of Java's famous API gotchas: `Integer.getInteger(name)` retrieves a system property, whereas `Integer.valueOf(str)` and `Integer.parseInt(str)` parse numeric strings.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String token = sc.next();
        Integer n = Integer.valueOf(token);
        System.out.println(n * 2);
    }
}`,
    relatedConcepts: ["Integer.getInteger", "Integer.valueOf", "API Pitfalls"],
    xpReward: 35,
  },
  {
    id: "q-m12-wrp-09",
    moduleId: "mod-12",
    topicId: "mod12-wrappers",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Unsigned 32-Bit Arithmetic & Formatting",
    description:
      "Java's `int` is signed, but `Integer` provides unsigned helper methods (Java 8+). Read two unsigned integer strings (e.g. `4000000000 300000000`) from stdin, parse them with `Integer.parseUnsignedInt`, divide the first by the second using `Integer.divideUnsigned`, and print the quotient using `Integer.toUnsignedString`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String aStr = sc.next(), bStr = sc.next();
        // Use Integer.parseUnsignedInt, Integer.divideUnsigned, and Integer.toUnsignedString
    }
}`,
    inputFormat: "Two unsigned 32-bit integer strings",
    outputFormat: "Unsigned integer quotient",
    constraints: "0 <= a <= 4294967295, 1 <= b <= 4294967295",
    sampleInput: "4000000000 1000000000",
    sampleOutput: "4",
    testCases: [
      { input: "4000000000 1000000000", expectedOutput: "4", isHidden: false, description: "Unsigned > Integer.MAX_VALUE" },
      { input: "4294967295 3", expectedOutput: "1431655765", isHidden: true, description: "Max unsigned 32-bit" },
      { input: "100 7", expectedOutput: "14", isHidden: true, description: "Small unsigned" },
    ],
    hints: {
      hint1: "Parse with `int a = Integer.parseUnsignedInt(aStr);` and `int b = Integer.parseUnsignedInt(bStr);`.",
      hint2: "Divide with `int q = Integer.divideUnsigned(a, b);`.",
      hint3: "Print `Integer.toUnsignedString(q)`.",
    },
    detailedExplanation:
      "`Integer.parseUnsignedInt`, `divideUnsigned`, and `toUnsignedString` reinterpret the 32 bits of an `int` as unsigned `[0, 2^32 - 1]`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = Integer.parseUnsignedInt(sc.next());
        int b = Integer.parseUnsignedInt(sc.next());
        int q = Integer.divideUnsigned(a, b);
        System.out.println(Integer.toUnsignedString(q));
    }
}`,
    relatedConcepts: ["Unsigned Arithmetic", "Integer Wrapper", "Java 8"],
    xpReward: 40,
  },

  // --- Topic: mod12-autoboxing-unboxing (need 3E, 3M, 3H) ---
  {
    id: "q-m12-box-01",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Method Called During Auto-Unboxing of Double",
    description:
      "When Java auto-unboxes a `Double` object `d` in `double x = d;`, what exact method name does the compiler insert?",
    expectedTextAnswer: "doubleValue()",
    inputFormat: "Method name with ()",
    outputFormat: "doubleValue()",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "For `Integer`, auto-unboxing inserts `.intValue()`.",
      hint2: "For `Double`, it follows the exact same `<primitive>Value()` pattern.",
      hint3: "`doubleValue()`.",
    },
    detailedExplanation:
      "Auto-unboxing converts a wrapper object back to its primitive type by calling `<primitive>Value()`—for `Double`, `d.doubleValue()`.",
    optimizedSolution: "// Answer: doubleValue()",
    relatedConcepts: ["Auto-Unboxing", "Double"],
    xpReward: 15,
  },
  {
    id: "q-m12-box-02",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Sum List<Integer> with Autoboxing & Auto-Unboxing",
    description:
      "Read `n` followed by `n` integers into a `List<Integer>` (autoboxing), then loop with `for (int v : list)` (auto-unboxing) to compute and print their sum.",
    starterCode: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> list = new ArrayList<>();
        // Read n ints into list (autoboxing) and sum them using for-each int (auto-unboxing)
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Integer sum",
    constraints: "1 <= n <= 100",
    sampleInput: "4 10 20 30 40",
    sampleOutput: "100",
    testCases: [
      { input: "4 10 20 30 40", expectedOutput: "100", isHidden: false, description: "Four tens" },
      { input: "3 -5 0 5", expectedOutput: "0", isHidden: true, description: "Canceling values" },
      { input: "1 99", expectedOutput: "99", isHidden: true, description: "Single integer" },
    ],
    hints: {
      hint1: "`list.add(sc.nextInt());` autoboxes each `int` into an `Integer`.",
      hint2: "`for (int v : list)` auto-unboxes each `Integer` back to `int`.",
      hint3: "Accumulate `sum += v;` and print `sum`.",
    },
    detailedExplanation:
      "Collections like `List<Integer>` require reference types, so Java automatically boxes `int` arguments on `add` and unboxes them when iterated as `int`.",
    optimizedSolution: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }
        int sum = 0;
        for (int v : list) {
            sum += v;
        }
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["Autoboxing", "Auto-Unboxing", "Collections"],
    xpReward: 20,
  },
  {
    id: "q-m12-box-03",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Why Generics Require Wrapper Classes",
    description: "Why does `ArrayList<int> nums = new ArrayList<>();` fail to compile in Java?",
    options: [
      "Java generics only accept reference types (objects), not primitive types like `int`",
      "`int` is too small for `ArrayList`",
      "You must write `ArrayList<int[]>` instead",
      "`ArrayList` is only for `String` objects",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Type erasure compiles generic type arguments down to `Object` (or bounds).",
      hint2: "Primitives do not inherit from `Object`.",
      hint3: "You must use `ArrayList<Integer>` instead.",
    },
    detailedExplanation:
      "Because Java generics erase type parameters to reference types (`Object`), primitive types cannot be used as type arguments; wrapper classes like `Integer` bridge the gap.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Generics", "Wrapper Classes", "Type Erasure"],
    xpReward: 15,
  },
  {
    id: "q-m12-box-04",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Overloading Priority: Widening vs Boxing",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    static String pick(long x) { return "long"; }
    static String pick(Integer x) { return "Integer"; }

    public static void main(String[] args) {
        int n = 5;
        System.out.println(pick(n) + "-" + pick(Integer.valueOf(n)));
    }
}`,
    expectedTextAnswer: "long-Integer",
    inputFormat: "None",
    outputFormat: "Two method tags separated by -",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "For `pick(n)` where `n` is `int`, Java checks exact match -> widening -> boxing -> varargs.",
      hint2: "Widening (`int` -> `long`) ALWAYS beats autoboxing (`int` -> `Integer`)!",
      hint3: "The second call passes an `Integer` directly, matching `pick(Integer)`.",
    },
    detailedExplanation:
      "Java overload resolution prioritizes primitive widening (`int` to `long`) over autoboxing (`int` to `Integer`) to maintain backward compatibility with pre-Java 5 code.",
    optimizedSolution: "// Output: long-Integer",
    relatedConcepts: ["Overload Resolution", "Widening vs Boxing"],
    xpReward: 30,
  },
  {
    id: "q-m12-box-05",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Remove by Index vs Remove by Boxed Value in List<Integer>",
    description:
      "`List<Integer>` has two `remove` overloads: `remove(int index)` and `remove(Object o)`. Read `n`, `n` integers into a `List<Integer>`, then read `target`. Remove the FIRST occurrence of the VALUE `target` (using `Integer.valueOf(target)`, NOT index `target`!) and print the remaining elements space-separated (or `EMPTY` if empty).",
    starterCode: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        int target = sc.nextInt();
        // Remove value target (not index target!) and print remaining elements
    }
}`,
    inputFormat: "n, n integers, then target value",
    outputFormat: "Remaining integers space-separated, or EMPTY",
    constraints: "1 <= n <= 100",
    sampleInput: "4 1 2 3 2 2",
    sampleOutput: "1 3 2",
    testCases: [
      { input: "4 1 2 3 2 2", expectedOutput: "1 3 2", isHidden: false, description: "Remove value 2 not index 2" },
      { input: "1 5 5", expectedOutput: "EMPTY", isHidden: true, description: "Becomes empty" },
      { input: "3 10 20 30 99", expectedOutput: "10 20 30", isHidden: true, description: "Target absent" },
    ],
    hints: {
      hint1: "Calling `list.remove(target)` with `int target` calls `remove(int index)`!",
      hint2: "Pass `Integer.valueOf(target)` to invoke `remove(Object)`.",
      hint3: "If `list.isEmpty()`, print `EMPTY`; otherwise join elements with spaces.",
    },
    detailedExplanation:
      "Because `List<Integer>` overloads `remove(int)` (by index) and `remove(Object)` (by value), passing `int` picks index removal; explicit boxing `Integer.valueOf(target)` is required to remove by value.",
    optimizedSolution: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) list.add(sc.nextInt());
        int target = sc.nextInt();
        list.remove(Integer.valueOf(target));
        if (list.isEmpty()) {
            System.out.println("EMPTY");
        } else {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < list.size(); i++) {
                if (i > 0) sb.append(" ");
                sb.append(list.get(i));
            }
            System.out.println(sb.toString());
        }
    }
}`,
    relatedConcepts: ["List.remove Overload", "Boxing", "Integer.valueOf"],
    xpReward: 30,
  },
  {
    id: "q-m12-box-06",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Widen-Then-Box Assignment Error",
    description:
      "`Long total = 0;` fails to compile because Java cannot widen `int` to `long` AND autobox to `Long` in a single assignment. Fix the initialization and accumulator so the program sums `n` large integers into a `long` and prints the result.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Long total = 0;
        for (int i = 0; i < n; i++) {
            total += sc.nextLong();
        }
        System.out.println(total);
    }
}`,
    inputFormat: "n followed by n long integers",
    outputFormat: "Sum of the n integers",
    constraints: "1 <= n <= 100",
    sampleInput: "3 1000000000 2000000000 3000000000",
    sampleOutput: "6000000000",
    testCases: [
      { input: "3 1000000000 2000000000 3000000000", expectedOutput: "6000000000", isHidden: false, description: "Exceeds 32-bit int" },
      { input: "2 -5000000000 5000000000", expectedOutput: "0", isHidden: true, description: "Canceling longs" },
      { input: "1 42", expectedOutput: "42", isHidden: true, description: "Single value" },
    ],
    hints: {
      hint1: "`0` is an `int` literal, not a `long` literal.",
      hint2: "Java allows `int` -> `Integer`, or `long` -> `Long`, but NOT `int` -> `long` -> `Long`.",
      hint3: "Change `Long total = 0;` to `long total = 0L;` (or `Long total = 0L;`—primitive `long` also avoids repeated boxing in the loop!).",
    },
    detailedExplanation:
      "Java does not perform widening followed by boxing (`int` -> `long` -> `Long`). Using `0L` (and preferring primitive `long total = 0L;` for accumulators) fixes the error and avoids unnecessary allocations.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long total = 0L;
        for (int i = 0; i < n; i++) {
            total += sc.nextLong();
        }
        System.out.println(total);
    }
}`,
    relatedConcepts: ["Widening and Boxing", "Long", "Primitive Accumulator"],
    xpReward: 25,
  },
  {
    id: "q-m12-box-07",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Unnecessary Wrapper Unboxing Crash on Optional Missing Key",
    description:
      "`lookupBonus` looks up a grade in a `Map<String, Integer>` and returns `int`, unboxing `map.get(grade)` directly—which crashes with `NullPointerException` when the grade is absent! Fix `lookupBonus` to handle `null` cleanly (defaulting to `0`) and print the bonus.",
    starterCode: `import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    static int lookupBonus(Map<String, Integer> map, String grade) {
        return map.get(grade);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> bonuses = new HashMap<>();
        bonuses.put("A", 500);
        bonuses.put("B", 200);
        System.out.println(lookupBonus(bonuses, sc.next().toUpperCase()));
    }
}`,
    inputFormat: "Grade string",
    outputFormat: "Bonus integer (0 if not found)",
    constraints: "Single token grade",
    sampleInput: "C",
    sampleOutput: "0",
    testCases: [
      { input: "C", expectedOutput: "0", isHidden: false, description: "Missing grade returns 0" },
      { input: "A", expectedOutput: "500", isHidden: true, description: "Grade A" },
      { input: "b", expectedOutput: "200", isHidden: true, description: "Lowercase B" },
    ],
    hints: {
      hint1: "`map.get(grade)` returns `null` when `grade` is not in the map.",
      hint2: "Returning `null` from a method with return type `int` triggers auto-unboxing (`((Integer) null).intValue()`), throwing NPE.",
      hint3: "Use `return map.getOrDefault(grade, 0);`.",
    },
    detailedExplanation:
      "Auto-unboxing a `null` `Integer` returned from `Map.get()` is one of the most common sources of `NullPointerException` in Java. `getOrDefault(grade, 0)` safely provides a non-null fallback.",
    optimizedSolution: `import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    static int lookupBonus(Map<String, Integer> map, String grade) {
        return map.getOrDefault(grade, 0);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> bonuses = new HashMap<>();
        bonuses.put("A", 500);
        bonuses.put("B", 200);
        System.out.println(lookupBonus(bonuses, sc.next().toUpperCase()));
    }
}`,
    relatedConcepts: ["Auto-Unboxing NPE", "Map.getOrDefault"],
    xpReward: 35,
  },
  {
    id: "q-m12-box-08",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Ternary Expression Unboxing & Numeric Promotion",
    description: "What does this snippet print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        Integer a = 5;
        Double b = 2.0;
        Object res = true ? a : b;
        System.out.println(res + " " + res.getClass().getSimpleName());
    }
}`,
    expectedTextAnswer: "5.0 Double",
    inputFormat: "None",
    outputFormat: "Value and runtime class name",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "In `cond ? Integer : Double`, Java unboxes both `Integer` and `Double` to primitives `int` and `double`.",
      hint2: "Binary numeric promotion converts `int` `5` to `double` `5.0`, then boxes the result into `Double`!",
      hint3: "Output is `5.0 Double`.",
    },
    detailedExplanation:
      "When a ternary operator mixes `Integer` and `Double`, JLS 15.25 unboxes both, promotes `int` to `double` (`5.0`), and boxes back to `Double` when assigned to `Object`.",
    optimizedSolution: "// Output: 5.0 Double",
    relatedConcepts: ["Ternary Operator", "Unboxing", "Numeric Promotion"],
    xpReward: 40,
  },
  {
    id: "q-m12-box-09",
    moduleId: "mod-12",
    topicId: "mod12-autoboxing-unboxing",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Nullable Score Aggregator Without Unboxing NPE",
    description:
      "In JSON/database ingestion, numeric lists can contain `null` entries (`\"null\"` in input). Read `n` followed by `n` tokens (either integer strings or `null`), store them in `List<Integer>` (putting `null` for `\"null\"`), and compute `<nonNullCount> <sum>` safely without throwing `NullPointerException` during unboxing.",
    starterCode: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> scores = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String tok = sc.next();
            scores.add(tok.equals("null") ? null : Integer.valueOf(tok));
        }
        // Count non-null scores and compute sum safely
    }
}`,
    inputFormat: "n followed by n tokens (integers or 'null')",
    outputFormat: "<nonNullCount> <sum>",
    constraints: "1 <= n <= 100",
    sampleInput: "5 10 null 20 null 5",
    sampleOutput: "3 35",
    testCases: [
      { input: "5 10 null 20 null 5", expectedOutput: "3 35", isHidden: false, description: "Mixed nulls and ints" },
      { input: "3 null null null", expectedOutput: "0 0", isHidden: true, description: "All nulls" },
      { input: "2 -10 10", expectedOutput: "2 0", isHidden: true, description: "No nulls" },
    ],
    hints: {
      hint1: "Iterate with `for (Integer s : scores)`—NEVER `for (int s : scores)`, which unboxes `null`!",
      hint2: "Check `if (s != null)` before adding `s` to `int sum`.",
      hint3: "Print `count + \" \" + sum`.",
    },
    detailedExplanation:
      "Iterating `List<Integer>` using wrapper type `Integer` instead of primitive `int` lets you guard against `null` before auto-unboxing occurs.",
    optimizedSolution: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> scores = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String tok = sc.next();
            scores.add(tok.equals("null") ? null : Integer.valueOf(tok));
        }
        int count = 0, sum = 0;
        for (Integer s : scores) {
            if (s != null) {
                count++;
                sum += s;
            }
        }
        System.out.println(count + " " + sum);
    }
}`,
    relatedConcepts: ["Null Safety", "Auto-Unboxing", "Collections"],
    xpReward: 40,
  },

  // --- Topic: mod12-caching-pitfalls (need 3E, 4M, 2H) ---
  {
    id: "q-m12-cac-01",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Comparing Two Integer Objects by Value",
    description:
      "Given `Integer a = 500;` and `Integer b = 500;`, which expression reliably checks whether they hold the same numeric value?",
    options: [
      "a.equals(b) (or Objects.equals(a, b))",
      "a == b",
      "a.hashCode() == b.hashCode()",
      "a.toString() == b.toString()",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`==` compares object references, which fails outside `[-128, 127]`.",
      hint2: "`String ==` also compares references.",
      hint3: "Use `a.equals(b)` or null-safe `Objects.equals(a, b)`.",
    },
    detailedExplanation:
      "`==` on wrapper objects checks reference identity rather than numeric value; `.equals()` (or `java.util.Objects.equals`) always compares values.",
    optimizedSolution: "// Correct Answer: a.equals(b) (or Objects.equals(a, b))",
    relatedConcepts: ["equals()", "Reference Equality", "Integer"],
    xpReward: 15,
  },
  {
    id: "q-m12-cac-02",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Default IntegerCache Range",
    description:
      "What is the guaranteed default inclusive integer range cached by `Integer.valueOf(int)` in the JVM? (Format: `-X to Y`)",
    expectedTextAnswer: "-128 to 127",
    inputFormat: "Range string",
    outputFormat: "-128 to 127",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "It corresponds to the signed 8-bit `byte` range.",
      hint2: "From `-2^7` to `2^7 - 1`.",
      hint3: "`-128 to 127`.",
    },
    detailedExplanation:
      "The JLS mandates caching boxed `Integer` (and `Byte`, `Short`, `Long`) values in the signed 1-byte range `-128` through `127`.",
    optimizedSolution: "// Answer: -128 to 127",
    relatedConcepts: ["IntegerCache", "JLS 5.1.7"],
    xpReward: 15,
  },
  {
    id: "q-m12-cac-03",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Null-Safe Wrapper Comparison with Objects.equals",
    description:
      "Read two tokens from stdin (each either an integer or `\"null\"`), convert them to `Integer`, and print `Objects.equals(a, b)` so both `null == null` and `500 == 500` return `true`.",
    starterCode: `import java.util.Objects;
import java.util.Scanner;

public class Main {
    static Integer parseNullable(String s) {
        return s.equals("null") ? null : Integer.valueOf(s);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Integer a = parseNullable(sc.next());
        Integer b = parseNullable(sc.next());
        // Compare a and b safely by value
    }
}`,
    inputFormat: "Two tokens (integer or 'null')",
    outputFormat: "true or false",
    constraints: "Valid 32-bit integers or 'null'",
    sampleInput: "500 500",
    sampleOutput: "true",
    testCases: [
      { input: "500 500", expectedOutput: "true", isHidden: false, description: "Outside cache, equal" },
      { input: "null null", expectedOutput: "true", isHidden: true, description: "Both null" },
      { input: "null 10", expectedOutput: "false", isHidden: true, description: "One null" },
    ],
    hints: {
      hint1: "Do not use `a == b` (fails for `500`) or `a.equals(b)` (throws NPE if `a` is `null`).",
      hint2: "`Objects.equals(a, b)` handles both nulls and uncached values.",
      hint3: "Print `Objects.equals(a, b)`.",
    },
    detailedExplanation:
      "`Objects.equals(a, b)` returns `true` if both are `null`, `false` if only one is `null`, and `a.equals(b)` otherwise.",
    optimizedSolution: `import java.util.Objects;
import java.util.Scanner;

public class Main {
    static Integer parseNullable(String s) {
        return s.equals("null") ? null : Integer.valueOf(s);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Integer a = parseNullable(sc.next());
        Integer b = parseNullable(sc.next());
        System.out.println(Objects.equals(a, b));
    }
}`,
    relatedConcepts: ["Objects.equals", "IntegerCache", "Null Safety"],
    xpReward: 20,
  },
  {
    id: "q-m12-cac-04",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Caching Across Boolean, Character, and Long",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        Boolean b1 = true, b2 = Boolean.valueOf(true);
        Character c1 = 127, c2 = 127;
        Long l1 = 128L, l2 = 128L;
        System.out.println((b1 == b2) + " " + (c1 == c2) + " " + (l1 == l2));
    }
}`,
    expectedTextAnswer: "true true false",
    inputFormat: "None",
    outputFormat: "Three booleans",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Boolean.TRUE` and `Boolean.FALSE` are always cached singletons.",
      hint2: "`Character` caches code points `0` through `127`.",
      hint3: "`Long` caches `-128` through `127`, so `128L` is NOT cached.",
    },
    detailedExplanation:
      "`Boolean` always reuses `TRUE`/`FALSE`; `Character` caches `[0, 127]`; `Long` caches `[-128, 127]` so `128L == 128L` is `false`.",
    optimizedSolution: "// Output: true true false",
    relatedConcepts: ["Boolean Cache", "Character Cache", "Long Cache"],
    xpReward: 30,
  },
  {
    id: "q-m12-cac-05",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix NullPointerException on Unboxing Nullable Flag",
    description:
      "`isEnabled(Boolean flag)` checks `if (flag)` directly, which throws `NullPointerException` when `flag` is `null`! Fix it using `Boolean.TRUE.equals(flag)` so `\"null\"` prints `OFF`, `\"true\"` prints `ON`, and `\"false\"` prints `OFF`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static boolean isEnabled(Boolean flag) {
        return flag;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next().toLowerCase();
        Boolean flag = s.equals("null") ? null : Boolean.valueOf(s);
        System.out.println(isEnabled(flag) ? "ON" : "OFF");
    }
}`,
    inputFormat: "true, false, or null",
    outputFormat: "ON or OFF",
    constraints: "Valid token",
    sampleInput: "null",
    sampleOutput: "OFF",
    testCases: [
      { input: "null", expectedOutput: "OFF", isHidden: false, description: "Null flag" },
      { input: "true", expectedOutput: "ON", isHidden: true, description: "True flag" },
      { input: "false", expectedOutput: "OFF", isHidden: true, description: "False flag" },
    ],
    hints: {
      hint1: "Returning a `null` `Boolean` as primitive `boolean` executes `((Boolean) null).booleanValue()`.",
      hint2: "`Boolean.TRUE.equals(flag)` returns `false` if `flag` is `null` or `FALSE`.",
      hint3: "Change `return flag;` to `return Boolean.TRUE.equals(flag);`.",
    },
    detailedExplanation:
      "Using `Boolean.TRUE.equals(flag)` is the standard idiomatic way in Java to test a nullable `Boolean` without risking auto-unboxing `NullPointerException`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static boolean isEnabled(Boolean flag) {
        return Boolean.TRUE.equals(flag);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next().toLowerCase();
        Boolean flag = s.equals("null") ? null : Boolean.valueOf(s);
        System.out.println(isEnabled(flag) ? "ON" : "OFF");
    }
}`,
    relatedConcepts: ["Boolean.TRUE.equals", "Unboxing NPE"],
    xpReward: 25,
  },
  {
    id: "q-m12-cac-06",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Integer == Pitfall in Adjacent Duplicate Detector",
    description:
      "`hasAdjacentDuplicate(List<Integer> ids)` uses `ids.get(i) == ids.get(i + 1)`, which works for small IDs (`<= 127`) in unit tests but fails for IDs `>= 128` in production! Fix it so `200 200` returns `true`.",
    starterCode: `import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    static boolean hasAdjacentDuplicate(List<Integer> ids) {
        for (int i = 0; i + 1 < ids.size(); i++) {
            if (ids.get(i) == ids.get(i + 1)) {
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> ids = new ArrayList<>();
        for (int i = 0; i < n; i++) ids.add(Integer.valueOf(sc.next()));
        System.out.println(hasAdjacentDuplicate(ids));
    }
}`,
    inputFormat: "n followed by n integer IDs",
    outputFormat: "true or false",
    constraints: "2 <= n <= 100",
    sampleInput: "3 100 200 200",
    sampleOutput: "true",
    testCases: [
      { input: "3 100 200 200", expectedOutput: "true", isHidden: false, description: "Adjacent 200s" },
      { input: "3 500 600 500", expectedOutput: "false", isHidden: true, description: "Non-adjacent 500s" },
      { input: "2 -129 -129", expectedOutput: "true", isHidden: true, description: "Below -128 boundary" },
    ],
    hints: {
      hint1: "200 and -129 lie outside the `[-128, 127]` `IntegerCache`.",
      hint2: "Two `Integer.valueOf(200)` calls create two separate objects, so `==` evaluates to `false`.",
      hint3: "Replace `ids.get(i) == ids.get(i + 1)` with `java.util.Objects.equals(ids.get(i), ids.get(i + 1))`.",
    },
    detailedExplanation:
      "The `IntegerCache` pitfall often hides until production IDs exceed `127`. Always compare wrapper objects with `.equals()` or `Objects.equals()`.",
    optimizedSolution: `import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Scanner;

public class Main {
    static boolean hasAdjacentDuplicate(List<Integer> ids) {
        for (int i = 0; i + 1 < ids.size(); i++) {
            if (Objects.equals(ids.get(i), ids.get(i + 1))) {
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> ids = new ArrayList<>();
        for (int i = 0; i < n; i++) ids.add(Integer.valueOf(sc.next()));
        System.out.println(hasAdjacentDuplicate(ids));
    }
}`,
    relatedConcepts: ["IntegerCache", "Objects.equals", "Production Bugs"],
    xpReward: 30,
  },
  {
    id: "q-m12-cac-07",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Wrappers Without Any Value Cache",
    description: "Which pair of wrapper classes does NOT maintain any value cache in `valueOf()`?",
    options: [
      "Float and Double",
      "Byte and Short",
      "Character and Integer",
      "Boolean and Long",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Integer-like types and `Boolean` have finite/small common values.",
      hint2: "Floating-point numbers are continuous—there are infinitely many values even between 0 and 1.",
      hint3: "`Float` and `Double` do not cache instances.",
    },
    detailedExplanation:
      "`Float.valueOf()` and `Double.valueOf()` always allocate a new object; only `Boolean`, `Byte`, `Short`, `Character`, `Integer`, and `Long` cache common values.",
    optimizedSolution: "// Correct Answer: Float and Double",
    relatedConcepts: ["Double", "Float", "Caching"],
    xpReward: 25,
  },
  {
    id: "q-m12-cac-08",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Cache-Safe Order-ID Matcher & Primitive Comparison",
    description:
      "Read `n`, then `n` boxed `Integer` order IDs, then a `targetId` string. Count how many entries match `targetId` (handling `null` entries cleanly) and ALSO how many non-null entries are strictly greater than `targetId` (if `targetId` is non-null). Print `<matches> <greaterCount>`.",
    starterCode: `import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Scanner;

public class Main {
    static Integer parse(String s) {
        return s.equals("null") ? null : Integer.valueOf(s);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> ids = new ArrayList<>();
        for (int i = 0; i < n; i++) ids.add(parse(sc.next()));
        Integer target = parse(sc.next());
        // Count exact matches (via Objects.equals) and strictly greater non-null entries
    }
}`,
    inputFormat: "n, n tokens (integer or 'null'), then target token",
    outputFormat: "<matches> <greaterCount>",
    constraints: "1 <= n <= 100",
    sampleInput: "5 100 500 null 500 999 500",
    sampleOutput: "2 1",
    testCases: [
      { input: "5 100 500 null 500 999 500", expectedOutput: "2 1", isHidden: false, description: "Two 500s, one 999" },
      { input: "3 null 10 null null", expectedOutput: "2 0", isHidden: true, description: "Target is null" },
      { input: "3 -200 -128 0 -129", expectedOutput: "0 2", isHidden: true, description: "Negative boundary" },
    ],
    hints: {
      hint1: "Use `Objects.equals(id, target)` for exact matches (works even if `target == null` or `id > 127`).",
      hint2: "For `greaterCount`, only compare when `id != null && target != null && id > target`.",
      hint3: "Note `id > target` unboxes safely ONLY after verifying both are non-null.",
    },
    detailedExplanation:
      "Combining `Objects.equals` for identity/null-safe equality with explicit null guards before relational unboxing (`id > target`) prevents both `IntegerCache` bugs and `NullPointerException`.",
    optimizedSolution: `import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Scanner;

public class Main {
    static Integer parse(String s) {
        return s.equals("null") ? null : Integer.valueOf(s);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Integer> ids = new ArrayList<>();
        for (int i = 0; i < n; i++) ids.add(parse(sc.next()));
        Integer target = parse(sc.next());
        int matches = 0, greater = 0;
        for (Integer id : ids) {
            if (Objects.equals(id, target)) matches++;
            if (id != null && target != null && id > target) greater++;
        }
        System.out.println(matches + " " + greater);
    }
}`,
    relatedConcepts: ["Objects.equals", "Unboxing Safety", "IntegerCache"],
    xpReward: 40,
  },
  {
    id: "q-m12-cac-09",
    moduleId: "mod-12",
    topicId: "mod12-caching-pitfalls",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Hidden Unboxing NPE in Mixed Ternary Expression",
    description: "What happens when this code runs?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        Integer maybe = null;
        try {
            Integer result = true ? maybe : 0;
            System.out.println(result);
        } catch (NullPointerException e) {
            System.out.println("NPE");
        }
    }
}`,
    expectedTextAnswer: "NPE",
    inputFormat: "None",
    outputFormat: "Output string",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Look at the two branches of the ternary: `maybe` (`Integer`) and `0` (`int`).",
      hint2: "Because one branch is primitive `int`, Java unboxes the other branch (`maybe`) to `int` BEFORE boxing back to `Integer`!",
      hint3: "Unboxing `null` `maybe` throws `NullPointerException`, so the catch block prints `NPE`.",
    },
    detailedExplanation:
      "In `true ? maybe : 0`, the second operand `0` is a primitive `int`, forcing the ternary expression's type to `int`. Java evaluates `maybe.intValue()`, throwing `NullPointerException` even though `result` is declared as `Integer`.",
    optimizedSolution: "// Output: NPE",
    relatedConcepts: ["Ternary Unboxing Trap", "NullPointerException"],
    xpReward: 40,
  },

  // =========================================================================
  // MODULE 13: EXCEPTION HANDLING
  // =========================================================================

  // --- Topic: mod13-hierarchy (need 2E, 4M, 3H) ---
  {
    id: "q-m13-hie-01",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Root Superclass of Java Exceptions and Errors",
    description:
      "What is the fully qualified name of the root class in `java.lang` from which both `Exception` and `Error` inherit?",
    expectedTextAnswer: "java.lang.Throwable",
    inputFormat: "Fully qualified class name",
    outputFormat: "java.lang.Throwable",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Only objects of this class (or its subclasses) can be thrown with `throw` or caught with `catch`.",
      hint2: "Both `Error` and `Exception` extend it directly.",
      hint3: "`java.lang.Throwable`.",
    },
    detailedExplanation:
      "`java.lang.Throwable` is the superclass of all errors (`Error`) and exceptions (`Exception`) in Java.",
    optimizedSolution: "// Answer: java.lang.Throwable",
    relatedConcepts: ["Throwable", "Exception Hierarchy"],
    xpReward: 15,
  },
  {
    id: "q-m13-hie-02",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Error vs Exception in Application Code",
    description:
      "Which statement accurately contrasts `java.lang.Error` with `java.lang.Exception`?",
    options: [
      "`Error` represents severe JVM/system failures (like `OutOfMemoryError`) that applications should normally not try to catch or recover from",
      "`Error` is a checked exception that must be declared with `throws`",
      "`Exception` extends `Error` in Java's class hierarchy",
      "`Error` can only occur during compilation, never at runtime",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Both `Error` and `RuntimeException` are unchecked.",
      hint2: "`OutOfMemoryError` and `StackOverflowError` indicate catastrophic JVM conditions.",
      hint3: "Option 1 accurately describes `Error`.",
    },
    detailedExplanation:
      "`Error` denotes serious system-level problems (`OutOfMemoryError`, `StackOverflowError`) outside normal application recovery, whereas `Exception` represents conditions an application may reasonably catch and handle.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Error", "Exception", "Unchecked"],
    xpReward: 15,
  },
  {
    id: "q-m13-hie-03",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Catch Block Polymorphism Order",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        try {
            int[] a = new int[2];
            System.out.println(a[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("ARRAY_OOB");
        } catch (IndexOutOfBoundsException e) {
            System.out.println("INDEX_OOB");
        } catch (RuntimeException e) {
            System.out.println("RUNTIME");
        }
    }
}`,
    expectedTextAnswer: "ARRAY_OOB",
    inputFormat: "None",
    outputFormat: "String",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java evaluates `catch` blocks strictly from top to bottom and enters ONLY the first matching block.",
      hint2: "`a[5]` throws `ArrayIndexOutOfBoundsException`.",
      hint3: "The first catch block matches immediately, printing `ARRAY_OOB`.",
    },
    detailedExplanation:
      "Although `ArrayIndexOutOfBoundsException` is also an `IndexOutOfBoundsException` and `RuntimeException`, the JVM selects only the first matching `catch` clause (`ARRAY_OOB`).",
    optimizedSolution: "// Output: ARRAY_OOB",
    relatedConcepts: ["Catch Ordering", "Exception Hierarchy"],
    xpReward: 25,
  },
  {
    id: "q-m13-hie-04",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Unreachable Subclass Catch Block",
    description:
      "The code catches `RuntimeException` BEFORE `NumberFormatException`, causing a compile error (`exception NumberFormatException has already been caught`). Reorder the `catch` blocks from most specific to most general so invalid numbers print `BAD_NUM` and division by zero prints `RUNTIME_ERR`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String tok = sc.next();
        int divisor = sc.nextInt();
        try {
            int val = Integer.parseInt(tok);
            System.out.println(val / divisor);
        } catch (RuntimeException e) {
            System.out.println("RUNTIME_ERR");
        } catch (NumberFormatException e) {
            System.out.println("BAD_NUM");
        }
    }
}`,
    inputFormat: "String token and integer divisor",
    outputFormat: "Quotient, BAD_NUM, or RUNTIME_ERR",
    constraints: "Valid divisor int",
    sampleInput: "abc 2",
    sampleOutput: "BAD_NUM",
    testCases: [
      { input: "abc 2", expectedOutput: "BAD_NUM", isHidden: false, description: "Invalid number" },
      { input: "10 0", expectedOutput: "RUNTIME_ERR", isHidden: true, description: "Divide by zero" },
      { input: "20 4", expectedOutput: "5", isHidden: true, description: "Valid division" },
    ],
    hints: {
      hint1: "`NumberFormatException` extends `IllegalArgumentException`, which extends `RuntimeException`.",
      hint2: "If `catch (RuntimeException)` appears first, `catch (NumberFormatException)` is unreachable.",
      hint3: "Put `catch (NumberFormatException e)` BEFORE `catch (RuntimeException e)`.",
    },
    detailedExplanation:
      "The Java compiler enforces specific-before-general ordering of `catch` blocks; placing a superclass catch before a subclass catch is a compile-time error.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String tok = sc.next();
        int divisor = sc.nextInt();
        try {
            int val = Integer.parseInt(tok);
            System.out.println(val / divisor);
        } catch (NumberFormatException e) {
            System.out.println("BAD_NUM");
        } catch (RuntimeException e) {
            System.out.println("RUNTIME_ERR");
        }
    }
}`,
    relatedConcepts: ["Unreachable Catch", "Exception Hierarchy"],
    xpReward: 25,
  },
  {
    id: "q-m13-hie-05",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Runtime Throwable Classifier",
    description:
      "Write `static String classify(Throwable t)` that returns `\"ERROR\"` if `t instanceof Error`, `\"UNCHECKED\"` if `t instanceof RuntimeException`, and `\"CHECKED\"` otherwise. Read a token (`OOM`, `NPE`, or `IO`) in `main`, construct the matching `Throwable` (`OutOfMemoryError`, `NullPointerException`, or `java.io.IOException`), and print `classify(t)`.",
    starterCode: `import java.io.IOException;
import java.util.Scanner;

public class Main {
    static String classify(Throwable t) {
        // Return ERROR, UNCHECKED, or CHECKED
        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String code = sc.next().toUpperCase();
        Throwable t = switch (code) {
            case "OOM" -> new OutOfMemoryError();
            case "NPE" -> new NullPointerException();
            default -> new IOException();
        };
        System.out.println(classify(t));
    }
}`,
    inputFormat: "OOM, NPE, or IO",
    outputFormat: "ERROR, UNCHECKED, or CHECKED",
    constraints: "Input is OOM, NPE, or IO",
    sampleInput: "NPE",
    sampleOutput: "UNCHECKED",
    testCases: [
      { input: "NPE", expectedOutput: "UNCHECKED", isHidden: false, description: "NullPointerException" },
      { input: "OOM", expectedOutput: "ERROR", isHidden: true, description: "OutOfMemoryError" },
      { input: "IO", expectedOutput: "CHECKED", isHidden: true, description: "IOException" },
    ],
    hints: {
      hint1: "Check `if (t instanceof Error) return \"ERROR\";`.",
      hint2: "Check `if (t instanceof RuntimeException) return \"UNCHECKED\";`.",
      hint3: "Otherwise return `\"CHECKED\"` (for `Exception` subclasses outside `RuntimeException`).",
    },
    detailedExplanation:
      "In Java's `Throwable` tree, `Error` and `RuntimeException` (and their subclasses) are unchecked; all other `Throwable` / `Exception` subclasses are checked.",
    optimizedSolution: `import java.io.IOException;
import java.util.Scanner;

public class Main {
    static String classify(Throwable t) {
        if (t instanceof Error) return "ERROR";
        if (t instanceof RuntimeException) return "UNCHECKED";
        return "CHECKED";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String code = sc.next().toUpperCase();
        Throwable t = switch (code) {
            case "OOM" -> new OutOfMemoryError();
            case "NPE" -> new NullPointerException();
            default -> new IOException();
        };
        System.out.println(classify(t));
    }
}`,
    relatedConcepts: ["Throwable", "Checked vs Unchecked", "instanceof"],
    xpReward: 30,
  },
  {
    id: "q-m13-hie-06",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "INTERMEDIATE",
    format: "CONCEPTUAL",
    title: "Two Unchecked Branches of Throwable",
    description:
      "Which two classes (and their subclasses) represent ALL unchecked throwables in Java? (Answer as `X and Y`)",
    expectedTextAnswer: "Error and RuntimeException",
    inputFormat: "Two class names joined by and",
    outputFormat: "Error and RuntimeException",
    constraints: "Simple class names",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "One branch handles JVM failures like `StackOverflowError`.",
      hint2: "The other branch is a subclass of `Exception` for programming bugs like `NullPointerException`.",
      hint3: "`Error and RuntimeException`.",
    },
    detailedExplanation:
      "Per JLS 11.1.1, unchecked exception classes are `RuntimeException` and its subclasses, plus `Error` and its subclasses.",
    optimizedSolution: "// Answer: Error and RuntimeException",
    relatedConcepts: ["Unchecked Exceptions", "JLS 11.1.1"],
    xpReward: 20,
  },
  {
    id: "q-m13-hie-07",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Unhandled Checked Exception in Lambda / Helper",
    description:
      "`parseIsoDate(String s)` calls `SimpleDateFormat.parse(s)`, which throws the checked exception `ParseException` without declaring `throws` or catching it. Fix `parseIsoDate` by handling `ParseException` and returning `\"INVALID_DATE\"`, while valid `yyyy-MM-dd` dates return `\"VALID:<yyyy-MM-dd>\"`.",
    starterCode: `import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Scanner;

public class Main {
    static String checkDate(String s) {
        SimpleDateFormat fmt = new SimpleDateFormat("yyyy-MM-dd");
        fmt.setLenient(false);
        fmt.parse(s);
        return "VALID:" + s;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(checkDate(sc.next()));
    }
}`,
    inputFormat: "Single date string",
    outputFormat: "VALID:<input> or INVALID_DATE",
    constraints: "Input has no spaces",
    sampleInput: "2026-08-18",
    sampleOutput: "VALID:2026-08-18",
    testCases: [
      { input: "2026-08-18", expectedOutput: "VALID:2026-08-18", isHidden: false, description: "Valid ISO date" },
      { input: "2026-13-40", expectedOutput: "INVALID_DATE", isHidden: true, description: "Invalid month/day" },
      { input: "not-a-date", expectedOutput: "INVALID_DATE", isHidden: true, description: "Malformed text" },
    ],
    hints: {
      hint1: "`ParseException` is a checked exception (`extends Exception`, NOT `RuntimeException`).",
      hint2: "Wrap `fmt.parse(s); return \"VALID:\" + s;` in a `try` block.",
      hint3: "Add `catch (ParseException e) { return \"INVALID_DATE\"; }`.",
    },
    detailedExplanation:
      "Checked exceptions like `ParseException` force the programmer to handle recoverable parsing failures explicitly via `try-catch` or `throws`.",
    optimizedSolution: `import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Scanner;

public class Main {
    static String checkDate(String s) {
        SimpleDateFormat fmt = new SimpleDateFormat("yyyy-MM-dd");
        fmt.setLenient(false);
        try {
            fmt.parse(s);
            return "VALID:" + s;
        } catch (ParseException e) {
            return "INVALID_DATE";
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(checkDate(sc.next()));
    }
}`,
    relatedConcepts: ["Checked Exception", "ParseException", "try-catch"],
    xpReward: 35,
  },
  {
    id: "q-m13-hie-08",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Resilient Command Interpreter with Multi-Exception Diagnostics",
    description:
      "Read an integer array of size `n`, then read a string `idxStr` and a divisor string `divStr`. Parse both as integers, access `arr[idx]`, and print `arr[idx] / div`. Catch `NumberFormatException` -> print `PARSE_ERROR`, `ArrayIndexOutOfBoundsException` -> print `INDEX_ERROR`, `ArithmeticException` -> print `MATH_ERROR`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        String idxStr = sc.next(), divStr = sc.next();
        // Parse, index, divide with specific exception handlers
    }
}`,
    inputFormat: "n, n integers, idxStr, divStr",
    outputFormat: "Quotient or PARSE_ERROR / INDEX_ERROR / MATH_ERROR",
    constraints: "1 <= n <= 100",
    sampleInput: "3 10 20 30 5 2",
    sampleOutput: "INDEX_ERROR",
    testCases: [
      { input: "3 10 20 30 5 2", expectedOutput: "INDEX_ERROR", isHidden: false, description: "Index 5 out of bounds" },
      { input: "3 10 20 30 x 2", expectedOutput: "PARSE_ERROR", isHidden: true, description: "Non-numeric index" },
      { input: "3 10 20 30 1 0", expectedOutput: "MATH_ERROR", isHidden: true, description: "Divide by zero" },
      { input: "3 10 20 30 2 5", expectedOutput: "6", isHidden: true, description: "Valid 30 / 5" },
    ],
    hints: {
      hint1: "Parse both strings inside the `try` block before indexing and dividing.",
      hint2: "Add three separate `catch` blocks for `NumberFormatException`, `ArrayIndexOutOfBoundsException`, and `ArithmeticException`.",
      hint3: "Since none of these three is a superclass of another, their relative order doesn't conflict.",
    },
    detailedExplanation:
      "Separating distinct `RuntimeException` handlers gives callers precise error diagnostics instead of swallowing everything into a vague `catch (Exception)`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        String idxStr = sc.next(), divStr = sc.next();
        try {
            int idx = Integer.parseInt(idxStr);
            int div = Integer.parseInt(divStr);
            System.out.println(arr[idx] / div);
        } catch (NumberFormatException e) {
            System.out.println("PARSE_ERROR");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("INDEX_ERROR");
        } catch (ArithmeticException e) {
            System.out.println("MATH_ERROR");
        }
    }
}`,
    relatedConcepts: ["Multiple Catch", "Unchecked Exceptions"],
    xpReward: 40,
  },
  {
    id: "q-m13-hie-09",
    moduleId: "mod-13",
    topicId: "mod13-hierarchy",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Checked Exceptions in Overridden Methods",
    description:
      "`class Base { void load() throws IOException {} }`. Which overriding declaration in `class Sub extends Base` is ILLEGAL?",
    options: [
      "`void load() throws Exception {}`",
      "`void load() throws FileNotFoundException {}`",
      "`void load() {}`",
      "`void load() throws IllegalStateException {}`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Liskov Substitution Principle: a caller holding a `Base` reference only expects `IOException` (or its subclasses).",
      hint2: "An override may throw fewer, narrower, or unchecked exceptions (`IllegalStateException`), never broader checked exceptions.",
      hint3: "`Exception` is broader than `IOException`, so Option 1 is illegal.",
    },
    detailedExplanation:
      "An overriding method cannot declare broader checked exceptions than the overridden method. `Exception` is a superclass of `IOException`, so `throws Exception` fails to compile.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Method Overriding", "Checked Exceptions", "LSP"],
    xpReward: 40,
  },

  // --- Topic: mod13-try-catch (need 3E, 3M, 3H) ---
  {
    id: "q-m13-try-01",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Valid try-finally Without catch",
    description: "Is a `try { ... } finally { ... }` block with NO `catch` clause valid in Java?",
    options: [
      "Yes, `try` only requires at least one `catch` OR a `finally` block",
      "No, every `try` must have at least one `catch`",
      "Only if the `try` block declares `throws`",
      "Only inside `main()`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Sometimes a method wants to clean up resources in `finally` while letting exceptions propagate to its caller.",
      hint2: "Java requires `catch`, `finally`, or try-with-resources—not necessarily `catch`.",
      hint3: "Yes, `try-finally` is completely legal.",
    },
    detailedExplanation:
      "`try-finally` (without `catch`) is valid and commonly used when cleanup must happen regardless of exceptions while allowing exceptions to propagate.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["try-finally", "Cleanup"],
    xpReward: 15,
  },
  {
    id: "q-m13-try-02",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Safe Array Access with Default Fallback",
    description:
      "Complete `safeGet(int[] arr, int idx)` using `try-catch (ArrayIndexOutOfBoundsException e)` so valid indices return `arr[idx]` and invalid indices return `-1`. Read `idx` and print `safeGet(data, idx)`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int safeGet(int[] arr, int idx) {
        // Use try-catch to return arr[idx] or -1 if out of bounds
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] data = {10, 20, 30, 40};
        System.out.println(safeGet(data, sc.nextInt()));
    }
}`,
    inputFormat: "Integer index",
    outputFormat: "Element value or -1",
    constraints: "-100 <= idx <= 100",
    sampleInput: "2",
    sampleOutput: "30",
    testCases: [
      { input: "2", expectedOutput: "30", isHidden: false, description: "Valid index 2" },
      { input: "5", expectedOutput: "-1", isHidden: true, description: "Index too large" },
      { input: "-1", expectedOutput: "-1", isHidden: true, description: "Negative index" },
    ],
    hints: {
      hint1: "Put `return arr[idx];` inside `try { ... }`.",
      hint2: "Catch `ArrayIndexOutOfBoundsException e`.",
      hint3: "Return `-1` inside the `catch` block.",
    },
    detailedExplanation:
      "Wrapping `arr[idx]` in `try-catch (ArrayIndexOutOfBoundsException e)` handles both negative and oversized indices uniformly.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int safeGet(int[] arr, int idx) {
        try {
            return arr[idx];
        } catch (ArrayIndexOutOfBoundsException e) {
            return -1;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] data = {10, 20, 30, 40};
        System.out.println(safeGet(data, sc.nextInt()));
    }
}`,
    relatedConcepts: ["try-catch", "ArrayIndexOutOfBoundsException"],
    xpReward: 20,
  },
  {
    id: "q-m13-try-03",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Multi-Catch Separator Operator",
    description:
      "What single-character operator separates multiple exception types inside a Java 7+ multi-catch block (e.g., `catch (IOException ___ SQLException e)`)?",
    expectedTextAnswer: "|",
    inputFormat: "Single character operator",
    outputFormat: "|",
    constraints: "Single character",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think of the 'OR' symbol—not double `||`, just single.",
      hint2: "Used between disjoint exception class names before the variable name `e`.",
      hint3: "`|`.",
    },
    detailedExplanation:
      "Java's multi-catch syntax uses a single vertical bar `|` (`catch (TypeA | TypeB e)`) to handle multiple unrelated exceptions with one block.",
    optimizedSolution: "// Answer: |",
    relatedConcepts: ["Multi-Catch", "Java 7"],
    xpReward: 15,
  },
  {
    id: "q-m13-try-04",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Try-Catch-Finally Control Flow Trace",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        try {
            System.out.print("A ");
            int x = 10 / 0;
            System.out.print("B ");
        } catch (ArithmeticException e) {
            System.out.print("C ");
        } finally {
            System.out.print("D ");
        }
        System.out.print("E");
    }
}`,
    expectedTextAnswer: "A C D E",
    inputFormat: "None",
    outputFormat: "Space-separated letters",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`A ` prints before `10 / 0` throws, skipping `B `.",
      hint2: "The `catch` block prints `C `, then `finally` prints `D `.",
      hint3: "Because the exception was caught, execution continues normally after `finally` and prints `E`.",
    },
    detailedExplanation:
      "When an exception occurs mid-`try`, remaining statements in `try` (`B`) are skipped, the matching `catch` runs (`C`), `finally` always runs (`D`), and execution resumes after the block (`E`).",
    optimizedSolution: "// Output: A C D E",
    relatedConcepts: ["try-catch-finally", "Control Flow"],
    xpReward: 25,
  },
  {
    id: "q-m13-try-05",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Redundant Parent-Child Multi-Catch Error",
    description:
      "`catch (NumberFormatException | IllegalArgumentException e)` fails to compile because `NumberFormatException` is a subclass of `IllegalArgumentException`! Fix the multi-catch to catch `ArithmeticException | NumberFormatException` and print `INPUT_OR_MATH_ERR` on failure.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String numStr = sc.next();
        int div = sc.nextInt();
        try {
            int n = Integer.parseInt(numStr);
            System.out.println(n / div);
        } catch (NumberFormatException | IllegalArgumentException e) {
            System.out.println("INPUT_OR_MATH_ERR");
        }
    }
}`,
    inputFormat: "String numStr and integer div",
    outputFormat: "Quotient or INPUT_OR_MATH_ERR",
    constraints: "div is valid integer",
    sampleInput: "bad 3",
    sampleOutput: "INPUT_OR_MATH_ERR",
    testCases: [
      { input: "bad 3", expectedOutput: "INPUT_OR_MATH_ERR", isHidden: false, description: "NumberFormatException" },
      { input: "10 0", expectedOutput: "INPUT_OR_MATH_ERR", isHidden: true, description: "ArithmeticException" },
      { input: "24 6", expectedOutput: "4", isHidden: true, description: "Valid division" },
    ],
    hints: {
      hint1: "Exceptions in a multi-catch `|` list cannot have a subclass/superclass relationship.",
      hint2: "Replace `IllegalArgumentException` with `ArithmeticException` so both parse and `/ 0` errors are caught.",
      hint3: "`catch (ArithmeticException | NumberFormatException e)`.",
    },
    detailedExplanation:
      "Multi-catch alternatives must be disjoint (neither may be a subclass of the other). Replacing `IllegalArgumentException` with `ArithmeticException` catches both parse errors and division by zero.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String numStr = sc.next();
        int div = sc.nextInt();
        try {
            int n = Integer.parseInt(numStr);
            System.out.println(n / div);
        } catch (ArithmeticException | NumberFormatException e) {
            System.out.println("INPUT_OR_MATH_ERR");
        }
    }
}`,
    relatedConcepts: ["Multi-Catch", "Disjoint Types"],
    xpReward: 25,
  },
  {
    id: "q-m13-try-06",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Multi-Catch Lookup with Cleanup Marker",
    description:
      "Given `int[] prices = {100, 250, 400};`, read two strings `idxStr` and `qtyStr`. Inside `try`, parse both with `Integer.parseInt`, compute `prices[idx] * qty`, and print `TOTAL=<val>`. Use a single multi-catch `catch (NumberFormatException | ArrayIndexOutOfBoundsException e)` to print `ERROR`, and a `finally` block to always print `END` on a new line.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] prices = {100, 250, 400};
        String idxStr = sc.next(), qtyStr = sc.next();
        // Use try, multi-catch (NumberFormatException | ArrayIndexOutOfBoundsException), and finally
    }
}`,
    inputFormat: "Two string tokens: idxStr qtyStr",
    outputFormat: "TOTAL=<val> or ERROR, followed by END on next line",
    constraints: "Non-empty tokens",
    sampleInput: "1 3",
    sampleOutput: `TOTAL=750
END`,
    testCases: [
      { input: "1 3", expectedOutput: "TOTAL=750\nEND", isHidden: false, description: "Valid item 1 * 3" },
      { input: "9 2", expectedOutput: "ERROR\nEND", isHidden: true, description: "Index out of bounds" },
      { input: "0 two", expectedOutput: "ERROR\nEND", isHidden: true, description: "Bad quantity" },
    ],
    hints: {
      hint1: "Parse `idx` and `qty` inside `try` and print `\"TOTAL=\" + (prices[idx] * qty)`.",
      hint2: "In `catch (NumberFormatException | ArrayIndexOutOfBoundsException e)`, print `\"ERROR\"`.",
      hint3: "In `finally`, print `\"END\"`.",
    },
    detailedExplanation:
      "Combining multi-catch with `finally` keeps error handling concise while guaranteeing cleanup/logging (`END`) regardless of outcome.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] prices = {100, 250, 400};
        String idxStr = sc.next(), qtyStr = sc.next();
        try {
            int idx = Integer.parseInt(idxStr);
            int qty = Integer.parseInt(qtyStr);
            System.out.println("TOTAL=" + (prices[idx] * qty));
        } catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
            System.out.println("ERROR");
        } finally {
            System.out.println("END");
        }
    }
}`,
    relatedConcepts: ["Multi-Catch", "finally"],
    xpReward: 30,
  },
  {
    id: "q-m13-try-07",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Return Inside Finally Swallowing Result and Exception",
    description:
      "`compute(int x)` has a `return 999;` inside its `finally` block, which silently overrides BOTH the `try` return value (`100 / x`) AND any `ArithmeticException` caught in `catch`! Remove the `return` from `finally` (keep only cleanup `System.out.print(\"CLEAN \")`) so `x=5` prints `CLEAN 20` and `x=0` prints `CLEAN -1`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int compute(int x) {
        try {
            return 100 / x;
        } catch (ArithmeticException e) {
            return -1;
        } finally {
            System.out.print("CLEAN ");
            return 999;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(compute(sc.nextInt()));
    }
}`,
    inputFormat: "Integer x",
    outputFormat: "CLEAN <result>",
    constraints: "-1000 <= x <= 1000",
    sampleInput: "5",
    sampleOutput: "CLEAN 20",
    testCases: [
      { input: "5", expectedOutput: "CLEAN 20", isHidden: false, description: "Normal division" },
      { input: "0", expectedOutput: "CLEAN -1", isHidden: true, description: "Zero caught" },
      { input: "-4", expectedOutput: "CLEAN -25", isHidden: true, description: "Negative divisor" },
    ],
    hints: {
      hint1: "Returning from `finally` abruptly discards any pending return value or exception from `try`/`catch`.",
      hint2: "Never put `return` inside a `finally` block.",
      hint3: "Delete `return 999;` from `finally`.",
    },
    detailedExplanation:
      "A `return` statement inside `finally` hijacks the method's normal and exceptional completion, silently discarding exceptions and `try`/`catch` return values.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int compute(int x) {
        try {
            return 100 / x;
        } catch (ArithmeticException e) {
            return -1;
        } finally {
            System.out.print("CLEAN ");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(compute(sc.nextInt()));
    }
}`,
    relatedConcepts: ["finally Return Trap", "try-catch-finally"],
    xpReward: 35,
  },
  {
    id: "q-m13-try-08",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Cascading Fallback Parser with Nested try-catch",
    description:
      "Read a string token `s`. Try parsing as `Integer` (`INT:<val>`); if that throws `NumberFormatException`, fall back to `Double.parseDouble` (checking `Double.isFinite`, printing `DOUBLE:<%.2f>`); if that fails or isn't finite, print `TEXT:<s>`. Always print `DONE` in an outer `finally` block.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        // Nested fallback: int -> finite double -> text, always print DONE in finally
    }
}`,
    inputFormat: "Single string token",
    outputFormat: "Type-tagged line then DONE",
    constraints: "Token has no spaces",
    sampleInput: "3.14159",
    sampleOutput: `DOUBLE:3.14
DONE`,
    testCases: [
      { input: "3.14159", expectedOutput: "DOUBLE:3.14\nDONE", isHidden: false, description: "Double fallback" },
      { input: "42", expectedOutput: "INT:42\nDONE", isHidden: true, description: "Exact int" },
      { input: "NaN", expectedOutput: "TEXT:NaN\nDONE", isHidden: true, description: "Non-finite falls back to TEXT" },
      { input: "hello", expectedOutput: "TEXT:hello\nDONE", isHidden: true, description: "Plain text" },
    ],
    hints: {
      hint1: "Outer `try { ... } finally { System.out.println(\"DONE\"); }` guarantees `DONE` prints last.",
      hint2: "Inside, try `Integer.parseInt(s)`; on `NumberFormatException`, try `Double.parseDouble(s)`.",
      hint3: "If `!Double.isFinite(d)` or `NumberFormatException` occurs again, print `\"TEXT:\" + s`.",
    },
    detailedExplanation:
      "Nested fallback `try-catch` blocks gracefully degrade from strict integer parsing to floating-point parsing to plain text while `finally` guarantees post-processing.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        try {
            try {
                int i = Integer.parseInt(s);
                System.out.println("INT:" + i);
            } catch (NumberFormatException e1) {
                try {
                    double d = Double.parseDouble(s);
                    if (Double.isFinite(d)) {
                        System.out.printf("DOUBLE:%.2f%n", d);
                    } else {
                        System.out.println("TEXT:" + s);
                    }
                } catch (NumberFormatException e2) {
                    System.out.println("TEXT:" + s);
                }
            }
        } finally {
            System.out.println("DONE");
        }
    }
}`,
    relatedConcepts: ["Nested try-catch", "Fallback Parsing", "finally"],
    xpReward: 40,
  },
  {
    id: "q-m13-try-09",
    moduleId: "mod-13",
    topicId: "mod13-try-catch",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Exception Raised Inside Catch With Finally",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    static void run() {
        try {
            System.out.print("1 ");
            throw new IllegalArgumentException();
        } catch (IllegalArgumentException e) {
            System.out.print("2 ");
            throw new IllegalStateException();
        } finally {
            System.out.print("3 ");
        }
    }

    public static void main(String[] args) {
        try {
            run();
        } catch (Exception e) {
            System.out.print(e.getClass().getSimpleName());
        }
    }
}`,
    expectedTextAnswer: "1 2 3 IllegalStateException",
    inputFormat: "None",
    outputFormat: "Space-separated trace",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`try` prints `1 ` and throws `IllegalArgumentException`.",
      hint2: "`catch` prints `2 ` and throws `IllegalStateException`, which waits while `finally` prints `3 `.",
      hint3: "`main` catches `IllegalStateException` and prints its simple class name.",
    },
    detailedExplanation:
      "`finally` executes even when a `catch` block throws a new exception; after `finally` finishes (`3 `), `IllegalStateException` propagates to `main`'s catch block.",
    optimizedSolution: "// Output: 1 2 3 IllegalStateException",
    relatedConcepts: ["Exception Propagation", "finally", "Re-throwing"],
    xpReward: 40,
  },

  // --- Topic: mod13-throw-throws (need 3E, 3M, 3H) ---
  {
    id: "q-m13-thr-01",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "throw vs throws Keywords",
    description: "Which statement correctly distinguishes `throw` from `throws`?",
    options: [
      "`throw` explicitly throws a single exception instance inside a block; `throws` declares exception types in a method signature",
      "`throws` throws an exception immediately; `throw` goes in the method header",
      "`throw` is for checked exceptions only; `throws` is for unchecked exceptions only",
      "They are interchangeable aliases",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think of `throw new IllegalArgumentException();` vs `void read() throws IOException`.",
      hint2: "`throw` is an executable statement; `throws` is a method declaration clause.",
      hint3: "Option 1.",
    },
    detailedExplanation:
      "`throw` actively dispatches an exception object from a method/block, whereas `throws` informs callers in the method header which exceptions might propagate out.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["throw", "throws"],
    xpReward: 15,
  },
  {
    id: "q-m13-thr-02",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Guard Clause with IllegalArgumentException",
    description:
      "Complete `squareRoot(int n)` so if `n < 0`, it throws `new IllegalArgumentException(\"Negative input\")`; otherwise it prints `(int) Math.sqrt(n)`. Catch it in `main` and print `e.getMessage()`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int squareRoot(int n) {
        // Throw IllegalArgumentException("Negative input") if n < 0
        return (int) Math.sqrt(n);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            System.out.println(squareRoot(sc.nextInt()));
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "Integer floor sqrt or Negative input",
    constraints: "-10000 <= n <= 10000",
    sampleInput: "-9",
    sampleOutput: "Negative input",
    testCases: [
      { input: "-9", expectedOutput: "Negative input", isHidden: false, description: "Negative input" },
      { input: "25", expectedOutput: "5", isHidden: true, description: "Perfect square" },
      { input: "0", expectedOutput: "0", isHidden: true, description: "Zero input" },
    ],
    hints: {
      hint1: "Add `if (n < 0) throw new IllegalArgumentException(\"Negative input\");` at the top of `squareRoot`.",
      hint2: "`IllegalArgumentException` is unchecked, so `throws` is optional.",
      hint3: "`main` already catches it and prints `e.getMessage()`.",
    },
    detailedExplanation:
      "Throwing `IllegalArgumentException` in guard clauses validates preconditions immediately ('fail fast').",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int squareRoot(int n) {
        if (n < 0) {
            throw new IllegalArgumentException("Negative input");
        }
        return (int) Math.sqrt(n);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            System.out.println(squareRoot(sc.nextInt()));
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    relatedConcepts: ["throw", "IllegalArgumentException", "Fail-Fast"],
    xpReward: 20,
  },
  {
    id: "q-m13-thr-03",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Declaring Multiple Exceptions in throws",
    description:
      "Can a single method header declare multiple exception types in its `throws` clause (e.g., `void read() throws IOException, ParseException`)?",
    expectedTextAnswer: "Yes",
    inputFormat: "Yes or No",
    outputFormat: "Yes or No",
    constraints: "Single word",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Separate multiple exception class names with commas after `throws`.",
      hint2: "Callers must then handle or redeclare all checked ones listed.",
      hint3: "`Yes`.",
    },
    detailedExplanation:
      "Yes. A method may list any number of comma-separated exception classes after `throws`.",
    optimizedSolution: "// Answer: Yes",
    relatedConcepts: ["throws", "Method Signature"],
    xpReward: 15,
  },
  {
    id: "q-m13-thr-04",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Three-Level Checked Exception Propagation",
    description:
      "Write `level3(int x) throws java.io.IOException` (throws `new IOException(\"IO_FAIL\")` if `x == 0`, else returns `x * 2`), `level2(int x) throws java.io.IOException` (calls `level3(x)` without catching), and `level1(int x)` (catches `IOException` and returns `\"CAUGHT:\" + e.getMessage()` or `\"OK:\" + res`). Read `x` and print `level1(x)`.",
    starterCode: `import java.io.IOException;
import java.util.Scanner;

public class Main {
    // Define level3, level2, and level1

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(level1(sc.nextInt()));
    }
}`,
    inputFormat: "Integer x",
    outputFormat: "OK:<2*x> or CAUGHT:IO_FAIL",
    constraints: "-1000 <= x <= 1000",
    sampleInput: "0",
    sampleOutput: "CAUGHT:IO_FAIL",
    testCases: [
      { input: "0", expectedOutput: "CAUGHT:IO_FAIL", isHidden: false, description: "Propagates from level3 to level1" },
      { input: "7", expectedOutput: "OK:14", isHidden: true, description: "Normal return" },
      { input: "-3", expectedOutput: "OK:-6", isHidden: true, description: "Negative normal return" },
    ],
    hints: {
      hint1: "`level3` throws checked `IOException`, so it must declare `throws IOException`.",
      hint2: "`level2` delegates without catching, so it must also declare `throws IOException`.",
      hint3: "`level1` catches `IOException` and does not declare `throws`.",
    },
    detailedExplanation:
      "A checked exception propagates up the call stack through every intermediate method declaring `throws` until a caller catches and handles it.",
    optimizedSolution: `import java.io.IOException;
import java.util.Scanner;

public class Main {
    static int level3(int x) throws IOException {
        if (x == 0) throw new IOException("IO_FAIL");
        return x * 2;
    }

    static int level2(int x) throws IOException {
        return level3(x);
    }

    static String level1(int x) {
        try {
            return "OK:" + level2(x);
        } catch (IOException e) {
            return "CAUGHT:" + e.getMessage();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(level1(sc.nextInt()));
    }
}`,
    relatedConcepts: ["Exception Propagation", "throws", "Call Stack"],
    xpReward: 30,
  },
  {
    id: "q-m13-thr-05",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Missing throws Declaration for Checked Exception",
    description:
      "`verifyToken` throws a checked `Exception(\"BAD_TOKEN\")` without declaring `throws Exception`, failing compilation. Fix `verifyToken`'s signature so `main` catches it and prints `BAD_TOKEN` (or `VALID` if token is `\"OPEN\"`).",
    starterCode: `import java.util.Scanner;

public class Main {
    static void verifyToken(String token) {
        if (!token.equals("OPEN")) {
            throw new Exception("BAD_TOKEN");
        }
        System.out.println("VALID");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            verifyToken(sc.next());
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    inputFormat: "Single token string",
    outputFormat: "VALID or BAD_TOKEN",
    constraints: "Token has no spaces",
    sampleInput: "LOCKED",
    sampleOutput: "BAD_TOKEN",
    testCases: [
      { input: "LOCKED", expectedOutput: "BAD_TOKEN", isHidden: false, description: "Invalid token" },
      { input: "OPEN", expectedOutput: "VALID", isHidden: true, description: "Valid token" },
      { input: "open", expectedOutput: "BAD_TOKEN", isHidden: true, description: "Case mismatch" },
    ],
    hints: {
      hint1: "`java.lang.Exception` is a checked exception.",
      hint2: "Throwing a checked exception requires the method to either catch it or declare `throws Exception`.",
      hint3: "Change `static void verifyToken(String token)` to `static void verifyToken(String token) throws Exception`.",
    },
    detailedExplanation:
      "The Catch-or-Specify requirement mandates that any method throwing a checked exception without catching it must declare it in its `throws` clause.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static void verifyToken(String token) throws Exception {
        if (!token.equals("OPEN")) {
            throw new Exception("BAD_TOKEN");
        }
        System.out.println("VALID");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            verifyToken(sc.next());
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    relatedConcepts: ["Catch or Specify", "throws", "Checked Exception"],
    xpReward: 25,
  },
  {
    id: "q-m13-thr-06",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Swallowed Exception in Service Helper",
    description:
      "`processAge(int age)` catches `IllegalArgumentException` and silently ignores it, causing `main` to print `SAVED` even for invalid ages (`< 0` or `> 150`)! Fix `processAge` so it re-throws the exception after logging `LOG:INVALID` (printing `LOG:INVALID` then `ABORTED:<msg>`).",
    starterCode: `import java.util.Scanner;

public class Main {
    static void processAge(int age) {
        try {
            if (age < 0 || age > 150) {
                throw new IllegalArgumentException("AGE_RANGE");
            }
            System.out.println("SAVED");
        } catch (IllegalArgumentException e) {
            System.out.println("LOG:INVALID");
            // Bug: exception is swallowed here instead of re-thrown!
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            processAge(sc.nextInt());
        } catch (IllegalArgumentException e) {
            System.out.println("ABORTED:" + e.getMessage());
        }
    }
}`,
    inputFormat: "Integer age",
    outputFormat: "SAVED, or LOG:INVALID followed by ABORTED:AGE_RANGE",
    constraints: "-100 <= age <= 500",
    sampleInput: "-5",
    sampleOutput: `LOG:INVALID
ABORTED:AGE_RANGE`,
    testCases: [
      { input: "-5", expectedOutput: "LOG:INVALID\nABORTED:AGE_RANGE", isHidden: false, description: "Negative age" },
      { input: "25", expectedOutput: "SAVED", isHidden: true, description: "Valid age" },
      { input: "200", expectedOutput: "LOG:INVALID\nABORTED:AGE_RANGE", isHidden: true, description: "Age over 150" },
    ],
    hints: {
      hint1: "Log-and-rethrow preserves audit trails while letting callers handle the failure.",
      hint2: "Add `throw e;` after `System.out.println(\"LOG:INVALID\");`.",
      hint3: "Then `main`'s `catch` block will receive `e` and print `ABORTED:AGE_RANGE`.",
    },
    detailedExplanation:
      "Swallowing exceptions hides failures from callers. Adding `throw e;` logs the failure locally while preserving normal propagation.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static void processAge(int age) {
        try {
            if (age < 0 || age > 150) {
                throw new IllegalArgumentException("AGE_RANGE");
            }
            System.out.println("SAVED");
        } catch (IllegalArgumentException e) {
            System.out.println("LOG:INVALID");
            throw e;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            processAge(sc.nextInt());
        } catch (IllegalArgumentException e) {
            System.out.println("ABORTED:" + e.getMessage());
        }
    }
}`,
    relatedConcepts: ["Rethrowing", "Swallowed Exceptions", "Logging"],
    xpReward: 30,
  },
  {
    id: "q-m13-thr-07",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Exception Chaining and getCause()",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    static void load() {
        try {
            Integer.parseInt("xyz");
        } catch (NumberFormatException root) {
            throw new IllegalStateException("CONFIG_ERR", root);
        }
    }

    public static void main(String[] args) {
        try {
            load();
        } catch (IllegalStateException e) {
            System.out.println(e.getMessage() + "<-" + e.getCause().getClass().getSimpleName());
        }
    }
}`,
    expectedTextAnswer: "CONFIG_ERR<-NumberFormatException",
    inputFormat: "None",
    outputFormat: "Message<-CauseClassName",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`new IllegalStateException(\"CONFIG_ERR\", root)` attaches `root` as the cause.",
      hint2: "`e.getMessage()` is `CONFIG_ERR`.",
      hint3: "`e.getCause()` is the `NumberFormatException`.",
    },
    detailedExplanation:
      "Exception chaining passes the low-level cause (`NumberFormatException`) into a higher-level exception (`IllegalStateException`), allowing callers to inspect `getCause()` without losing root diagnostics.",
    optimizedSolution: "// Output: CONFIG_ERR<-NumberFormatException",
    relatedConcepts: ["Exception Chaining", "getCause()"],
    xpReward: 35,
  },
  {
    id: "q-m13-thr-08",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Account Transfer Validation with Distinct Exception Contracts",
    description:
      "Implement `withdraw(int balance, int amount)`: if `amount <= 0` throw `IllegalArgumentException(\"NON_POSITIVE\")`; if `amount > balance` throw `IllegalStateException(\"INSUFFICIENT\")`; otherwise return `balance - amount`. Read `balance` and `amount`, call `withdraw`, and print `BAL:<remaining>` or `ERR:<msg>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int withdraw(int balance, int amount) {
        // Validate amount <= 0 and amount > balance
        return balance - amount;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int bal = sc.nextInt(), amt = sc.nextInt();
        try {
            System.out.println("BAL:" + withdraw(bal, amt));
        } catch (IllegalArgumentException | IllegalStateException e) {
            System.out.println("ERR:" + e.getMessage());
        }
    }
}`,
    inputFormat: "Two integers: balance amount",
    outputFormat: "BAL:<remaining> or ERR:<msg>",
    constraints: "0 <= balance <= 100000",
    sampleInput: "500 650",
    sampleOutput: "ERR:INSUFFICIENT",
    testCases: [
      { input: "500 650", expectedOutput: "ERR:INSUFFICIENT", isHidden: false, description: "Overdraft" },
      { input: "500 0", expectedOutput: "ERR:NON_POSITIVE", isHidden: true, description: "Zero amount" },
      { input: "500 120", expectedOutput: "BAL:380", isHidden: true, description: "Valid withdrawal" },
    ],
    hints: {
      hint1: "Check `if (amount <= 0) throw new IllegalArgumentException(\"NON_POSITIVE\");` first.",
      hint2: "Next check `if (amount > balance) throw new IllegalStateException(\"INSUFFICIENT\");`.",
      hint3: "Otherwise return `balance - amount`.",
    },
    detailedExplanation:
      "Standard Java conventions distinguish bad method arguments (`IllegalArgumentException`) from invalid object/domain state (`IllegalStateException`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int withdraw(int balance, int amount) {
        if (amount <= 0) throw new IllegalArgumentException("NON_POSITIVE");
        if (amount > balance) throw new IllegalStateException("INSUFFICIENT");
        return balance - amount;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int bal = sc.nextInt(), amt = sc.nextInt();
        try {
            System.out.println("BAL:" + withdraw(bal, amt));
        } catch (IllegalArgumentException | IllegalStateException e) {
            System.out.println("ERR:" + e.getMessage());
        }
    }
}`,
    relatedConcepts: ["IllegalArgumentException", "IllegalStateException", "Domain Validation"],
    xpReward: 40,
  },
  {
    id: "q-m13-thr-09",
    moduleId: "mod-13",
    topicId: "mod13-throw-throws",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Port Number Parser Wrapping Cause Exception",
    description:
      "Write `static int parsePort(String s)` that parses `s` with `Integer.parseInt(s)`. If `NumberFormatException` occurs, throw `new IllegalArgumentException(\"BAD_PORT\", e)`. If parsed port is outside `[1, 65535]`, throw `new IllegalArgumentException(\"OUT_OF_RANGE\")`. Read `s` and print `PORT:<p>` or `<msg>|<causeSimpleNameOrNONE>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int parsePort(String s) {
        // Parse and wrap NumberFormatException, or validate 1..65535
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            System.out.println("PORT:" + parsePort(sc.next()));
        } catch (IllegalArgumentException e) {
            String cause = e.getCause() == null ? "NONE" : e.getCause().getClass().getSimpleName();
            System.out.println(e.getMessage() + "|" + cause);
        }
    }
}`,
    inputFormat: "Single port string",
    outputFormat: "PORT:<p> or <msg>|<cause>",
    constraints: "Token has no spaces",
    sampleInput: "abc",
    sampleOutput: "BAD_PORT|NumberFormatException",
    testCases: [
      { input: "abc", expectedOutput: "BAD_PORT|NumberFormatException", isHidden: false, description: "Wrapped parse error" },
      { input: "70000", expectedOutput: "OUT_OF_RANGE|NONE", isHidden: true, description: "Port > 65535" },
      { input: "8080", expectedOutput: "PORT:8080", isHidden: true, description: "Valid port" },
    ],
    hints: {
      hint1: "Wrap `Integer.parseInt(s)` in `try-catch (NumberFormatException e)` and throw `new IllegalArgumentException(\"BAD_PORT\", e)`.",
      hint2: "After parsing `port`, check `if (port < 1 || port > 65535) throw new IllegalArgumentException(\"OUT_OF_RANGE\");`.",
      hint3: "Return `port`.",
    },
    detailedExplanation:
      "Wrapping low-level exceptions with a consistent API exception (`IllegalArgumentException`) while attaching the original cause preserves both clean abstraction and debugging details.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int parsePort(String s) {
        int port;
        try {
            port = Integer.parseInt(s);
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("BAD_PORT", e);
        }
        if (port < 1 || port > 65535) {
            throw new IllegalArgumentException("OUT_OF_RANGE");
        }
        return port;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            System.out.println("PORT:" + parsePort(sc.next()));
        } catch (IllegalArgumentException e) {
            String cause = e.getCause() == null ? "NONE" : e.getCause().getClass().getSimpleName();
            System.out.println(e.getMessage() + "|" + cause);
        }
    }
}`,
    relatedConcepts: ["Exception Wrapping", "getCause()", "Validation"],
    xpReward: 40,
  },

  // --- Topic: mod13-custom-exceptions (need 3E, 4M, 2H) ---
  {
    id: "q-m13-cus-01",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Interface Required for Try-With-Resources",
    description:
      "Which interface must a class implement to be declared inside a `try (Resource r = ...)` header?",
    options: [
      "java.lang.AutoCloseable",
      "java.io.Serializable",
      "java.lang.Cloneable",
      "java.lang.Runnable",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "It has a single method: `void close() throws Exception;`.",
      hint2: "`java.io.Closeable` extends it as well.",
      hint3: "`java.lang.AutoCloseable`.",
    },
    detailedExplanation:
      "Any object implementing `java.lang.AutoCloseable` (or its sub-interface `java.io.Closeable`) can be managed by a try-with-resources statement.",
    optimizedSolution: "// Correct Answer: java.lang.AutoCloseable",
    relatedConcepts: ["AutoCloseable", "Try-With-Resources"],
    xpReward: 15,
  },
  {
    id: "q-m13-cus-02",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Custom Unchecked Stock Exception",
    description:
      "Define `class OutOfStockException extends RuntimeException` with a `String` message constructor. Complete `reserve(int available, int qty)` to throw it with message `\"NEED_\" + (qty - available)` when `qty > available`, else return `available - qty`.",
    starterCode: `import java.util.Scanner;

// Define OutOfStockException extends RuntimeException

public class Main {
    static int reserve(int available, int qty) {
        // Throw OutOfStockException if qty > available
        return available - qty;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int avail = sc.nextInt(), qty = sc.nextInt();
        try {
            System.out.println("LEFT:" + reserve(avail, qty));
        } catch (OutOfStockException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    inputFormat: "Two integers: available qty",
    outputFormat: "LEFT:<remaining> or NEED:<shortfall>",
    constraints: "0 <= available, qty <= 10000",
    sampleInput: "5 8",
    sampleOutput: "NEED:3",
    testCases: [
      { input: "5 8", expectedOutput: "NEED:3", isHidden: false, description: "Shortfall of 3" },
      { input: "10 4", expectedOutput: "LEFT:6", isHidden: true, description: "Sufficient stock" },
      { input: "7 7", expectedOutput: "LEFT:0", isHidden: true, description: "Exact stock" },
    ],
    hints: {
      hint1: "`class OutOfStockException extends RuntimeException { OutOfStockException(String msg) { super(msg); } }`.",
      hint2: "Wait—check the message format carefully: `\"NEED:\" + (qty - available)`!",
      hint3: "Throw `new OutOfStockException(\"NEED:\" + (qty - available))` when `qty > available`.",
    },
    detailedExplanation:
      "Extending `RuntimeException` creates a custom unchecked exception, passing the descriptive message up to `super(msg)`.",
    optimizedSolution: `import java.util.Scanner;

class OutOfStockException extends RuntimeException {
    OutOfStockException(String msg) { super(msg); }
}

public class Main {
    static int reserve(int available, int qty) {
        if (qty > available) {
            throw new OutOfStockException("NEED:" + (qty - available));
        }
        return available - qty;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int avail = sc.nextInt(), qty = sc.nextInt();
        try {
            System.out.println("LEFT:" + reserve(avail, qty));
        } catch (OutOfStockException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
    relatedConcepts: ["Custom Exception", "RuntimeException"],
    xpReward: 20,
  },
  {
    id: "q-m13-cus-03",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Closing Order in Try-With-Resources",
    description:
      "When two resources are declared as `try (R1 a = ...; R2 b = ...)`, which resource has its `close()` method called FIRST (`a` or `b`)?",
    expectedTextAnswer: "b",
    inputFormat: "Variable name (a or b)",
    outputFormat: "b",
    constraints: "Single letter",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Resources are closed in reverse order of declaration (LIFO), like a stack.",
      hint2: "`a` opens first, then `b` opens (possibly depending on `a`).",
      hint3: "`b` must close first before `a` closes.",
    },
    detailedExplanation:
      "Try-with-resources closes resources in reverse order of their initialization (`b` first, then `a`), safely tearing down dependent wrappers before underlying streams.",
    optimizedSolution: "// Answer: b",
    relatedConcepts: ["Try-With-Resources", "LIFO Closing"],
    xpReward: 15,
  },
  {
    id: "q-m13-cus-04",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Try-With-Resources Execution Order Trace",
    description: "What does this program print?",
    codeSnippet: `class Res implements AutoCloseable {
    private final String id;
    Res(String id) { this.id = id; System.out.print("O" + id + " "); }
    public void close() { System.out.print("C" + id + " "); }
}

public class Main {
    public static void main(String[] args) {
        try (Res r1 = new Res("1"); Res r2 = new Res("2")) {
            System.out.print("BODY ");
        } finally {
            System.out.print("FIN");
        }
    }
}`,
    expectedTextAnswer: "O1 O2 BODY C2 C1 FIN",
    inputFormat: "None",
    outputFormat: "Space-separated trace",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`r1` opens (`O1 `), then `r2` opens (`O2 `), then `BODY ` runs.",
      hint2: "Auto-closing happens right when `try` exits—in reverse order (`C2 ` then `C1 `)—BEFORE explicit `finally`!",
      hint3: "Finally `FIN` prints last.",
    },
    detailedExplanation:
      "Try-with-resources closes `r2` then `r1` immediately after the `try` body finishes, before running any explicit `catch` or `finally` blocks.",
    optimizedSolution: "// Output: O1 O2 BODY C2 C1 FIN",
    relatedConcepts: ["Try-With-Resources", "AutoCloseable", "finally"],
    xpReward: 30,
  },
  {
    id: "q-m13-cus-05",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Resource Class Not Implementing AutoCloseable",
    description:
      "`Conn` has a `close()` method, but forgot `implements AutoCloseable`, so `try (Conn c = new Conn())` fails to compile! Fix `Conn` so the try-with-resources block compiles and prints `USE:<cmd>` followed by `CLOSED`.",
    starterCode: `import java.util.Scanner;

class Conn {
    public void use(String cmd) { System.out.println("USE:" + cmd); }
    public void close() { System.out.println("CLOSED"); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try (Conn c = new Conn()) {
            c.use(sc.next());
        }
    }
}`,
    inputFormat: "Single command string",
    outputFormat: "USE:<cmd> then CLOSED",
    constraints: "Command has no spaces",
    sampleInput: "PING",
    sampleOutput: `USE:PING
CLOSED`,
    testCases: [
      { input: "PING", expectedOutput: "USE:PING\nCLOSED", isHidden: false, description: "PING command" },
      { input: "SYNC", expectedOutput: "USE:SYNC\nCLOSED", isHidden: true, description: "SYNC command" },
      { input: "QUIT", expectedOutput: "USE:QUIT\nCLOSED", isHidden: true, description: "QUIT command" },
    ],
    hints: {
      hint1: "Having a method named `close()` is not enough—Java uses nominal typing.",
      hint2: "The class must explicitly implement `AutoCloseable`.",
      hint3: "Change `class Conn` to `class Conn implements AutoCloseable`.",
    },
    detailedExplanation:
      "Try-with-resources strictly requires the resource type to implement `java.lang.AutoCloseable`; duck-typing a `close()` method is rejected by `javac`.",
    optimizedSolution: `import java.util.Scanner;

class Conn implements AutoCloseable {
    public void use(String cmd) { System.out.println("USE:" + cmd); }
    public void close() { System.out.println("CLOSED"); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try (Conn c = new Conn()) {
            c.use(sc.next());
        }
    }
}`,
    relatedConcepts: ["AutoCloseable", "Try-With-Resources"],
    xpReward: 25,
  },
  {
    id: "q-m13-cus-06",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Structured Custom ApiException with Error Code",
    description:
      "Create a checked `ApiException extends Exception` storing `private final int statusCode` alongside `super(message)` and a `public int getStatusCode()` getter. Write `handleRequest(int code) throws ApiException` that throws `new ApiException(code, \"FAIL\")` if `code >= 400`, else prints `OK:<code>`. Read `code` and print `ERR:<statusCode>:<msg>` on catch.",
    starterCode: `import java.util.Scanner;

// Define ApiException extends Exception with statusCode and getStatusCode()

public class Main {
    static void handleRequest(int code) throws ApiException {
        // Throw ApiException if code >= 400
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            handleRequest(sc.nextInt());
        } catch (ApiException e) {
            System.out.println("ERR:" + e.getStatusCode() + ":" + e.getMessage());
        }
    }
}`,
    inputFormat: "Integer HTTP status code",
    outputFormat: "OK:<code> or ERR:<code>:FAIL",
    constraints: "100 <= code <= 599",
    sampleInput: "404",
    sampleOutput: "ERR:404:FAIL",
    testCases: [
      { input: "404", expectedOutput: "ERR:404:FAIL", isHidden: false, description: "404 error" },
      { input: "200", expectedOutput: "OK:200", isHidden: true, description: "200 OK" },
      { input: "400", expectedOutput: "ERR:400:FAIL", isHidden: true, description: "Boundary 400" },
    ],
    hints: {
      hint1: "Constructor: `ApiException(int statusCode, String msg) { super(msg); this.statusCode = statusCode; }`.",
      hint2: "In `handleRequest`: `if (code >= 400) throw new ApiException(code, \"FAIL\");`.",
      hint3: "Otherwise `System.out.println(\"OK:\" + code);`.",
    },
    detailedExplanation:
      "Custom exceptions can carry structured metadata fields (like HTTP status codes or retry flags) in addition to a human-readable message.",
    optimizedSolution: `import java.util.Scanner;

class ApiException extends Exception {
    private final int statusCode;
    ApiException(int statusCode, String msg) {
        super(msg);
        this.statusCode = statusCode;
    }
    public int getStatusCode() { return statusCode; }
}

public class Main {
    static void handleRequest(int code) throws ApiException {
        if (code >= 400) throw new ApiException(code, "FAIL");
        System.out.println("OK:" + code);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            handleRequest(sc.nextInt());
        } catch (ApiException e) {
            System.out.println("ERR:" + e.getStatusCode() + ":" + e.getMessage());
        }
    }
}`,
    relatedConcepts: ["Custom Exception", "Structured Error Data"],
    xpReward: 30,
  },
  {
    id: "q-m13-cus-07",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Resource Leak When Body Throws Exception",
    description:
      "`Main` opens `LockResource`, calls `work(shouldFail)`, and calls `res.close()` at the end of `try`—so when `shouldFail` is `true`, `close()` is SKIPPED (resource leak)! Refactor to try-with-resources so `CLOSED` ALWAYS prints even when `IllegalStateException` is thrown.",
    starterCode: `import java.util.Scanner;

class LockResource implements AutoCloseable {
    public void work(boolean fail) {
        if (fail) throw new IllegalStateException("WORK_FAIL");
        System.out.println("WORK_OK");
    }
    public void close() {
        System.out.println("CLOSED");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean fail = sc.nextBoolean();
        try {
            LockResource res = new LockResource();
            res.work(fail);
            res.close();
        } catch (IllegalStateException e) {
            System.out.println("CAUGHT:" + e.getMessage());
        }
    }
}`,
    inputFormat: "Boolean (true or false)",
    outputFormat: "WORK_OK or CAUGHT:WORK_FAIL, plus CLOSED",
    constraints: "Input is true or false",
    sampleInput: "true",
    sampleOutput: `CLOSED
CAUGHT:WORK_FAIL`,
    testCases: [
      { input: "true", expectedOutput: "CLOSED\nCAUGHT:WORK_FAIL", isHidden: false, description: "Failing work still closes" },
      { input: "false", expectedOutput: "WORK_OK\nCLOSED", isHidden: true, description: "Successful work closes" },
      { input: "TRUE", expectedOutput: "CLOSED\nCAUGHT:WORK_FAIL", isHidden: true, description: "Uppercase boolean" },
    ],
    hints: {
      hint1: "Put `LockResource res = new LockResource()` inside `try (...)`.",
      hint2: "Remove the manual `res.close();`.",
      hint3: "Note that `res.close()` runs BEFORE `catch (IllegalStateException e)` executes!",
    },
    detailedExplanation:
      "Try-with-resources automatically invokes `close()` when exiting the `try` block—even abruptly via an exception—before `catch` or `finally` runs.",
    optimizedSolution: `import java.util.Scanner;

class LockResource implements AutoCloseable {
    public void work(boolean fail) {
        if (fail) throw new IllegalStateException("WORK_FAIL");
        System.out.println("WORK_OK");
    }
    public void close() {
        System.out.println("CLOSED");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean fail = sc.nextBoolean();
        try (LockResource res = new LockResource()) {
            res.work(fail);
        } catch (IllegalStateException e) {
            System.out.println("CAUGHT:" + e.getMessage());
        }
    }
}`,
    relatedConcepts: ["Try-With-Resources", "Resource Leak"],
    xpReward: 30,
  },
  {
    id: "q-m13-cus-08",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Inspecting Suppressed Exceptions from Try-With-Resources",
    description:
      "When BOTH the `try` body and `AutoCloseable.close()` throw exceptions, Java keeps the `try` exception as primary and attaches `close()` exceptions via `e.getSuppressed()`. Build `FaultyStream implements AutoCloseable` whose `read()` throws `new IOException(\"READ_ERR\")` (if `failRead` is true) and `close()` throws `new IOException(\"CLOSE_ERR\")` (if `failClose` is true). Read two booleans `failRead failClose` and print `PRIMARY:<msg> SUPPRESSED:<count>` (or `OK` if neither failed).",
    starterCode: `import java.io.IOException;
import java.util.Scanner;

// Define FaultyStream implements AutoCloseable

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean failRead = sc.nextBoolean();
        boolean failClose = sc.nextBoolean();
        // Run try-with-resources and inspect e.getMessage() + e.getSuppressed().length
    }
}`,
    inputFormat: "Two booleans: failRead failClose",
    outputFormat: "PRIMARY:<msg> SUPPRESSED:<count> or OK",
    constraints: "Valid booleans",
    sampleInput: "true true",
    sampleOutput: "PRIMARY:READ_ERR SUPPRESSED:1",
    testCases: [
      { input: "true true", expectedOutput: "PRIMARY:READ_ERR SUPPRESSED:1", isHidden: false, description: "Both throw -> 1 suppressed" },
      { input: "false true", expectedOutput: "PRIMARY:CLOSE_ERR SUPPRESSED:0", isHidden: true, description: "Only close throws" },
      { input: "false false", expectedOutput: "OK", isHidden: true, description: "Neither throws" },
    ],
    hints: {
      hint1: "In `FaultyStream`, store `failClose` and throw `new IOException(\"CLOSE_ERR\")` in `close()` when true.",
      hint2: "In `try (FaultyStream fs = new FaultyStream(failClose))`, call `fs.read(failRead);` and if it succeeds, track or print `OK` only if `close()` didn't throw (i.e. print `OK` after the `try-catch` if no exception caught).",
      hint3: "In `catch (IOException e)`, print `\"PRIMARY:\" + e.getMessage() + \" SUPPRESSED:\" + e.getSuppressed().length`.",
    },
    detailedExplanation:
      "Unlike manual `finally` blocks—where an exception in `close()` overwrites and hides the primary exception—try-with-resources preserves the primary exception and records close failures in `getSuppressed()`.",
    optimizedSolution: `import java.io.IOException;
import java.util.Scanner;

class FaultyStream implements AutoCloseable {
    private final boolean failClose;
    FaultyStream(boolean failClose) { this.failClose = failClose; }
    void read(boolean failRead) throws IOException {
        if (failRead) throw new IOException("READ_ERR");
    }
    public void close() throws IOException {
        if (failClose) throw new IOException("CLOSE_ERR");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean failRead = sc.nextBoolean();
        boolean failClose = sc.nextBoolean();
        try (FaultyStream fs = new FaultyStream(failClose)) {
            fs.read(failRead);
        } catch (IOException e) {
            System.out.println("PRIMARY:" + e.getMessage() + " SUPPRESSED:" + e.getSuppressed().length);
            return;
        }
        System.out.println("OK");
    }
}`,
    relatedConcepts: ["Suppressed Exceptions", "getSuppressed()", "Try-With-Resources"],
    xpReward: 45,
  },
  {
    id: "q-m13-cus-09",
    moduleId: "mod-13",
    topicId: "mod13-custom-exceptions",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Custom Checked TxException & AutoCloseable Session",
    description:
      "Define checked `TxException extends Exception` and `DbSession implements AutoCloseable`. `DbSession` tracks `committed` (boolean). Calling `commit(int amount)` throws `TxException(\"BAD_TX\")` if `amount <= 0`, else sets `committed = true`. Calling `close()` prints `COMMITTED` if `committed` is true, else `ROLLED_BACK`. Read `amount` and run inside try-with-resources.",
    starterCode: `import java.util.Scanner;

// Define TxException and DbSession

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int amount = sc.nextInt();
        try (DbSession tx = new DbSession()) {
            tx.commit(amount);
        } catch (TxException e) {
            System.out.println("TX_ERR:" + e.getMessage());
        }
    }
}`,
    inputFormat: "Integer amount",
    outputFormat: "COMMITTED, or ROLLED_BACK then TX_ERR:BAD_TX",
    constraints: "-10000 <= amount <= 10000",
    sampleInput: "-50",
    sampleOutput: `ROLLED_BACK
TX_ERR:BAD_TX`,
    testCases: [
      { input: "-50", expectedOutput: "ROLLED_BACK\nTX_ERR:BAD_TX", isHidden: false, description: "Failed tx rolls back on close" },
      { input: "250", expectedOutput: "COMMITTED", isHidden: true, description: "Valid tx commits on close" },
      { input: "0", expectedOutput: "ROLLED_BACK\nTX_ERR:BAD_TX", isHidden: true, description: "Zero fails" },
    ],
    hints: {
      hint1: "`class TxException extends Exception { TxException(String m) { super(m); } }`.",
      hint2: "In `DbSession`, `public void close()` does not need to throw any checked exception.",
      hint3: "Remember `close()` executes before `catch (TxException e)` prints `TX_ERR:BAD_TX`.",
    },
    detailedExplanation:
      "Implementing `AutoCloseable` for transactional sessions ensures automatic rollback whenever a custom `TxException` aborts the `try` block before `commit` succeeds.",
    optimizedSolution: `import java.util.Scanner;

class TxException extends Exception {
    TxException(String msg) { super(msg); }
}

class DbSession implements AutoCloseable {
    private boolean committed = false;
    public void commit(int amount) throws TxException {
        if (amount <= 0) throw new TxException("BAD_TX");
        committed = true;
    }
    public void close() {
        System.out.println(committed ? "COMMITTED" : "ROLLED_BACK");
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int amount = sc.nextInt();
        try (DbSession tx = new DbSession()) {
            tx.commit(amount);
        } catch (TxException e) {
            System.out.println("TX_ERR:" + e.getMessage());
        }
    }
}`,
    relatedConcepts: ["AutoCloseable", "Transaction Pattern", "Custom Exception"],
    xpReward: 45,
  },

  // =========================================================================
  // MODULE 14: MULTITHREADED PROGRAMMING
  // =========================================================================

  // --- Topic: mod14-thread-lifecycle (need 2E, 4M, 3H) ---
  {
    id: "q-m14-lif-01",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "State of a Completed Thread",
    description:
      "What `Thread.State` enum constant does `t.getState()` return after `t`'s `run()` method has finished executing (e.g., after `t.join()` returns)?",
    expectedTextAnswer: "TERMINATED",
    inputFormat: "Thread.State constant name",
    outputFormat: "TERMINATED",
    constraints: "Exact uppercase enum constant name",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The 6 states are `NEW`, `RUNNABLE`, `BLOCKED`, `WAITING`, `TIMED_WAITING`, and one final state.",
      hint2: "Once a thread exits `run()`, it can never be restarted.",
      hint3: "`TERMINATED`.",
    },
    detailedExplanation:
      "After a thread completes `run()` (normally or via an uncaught exception), its state transitions permanently to `Thread.State.TERMINATED`.",
    optimizedSolution: "// Answer: TERMINATED",
    relatedConcepts: ["Thread.State", "TERMINATED", "Lifecycle"],
    xpReward: 15,
  },
  {
    id: "q-m14-lif-02",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Observe NEW and TERMINATED States",
    description:
      "Complete `Main` to capture `t.getState()` before `t.start()`, start `t`, call `t.join()`, and capture `t.getState()` after `t.join()`. Print `<before>-><after>`.",
    starterCode: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            int sum = 1 + 1;
        });
        // Capture state before start(), start t, join t, capture state after join()
    }
}`,
    inputFormat: "None",
    outputFormat: "NEW->TERMINATED",
    constraints: "Must start and join t",
    sampleInput: "",
    sampleOutput: "NEW->TERMINATED",
    testCases: [
      { input: "", expectedOutput: "NEW->TERMINATED", isHidden: false, description: "Lifecycle endpoints" },
      { input: "ignored", expectedOutput: "NEW->TERMINATED", isHidden: true, description: "Deterministic endpoints" },
      { input: "check", expectedOutput: "NEW->TERMINATED", isHidden: true, description: "Repeat check" },
    ],
    hints: {
      hint1: "Store `Thread.State before = t.getState();` before calling `t.start();`.",
      hint2: "Call `t.start(); t.join();`.",
      hint3: "Print `before + \"->\" + t.getState()`.",
    },
    detailedExplanation:
      "Before `start()`, a `Thread` is `NEW`; after `join()` returns, the thread is guaranteed to be `TERMINATED`.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            int sum = 1 + 1;
        });
        Thread.State before = t.getState();
        t.start();
        t.join();
        Thread.State after = t.getState();
        System.out.println(before + "->" + after);
    }
}`,
    relatedConcepts: ["Thread.State", "NEW", "TERMINATED", "join()"],
    xpReward: 20,
  },
  {
    id: "q-m14-lif-03",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Calling start() Twice on the Same Thread",
    description:
      "What happens if you call `t.start()` a second time on a `Thread` object that has already been started (or has already terminated)?",
    options: [
      "It throws `IllegalThreadStateException`",
      "It restarts the thread from the beginning of `run()`",
      "It silently ignores the second call",
      "It blocks until the first run finishes, then runs again",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A Java `Thread` can transition out of `NEW` only once.",
      hint2: "Re-starting a non-`NEW` thread is illegal.",
      hint3: "It throws `IllegalThreadStateException`.",
    },
    detailedExplanation:
      "`Thread.start()` checks that the thread is still in state `NEW`; calling `start()` again on an active or `TERMINATED` thread throws `IllegalThreadStateException`.",
    optimizedSolution: "// Correct Answer: It throws IllegalThreadStateException",
    relatedConcepts: ["IllegalThreadStateException", "Thread Lifecycle"],
    xpReward: 25,
  },
  {
    id: "q-m14-lif-04",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Inspecting RUNNABLE State Inside run()",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        final String[] insideState = new String[1];
        Thread t = new Thread(() -> {
            insideState[0] = Thread.currentThread().getState().name();
        });
        System.out.print(t.getState() + " ");
        t.start();
        t.join();
        System.out.print(insideState[0] + " " + t.getState());
    }
}`,
    expectedTextAnswer: "NEW RUNNABLE TERMINATED",
    inputFormat: "None",
    outputFormat: "Three Thread.State names",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Before `start()`, `t.getState()` is `NEW`.",
      hint2: "While executing inside its own `run()`, `Thread.currentThread().getState()` is `RUNNABLE` (Java merges OS 'ready' and 'running' into `RUNNABLE`).",
      hint3: "After `t.join()`, `t.getState()` is `TERMINATED`.",
    },
    detailedExplanation:
      "Java has no separate `RUNNING` enum value—an actively executing thread reports `Thread.State.RUNNABLE`.",
    optimizedSolution: "// Output: NEW RUNNABLE TERMINATED",
    relatedConcepts: ["RUNNABLE", "Thread.State"],
    xpReward: 25,
  },
  {
    id: "q-m14-lif-05",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix IllegalThreadStateException When Repeating a Task",
    description:
      "`Main` tries to run the same `Thread t` `k` times by calling `t.start()` inside a loop, throwing `IllegalThreadStateException` on iteration 2! Fix the loop to reuse the `Runnable task` with a fresh `new Thread(task)` each time and join it, printing `RUN` `k` times.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        Runnable task = () -> System.out.println("RUN");
        Thread t = new Thread(task);
        for (int i = 0; i < k; i++) {
            t.start();
            t.join();
        }
    }
}`,
    inputFormat: "Integer k",
    outputFormat: "k lines each containing RUN",
    constraints: "1 <= k <= 10",
    sampleInput: "3",
    sampleOutput: `RUN
RUN
RUN`,
    testCases: [
      { input: "3", expectedOutput: "RUN\nRUN\nRUN", isHidden: false, description: "Three runs" },
      { input: "1", expectedOutput: "RUN", isHidden: true, description: "Single run" },
      { input: "4", expectedOutput: "RUN\nRUN\nRUN\nRUN", isHidden: true, description: "Four runs" },
    ],
    hints: {
      hint1: "A `Thread` object is single-use, whereas a `Runnable` task is reusable.",
      hint2: "Move `Thread t = new Thread(task);` inside the `for` loop.",
      hint3: "Start and join each newly constructed `Thread` inside the loop.",
    },
    detailedExplanation:
      "You cannot restart a `Thread` after it has started; instead, pass the reusable `Runnable` to a new `Thread(task)` instance for each execution.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        Runnable task = () -> System.out.println("RUN");
        for (int i = 0; i < k; i++) {
            Thread t = new Thread(task);
            t.start();
            t.join();
        }
    }
}`,
    relatedConcepts: ["IllegalThreadStateException", "Runnable Reuse"],
    xpReward: 30,
  },
  {
    id: "q-m14-lif-06",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Deterministic BLOCKED State Observer",
    description:
      "Demonstrate `Thread.State.BLOCKED` deterministically without race conditions: `main` acquires `lock` (`synchronized (lock)`), starts a worker thread that tries to enter `synchronized (lock)`, and waits until `worker.getState() == Thread.State.BLOCKED` (spinning with `Thread.onSpinWait()`). Print the observed state (`BLOCKED`), release `lock`, call `worker.join()`, and print `worker.getState()` (`TERMINATED`).",
    starterCode: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Object lock = new Object();
        Thread worker = new Thread(() -> {
            synchronized (lock) {
                // Acquired after main releases lock
            }
        });
        // Hold lock, start worker, wait until worker.getState() == Thread.State.BLOCKED, print it, then release and join
    }
}`,
    inputFormat: "None",
    outputFormat: "BLOCKED\\nTERMINATED",
    constraints: "Must observe BLOCKED deterministically",
    sampleInput: "",
    sampleOutput: `BLOCKED
TERMINATED`,
    testCases: [
      { input: "", expectedOutput: "BLOCKED\nTERMINATED", isHidden: false, description: "Blocked then terminated" },
      { input: "1", expectedOutput: "BLOCKED\nTERMINATED", isHidden: true, description: "Repeat determinism check" },
      { input: "2", expectedOutput: "BLOCKED\nTERMINATED", isHidden: true, description: "Second repeat check" },
    ],
    hints: {
      hint1: "Enter `synchronized (lock)` in `main` BEFORE calling `worker.start()`.",
      hint2: "Inside `synchronized (lock)`, loop `while (worker.getState() != Thread.State.BLOCKED) Thread.onSpinWait();`.",
      hint3: "Print `worker.getState()`, exit `synchronized (lock)`, call `worker.join()`, and print `worker.getState()`.",
    },
    detailedExplanation:
      "Because `main` holds `lock` before starting `worker`, `worker` cannot enter `synchronized (lock)` and deterministically enters `Thread.State.BLOCKED` until `main` exits the synchronized block.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Object lock = new Object();
        Thread worker = new Thread(() -> {
            synchronized (lock) {
                // Critical section
            }
        });
        synchronized (lock) {
            worker.start();
            while (worker.getState() != Thread.State.BLOCKED) {
                Thread.onSpinWait();
            }
            System.out.println(worker.getState());
        }
        worker.join();
        System.out.println(worker.getState());
    }
}`,
    relatedConcepts: ["BLOCKED", "Monitor Lock", "Thread.State"],
    xpReward: 35,
  },
  {
    id: "q-m14-lif-07",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Deterministic WAITING State Monitor Handshake",
    description:
      "Build a race-free lifecycle monitor showing `NEW -> WAITING -> TERMINATED`: create `worker` which synchronizes on `lock`, sets `enteredWait = true`, notifies `main`, and loops `while (!release) lock.wait()`. `main` prints `worker.getState()` (`NEW`), starts `worker`, waits until `enteredWait` AND `worker.getState() == Thread.State.WAITING`, prints `WAITING`, sets `release = true` + `lock.notifyAll()`, joins `worker`, and prints `TERMINATED`.",
    starterCode: `public class Main {
    static boolean enteredWait = false;
    static boolean release = false;

    public static void main(String[] args) throws InterruptedException {
        Object lock = new Object();
        // Create worker that waits on lock until release == true
        // Print NEW, WAITING, TERMINATED in order
    }
}`,
    inputFormat: "None",
    outputFormat: "NEW\\nWAITING\\nTERMINATED",
    constraints: "Must use lock.wait() / notifyAll() with zero sleep flakiness",
    sampleInput: "",
    sampleOutput: `NEW
WAITING
TERMINATED`,
    testCases: [
      { input: "", expectedOutput: "NEW\nWAITING\nTERMINATED", isHidden: false, description: "Full deterministic transition" },
      { input: "a", expectedOutput: "NEW\nWAITING\nTERMINATED", isHidden: true, description: "Repeat check 1" },
      { input: "b", expectedOutput: "NEW\nWAITING\nTERMINATED", isHidden: true, description: "Repeat check 2" },
    ],
    hints: {
      hint1: "Inside `worker`, `synchronized (lock)` sets `enteredWait = true; lock.notifyAll();` then `while (!release) lock.wait();`.",
      hint2: "In `main`: `synchronized (lock) { while (!enteredWait) lock.wait(); }` ensures `worker` reached `lock.wait()`.",
      hint3: "Then wait `while (worker.getState() != Thread.State.WAITING) Thread.onSpinWait();`, print `WAITING`, set `release = true; lock.notifyAll();`, and `worker.join()`.",
    },
    detailedExplanation:
      "Using a monitor handshake guarantees `worker` is parked inside `lock.wait()` (`WAITING`) without relying on brittle `Thread.sleep()` timings.",
    optimizedSolution: `public class Main {
    static boolean enteredWait = false;
    static boolean release = false;

    public static void main(String[] args) throws InterruptedException {
        Object lock = new Object();
        Thread worker = new Thread(() -> {
            synchronized (lock) {
                enteredWait = true;
                lock.notifyAll();
                while (!release) {
                    try {
                        lock.wait();
                    } catch (InterruptedException e) {
                        Thread.currentThread().interrupt();
                        return;
                    }
                }
            }
        });
        System.out.println(worker.getState());
        worker.start();
        synchronized (lock) {
            while (!enteredWait) {
                lock.wait();
            }
        }
        while (worker.getState() != Thread.State.WAITING) {
            Thread.onSpinWait();
        }
        System.out.println(worker.getState());
        synchronized (lock) {
            release = true;
            lock.notifyAll();
        }
        worker.join();
        System.out.println(worker.getState());
    }
}`,
    relatedConcepts: ["WAITING", "wait/notifyAll", "Thread Lifecycle"],
    xpReward: 45,
  },
  {
    id: "q-m14-lif-08",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Retry Loop Re-Starting Failed Thread Instance",
    description:
      "`runWithRetry(int failCount)` creates one `Thread` and tries to restart it on retries, crashing with `IllegalThreadStateException`! Fix it so it creates a fresh `Thread` for each attempt until it succeeds (`attempt > failCount`), printing `TRY <1..>` and finally `SUCCESS`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static boolean succeeded = false;

    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int failCount = sc.nextInt();
        int[] attempt = {0};
        Runnable job = () -> {
            attempt[0]++;
            System.out.println("TRY " + attempt[0]);
            if (attempt[0] > failCount) succeeded = true;
        };
        Thread t = new Thread(job);
        while (!succeeded) {
            t.start();
            t.join();
        }
        System.out.println("SUCCESS");
    }
}`,
    inputFormat: "Integer failCount (0..5)",
    outputFormat: "TRY 1..N followed by SUCCESS",
    constraints: "0 <= failCount <= 5",
    sampleInput: "2",
    sampleOutput: `TRY 1
TRY 2
TRY 3
SUCCESS`,
    testCases: [
      { input: "2", expectedOutput: "TRY 1\nTRY 2\nTRY 3\nSUCCESS", isHidden: false, description: "Two failures then success" },
      { input: "0", expectedOutput: "TRY 1\nSUCCESS", isHidden: true, description: "Immediate success" },
      { input: "3", expectedOutput: "TRY 1\nTRY 2\nTRY 3\nTRY 4\nSUCCESS", isHidden: true, description: "Three failures" },
    ],
    hints: {
      hint1: "Once `t` terminates on attempt 1, `t.start()` cannot be called again.",
      hint2: "Create `Thread t = new Thread(job);` inside the `while (!succeeded)` loop.",
      hint3: "`t.join()` establishes a happens-before edge so `Main` sees updated `attempt[0]` and `succeeded`.",
    },
    detailedExplanation:
      "Each retry must spawn a new `Thread` around the `Runnable`; `join()` ensures memory visibility of `succeeded` and `attempt[0]` before the next loop check.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static boolean succeeded = false;

    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int failCount = sc.nextInt();
        int[] attempt = {0};
        Runnable job = () -> {
            attempt[0]++;
            System.out.println("TRY " + attempt[0]);
            if (attempt[0] > failCount) succeeded = true;
        };
        while (!succeeded) {
            Thread t = new Thread(job);
            t.start();
            t.join();
        }
        System.out.println("SUCCESS");
    }
}`,
    relatedConcepts: ["Thread Lifecycle", "Retry Pattern", "join()"],
    xpReward: 35,
  },
  {
    id: "q-m14-lif-09",
    moduleId: "mod-14",
    topicId: "mod14-thread-lifecycle",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "BLOCKED vs WAITING Thread State Distinction",
    description:
      "What precisely distinguishes `Thread.State.BLOCKED` from `Thread.State.WAITING` in Java?",
    options: [
      "`BLOCKED` means waiting to acquire a monitor lock to enter/re-enter a `synchronized` block; `WAITING` means waiting indefinitely for another thread's signal (`wait()`, `join()`, `LockSupport.park()`)",
      "`WAITING` means waiting for CPU scheduling; `BLOCKED` means `Thread.sleep()` was called",
      "`BLOCKED` is caused by `Object.wait()`; `WAITING` is caused by `synchronized` contention",
      "They are identical aliases in modern JVMs",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think about monitor contention vs voluntary waiting.",
      hint2: "`Thread.sleep(ms)` enters `TIMED_WAITING`, not `BLOCKED` or `WAITING`.",
      hint3: "Option 1 states the exact JVM specification.",
    },
    detailedExplanation:
      "`BLOCKED` occurs when a thread is waiting to acquire a `synchronized` monitor lock, whereas `WAITING` occurs when a thread voluntarily suspends via `Object.wait()`, `Thread.join()`, or `LockSupport.park()`.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["BLOCKED", "WAITING", "Thread.State"],
    xpReward: 35,
  },

  // --- Topic: mod14-creating-threads (need 3E, 3M, 3H) ---
  {
    id: "q-m14-crt-01",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Functional Interface for Thread Task Lambdas",
    description:
      "When you write `new Thread(() -> System.out.println(\"Hi\"))`, which `java.lang` functional interface does the lambda implement?",
    expectedTextAnswer: "Runnable",
    inputFormat: "Interface name",
    outputFormat: "Runnable",
    constraints: "Simple interface name",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Its single abstract method is `void run()`.",
      hint2: "It lives in `java.lang`.",
      hint3: "`Runnable`.",
    },
    detailedExplanation:
      "`java.lang.Runnable` is a `@FunctionalInterface` with a single abstract method `void run()`, allowing lambdas to be passed directly to `new Thread(Runnable)`.",
    optimizedSolution: "// Answer: Runnable",
    relatedConcepts: ["Runnable", "Lambdas", "Thread"],
    xpReward: 15,
  },
  {
    id: "q-m14-crt-02",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Launch Worker Thread via Runnable",
    description:
      "Complete `Main` by creating a `Thread` using a `Runnable` lambda that prints `Hello <name>`, starting it, and calling `join()`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        // Create Thread with Runnable printing "Hello " + name, start, and join
    }
}`,
    inputFormat: "Single name string",
    outputFormat: "Hello <name>",
    constraints: "Name has no spaces",
    sampleInput: "Java",
    sampleOutput: "Hello Java",
    testCases: [
      { input: "Java", expectedOutput: "Hello Java", isHidden: false, description: "Sample name" },
      { input: "Thread", expectedOutput: "Hello Thread", isHidden: true, description: "Thread name" },
      { input: "World", expectedOutput: "Hello World", isHidden: true, description: "World name" },
    ],
    hints: {
      hint1: "`Thread t = new Thread(() -> System.out.println(\"Hello \" + name));`.",
      hint2: "Call `t.start();`.",
      hint3: "Call `t.join();` so `main` waits for output before exiting.",
    },
    detailedExplanation:
      "Passing a `Runnable` lambda to `new Thread(...)` decouples the task from thread management, and `join()` ensures `main` waits for completion.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        Thread t = new Thread(() -> System.out.println("Hello " + name));
        t.start();
        t.join();
    }
}`,
    relatedConcepts: ["Runnable", "start()", "join()"],
    xpReward: 20,
  },
  {
    id: "q-m14-crt-03",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Why Prefer Implementing Runnable Over Extending Thread",
    description:
      "What is the primary architectural advantage of `class MyTask implements Runnable` over `class MyTask extends Thread`?",
    options: [
      "Java supports single class inheritance only, so implementing `Runnable` leaves `MyTask` free to extend another class and cleanly separates task from execution",
      "`Runnable` threads always execute twice as fast as `Thread` subclasses",
      "`extends Thread` cannot use `synchronized` blocks",
      "`Runnable` automatically creates a thread pool",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A class can extend only one superclass, but implement many interfaces.",
      hint2: "`Runnable` can also be reused with `ExecutorService` thread pools.",
      hint3: "Option 1.",
    },
    detailedExplanation:
      "Implementing `Runnable` preserves your class's single inheritance slot, separates work from thread mechanics, and works seamlessly with thread pools and lambdas.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Runnable vs Thread", "Composition"],
    xpReward: 15,
  },
  {
    id: "q-m14-crt-04",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Thread Subclass vs Runnable Task Sequenced with join()",
    description:
      "Create `class NamedWorker extends Thread` overriding `run()` to print `EXT:<name>`, and a `Runnable` printing `RUN:<name>`. Read `name`, start and `join()` `NamedWorker` first, then start and `join()` the `Runnable` thread second so output order is guaranteed.",
    starterCode: `import java.util.Scanner;

// Define class NamedWorker extends Thread

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        // Start & join NamedWorker, then start & join Runnable thread
    }
}`,
    inputFormat: "Single string name",
    outputFormat: "EXT:<name> then RUN:<name>",
    constraints: "Name has no spaces",
    sampleInput: "Alpha",
    sampleOutput: `EXT:Alpha
RUN:Alpha`,
    testCases: [
      { input: "Alpha", expectedOutput: "EXT:Alpha\nRUN:Alpha", isHidden: false, description: "Alpha task" },
      { input: "Job1", expectedOutput: "EXT:Job1\nRUN:Job1", isHidden: true, description: "Job1 task" },
      { input: "Z", expectedOutput: "EXT:Z\nRUN:Z", isHidden: true, description: "Single char" },
    ],
    hints: {
      hint1: "`class NamedWorker extends Thread { private final String name; ... public void run() { System.out.println(\"EXT:\" + name); } }`.",
      hint2: "Call `t1.start(); t1.join();` before `t2.start(); t2.join();`.",
      hint3: "Sequential `join()` guarantees deterministic output order.",
    },
    detailedExplanation:
      "Both extending `Thread` and passing a `Runnable` override/implement `run()`, while calling `join()` after each `start()` enforces deterministic execution order.",
    optimizedSolution: `import java.util.Scanner;

class NamedWorker extends Thread {
    private final String taskName;
    NamedWorker(String taskName) { this.taskName = taskName; }
    @Override
    public void run() {
        System.out.println("EXT:" + taskName);
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        Thread t1 = new NamedWorker(name);
        Thread t2 = new Thread(() -> System.out.println("RUN:" + name));
        t1.start();
        t1.join();
        t2.start();
        t2.join();
    }
}`,
    relatedConcepts: ["extends Thread", "implements Runnable", "join()"],
    xpReward: 25,
  },
  {
    id: "q-m14-crt-05",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Direct run() Call Running on Main Thread",
    description:
      "`Main` creates `Thread t = new Thread(task, \"Worker-A\")` and calls `t.run()` instead of `t.start()`, causing `Thread.currentThread().getName()` to print `main` instead of `Worker-A`! Fix it so `Worker-A` runs in its own thread and `main` joins it.",
    starterCode: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            System.out.println("Running on: " + Thread.currentThread().getName());
        }, "Worker-A");
        t.run();
    }
}`,
    inputFormat: "None",
    outputFormat: "Running on: Worker-A",
    constraints: "Must run on Worker-A thread",
    sampleInput: "",
    sampleOutput: "Running on: Worker-A",
    testCases: [
      { input: "", expectedOutput: "Running on: Worker-A", isHidden: false, description: "Worker-A thread" },
      { input: "x", expectedOutput: "Running on: Worker-A", isHidden: true, description: "Repeat check" },
      { input: "y", expectedOutput: "Running on: Worker-A", isHidden: true, description: "Determinism check" },
    ],
    hints: {
      hint1: "`t.run()` just invokes a normal Java method on the `main` thread.",
      hint2: "Use `t.start()` to spawn the `Worker-A` thread.",
      hint3: "Add `t.join()` right after `t.start()`.",
    },
    detailedExplanation:
      "`t.start()` allocates a new thread and invokes `run()` on `" + "Worker-A" + "`, whereas calling `t.run()` directly runs on `main`.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            System.out.println("Running on: " + Thread.currentThread().getName());
        }, "Worker-A");
        t.start();
        t.join();
    }
}`,
    relatedConcepts: ["start vs run", "currentThread()", "Thread Naming"],
    xpReward: 25,
  },
  {
    id: "q-m14-crt-06",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Thread Name Captured Inside Runnable vs Main",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> System.out.print(Thread.currentThread().getName() + " "), "bg-1");
        t.start();
        t.join();
        System.out.print(Thread.currentThread().getName());
    }
}`,
    expectedTextAnswer: "bg-1 main",
    inputFormat: "None",
    outputFormat: "Two thread names",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`t.join()` guarantees `t` prints `bg-1 ` before `main` continues.",
      hint2: "Inside `main`, `Thread.currentThread().getName()` returns `main`.",
      hint3: "Output is `bg-1 main`.",
    },
    detailedExplanation:
      "The spawned thread prints its custom name `bg-1 `, `join()` completes, and then the main thread prints `main`.",
    optimizedSolution: "// Output: bg-1 main",
    relatedConcepts: ["currentThread()", "Thread Name", "join()"],
    xpReward: 25,
  },
  {
    id: "q-m14-crt-07",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Parallel Two-Shard Array Sum with Isolated Slots",
    description:
      "Read `n` followed by `n` integers into `int[] arr`. Split the array into two halves `[0, mid)` and `[mid, n)` where `mid = n / 2`. Compute each half's sum on a separate `Thread` storing results into disjoint `long[] partial = new long[2]` (so there is zero shared-write contention), start both threads concurrently, `join()` both, and print `partial[0] + partial[1]`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        long[] partial = new long[2];
        int mid = n / 2;
        // Spawn two threads summing [0, mid) into partial[0] and [mid, n) into partial[1]
        // Start both, join both, print total
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Total sum",
    constraints: "1 <= n <= 1000",
    sampleInput: "6 10 20 30 40 50 60",
    sampleOutput: "210",
    testCases: [
      { input: "6 10 20 30 40 50 60", expectedOutput: "210", isHidden: false, description: "Even count" },
      { input: "5 1 2 3 4 5", expectedOutput: "15", isHidden: true, description: "Odd count" },
      { input: "1 -42", expectedOutput: "-42", isHidden: true, description: "Single element (mid = 0)" },
    ],
    hints: {
      hint1: "Thread 1 loops `i = 0; i < mid` adding `arr[i]` to `long s = 0` and assigns `partial[0] = s;`.",
      hint2: "Thread 2 loops `i = mid; i < n` adding `arr[i]` to `long s = 0` and assigns `partial[1] = s;`.",
      hint3: "Call `t1.start(); t2.start(); t1.join(); t2.join();` and print `partial[0] + partial[1]`.",
    },
    detailedExplanation:
      "Writing each worker's sum to its own slot (`partial[0]` and `partial[1]`) eliminates race conditions without needing locks, and `join()` guarantees memory visibility to `main`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        long[] partial = new long[2];
        int mid = n / 2;
        Thread t1 = new Thread(() -> {
            long s = 0;
            for (int i = 0; i < mid; i++) s += arr[i];
            partial[0] = s;
        });
        Thread t2 = new Thread(() -> {
            long s = 0;
            for (int i = mid; i < n; i++) s += arr[i];
            partial[1] = s;
        });
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println(partial[0] + partial[1]);
    }
}`,
    relatedConcepts: ["Data Parallelism", "Disjoint Writes", "join()"],
    xpReward: 40,
  },
  {
    id: "q-m14-crt-08",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Shared Mutable State in Reused Runnable Task",
    description:
      "`Main` passes the SAME stateful `Task` instance to `k` threads, so concurrent calls mutate `Task.val` unsafely! Fix it so each thread receives its own `new Task(i)` (1..k), store each thread's output in `String[] out = new String[k]`, start and join all `k` threads, and print `out[0..k-1]` in order.",
    starterCode: `import java.util.Scanner;

class Task implements Runnable {
    int id;
    String[] out;
    Task(String[] out) { this.out = out; }
    public void run() {
        out[id - 1] = "T" + id;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        String[] out = new String[k];
        Task shared = new Task(out);
        Thread[] threads = new Thread[k];
        for (int i = 1; i <= k; i++) {
            shared.id = i;
            threads[i - 1] = new Thread(shared);
            threads[i - 1].start();
        }
        for (Thread t : threads) t.join();
        System.out.println(String.join(" ", out));
    }
}`,
    inputFormat: "Integer k (1..10)",
    outputFormat: "T1 T2 ... Tk",
    constraints: "1 <= k <= 10",
    sampleInput: "4",
    sampleOutput: "T1 T2 T3 T4",
    testCases: [
      { input: "4", expectedOutput: "T1 T2 T3 T4", isHidden: false, description: "Four isolated tasks" },
      { input: "1", expectedOutput: "T1", isHidden: true, description: "Single task" },
      { input: "6", expectedOutput: "T1 T2 T3 T4 T5 T6", isHidden: true, description: "Six tasks" },
    ],
    hints: {
      hint1: "Mutating `shared.id` while previously started threads are running causes them to read the wrong `id` or crash with `ArrayIndexOutOfBoundsException`.",
      hint2: "Give `Task` a `private final int id;` initialized in `Task(int id, String[] out)`.",
      hint3: "Instantiate `new Thread(new Task(i, out))` inside the loop.",
    },
    detailedExplanation:
      "Sharing a mutable `Runnable` across multiple threads causes data races. Giving each `Thread` its own immutable `Task(id, out)` instance makes concurrent execution safe and deterministic.",
    optimizedSolution: `import java.util.Scanner;

class Task implements Runnable {
    private final int id;
    private final String[] out;
    Task(int id, String[] out) { this.id = id; this.out = out; }
    public void run() {
        out[id - 1] = "T" + id;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int k = sc.nextInt();
        String[] out = new String[k];
        Thread[] threads = new Thread[k];
        for (int i = 1; i <= k; i++) {
            threads[i - 1] = new Thread(new Task(i, out));
            threads[i - 1].start();
        }
        for (Thread t : threads) t.join();
        System.out.println(String.join(" ", out));
    }
}`,
    relatedConcepts: ["Stateless Runnable", "Data Race", "Immutability"],
    xpReward: 40,
  },
  {
    id: "q-m14-crt-09",
    moduleId: "mod-14",
    topicId: "mod14-creating-threads",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Custom ThreadFactory Naming Workers",
    description:
      "Implement `class NamedFactory implements java.util.concurrent.ThreadFactory` that assigns sequential names `<prefix>-1`, `<prefix>-2`, ... to created threads. Read `prefix` and `n`, create `n` threads via `factory.newThread(() -> ...)`, run and `join()` each in order, and print `<threadName>:OK` for each.",
    starterCode: `import java.util.Scanner;
import java.util.concurrent.ThreadFactory;

// Implement NamedFactory implements ThreadFactory

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String prefix = sc.next();
        int n = sc.nextInt();
        // Create NamedFactory, spawn/start/join n threads sequentially for deterministic output
    }
}`,
    inputFormat: "String prefix and integer n",
    outputFormat: "n lines: <prefix>-<i>:OK",
    constraints: "1 <= n <= 10",
    sampleInput: "pool 3",
    sampleOutput: `pool-1:OK
pool-2:OK
pool-3:OK`,
    testCases: [
      { input: "pool 3", expectedOutput: "pool-1:OK\npool-2:OK\npool-3:OK", isHidden: false, description: "Three pool threads" },
      { input: "io 1", expectedOutput: "io-1:OK", isHidden: true, description: "Single io thread" },
      { input: "db 2", expectedOutput: "db-1:OK\ndb-2:OK", isHidden: true, description: "Two db threads" },
    ],
    hints: {
      hint1: "`NamedFactory` keeps `private final String prefix;` and `private int seq = 0;` (or `AtomicInteger`).",
      hint2: "`public Thread newThread(Runnable r) { return new Thread(r, prefix + \"-\" + (++seq)); }`.",
      hint3: "Start and `join()` each thread in the loop so lines print in exact `1..n` order.",
    },
    detailedExplanation:
      "`ThreadFactory` standardizes thread creation (custom names, daemon flags, uncaught exception handlers) in Java concurrency.",
    optimizedSolution: `import java.util.Scanner;
import java.util.concurrent.ThreadFactory;
import java.util.concurrent.atomic.AtomicInteger;

class NamedFactory implements ThreadFactory {
    private final String prefix;
    private final AtomicInteger seq = new AtomicInteger(1);
    NamedFactory(String prefix) { this.prefix = prefix; }
    public Thread newThread(Runnable r) {
        return new Thread(r, prefix + "-" + seq.getAndIncrement());
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String prefix = sc.next();
        int n = sc.nextInt();
        ThreadFactory factory = new NamedFactory(prefix);
        for (int i = 0; i < n; i++) {
            Thread t = factory.newThread(() ->
                System.out.println(Thread.currentThread().getName() + ":OK")
            );
            t.start();
            t.join();
        }
    }
}`,
    relatedConcepts: ["ThreadFactory", "Thread Naming"],
    xpReward: 40,
  },

  // --- Topic: mod14-thread-methods (need 3E, 3M, 3H) ---
  {
    id: "q-m14-mth-01",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Java Thread Priority Constants",
    description:
      "What are the integer values of `Thread.MIN_PRIORITY`, `Thread.NORM_PRIORITY`, and `Thread.MAX_PRIORITY`?",
    options: ["1, 5, and 10", "0, 5, and 10", "1, 4, and 8", "0, 1, and 2"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Thread priorities are 1-based, not 0-based.",
      hint2: "The default priority (`NORM_PRIORITY`) sits right in the middle at 5.",
      hint3: "`1, 5, and 10`.",
    },
    detailedExplanation:
      "Java defines thread priorities on a 1–10 scale: `MIN_PRIORITY = 1`, `NORM_PRIORITY = 5`, and `MAX_PRIORITY = 10`.",
    optimizedSolution: "// Correct Answer: 1, 5, and 10",
    relatedConcepts: ["Thread Priority", "MIN_PRIORITY", "MAX_PRIORITY"],
    xpReward: 15,
  },
  {
    id: "q-m14-mth-02",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Configure Daemon Flag and Priority Before start()",
    description:
      "Configure thread `t` as a daemon thread (`setDaemon(true)`), set its priority to `Thread.MAX_PRIORITY`, start it, and `join()` it so it prints `daemon=true prio=10`.",
    starterCode: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            Thread cur = Thread.currentThread();
            System.out.println("daemon=" + cur.isDaemon() + " prio=" + cur.getPriority());
        });
        // Configure daemon=true and MAX_PRIORITY, then start and join
    }
}`,
    inputFormat: "None",
    outputFormat: "daemon=true prio=10",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "daemon=true prio=10",
    testCases: [
      { input: "", expectedOutput: "daemon=true prio=10", isHidden: false, description: "Daemon and priority" },
      { input: "a", expectedOutput: "daemon=true prio=10", isHidden: true, description: "Repeat check" },
      { input: "b", expectedOutput: "daemon=true prio=10", isHidden: true, description: "Determinism check" },
    ],
    hints: {
      hint1: "Call `t.setDaemon(true);` BEFORE `t.start();`.",
      hint2: "Call `t.setPriority(Thread.MAX_PRIORITY);`.",
      hint3: "Then `t.start(); t.join();`.",
    },
    detailedExplanation:
      "`setDaemon(true)` must be called before `start()`; joining ensures `main` waits for the daemon thread's print statement.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            Thread cur = Thread.currentThread();
            System.out.println("daemon=" + cur.isDaemon() + " prio=" + cur.getPriority());
        });
        t.setDaemon(true);
        t.setPriority(Thread.MAX_PRIORITY);
        t.start();
        t.join();
    }
}`,
    relatedConcepts: ["setDaemon", "setPriority", "join()"],
    xpReward: 20,
  },
  {
    id: "q-m14-mth-03",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "JVM Exit Rule for Daemon Threads",
    description:
      "Does the JVM wait for running daemon threads to finish before exiting once all non-daemon (user) threads have terminated?",
    expectedTextAnswer: "No",
    inputFormat: "Yes or No",
    outputFormat: "Yes or No",
    constraints: "Single word",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think of background services like Garbage Collection.",
      hint2: "When `main` and all other user threads finish, the JVM exits immediately.",
      hint3: "`No`.",
    },
    detailedExplanation:
      "No. The JVM shuts down as soon as all non-daemon (user) threads finish; any remaining daemon threads are abandoned immediately.",
    optimizedSolution: "// Answer: No",
    relatedConcepts: ["Daemon Threads", "JVM Shutdown"],
    xpReward: 15,
  },
  {
    id: "q-m14-mth-04",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix setDaemon(true) Called After start()",
    description:
      "`Main` calls `t.setDaemon(true)` AFTER `t.start()`, which throws `IllegalThreadStateException`! Fix the call order so the thread runs cleanly and prints `BG:true`.",
    starterCode: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            System.out.println("BG:" + Thread.currentThread().isDaemon());
        });
        t.start();
        t.setDaemon(true);
        t.join();
    }
}`,
    inputFormat: "None",
    outputFormat: "BG:true",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "BG:true",
    testCases: [
      { input: "", expectedOutput: "BG:true", isHidden: false, description: "Daemon flag set before start" },
      { input: "1", expectedOutput: "BG:true", isHidden: true, description: "Repeat check" },
      { input: "2", expectedOutput: "BG:true", isHidden: true, description: "Determinism check" },
    ],
    hints: {
      hint1: "A thread's daemon status cannot be changed after it starts.",
      hint2: "Move `t.setDaemon(true);` above `t.start();`.",
      hint3: "Keep `t.join();` after `t.start();`.",
    },
    detailedExplanation:
      "Calling `setDaemon()` on an already-started thread throws `IllegalThreadStateException`; always configure daemon status before `start()`.",
    optimizedSolution: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            System.out.println("BG:" + Thread.currentThread().isDaemon());
        });
        t.setDaemon(true);
        t.start();
        t.join();
    }
}`,
    relatedConcepts: ["setDaemon", "IllegalThreadStateException"],
    xpReward: 25,
  },
  {
    id: "q-m14-mth-05",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Thread.interrupted() Clears the Interrupt Flag",
    description: "What does this program print?",
    codeSnippet: `public class Main {
    public static void main(String[] args) {
        Thread.currentThread().interrupt();
        boolean first = Thread.currentThread().isInterrupted();
        boolean cleared = Thread.interrupted();
        boolean after = Thread.currentThread().isInterrupted();
        System.out.println(first + " " + cleared + " " + after);
    }
}`,
    expectedTextAnswer: "true true false",
    inputFormat: "None",
    outputFormat: "Three booleans",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`isInterrupted()` inspects the interrupt flag WITHOUT clearing it (`true`).",
      hint2: "Static `Thread.interrupted()` returns the current flag (`true`) AND resets it to `false`!",
      hint3: "So `after` is `false` -> `true true false`.",
    },
    detailedExplanation:
      "`isInterrupted()` is a pure query (`true`), whereas static `Thread.interrupted()` reads AND clears the current thread's interrupted status (`true`, leaving it `false`).",
    optimizedSolution: "// Output: true true false",
    relatedConcepts: ["interrupt()", "isInterrupted()", "Thread.interrupted()"],
    xpReward: 30,
  },
  {
    id: "q-m14-mth-06",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Ordered Multi-Stage Pipeline Using Chained join()",
    description:
      "Read a job name `s`. Create three threads: `fetch` (prints `FETCH:<s>`), `parse` (waits for `fetch.join()`, then prints `PARSE:<s>`), and `save` (waits for `parse.join()`, then prints `SAVE:<s>`). Start all three threads (in any order, e.g. `save`, `parse`, `fetch`!) and wait for `save.join()` in `main`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        // Create fetch, parse (joins fetch), and save (joins parse), start all 3, and join save
    }
}`,
    inputFormat: "Single job name string",
    outputFormat: "FETCH:<s>\\nPARSE:<s>\\nSAVE:<s>",
    constraints: "Job name has no spaces",
    sampleInput: "order9",
    sampleOutput: `FETCH:order9
PARSE:order9
SAVE:order9`,
    testCases: [
      { input: "order9", expectedOutput: "FETCH:order9\nPARSE:order9\nSAVE:order9", isHidden: false, description: "Order 9 pipeline" },
      { input: "job1", expectedOutput: "FETCH:job1\nPARSE:job1\nSAVE:job1", isHidden: true, description: "Job 1 pipeline" },
      { input: "tx", expectedOutput: "FETCH:tx\nPARSE:tx\nSAVE:tx", isHidden: true, description: "Short name" },
    ],
    hints: {
      hint1: "Create `fetch` first so `parse`'s lambda can reference `fetch` (`effectively final`), and `save` can reference `parse`.",
      hint2: "Inside `parse`: `try { fetch.join(); } catch (InterruptedException e) { ... }` before printing.",
      hint3: "Even if you start `save.start(); parse.start(); fetch.start();`, `join()` enforces exact `FETCH -> PARSE -> SAVE` ordering!",
    },
    detailedExplanation:
      "Chaining `join()` calls across dependent threads guarantees strict topological execution order regardless of OS thread scheduling.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        Thread fetch = new Thread(() -> System.out.println("FETCH:" + s));
        Thread parse = new Thread(() -> {
            try {
                fetch.join();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            System.out.println("PARSE:" + s);
        });
        Thread save = new Thread(() -> {
            try {
                parse.join();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            System.out.println("SAVE:" + s);
        });
        save.start();
        parse.start();
        fetch.start();
        save.join();
    }
}`,
    relatedConcepts: ["join()", "Thread Coordination", "Pipeline"],
    xpReward: 30,
  },
  {
    id: "q-m14-mth-07",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Fix Swallowed InterruptedException Status Flag",
    description:
      "When `Thread.sleep(5000)` throws `InterruptedException`, the JVM CLEARS the thread's interrupt flag! `doSleep()` catches `InterruptedException` and forgets to restore it (`Thread.currentThread().interrupt()`), so the caller sees `isInterrupted() == false`. Fix `doSleep()` so `INTERRUPTED:true` is printed deterministically.",
    starterCode: `public class Main {
    static void doSleep() {
        try {
            Thread.sleep(5000);
        } catch (InterruptedException e) {
            // Bug: interrupt status was cleared when InterruptedException was thrown!
        }
    }

    public static void main(String[] args) throws InterruptedException {
        final boolean[] flagAfter = new boolean[1];
        Thread worker = new Thread(() -> {
            Thread.currentThread().interrupt();
            doSleep();
            flagAfter[0] = Thread.currentThread().isInterrupted();
        });
        worker.start();
        worker.join();
        System.out.println("INTERRUPTED:" + flagAfter[0]);
    }
}`,
    inputFormat: "None",
    outputFormat: "INTERRUPTED:true",
    constraints: "Must restore interrupt flag inside catch",
    sampleInput: "",
    sampleOutput: "INTERRUPTED:true",
    testCases: [
      { input: "", expectedOutput: "INTERRUPTED:true", isHidden: false, description: "Interrupt flag preserved" },
      { input: "a", expectedOutput: "INTERRUPTED:true", isHidden: true, description: "Repeat check" },
      { input: "b", expectedOutput: "INTERRUPTED:true", isHidden: true, description: "Fast deterministic wake" },
    ],
    hints: {
      hint1: "Throwing `InterruptedException` clears the interrupted flag to `false`.",
      hint2: "Because `doSleep()` does not rethrow `InterruptedException`, it must preserve cancellation intent.",
      hint3: "Add `Thread.currentThread().interrupt();` inside `catch (InterruptedException e)`.",
    },
    detailedExplanation:
      "Whenever a helper catches `InterruptedException` without rethrowing it, it must call `Thread.currentThread().interrupt()` to restore the interrupt status so higher-level code knows cancellation was requested.",
    optimizedSolution: `public class Main {
    static void doSleep() {
        try {
            Thread.sleep(5000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    public static void main(String[] args) throws InterruptedException {
        final boolean[] flagAfter = new boolean[1];
        Thread worker = new Thread(() -> {
            Thread.currentThread().interrupt();
            doSleep();
            flagAfter[0] = Thread.currentThread().isInterrupted();
        });
        worker.start();
        worker.join();
        System.out.println("INTERRUPTED:" + flagAfter[0]);
    }
}`,
    relatedConcepts: ["InterruptedException", "Interruption Policy"],
    xpReward: 35,
  },
  {
    id: "q-m14-mth-08",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Cooperative Thread Cancellation via Interrupt",
    description:
      "Implement deterministic cooperative cancellation: a worker thread loops `while (!Thread.currentThread().isInterrupted())`, processing steps `1, 2, ...` inside a monitor handshake with `main`. Specifically, read `limit` (`int`). After `worker` processes `limit` steps (one handshake per step, or `worker` checks `isInterrupted()` after `main` calls `worker.interrupt()` once `step == limit`), `worker` exits cleanly and prints `STOPPED_AT:<limit>`.",
    starterCode: `import java.util.Scanner;

public class Main {
    static int step = 0;
    static boolean stepReady = false;
    static boolean ack = false;

    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int limit = sc.nextInt();
        Object lock = new Object();
        // Worker runs while (!Thread.currentThread().isInterrupted()):
        // increments step, notifies main, waits for ack or InterruptedException, then breaks and prints STOPPED_AT:<step>
    }
}`,
    inputFormat: "Integer limit (1..10)",
    outputFormat: "STOPPED_AT:<limit>",
    constraints: "1 <= limit <= 10",
    sampleInput: "4",
    sampleOutput: "STOPPED_AT:4",
    testCases: [
      { input: "4", expectedOutput: "STOPPED_AT:4", isHidden: false, description: "Cancel at step 4" },
      { input: "1", expectedOutput: "STOPPED_AT:1", isHidden: true, description: "Cancel at step 1" },
      { input: "7", expectedOutput: "STOPPED_AT:7", isHidden: true, description: "Cancel at step 7" },
    ],
    hints: {
      hint1: "In `worker`: each iteration increments `step`, sets `stepReady = true; lock.notifyAll();`, then waits `while (!ack) lock.wait();` (catching `InterruptedException` to restore flag and `break`).",
      hint2: "In `main`: loop `limit` times waiting for `stepReady`, resetting `stepReady = false`. On the `limit`-th step, call `worker.interrupt();` instead of `ack = true` (or set `ack = true` before `limit`).",
      hint3: "Join `worker` before `main` exits.",
    },
    detailedExplanation:
      "Java thread cancellation is cooperative: `worker.interrupt()` sets the interrupt flag (and wakes `wait()`/`sleep()` with `InterruptedException`), allowing the worker to clean up and exit deterministically.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static int step = 0;
    static boolean stepReady = false;
    static boolean ack = false;

    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int limit = sc.nextInt();
        Object lock = new Object();
        Thread worker = new Thread(() -> {
            while (!Thread.currentThread().isInterrupted()) {
                synchronized (lock) {
                    step++;
                    stepReady = true;
                    ack = false;
                    lock.notifyAll();
                    while (!ack) {
                        try {
                            lock.wait();
                        } catch (InterruptedException e) {
                            Thread.currentThread().interrupt();
                            break;
                        }
                    }
                }
            }
            System.out.println("STOPPED_AT:" + step);
        });
        worker.start();
        synchronized (lock) {
            for (int i = 0; i < limit; i++) {
                while (!stepReady) lock.wait();
                stepReady = false;
                if (i < limit - 1) {
                    ack = true;
                    lock.notifyAll();
                } else {
                    worker.interrupt();
                }
            }
        }
        worker.join();
    }
}`,
    relatedConcepts: ["Cooperative Cancellation", "interrupt()", "wait/notifyAll"],
    xpReward: 45,
  },
  {
    id: "q-m14-mth-09",
    moduleId: "mod-14",
    topicId: "mod14-thread-methods",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Scheduling Guarantees of Thread.yield() and Priorities",
    description:
      "What guarantee does calling `Thread.yield()` provide in Java?",
    options: [
      "It is purely a hint to the thread scheduler that the current thread is willing to yield CPU; the scheduler is free to ignore it completely",
      "It forces the current thread to enter `TIMED_WAITING` for 1 millisecond",
      "It guarantees that a lower-priority thread will run next",
      "It releases all held `synchronized` monitor locks",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Thread scheduling behavior varies across OS kernels (Windows, Linux, macOS).",
      hint2: "`Thread.yield()` does NOT release monitor locks or block the thread.",
      hint3: "It is merely an advisory hint to the scheduler.",
    },
    detailedExplanation:
      "`Thread.yield()` is a platform-dependent scheduling hint with no correctness guarantees and never releases held monitor locks.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Thread.yield()", "Scheduler Hints"],
    xpReward: 35,
  },

  // --- Topic: mod14-synchronization (need 3E, 4M, 2H) ---
  {
    id: "q-m14-syn-01",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Monitor Lock Acquired by synchronized Instance Method",
    description:
      "When a thread calls `account.deposit(100)` where `deposit` is `public synchronized void deposit(int amt)`, which object's monitor lock does it acquire?",
    options: [
      "The specific `account` instance (`this`)",
      "The `Account.class` Class object",
      "All instances of `Account` globally",
      "Only the `amt` parameter",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Non-static `synchronized` methods lock on the receiver object.",
      hint2: "Two different `Account` instances have separate locks.",
      hint3: "It acquires the monitor of `this` (`account`).",
    },
    detailedExplanation:
      "A `synchronized` instance method is equivalent to wrapping its body in `synchronized (this) { ... }`, locking that specific object instance.",
    optimizedSolution: "// Correct Answer: The specific account instance (this)",
    relatedConcepts: ["Monitor Lock", "synchronized", "this"],
    xpReward: 15,
  },
  {
    id: "q-m14-syn-02",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Synchronized Block Protecting Shared Accumulator",
    description:
      "Complete `SafeAdder.add(int delta)` using a `synchronized (lock)` block so two threads each adding `delta` `n` times always produce `2 * n * delta`.",
    starterCode: `import java.util.Scanner;

class SafeAdder {
    private final Object lock = new Object();
    private int total = 0;

    void add(int delta) {
        // Protect total += delta using synchronized (lock)
    }

    int getTotal() {
        synchronized (lock) { return total; }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), delta = sc.nextInt();
        SafeAdder adder = new SafeAdder();
        Runnable task = () -> { for (int i = 0; i < n; i++) adder.add(delta); };
        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(adder.getTotal());
    }
}`,
    inputFormat: "Two integers: n delta",
    outputFormat: "2 * n * delta",
    constraints: "1 <= n <= 5000, -100 <= delta <= 100",
    sampleInput: "1000 3",
    sampleOutput: "6000",
    testCases: [
      { input: "1000 3", expectedOutput: "6000", isHidden: false, description: "2000 increments of 3" },
      { input: "2500 -2", expectedOutput: "-10000", isHidden: true, description: "Negative delta" },
      { input: "500 0", expectedOutput: "0", isHidden: true, description: "Zero delta" },
    ],
    hints: {
      hint1: "Wrap `total += delta;` inside `synchronized (lock) { ... }`.",
      hint2: "Both `add` and `getTotal` synchronize on the same `lock` object.",
      hint3: "Dedicated private `lock` prevents external code from locking on `this`.",
    },
    detailedExplanation:
      "Synchronizing both writes (`add`) and reads (`getTotal`) on the same private `lock` ensures mutual exclusion and memory visibility.",
    optimizedSolution: `import java.util.Scanner;

class SafeAdder {
    private final Object lock = new Object();
    private int total = 0;

    void add(int delta) {
        synchronized (lock) {
            total += delta;
        }
    }

    int getTotal() {
        synchronized (lock) { return total; }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), delta = sc.nextInt();
        SafeAdder adder = new SafeAdder();
        Runnable task = () -> { for (int i = 0; i < n; i++) adder.add(delta); };
        Thread t1 = new Thread(task);
        Thread t2 = new Thread(task);
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(adder.getTotal());
    }
}`,
    relatedConcepts: ["synchronized block", "Private Lock", "Mutual Exclusion"],
    xpReward: 20,
  },
  {
    id: "q-m14-syn-03",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Monitor Lock for static synchronized Methods",
    description:
      "For `class Vault { public static synchronized void audit() {} }`, what object's monitor lock does `audit()` acquire? (Answer in the form `ClassName.class`)",
    expectedTextAnswer: "Vault.class",
    inputFormat: "Class literal expression",
    outputFormat: "Vault.class",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`static` methods have no `this` instance.",
      hint2: "They lock on the `java.lang.Class` object representing the class.",
      hint3: "`Vault.class`.",
    },
    detailedExplanation:
      "`static synchronized` methods synchronize on the class's `Class` literal (`Vault.class`), which is separate from any instance (`this`) monitor.",
    optimizedSolution: "// Answer: Vault.class",
    relatedConcepts: ["static synchronized", "Class Monitor"],
    xpReward: 15,
  },
  {
    id: "q-m14-syn-04",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Reentrant Intrinsic Locks in Java",
    description: "What happens when `outer()` (which is `synchronized`) calls `inner()` (also `synchronized` on the same object)?",
    codeSnippet: `class ReentrantDemo {
    synchronized int outer(int n) {
        return inner(n) + 1;
    }
    synchronized int inner(int n) {
        return n * 2;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new ReentrantDemo().outer(10));
    }
}`,
    expectedTextAnswer: "21",
    inputFormat: "None",
    outputFormat: "Integer result",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java's `synchronized` monitor locks are reentrant per thread.",
      hint2: "Because the same thread already holds `this`'s monitor, calling `inner()` increments the lock hold count instead of deadlocking.",
      hint3: "`10 * 2 + 1 = 21`.",
    },
    detailedExplanation:
      "Intrinsic locks in Java are reentrant: a thread holding a monitor can re-enter any other `synchronized` method/block guarded by the same monitor without blocking itself.",
    optimizedSolution: "// Output: 21",
    relatedConcepts: ["Reentrancy", "Monitor Lock"],
    xpReward: 25,
  },
  {
    id: "q-m14-syn-05",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Thread-Safe Bank Account with Synchronized Deposit & Withdraw",
    description:
      "Implement `class Account` with `private int balance`, `synchronized void deposit(int amt)`, `synchronized boolean withdraw(int amt)` (deducts only if `balance >= amt`), and `synchronized int getBalance()`. Read `initial`, `depAmt`, `withAmt`, and `rounds`. Run two threads: `t1` deposits `depAmt` `rounds` times; `t2` withdraws `withAmt` `rounds` times. Wait: to keep the final balance deterministic regardless of interleaving when withdrawals never overdraft (`initial >= rounds * withAmt`), use `synchronized` and `join()`, and print `getBalance()`.",
    starterCode: `import java.util.Scanner;

// Define thread-safe class Account

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int initial = sc.nextInt();
        int depAmt = sc.nextInt();
        int withAmt = sc.nextInt();
        int rounds = sc.nextInt();
        Account acc = new Account(initial);
        Thread t1 = new Thread(() -> { for (int i = 0; i < rounds; i++) acc.deposit(depAmt); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < rounds; i++) acc.withdraw(withAmt); });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(acc.getBalance());
    }
}`,
    inputFormat: "Four integers: initial depAmt withAmt rounds",
    outputFormat: "Final balance",
    constraints: "initial >= rounds * withAmt, 1 <= rounds <= 2000",
    sampleInput: "5000 10 4 500",
    sampleOutput: "8000",
    testCases: [
      { input: "5000 10 4 500", expectedOutput: "8000", isHidden: false, description: "5000 + 5000 - 2000" },
      { input: "1000 5 5 200", expectedOutput: "1000", isHidden: true, description: "Balanced deposits & withdrawals" },
      { input: "3000 0 3 1000", expectedOutput: "0", isHidden: true, description: "Exact drain to zero" },
    ],
    hints: {
      hint1: "Mark `deposit`, `withdraw`, and `getBalance` all as `synchronized`.",
      hint2: "Because `initial >= rounds * withAmt`, `withdraw` always succeeds regardless of thread interleaving.",
      hint3: "Mutual exclusion guarantees zero lost updates, yielding `initial + rounds * (depAmt - withAmt)`.",
    },
    detailedExplanation:
      "Synchronizing all state-mutating and state-reading methods on `Account` protects `balance` against lost updates during concurrent deposits and withdrawals.",
    optimizedSolution: `import java.util.Scanner;

class Account {
    private int balance;
    Account(int balance) { this.balance = balance; }
    synchronized void deposit(int amt) { balance += amt; }
    synchronized boolean withdraw(int amt) {
        if (balance >= amt) {
            balance -= amt;
            return true;
        }
        return false;
    }
    synchronized int getBalance() { return balance; }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int initial = sc.nextInt();
        int depAmt = sc.nextInt();
        int withAmt = sc.nextInt();
        int rounds = sc.nextInt();
        Account acc = new Account(initial);
        Thread t1 = new Thread(() -> { for (int i = 0; i < rounds; i++) acc.deposit(depAmt); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < rounds; i++) acc.withdraw(withAmt); });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(acc.getBalance());
    }
}`,
    relatedConcepts: ["synchronized", "Lost Updates", "Thread Safety"],
    xpReward: 30,
  },
  {
    id: "q-m14-syn-06",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix Instance Lock Protecting a Static Shared Counter",
    description:
      "`CounterNode.hit()` is an instance `synchronized` method mutating a `static int hits`, so two threads using TWO DIFFERENT `CounterNode` instances acquire DIFFERENT locks and lose increments! Fix `hit()` to synchronize on the class (`static synchronized` or `synchronized (CounterNode.class)`) so `2 * n` is always printed.",
    starterCode: `import java.util.Scanner;

class CounterNode {
    static int hits = 0;
    synchronized void hit() {
        hits++;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        CounterNode a = new CounterNode();
        CounterNode b = new CounterNode();
        Thread t1 = new Thread(() -> { for (int i = 0; i < n; i++) a.hit(); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < n; i++) b.hit(); });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(CounterNode.hits);
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "2 * n",
    constraints: "1 <= n <= 50000",
    sampleInput: "10000",
    sampleOutput: "20000",
    testCases: [
      { input: "10000", expectedOutput: "20000", isHidden: false, description: "10000 per node" },
      { input: "25000", expectedOutput: "50000", isHidden: true, description: "25000 per node" },
      { input: "1", expectedOutput: "2", isHidden: true, description: "Single hit each" },
    ],
    hints: {
      hint1: "`a.hit()` locks `a`, while `b.hit()` locks `b`—two different monitors!",
      hint2: "`hits` is a `static` field shared across all instances.",
      hint3: "Change `hit()` to `static synchronized void hit()` or use `synchronized (CounterNode.class) { hits++; }` inside `hit()`.",
    },
    detailedExplanation:
      "Static data must be guarded by a static/class-level lock (`CounterNode.class` or `static synchronized`), never an instance lock (`this`).",
    optimizedSolution: `import java.util.Scanner;

class CounterNode {
    static int hits = 0;
    void hit() {
        synchronized (CounterNode.class) {
            hits++;
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        CounterNode a = new CounterNode();
        CounterNode b = new CounterNode();
        Thread t1 = new Thread(() -> { for (int i = 0; i < n; i++) a.hit(); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < n; i++) b.hit(); });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(CounterNode.hits);
    }
}`,
    relatedConcepts: ["Static Lock vs Instance Lock", "Race Condition"],
    xpReward: 30,
  },
  {
    id: "q-m14-syn-07",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix ReentrantLock Leak When Exception Occurs",
    description:
      "`SafeBox.update(int v)` acquires a `ReentrantLock`, throws `IllegalArgumentException` if `v < 0`, and only calls `lock.unlock()` at the end—leaving the lock PERMANENTLY locked when `v < 0` so the next thread hangs forever! Fix `update` using `try { ... } finally { lock.unlock(); }`.",
    starterCode: `import java.util.Scanner;
import java.util.concurrent.locks.ReentrantLock;

class SafeBox {
    private final ReentrantLock lock = new ReentrantLock();
    private int val = 0;

    void update(int v) {
        lock.lock();
        if (v < 0) throw new IllegalArgumentException("NEG");
        val += v;
        lock.unlock();
    }

    int getVal() {
        lock.lock();
        try { return val; } finally { lock.unlock(); }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        SafeBox box = new SafeBox();
        Thread t1 = new Thread(() -> {
            try { box.update(a); } catch (IllegalArgumentException ignored) {}
        });
        t1.start(); t1.join();
        Thread t2 = new Thread(() -> {
            try { box.update(b); } catch (IllegalArgumentException ignored) {}
        });
        t2.start(); t2.join();
        System.out.println(box.getVal());
    }
}`,
    inputFormat: "Two integers: a b",
    outputFormat: "Sum of non-negative values among a and b",
    constraints: "-1000 <= a, b <= 1000",
    sampleInput: "-5 20",
    sampleOutput: "20",
    testCases: [
      { input: "-5 20", expectedOutput: "20", isHidden: false, description: "First throws, second must not deadlock" },
      { input: "10 15", expectedOutput: "25", isHidden: true, description: "Both positive" },
      { input: "-1 -2", expectedOutput: "0", isHidden: true, description: "Both throw" },
    ],
    hints: {
      hint1: "Unlike `synchronized`, `ReentrantLock` is NOT automatically released on exception.",
      hint2: "Immediately after `lock.lock();`, open `try { ... } finally { lock.unlock(); }`.",
      hint3: "Move `lock.unlock();` into the `finally` block.",
    },
    detailedExplanation:
      "Explicit locks (`ReentrantLock`) must always pair `lock.lock()` directly with a `try { ... } finally { lock.unlock(); }` block to guarantee release even when exceptions occur.",
    optimizedSolution: `import java.util.Scanner;
import java.util.concurrent.locks.ReentrantLock;

class SafeBox {
    private final ReentrantLock lock = new ReentrantLock();
    private int val = 0;

    void update(int v) {
        lock.lock();
        try {
            if (v < 0) throw new IllegalArgumentException("NEG");
            val += v;
        } finally {
            lock.unlock();
        }
    }

    int getVal() {
        lock.lock();
        try { return val; } finally { lock.unlock(); }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        SafeBox box = new SafeBox();
        Thread t1 = new Thread(() -> {
            try { box.update(a); } catch (IllegalArgumentException ignored) {}
        });
        t1.start(); t1.join();
        Thread t2 = new Thread(() -> {
            try { box.update(b); } catch (IllegalArgumentException ignored) {}
        });
        t2.start(); t2.join();
        System.out.println(box.getVal());
    }
}`,
    relatedConcepts: ["ReentrantLock", "finally", "Deadlock Prevention"],
    xpReward: 30,
  },
  {
    id: "q-m14-syn-08",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Deadlock-Free Bidirectional Bank Transfer via Lock Ordering",
    description:
      "Concurrent `transfer(a, b, amt)` and `transfer(b, a, amt)` deadlock if each locks `from` then `to`! Implement `transfer(Wallet from, Wallet to, int amt)` acquiring locks in ascending `id` order (`from.id < to.id ? from : to` first, then the other). Read `balA`, `balB`, `aToB`, `bToA`, `rounds`. Run `t1` transferring `aToB` from `A`->`B` `rounds` times and `t2` transferring `bToA` from `B`->`A` `rounds` times concurrently, join both, and print `<balA> <balB>`.",
    starterCode: `import java.util.Scanner;

class Wallet {
    final int id;
    int balance;
    Wallet(int id, int balance) { this.id = id; this.balance = balance; }
}

public class Main {
    static void transfer(Wallet from, Wallet to, int amt) {
        // Acquire intrinsic locks on from and to in consistent id order to prevent deadlock
    }

    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int balA = sc.nextInt(), balB = sc.nextInt();
        int aToB = sc.nextInt(), bToA = sc.nextInt();
        int rounds = sc.nextInt();
        Wallet a = new Wallet(1, balA);
        Wallet b = new Wallet(2, balB);
        Thread t1 = new Thread(() -> { for (int i = 0; i < rounds; i++) transfer(a, b, aToB); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < rounds; i++) transfer(b, a, bToA); });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(a.balance + " " + b.balance);
    }
}`,
    inputFormat: "balA balB aToB bToA rounds",
    outputFormat: "<finalBalA> <finalBalB>",
    constraints: "1 <= rounds <= 2000; balances stay >= 0",
    sampleInput: "1000 1000 5 2 100",
    sampleOutput: "700 1300",
    testCases: [
      { input: "1000 1000 5 2 100", expectedOutput: "700 1300", isHidden: false, description: "Bidirectional concurrent transfers" },
      { input: "500 500 1 1 1000", expectedOutput: "500 500", isHidden: true, description: "Equal swaps high contention" },
      { input: "2000 0 10 0 50", expectedOutput: "1500 500", isHidden: true, description: "One-way transfer" },
    ],
    hints: {
      hint1: "Assign `Wallet first = from.id < to.id ? from : to;` and `Wallet second = from.id < to.id ? to : from;`.",
      hint2: "Nest `synchronized (first) { synchronized (second) { from.balance -= amt; to.balance += amt; } }`.",
      hint3: "If `from.id == to.id`, a single lock suffices (`synchronized (from)`—actually reentrant lock also works!).",
    },
    detailedExplanation:
      "Lock ordering breaks the circular-wait Coffman condition: since every thread acquires `Wallet(1)` before `Wallet(2)`, cycles and deadlocks are mathematically impossible.",
    optimizedSolution: `import java.util.Scanner;

class Wallet {
    final int id;
    int balance;
    Wallet(int id, int balance) { this.id = id; this.balance = balance; }
}

public class Main {
    static void transfer(Wallet from, Wallet to, int amt) {
        Wallet first = from.id <= to.id ? from : to;
        Wallet second = from.id <= to.id ? to : from;
        synchronized (first) {
            synchronized (second) {
                from.balance -= amt;
                to.balance += amt;
            }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int balA = sc.nextInt(), balB = sc.nextInt();
        int aToB = sc.nextInt(), bToA = sc.nextInt();
        int rounds = sc.nextInt();
        Wallet a = new Wallet(1, balA);
        Wallet b = new Wallet(2, balB);
        Thread t1 = new Thread(() -> { for (int i = 0; i < rounds; i++) transfer(a, b, aToB); });
        Thread t2 = new Thread(() -> { for (int i = 0; i < rounds; i++) transfer(b, a, bToA); });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(a.balance + " " + b.balance);
    }
}`,
    relatedConcepts: ["Deadlock Prevention", "Lock Ordering", "Nested synchronized"],
    xpReward: 45,
  },
  {
    id: "q-m14-syn-09",
    moduleId: "mod-14",
    topicId: "mod14-synchronization",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Thread-Safe Sequence Generator with ReentrantLock",
    description:
      "Build `class SeqGen` guarded by a `ReentrantLock` with `int nextVal()` returning `1, 2, 3, ...`. Read `n` (`int`), launch two threads each calling `nextVal()` `n` times and summing their received unique sequence IDs into disjoint slots `long[] sums = new long[2]`. Join both and print `sums[0] + sums[1]` (which must equal `1 + 2 + ... + (2*n) = (2*n)*(2*n + 1)/2`).",
    starterCode: `import java.util.Scanner;
import java.util.concurrent.locks.ReentrantLock;

// Define SeqGen using ReentrantLock

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        SeqGen gen = new SeqGen();
        long[] sums = new long[2];
        // Spawn 2 threads, each calling gen.nextVal() n times and adding to sums[0] / sums[1]
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "Exact sum of 1..(2*n)",
    constraints: "1 <= n <= 5000",
    sampleInput: "5",
    sampleOutput: "55",
    testCases: [
      { input: "5", expectedOutput: "55", isHidden: false, description: "Sum 1..10 = 55" },
      { input: "100", expectedOutput: "20100", isHidden: true, description: "Sum 1..200" },
      { input: "1", expectedOutput: "3", isHidden: true, description: "Sum 1..2" },
    ],
    hints: {
      hint1: "In `SeqGen.nextVal()`, call `lock.lock(); try { return ++current; } finally { lock.unlock(); }`.",
      hint2: "No two calls can ever receive the same number, so the union of values across both threads is always `{1, 2, ..., 2n}`.",
      hint3: "Start both threads, `join()` both, and print `sums[0] + sums[1]`.",
    },
    detailedExplanation:
      "Using `ReentrantLock` with `try-finally` guarantees mutual exclusion so each thread receives a disjoint subset of `{1..2n}`, making their combined sum invariant and deterministic.",
    optimizedSolution: `import java.util.Scanner;
import java.util.concurrent.locks.ReentrantLock;

class SeqGen {
    private final ReentrantLock lock = new ReentrantLock();
    private int current = 0;

    int nextVal() {
        lock.lock();
        try {
            return ++current;
        } finally {
            lock.unlock();
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        SeqGen gen = new SeqGen();
        long[] sums = new long[2];
        Thread t1 = new Thread(() -> {
            long s = 0;
            for (int i = 0; i < n; i++) s += gen.nextVal();
            sums[0] = s;
        });
        Thread t2 = new Thread(() -> {
            long s = 0;
            for (int i = 0; i < n; i++) s += gen.nextVal();
            sums[1] = s;
        });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println(sums[0] + sums[1]);
    }
}`,
    relatedConcepts: ["ReentrantLock", "Invariant Sum", "Mutual Exclusion"],
    xpReward: 40,
  },

  // --- Topic: mod14-interthread (need 3E, 4M, 2H) ---
  {
    id: "q-m14-int-01",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Exception When Calling wait() Without Holding Monitor",
    description:
      "What runtime exception is thrown if a thread calls `obj.wait()` or `obj.notify()` outside of a `synchronized (obj)` block?",
    options: [
      "IllegalMonitorStateException",
      "IllegalThreadStateException",
      "InterruptedException",
      "ConcurrentModificationException",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "To call `wait()`/`notify()` on `obj`, the thread must own `obj`'s monitor.",
      hint2: "The exception name literally mentions `MonitorState`.",
      hint3: "`IllegalMonitorStateException`.",
    },
    detailedExplanation:
      "Calling `wait()`, `notify()`, or `notifyAll()` on an object whose monitor lock the current thread does not own throws `IllegalMonitorStateException`.",
    optimizedSolution: "// Correct Answer: IllegalMonitorStateException",
    relatedConcepts: ["IllegalMonitorStateException", "wait()", "notify()"],
    xpReward: 15,
  },
  {
    id: "q-m14-int-02",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "BEGINNER",
    format: "CONCEPTUAL",
    title: "Loop Keyword Required Around wait()",
    description:
      "To guard against spurious wakeups and stolen conditions, should `obj.wait()` always be placed inside an `if` statement or a `while` loop?",
    expectedTextAnswer: "while",
    inputFormat: "if or while",
    outputFormat: "while",
    constraints: "Single keyword",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "If a thread wakes up spuriously or another consumer steals the item first, an `if` will proceed blindly!",
      hint2: "You must re-check the condition upon waking.",
      hint3: "`while`.",
    },
    detailedExplanation:
      "`wait()` must always be guarded by a `while (!condition)` loop so the thread re-verifies the predicate after waking up (protecting against spurious wakeups and competing threads).",
    optimizedSolution: "// Answer: while",
    relatedConcepts: ["Spurious Wakeup", "Guarded Suspension", "wait()"],
    xpReward: 15,
  },
  {
    id: "q-m14-int-03",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Wait-Notify Readiness Signal",
    description:
      "Complete `SignalBox.awaitReady()` and `SignalBox.markReady(String msg)` using `synchronized`, `while (!ready) wait()`, and `notifyAll()`. A consumer thread waits for the message, and `main` sets it from stdin, printing `GOT:<msg>`.",
    starterCode: `import java.util.Scanner;

class SignalBox {
    private boolean ready = false;
    private String msg;

    synchronized void markReady(String msg) {
        // Set msg, ready = true, and wake waiting threads
    }

    synchronized String awaitReady() throws InterruptedException {
        // Wait while !ready, then return msg
        return null;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String input = sc.next();
        SignalBox box = new SignalBox();
        Thread consumer = new Thread(() -> {
            try {
                System.out.println("GOT:" + box.awaitReady());
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        consumer.start();
        box.markReady(input);
        consumer.join();
    }
}`,
    inputFormat: "Single string token",
    outputFormat: "GOT:<token>",
    constraints: "Token has no spaces",
    sampleInput: "GO",
    sampleOutput: "GOT:GO",
    testCases: [
      { input: "GO", expectedOutput: "GOT:GO", isHidden: false, description: "Signal GO" },
      { input: "ACK", expectedOutput: "GOT:ACK", isHidden: true, description: "Signal ACK" },
      { input: "READY", expectedOutput: "GOT:READY", isHidden: true, description: "Signal READY" },
    ],
    hints: {
      hint1: "In `markReady`: `this.msg = msg; this.ready = true; notifyAll();`.",
      hint2: "In `awaitReady`: `while (!ready) wait(); return msg;`.",
      hint3: "Even if `markReady` runs BEFORE `consumer` enters `awaitReady`, `ready` is already `true` so `awaitReady` never hangs!",
    },
    detailedExplanation:
      "Using a `ready` boolean state variable alongside `wait()`/`notifyAll()` prevents lost notifications regardless of whether `producer` or `consumer` runs first.",
    optimizedSolution: `import java.util.Scanner;

class SignalBox {
    private boolean ready = false;
    private String msg;

    synchronized void markReady(String msg) {
        this.msg = msg;
        this.ready = true;
        notifyAll();
    }

    synchronized String awaitReady() throws InterruptedException {
        while (!ready) {
            wait();
        }
        return msg;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String input = sc.next();
        SignalBox box = new SignalBox();
        Thread consumer = new Thread(() -> {
            try {
                System.out.println("GOT:" + box.awaitReady());
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        consumer.start();
        box.markReady(input);
        consumer.join();
    }
}`,
    relatedConcepts: ["wait/notifyAll", "Lost Notification Prevention"],
    xpReward: 20,
  },
  {
    id: "q-m14-int-04",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Producer-Consumer Single-Slot Mailbox",
    description:
      "Implement `class Mailbox` holding 1 item (`int value`, `boolean hasValue = false`) with `synchronized void put(int v)` (waits while `hasValue`) and `synchronized int take()` (waits while `!hasValue`). Read `n`, then `n` integers. Producer puts all `n` integers in order; consumer takes all `n` integers and prints them space-separated on one line.",
    starterCode: `import java.util.Scanner;

// Implement Mailbox with synchronized put(int) and take()

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] items = new int[n];
        for (int i = 0; i < n; i++) items[i] = sc.nextInt();
        Mailbox box = new Mailbox();
        // Launch producer and consumer threads, join both
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Same n integers space-separated",
    constraints: "1 <= n <= 50",
    sampleInput: "4 10 20 30 40",
    sampleOutput: "10 20 30 40",
    testCases: [
      { input: "4 10 20 30 40", expectedOutput: "10 20 30 40", isHidden: false, description: "Four items" },
      { input: "1 99", expectedOutput: "99", isHidden: true, description: "Single item" },
      { input: "5 -1 0 5 10 15", expectedOutput: "-1 0 5 10 15", isHidden: true, description: "Five items" },
    ],
    hints: {
      hint1: "In `put(int v)`: `while (hasValue) wait(); value = v; hasValue = true; notifyAll();`.",
      hint2: "In `take()`: `while (!hasValue) wait(); hasValue = false; notifyAll(); return value;`.",
      hint3: "Consumer builds output with `StringBuilder` and prints after `join()` or at the end of consumer's loop.",
    },
    detailedExplanation:
      "A 1-slot bounded buffer synchronizes producer and consumer in lockstep: `put` cannot overwrite an unconsumed item, and `take` cannot read an empty slot.",
    optimizedSolution: `import java.util.Scanner;

class Mailbox {
    private int value;
    private boolean hasValue = false;

    synchronized void put(int v) throws InterruptedException {
        while (hasValue) wait();
        value = v;
        hasValue = true;
        notifyAll();
    }

    synchronized int take() throws InterruptedException {
        while (!hasValue) wait();
        hasValue = false;
        notifyAll();
        return value;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] items = new int[n];
        for (int i = 0; i < n; i++) items[i] = sc.nextInt();
        Mailbox box = new Mailbox();
        Thread producer = new Thread(() -> {
            try {
                for (int x : items) box.put(x);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        Thread consumer = new Thread(() -> {
            try {
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < n; i++) {
                    if (i > 0) sb.append(" ");
                    sb.append(box.take());
                }
                System.out.println(sb.toString());
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        producer.start();
        consumer.start();
        producer.join();
        consumer.join();
    }
}`,
    relatedConcepts: ["Producer-Consumer", "Bounded Buffer", "wait/notifyAll"],
    xpReward: 30,
  },
  {
    id: "q-m14-int-05",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Fix IllegalMonitorStateException in wait/notify",
    description:
      "`Main` calls `lock.wait()` and `lock.notifyAll()` without synchronizing on `lock`, throwing `IllegalMonitorStateException`! Wrap both wait and notify operations inside `synchronized (lock)` so `DONE:<msg>` prints deterministically.",
    starterCode: `import java.util.Scanner;

public class Main {
    static boolean ready = false;
    static String msg = "";

    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String input = sc.next();
        Object lock = new Object();
        Thread t = new Thread(() -> {
            while (!ready) {
                try { lock.wait(); } catch (InterruptedException e) { return; }
            }
            System.out.println("DONE:" + msg);
        });
        t.start();
        msg = input;
        ready = true;
        lock.notifyAll();
        t.join();
    }
}`,
    inputFormat: "Single token string",
    outputFormat: "DONE:<token>",
    constraints: "Token has no spaces",
    sampleInput: "OK",
    sampleOutput: "DONE:OK",
    testCases: [
      { input: "OK", expectedOutput: "DONE:OK", isHidden: false, description: "Sample OK" },
      { input: "PASS", expectedOutput: "DONE:PASS", isHidden: true, description: "Sample PASS" },
      { input: "123", expectedOutput: "DONE:123", isHidden: true, description: "Digits" },
    ],
    hints: {
      hint1: "`lock.wait()` and `lock.notifyAll()` require the calling thread to own `lock`'s monitor.",
      hint2: "Wrap the worker's `while (!ready) { ... }` + print inside `synchronized (lock)`.",
      hint3: "Wrap `msg = input; ready = true; lock.notifyAll();` inside `synchronized (lock)` as well.",
    },
    detailedExplanation:
      "Both the waiter and the notifier must hold the exact same monitor (`synchronized (lock)`) when calling `wait()`/`notifyAll()` and reading/writing the shared state (`ready`, `msg`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static boolean ready = false;
    static String msg = "";

    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        String input = sc.next();
        Object lock = new Object();
        Thread t = new Thread(() -> {
            synchronized (lock) {
                while (!ready) {
                    try { lock.wait(); } catch (InterruptedException e) { return; }
                }
                System.out.println("DONE:" + msg);
            }
        });
        t.start();
        synchronized (lock) {
            msg = input;
            ready = true;
            lock.notifyAll();
        }
        t.join();
    }
}`,
    relatedConcepts: ["IllegalMonitorStateException", "synchronized", "wait/notifyAll"],
    xpReward: 25,
  },
  {
    id: "q-m14-int-06",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Premature Wakeup Bug Using if Instead of while",
    description:
      "`Gate.awaitAndConsume(int id)` uses `if (tickets == 0) wait();` instead of `while (tickets == 0) wait();`. When two consumers wake up on `notifyAll()` while only 1 ticket was added, both decrement `tickets`—driving `tickets` negative (`-1`)! Fix `if` to `while` and read `ticketsToAdd` (`1`), guaranteeing `tickets` never goes negative.",
    starterCode: `import java.util.Scanner;

class Gate {
    private int tickets = 0;
    private int consumed = 0;

    synchronized void addTicket() {
        tickets++;
        notifyAll();
    }

    synchronized void awaitAndConsume() throws InterruptedException {
        if (tickets == 0) {
            wait();
        }
        tickets--;
        consumed++;
    }

    synchronized String stats() {
        return "tickets=" + tickets + " consumed=" + consumed;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int toAdd = sc.nextInt();
        Gate gate = new Gate();
        Thread c1 = new Thread(() -> { try { gate.awaitAndConsume(); } catch (InterruptedException ignored) {} });
        Thread c2 = new Thread(() -> { try { gate.awaitAndConsume(); } catch (InterruptedException ignored) {} });
        c1.start(); c2.start();
        for (int i = 0; i < toAdd; i++) gate.addTicket();
        c1.join(); c2.join();
        System.out.println(gate.stats());
    }
}`,
    inputFormat: "Integer toAdd (2)",
    outputFormat: "tickets=<rem> consumed=2",
    constraints: "toAdd >= 2",
    sampleInput: "2",
    sampleOutput: "tickets=0 consumed=2",
    testCases: [
      { input: "2", expectedOutput: "tickets=0 consumed=2", isHidden: false, description: "Two tickets for two consumers" },
      { input: "3", expectedOutput: "tickets=1 consumed=2", isHidden: true, description: "Three tickets" },
      { input: "5", expectedOutput: "tickets=3 consumed=2", isHidden: true, description: "Five tickets" },
    ],
    hints: {
      hint1: "If `c1` and `c2` are both waiting and `addTicket()` calls `notifyAll()` once, BOTH wake up—only one can acquire the ticket!",
      hint2: "The second thread resumes from `wait()` after the first already decremented `tickets` back to `0`.",
      hint3: "Replace `if (tickets == 0)` with `while (tickets == 0)`.",
    },
    detailedExplanation:
      "Using `while (tickets == 0)` ensures any consumer woken by `notifyAll()` re-checks `tickets` before decrementing, preventing negative counts.",
    optimizedSolution: `import java.util.Scanner;

class Gate {
    private int tickets = 0;
    private int consumed = 0;

    synchronized void addTicket() {
        tickets++;
        notifyAll();
    }

    synchronized void awaitAndConsume() throws InterruptedException {
        while (tickets == 0) {
            wait();
        }
        tickets--;
        consumed++;
    }

    synchronized String stats() {
        return "tickets=" + tickets + " consumed=" + consumed;
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int toAdd = sc.nextInt();
        Gate gate = new Gate();
        Thread c1 = new Thread(() -> { try { gate.awaitAndConsume(); } catch (InterruptedException ignored) {} });
        Thread c2 = new Thread(() -> { try { gate.awaitAndConsume(); } catch (InterruptedException ignored) {} });
        c1.start(); c2.start();
        for (int i = 0; i < toAdd; i++) gate.addTicket();
        c1.join(); c2.join();
        System.out.println(gate.stats());
    }
}`,
    relatedConcepts: ["while vs if", "Stolen Wakeup", "notifyAll"],
    xpReward: 30,
  },
  {
    id: "q-m14-int-07",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "notify() vs notifyAll() Deadlock Risk",
    description:
      "When both producers and consumers wait on the SAME monitor object, why can calling `notify()` instead of `notifyAll()` cause a deadlock?",
    options: [
      "`notify()` wakes only one arbitrary waiting thread—if a consumer wakes another consumer instead of a producer, all threads may end up waiting forever",
      "`notify()` throws `IllegalMonitorStateException` if more than one thread is waiting",
      "`notify()` terminates the waiting thread immediately",
      "`notifyAll()` unlocks the monitor while `notify()` keeps it locked forever",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`notify()` picks a single arbitrary waiter from the monitor's wait set.",
      hint2: "If it wakes a thread waiting on the wrong condition (e.g., consumer waking consumer when buffer is empty), that thread goes back to `wait()` without notifying a producer.",
      hint3: "Option 1.",
    },
    detailedExplanation:
      "When multiple wait conditions share one monitor, `notify()` may wake a thread whose condition is still false, causing a missed signal deadlock; `notifyAll()` wakes all waiters so the right thread can proceed.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["notify vs notifyAll", "Missed Signal"],
    xpReward: 30,
  },
  {
    id: "q-m14-int-08",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Deterministic Ping-Pong Alternation",
    description:
      "Read `n` (`1..20`). Use two threads (`pingThread` and `pongThread`) sharing a synchronized turn coordinator so they strictly alternate printing `PING` then `PONG` for `n` rounds (`2 * n` lines total), regardless of which thread starts first.",
    starterCode: `import java.util.Scanner;

class PingPong {
    private boolean pingTurn = true;

    synchronized void printPing() throws InterruptedException {
        // Wait while !pingTurn, print PING, flip pingTurn, notifyAll()
    }

    synchronized void printPong() throws InterruptedException {
        // Wait while pingTurn, print PONG, flip pingTurn, notifyAll()
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        PingPong pp = new PingPong();
        // Start both threads for n iterations and join both
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "n alternating pairs of PING and PONG lines",
    constraints: "1 <= n <= 20",
    sampleInput: "2",
    sampleOutput: `PING
PONG
PING
PONG`,
    testCases: [
      { input: "2", expectedOutput: "PING\nPONG\nPING\nPONG", isHidden: false, description: "Two rounds" },
      { input: "1", expectedOutput: "PING\nPONG", isHidden: true, description: "Single round" },
      { input: "3", expectedOutput: "PING\nPONG\nPING\nPONG\nPING\nPONG", isHidden: true, description: "Three rounds" },
    ],
    hints: {
      hint1: "`printPing()`: `while (!pingTurn) wait(); System.out.println(\"PING\"); pingTurn = false; notifyAll();`.",
      hint2: "`printPong()`: `while (pingTurn) wait(); System.out.println(\"PONG\"); pingTurn = true; notifyAll();`.",
      hint3: "Even if `pongThread` starts first, it waits until `pingTurn` becomes `false`.",
    },
    detailedExplanation:
      "A boolean `pingTurn` state variable with `while` + `wait()`/`notifyAll()` enforces strict turn-taking alternation between two threads.",
    optimizedSolution: `import java.util.Scanner;

class PingPong {
    private boolean pingTurn = true;

    synchronized void printPing() throws InterruptedException {
        while (!pingTurn) wait();
        System.out.println("PING");
        pingTurn = false;
        notifyAll();
    }

    synchronized void printPong() throws InterruptedException {
        while (pingTurn) wait();
        System.out.println("PONG");
        pingTurn = true;
        notifyAll();
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        PingPong pp = new PingPong();
        Thread t1 = new Thread(() -> {
            try { for (int i = 0; i < n; i++) pp.printPing(); }
            catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });
        Thread t2 = new Thread(() -> {
            try { for (int i = 0; i < n; i++) pp.printPong(); }
            catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });
        t2.start();
        t1.start();
        t1.join();
        t2.join();
    }
}`,
    relatedConcepts: ["Thread Alternation", "wait/notifyAll", "Monitor"],
    xpReward: 40,
  },
  {
    id: "q-m14-int-09",
    moduleId: "mod-14",
    topicId: "mod14-interthread",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Three-Thread Sequential Number Printer (1..N)",
    description:
      "Read `n` (`1..30`). Create three threads with `slot = 0, 1, 2` that cooperatively print numbers `1` through `n` in exact sequential order (`T1:1`, `T2:2`, `T3:3`, `T1:4`, ...), where thread `slot` handles numbers with `(current - 1) % 3 == slot`. Use `synchronized`, `wait()`, and `notifyAll()` so output is 100% deterministic.",
    starterCode: `import java.util.Scanner;

class SequencePrinter {
    private int current = 1;
    private final int max;

    SequencePrinter(int max) { this.max = max; }

    synchronized void printSlot(int slot) throws InterruptedException {
        // Loop while current <= max:
        //   while (current <= max && (current - 1) % 3 != slot) wait();
        //   if (current <= max) print "T" + (slot + 1) + ":" + current, increment current, notifyAll()
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        SequencePrinter sp = new SequencePrinter(n);
        // Start 3 threads (slots 0, 1, 2) and join all 3
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "n lines: T<1|2|3>:<num>",
    constraints: "1 <= n <= 30",
    sampleInput: "5",
    sampleOutput: `T1:1
T2:2
T3:3
T1:4
T2:5`,
    testCases: [
      { input: "5", expectedOutput: "T1:1\nT2:2\nT3:3\nT1:4\nT2:5", isHidden: false, description: "Up to 5" },
      { input: "1", expectedOutput: "T1:1", isHidden: true, description: "Only T1 prints" },
      { input: "6", expectedOutput: "T1:1\nT2:2\nT3:3\nT1:4\nT2:5\nT3:6", isHidden: true, description: "Two full cycles" },
    ],
    hints: {
      hint1: "Check `current <= max` BOTH in the outer `while` AND inside the inner `while` wait condition so waiting threads exit cleanly once `current > max`!",
      hint2: "After `if (current > max) { notifyAll(); break; }`, threads never hang at shutdown.",
      hint3: "Use `notifyAll()` (NOT `notify()`) because 3 threads share one monitor with different modulo conditions.",
    },
    detailedExplanation:
      "Multi-way thread coordination requires `notifyAll()` so the thread matching `(current - 1) % 3 == slot` always wakes up, and checking `current <= max` after waking guarantees clean termination.",
    optimizedSolution: `import java.util.Scanner;

class SequencePrinter {
    private int current = 1;
    private final int max;

    SequencePrinter(int max) { this.max = max; }

    synchronized void printSlot(int slot) throws InterruptedException {
        while (current <= max) {
            while (current <= max && (current - 1) % 3 != slot) {
                wait();
            }
            if (current > max) {
                notifyAll();
                break;
            }
            System.out.println("T" + (slot + 1) + ":" + current);
            current++;
            notifyAll();
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        SequencePrinter sp = new SequencePrinter(n);
        Thread t0 = new Thread(() -> { try { sp.printSlot(0); } catch (InterruptedException e) { Thread.currentThread().interrupt(); } });
        Thread t1 = new Thread(() -> { try { sp.printSlot(1); } catch (InterruptedException e) { Thread.currentThread().interrupt(); } });
        Thread t2 = new Thread(() -> { try { sp.printSlot(2); } catch (InterruptedException e) { Thread.currentThread().interrupt(); } });
        t2.start();
        t1.start();
        t0.start();
        t0.join();
        t1.join();
        t2.join();
    }
}`,
    relatedConcepts: ["Multi-Thread Coordination", "notifyAll()", "Modulo Scheduling"],
    xpReward: 50,
  },
];
