import type { Lesson } from "@/types";

export const LESSONS_PART_2: Lesson[] = [
  // ================= MODULE 05: ARRAYS =================
  {
    id: "lesson-mod05-1d-arrays",
    moduleId: "mod-05",
    chapterId: "ch-05-01",
    topicId: "mod05-1d-arrays",
    title: "1D Arrays: Declaration, Creation & Traversal",
    difficulty: "BEGINNER",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod04-defining-calling"],
    introduction:
      "An array is a fixed-size, contiguous container that stores multiple elements of the same type, accessed by zero-based index (`0` to `length - 1`).",
    simpleExplanation:
      "Think of an array like a row of numbered lockers. Once you create 5 lockers (`new int[5]`), the size is fixed, and you can jump to locker #3 instantly with `arr[3]`.",
    whyItMatters:
      "Arrays provide O(1) random access and form the foundation for lists, hash tables, and sorting algorithms.",
    syntax: `int[] nums = new int[5];           // all initialized to 0
int[] primes = {2, 3, 5, 7, 11};   // array literal`,
    codeExamples: [
      {
        title: "Finding the Maximum Element in an Array",
        code: `public class ArrayMaxDemo {
    public static void main(String[] args) {
        int[] scores = {72, 95, 88, 64, 91};
        int max = scores[0];
        for (int i = 1; i < scores.length; i++) {
            if (scores[i] > max) {
                max = scores[i];
            }
        }
        System.out.println("Max score: " + max);
    }
}`,
        lineByLine: [
          { line: "int max = scores[0];", explanation: "Initializes `max` with the first element (safe for negative numbers too!)." },
          { line: "scores.length", explanation: "`length` is a property (not a method!) on arrays." },
        ],
        expectedOutput: `Max score: 95`,
      },
    ],
    realWorldApplications: [
      "Storing sensor readings, pixel buffers, and lookup tables.",
    ],
    visualExplanation: {
      summary: "Array reference lives on the Stack; the contiguous block of elements lives on the Heap.",
      diagramType: "memory",
      nodes: [
        { label: "Index 0 -> 72", detail: "First slot at base address." },
        { label: "Index 1 -> 95", detail: "Adjacent 4-byte slot." },
        { label: "scores.length == 5", detail: "Valid indices: 0..4." },
      ],
      visualizationId: "vis-arrays",
    },
    commonMistakes: [
      { mistake: "Accessing `arr[arr.length]`.", fix: "Throws `ArrayIndexOutOfBoundsException`; last valid index is `arr.length - 1`." },
      { mistake: "Writing `arr.length()` with parentheses.", fix: "Arrays use `.length` (field); Strings use `.length()` (method)." },
    ],
    interviewConcepts: [
      "Default values in newly allocated arrays (`0`, `0.0`, `false`, `null`).",
      "Time complexity of array access O(1) vs insertion/deletion O(n).",
    ],
    quickRevisionNotes: [
      "Fixed size once created.",
      "Zero-based indexing: `0` to `length - 1`.",
    ],
    relatedQuestionIds: ["q-05-01", "q-05-02"],
  },
  {
    id: "lesson-mod05-multidim-arrays",
    moduleId: "mod-05",
    chapterId: "ch-05-01",
    topicId: "mod05-multidim-arrays",
    title: "2D & Multidimensional Arrays",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod05-1d-arrays"],
    introduction:
      "A 2D array in Java is an array of arrays, commonly used to represent grids, tables, and matrices.",
    simpleExplanation:
      "Think of `matrix[row][col]` as a spreadsheet: the first index picks the row array, and the second index picks the column cell inside that row.",
    whyItMatters:
      "Essential for game boards, image matrices, dynamic programming tables, and graph adjacency matrices.",
    syntax: `int[][] grid = new int[3][4]; // 3 rows, 4 columns
int[][] mat = { {1, 2}, {3, 4} };`,
    codeExamples: [
      {
        title: "Row-Wise Traversal of a 2D Matrix",
        code: `public class MatrixDemo {
    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6}
        };
        int sum = 0;
        for (int r = 0; r < mat.length; r++) {
            for (int c = 0; c < mat[r].length; c++) {
                sum += mat[r][c];
            }
        }
        System.out.println("Matrix Sum: " + sum);
    }
}`,
        lineByLine: [
          { line: "mat.length", explanation: "Number of rows (2)." },
          { line: "mat[r].length", explanation: "Number of columns in row `r` (3)." },
        ],
        expectedOutput: `Matrix Sum: 21`,
      },
    ],
    realWorldApplications: [
      "Chess/Tic-Tac-Toe boards, spreadsheets, and 2D DP tables.",
    ],
    visualExplanation: {
      summary: "Outer array holds references to individual 1D row arrays on the heap.",
      diagramType: "memory",
      nodes: [
        { label: "mat[0]", detail: "Points to {1, 2, 3}" },
        { label: "mat[1]", detail: "Points to {4, 5, 6}" },
      ],
      visualizationId: "vis-multidim-arrays",
    },
    commonMistakes: [
      { mistake: "Swapping `mat[col][row]` instead of `mat[row][col]`.", fix: "First index is always the row (`mat.length`), second is the column (`mat[r].length`)." },
    ],
    interviewConcepts: [
      "How Java stores 2D arrays (array of references to 1D arrays, not one flat block).",
    ],
    quickRevisionNotes: [
      "`mat.length` = rows; `mat[r].length` = columns in row `r`.",
    ],
    relatedQuestionIds: ["q-05-03"],
  },
  {
    id: "lesson-mod05-jagged-arrays",
    moduleId: "mod-05",
    chapterId: "ch-05-01",
    topicId: "mod05-jagged-arrays",
    title: "Jagged Arrays",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod05-multidim-arrays"],
    introduction:
      "Because Java 2D arrays are arrays of arrays, each row can have a different length—creating a jagged (ragged) array.",
    simpleExplanation:
      "You specify the number of rows first (`new int[3][]`), then allocate each row with its own length (`arr[0] = new int[2]`, `arr[1] = new int[4]`).",
    whyItMatters:
      "Saves memory for triangular matrices (like Pascal's Triangle) or variable-sized groups.",
    syntax: `int[][] jagged = new int[3][];
jagged[0] = new int[1];
jagged[1] = new int[2];
jagged[2] = new int[3];`,
    codeExamples: [
      {
        title: "Building a Triangular Jagged Array",
        code: `public class JaggedDemo {
    public static void main(String[] args) {
        int[][] tri = new int[3][];
        for (int r = 0; r < tri.length; r++) {
            tri[r] = new int[r + 1];
            for (int c = 0; c < tri[r].length; c++) {
                tri[r][c] = c + 1;
                System.out.print(tri[r][c] + " ");
            }
            System.out.println();
        }
    }
}`,
        lineByLine: [
          { line: "int[][] tri = new int[3][];", explanation: "Allocates 3 null row references." },
          { line: "tri[r] = new int[r + 1];", explanation: "Each row gets a different length: 1, 2, 3." },
        ],
        expectedOutput: `1 
1 2 
1 2 3 `,
      },
    ],
    realWorldApplications: [
      "Adjacency lists in graphs, Pascal's Triangle, and grouped schedules.",
    ],
    visualExplanation: {
      summary: "Each row pointer can point to an array of any independent size.",
      diagramType: "memory",
      nodes: [
        { label: "tri[0]", detail: "length 1 -> [1]" },
        { label: "tri[1]", detail: "length 2 -> [1, 2]" },
        { label: "tri[2]", detail: "length 3 -> [1, 2, 3]" },
      ],
    },
    commonMistakes: [
      { mistake: "Accessing `tri[0][0]` before initializing `tri[0]`.", fix: "Uninitialized rows are `null`, causing `NullPointerException`." },
    ],
    interviewConcepts: [
      "Why `new int[3][]` is valid while `new int[][3]` is a compile error.",
    ],
    quickRevisionNotes: [
      "Always use `arr[r].length` in inner loops—never assume uniform column count.",
    ],
    relatedQuestionIds: ["q-05-04"],
  },
  {
    id: "lesson-mod05-arrays-utility",
    moduleId: "mod-05",
    chapterId: "ch-05-01",
    topicId: "mod05-arrays-utility",
    title: "java.util.Arrays & Common Algorithms",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod05-1d-arrays"],
    introduction:
      "The `java.util.Arrays` utility class provides built-in methods for sorting, binary searching, copying, comparing, and formatting arrays.",
    simpleExplanation:
      "Printing an array directly (`System.out.println(arr)`) prints a weird hash like `[I@1b6d3586`. Use `Arrays.toString(arr)` to print its contents, `Arrays.sort(arr)` to sort, and `Arrays.binarySearch(arr, key)` to search sorted arrays.",
    whyItMatters:
      "Knowing standard library helpers saves time and avoids reinventing sorting or deep comparison bugs.",
    syntax: `import java.util.Arrays;
Arrays.sort(arr);
int idx = Arrays.binarySearch(arr, target);
System.out.println(Arrays.toString(arr));`,
    codeExamples: [
      {
        title: "Sorting, Searching, and Printing with Arrays",
        code: `import java.util.Arrays;

public class ArraysUtilDemo {
    public static void main(String[] args) {
        int[] nums = {40, 10, 30, 20};
        Arrays.sort(nums);
        System.out.println("Sorted: " + Arrays.toString(nums));
        int pos = Arrays.binarySearch(nums, 30);
        System.out.println("Index of 30: " + pos);
    }
}`,
        lineByLine: [
          { line: "Arrays.sort(nums);", explanation: "Sorts in-place in ascending order (Dual-Pivot Quicksort for primitives)." },
          { line: "Arrays.toString(nums)", explanation: "Formats as `[10, 20, 30, 40]`." },
          { line: "Arrays.binarySearch(nums, 30)", explanation: "Finds 30 in O(log n) time (array MUST be sorted first!)." },
        ],
        expectedOutput: `Sorted: [10, 20, 30, 40]
Index of 30: 2`,
      },
    ],
    realWorldApplications: [
      "Fast lookups in sorted datasets and defensive array cloning (`Arrays.copyOf`).",
    ],
    visualExplanation: {
      summary: "Essential `Arrays` toolkit: sort, binarySearch, copyOf, equals, fill, toString.",
      diagramType: "table",
      nodes: [
        { label: "Arrays.sort(a)", detail: "O(n log n) in-place sort." },
        { label: "Arrays.binarySearch(a, k)", detail: "O(log n) search (requires sorted array)." },
        { label: "Arrays.equals(a, b)", detail: "Compares element-by-element (unlike `a == b`)." },
      ],
    },
    commonMistakes: [
      { mistake: "Comparing two arrays with `arr1 == arr2`.", fix: "`==` compares memory addresses! Use `Arrays.equals(arr1, arr2)`." },
    ],
    interviewConcepts: [
      "Why `Arrays.binarySearch` gives undefined results on unsorted arrays.",
      "`Arrays.toString()` vs `Arrays.deepToString()` (for 2D arrays).",
    ],
    quickRevisionNotes: [
      "Always use `Arrays.equals()` for contents and `Arrays.toString()` for printing.",
    ],
    relatedQuestionIds: ["q-05-05"],
  },

  // ================= MODULE 06: STRING =================
  {
    id: "lesson-mod06-string-basics",
    moduleId: "mod-06",
    chapterId: "ch-06-01",
    topicId: "mod06-string-basics",
    title: "String Creation & String Constant Pool",
    difficulty: "BEGINNER",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod05-1d-arrays"],
    introduction:
      "In Java, `String` is an object (`java.lang.String`), not a primitive. To save memory, the JVM maintains a special area in the Heap called the **String Constant Pool (SCP)**.",
    simpleExplanation:
      "When you write `String a = \"Java\";` and `String b = \"Java\";`, Java reuses the same pooled object so `a == b` is `true`. When you write `new String(\"Java\")`, it forces a brand-new Heap object outside the pool, so `a == c` is `false`!",
    whyItMatters:
      "This is why you MUST compare Strings using `.equals()`, never `==`.",
    syntax: `String s1 = "Java";              // stored in String Pool
String s2 = new String("Java");  // stored on general Heap
boolean sameText = s1.equals(s2); // true`,
    codeExamples: [
      {
        title: "Pool Reference vs Content Equality",
        code: `public class StringPoolDemo {
    public static void main(String[] args) {
        String a = "Hello";
        String b = "Hello";
        String c = new String("Hello");
        System.out.println("a == b: " + (a == b));
        System.out.println("a == c: " + (a == c));
        System.out.println("a.equals(c): " + a.equals(c));
    }
}`,
        lineByLine: [
          { line: "a == b", explanation: "Both point to the same literal in the String Constant Pool -> true." },
          { line: "a == c", explanation: "`new String(...)` creates a distinct Heap object -> false." },
          { line: "a.equals(c)", explanation: "Compares actual character sequences -> true." },
        ],
        expectedOutput: `a == b: true
a == c: false
a.equals(c): true`,
      },
    ],
    realWorldApplications: [
      "Deduplicating millions of repeated keys/tags in memory.",
    ],
    visualExplanation: {
      summary: "String literals share one pooled instance; `new String()` allocates a separate heap object.",
      diagramType: "memory",
      nodes: [
        { label: "String Constant Pool", detail: "\"Hello\" -> shared by `a` and `b`." },
        { label: "General Heap", detail: "new String(\"Hello\") -> referenced by `c`." },
      ],
      visualizationId: "vis-string-pool",
    },
    commonMistakes: [
      { mistake: "Using `==` to check if user input equals `\"admin\"`.", fix: "Always use `\"admin\".equals(input)` (putting the literal first also avoids NullPointerException!)." },
    ],
    interviewConcepts: [
      "Difference between `==` and `.equals()`.",
      "What `String.intern()` does.",
    ],
    quickRevisionNotes: [
      "`==` checks reference identity; `.equals()` checks character content.",
    ],
    relatedQuestionIds: ["q-06-01", "q-06-02"],
  },
  {
    id: "lesson-mod06-immutability",
    moduleId: "mod-06",
    chapterId: "ch-06-01",
    topicId: "mod06-immutability",
    title: "String Immutability",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod06-string-basics"],
    introduction:
      "Once a `String` object is created in Java, its characters can **never** be changed. Methods like `.toUpperCase()` or `.concat()` return a brand-new `String`.",
    simpleExplanation:
      "If you don't store the return value (`s.toUpperCase();`), `s` remains completely unchanged!",
    whyItMatters:
      "Immutability makes Strings thread-safe, secure (for passwords/URLs/classloaders), cacheable for `hashCode()`, and safe to share in the String Pool.",
    syntax: `String s = "java";
s.toUpperCase();          // ignored! s is still "java"
s = s.toUpperCase();      // s now points to new "JAVA"`,
    codeExamples: [
      {
        title: "Observing String Immutability",
        code: `public class ImmutabilityDemo {
    public static void main(String[] args) {
        String lang = "java";
        lang.concat("21");
        System.out.println("Without reassignment: " + lang);
        lang = lang.concat("21");
        System.out.println("With reassignment: " + lang);
    }
}`,
        lineByLine: [
          { line: "lang.concat(\"21\");", explanation: "Creates \"java21\" and immediately discards it; `lang` still points to \"java\"." },
          { line: "lang = lang.concat(\"21\");", explanation: "Rebinds `lang` to the newly created \"java21\" String." },
        ],
        expectedOutput: `Without reassignment: java
With reassignment: java21`,
      },
    ],
    realWorldApplications: [
      "Using Strings safely as `HashMap` keys without hash codes mutating.",
    ],
    visualExplanation: {
      summary: "Modifying a String creates a new object rather than mutating the original.",
      diagramType: "memory",
      nodes: [
        { label: "\"java\"", detail: "Remains untouched in memory." },
        { label: "\"java21\"", detail: "Newly allocated String object." },
      ],
      visualizationId: "vis-string-immutability",
    },
    commonMistakes: [
      { mistake: "Concatenating Strings in a tight loop (`s += i;`).", fix: "Creates O(n²) garbage objects; use `StringBuilder` inside loops." },
    ],
    interviewConcepts: [
      "4 reasons why String is immutable in Java (SCP, Security, Thread Safety, HashCode caching).",
    ],
    quickRevisionNotes: [
      "String methods NEVER mutate the original String; always capture the return value.",
    ],
    relatedQuestionIds: ["q-06-03"],
  },
  {
    id: "lesson-mod06-string-methods",
    moduleId: "mod-06",
    chapterId: "ch-06-01",
    topicId: "mod06-string-methods",
    title: "Essential String Methods",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod06-string-basics"],
    introduction:
      "The `String` class provides rich built-in methods for inspecting, slicing, searching, and splitting text.",
    simpleExplanation:
      "Master `length()`, `charAt(i)`, `substring(start, end)`, `indexOf()`, `trim()`/`strip()`, `split()`, `replace()`, and `equalsIgnoreCase()`.",
    whyItMatters:
      "Almost every coding interview problem involving text processing uses these methods.",
    syntax: `String s = "  JavaPath  ";
s.trim().toLowerCase().substring(0, 4); // "java"`,
    codeExamples: [
      {
        title: "Slicing, Searching & Splitting",
        code: `public class StringMethodsDemo {
    public static void main(String[] args) {
        String text = "  Learn Java Daily  ".trim();
        System.out.println("Length: " + text.length());
        System.out.println("Char at 6: " + text.charAt(6));
        System.out.println("Substring(6,10): " + text.substring(6, 10));
        String[] words = text.split(" ");
        System.out.println("Word count: " + words.length);
    }
}`,
        lineByLine: [
          { line: ".trim()", explanation: "Removes leading and trailing whitespace." },
          { line: "substring(6, 10)", explanation: "Start index 6 (inclusive) to end index 10 (exclusive) -> \"Java\"." },
          { line: "split(\" \")", explanation: "Splits into an array of words." },
        ],
        expectedOutput: `Length: 16
Char at 6: J
Substring(6,10): Java
Word count: 3`,
      },
    ],
    realWorldApplications: [
      "Parsing CSV lines, validating emails, and normalizing user input.",
    ],
    visualExplanation: {
      summary: "`substring(start, end)` includes `start` and excludes `end` (length = end - start).",
      diagramType: "table",
      nodes: [
        { label: "charAt(i)", detail: "Returns char at index i." },
        { label: "substring(a, b)", detail: "Returns slice [a, b)." },
        { label: "contains / indexOf", detail: "Searches for substrings." },
      ],
    },
    commonMistakes: [
      { mistake: "Thinking `substring(1, 4)` includes index 4.", fix: "End index is exclusive; it returns indices 1, 2, 3." },
    ],
    interviewConcepts: [
      "Difference between `isEmpty()` (`length == 0`) and `isBlank()` (whitespace-only, Java 11+).",
    ],
    quickRevisionNotes: [
      "`substring(start, end)` -> `[start, end)`.",
    ],
    relatedQuestionIds: ["q-06-04"],
  },
  {
    id: "lesson-mod06-stringbuilder",
    moduleId: "mod-06",
    chapterId: "ch-06-01",
    topicId: "mod06-stringbuilder",
    title: "StringBuilder and StringBuffer",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod06-immutability"],
    introduction:
      "When you need to build or mutate text repeatedly (especially in loops), `StringBuilder` and `StringBuffer` provide mutable character buffers.",
    simpleExplanation:
      "`StringBuilder` is fast and non-synchronized (use in single-threaded code). `StringBuffer` has synchronized methods (thread-safe, slightly slower). Both support `.append()`, `.insert()`, `.reverse()`, and `.toString()`.",
    whyItMatters:
      "Turns O(n²) String concatenation loops into O(n) linear-time operations.",
    syntax: `StringBuilder sb = new StringBuilder();
sb.append("Hello").append(" World");
String result = sb.toString();`,
    codeExamples: [
      {
        title: "Fast Loop Building & Reversal with StringBuilder",
        code: `public class StringBuilderDemo {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Java");
        sb.append("Path");
        System.out.println("Built: " + sb);
        System.out.println("Reversed: " + sb.reverse());
    }
}`,
        lineByLine: [
          { line: "sb.append(\"Path\");", explanation: "Mutates the internal buffer in-place." },
          { line: "sb.reverse()", explanation: "Reverses characters in-place in O(n) time." },
        ],
        expectedOutput: `Built: JavaPath
Reversed: htaPavaJ`,
      },
    ],
    realWorldApplications: [
      "Building SQL queries, JSON payloads, or HTML templates dynamically.",
    ],
    visualExplanation: {
      summary: "String vs StringBuilder vs StringBuffer comparison.",
      diagramType: "table",
      nodes: [
        { label: "String", detail: "Immutable, thread-safe, O(n²) in loops." },
        { label: "StringBuilder", detail: "Mutable, NOT thread-safe, fastest for loops." },
        { label: "StringBuffer", detail: "Mutable, thread-safe (synchronized), legacy/concurrent use." },
      ],
    },
    commonMistakes: [
      { mistake: "Using `StringBuffer` by default when there is no shared thread access.", fix: "Use `StringBuilder` for single-threaded code." },
    ],
    interviewConcepts: [
      "String vs StringBuilder vs StringBuffer.",
    ],
    quickRevisionNotes: [
      "Single thread + mutations -> `StringBuilder`.",
    ],
    relatedQuestionIds: ["q-06-05"],
  },

  // ================= MODULE 07: OBJECT-ORIENTED PROGRAMMING =================
  {
    id: "lesson-mod07-classes-objects",
    moduleId: "mod-07",
    chapterId: "ch-07-01",
    topicId: "mod07-classes-objects",
    title: "Classes, Objects & Memory Allocation",
    difficulty: "BEGINNER",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod04-defining-calling"],
    introduction:
      "A **class** is a blueprint describing data (fields) and behavior (methods). An **object** is a concrete instance created from that blueprint using `new`.",
    simpleExplanation:
      "A `Car` class is the architectural blueprint; `new Car()` builds an actual car in Heap memory, and your variable holds a reference (remote control) pointing to it.",
    whyItMatters:
      "OOP lets you model real-world entities cleanly and scale large codebases.",
    syntax: `class Car {
    String brand;
    void drive() { System.out.println(brand + " is driving"); }
}
Car myCar = new Car();`,
    codeExamples: [
      {
        title: "Creating and Using Objects",
        code: `class Student {
    String name;
    int score;

    void display() {
        System.out.println(name + ": " + score);
    }
}

public class OopDemo {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Maya";
        s1.score = 94;
        s1.display();
    }
}`,
        lineByLine: [
          { line: "Student s1 = new Student();", explanation: "Allocates a `Student` object on the Heap and stores its reference in `s1` on the Stack." },
          { line: "s1.name = \"Maya\";", explanation: "Sets the instance field on that specific object." },
        ],
        expectedOutput: `Maya: 94`,
      },
    ],
    realWorldApplications: [
      "Domain models: `User`, `Order`, `BankAccount`, `Product`.",
    ],
    visualExplanation: {
      summary: "Reference variable sits on the Stack; the object's fields sit on the Heap.",
      diagramType: "memory",
      nodes: [
        { label: "Stack: s1", detail: "Holds memory address @0x4F2A." },
        { label: "Heap: Student@0x4F2A", detail: "Stores `name=\"Maya\"`, `score=94`." },
      ],
      visualizationId: "vis-objects-constructors",
    },
    commonMistakes: [
      { mistake: "Declaring `Student s1;` without `new Student()` and calling `s1.display()`.", fix: "`s1` is `null` until instantiated with `new`, causing `NullPointerException`." },
    ],
    interviewConcepts: [
      "Class vs Object.",
      "Stack vs Heap allocation for objects.",
    ],
    quickRevisionNotes: [
      "`new` allocates memory on the Heap and invokes the constructor.",
    ],
    relatedQuestionIds: ["q-07-01"],
  },
  {
    id: "lesson-mod07-constructors",
    moduleId: "mod-07",
    chapterId: "ch-07-01",
    topicId: "mod07-constructors",
    title: "Constructors & Constructor Overloading",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod07-classes-objects"],
    introduction:
      "A constructor is a special block invoked automatically when `new` creates an object. It has the exact same name as the class and NO return type (not even `void`).",
    simpleExplanation:
      "Constructors guarantee an object starts in a valid state. You can overload constructors (e.g., no-arg vs parameterized) to offer flexible ways to create objects.",
    whyItMatters:
      "Prevents half-initialized objects and reduces boilerplate setter calls.",
    syntax: `class User {
    String name;
    User() { this("Guest"); }
    User(String name) { this.name = name; }
}`,
    codeExamples: [
      {
        title: "Overloaded Constructors with Chaining",
        code: `class Book {
    String title;
    int pages;

    Book(String title) {
        this(title, 100); // delegates to 2-arg constructor
    }

    Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    void info() {
        System.out.println(title + " (" + pages + " pages)");
    }
}

public class ConstructorDemo {
    public static void main(String[] args) {
        new Book("Clean Java").info();
        new Book("Effective Java", 416).info();
    }
}`,
        lineByLine: [
          { line: "this(title, 100);", explanation: "Calls the 2-parameter constructor; must be the first statement." },
        ],
        expectedOutput: `Clean Java (100 pages)
Effective Java (416 pages)`,
      },
    ],
    realWorldApplications: [
      "Dependency injection via constructors in Spring Boot services.",
    ],
    visualExplanation: {
      summary: "If you write NO constructor, Java supplies a default no-arg constructor; once you write any constructor, the default is no longer auto-generated.",
      diagramType: "flow",
      nodes: [
        { label: "new Book(\"Clean Java\")", detail: "Enters 1-arg constructor -> chains via this(...) -> runs 2-arg constructor." },
      ],
    },
    commonMistakes: [
      { mistake: "Adding `void` before a constructor (`void Book()`).", fix: "That turns it into a regular method, NOT a constructor!" },
    ],
    interviewConcepts: [
      "When does the compiler generate a default constructor?",
      "Constructor chaining with `this(...)`.",
    ],
    quickRevisionNotes: [
      "Constructors have NO return type.",
      "`this(...)` must be the very first line in a constructor.",
    ],
    relatedQuestionIds: ["q-07-02"],
  },
  {
    id: "lesson-mod07-this-keyword",
    moduleId: "mod-07",
    chapterId: "ch-07-01",
    topicId: "mod07-this-keyword",
    title: "The this Keyword",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod07-constructors"],
    introduction:
      "`this` is a reference to the **current object** on which a method or constructor is being executed.",
    simpleExplanation:
      "Three main uses: (1) disambiguating instance fields from parameters (`this.name = name`), (2) chaining constructors (`this(...)`), and (3) returning the current object (`return this;`) for fluent builder APIs.",
    whyItMatters:
      "Essential for clean setters, constructors, and fluent method chaining.",
    syntax: `this.field = field;
this(defaultArg);
return this;`,
    codeExamples: [
      {
        title: "Fluent Method Chaining Using return this",
        code: `class Counter {
    int value = 0;

    Counter add(int n) {
        this.value += n;
        return this;
    }

    void print() {
        System.out.println("Value: " + this.value);
    }
}

public class ThisDemo {
    public static void main(String[] args) {
        new Counter().add(5).add(10).print();
    }
}`,
        lineByLine: [
          { line: "return this;", explanation: "Returns the same Counter instance so `.add(10).print()` can be chained." },
        ],
        expectedOutput: `Value: 15`,
      },
    ],
    realWorldApplications: [
      "`StringBuilder.append().append()` and Builder design patterns.",
    ],
    visualExplanation: {
      summary: "`this` points to the exact Heap object that received the method call.",
      diagramType: "memory",
      nodes: [
        { label: "Inside c1.add(5)", detail: "`this` == address of `c1`." },
      ],
      visualizationId: "vis-this-super",
    },
    commonMistakes: [
      { mistake: "Using `this` inside a `static` method.", fix: "`static` methods belong to the class, not an instance, so `this` does not exist there." },
    ],
    interviewConcepts: [
      "All 3+ uses of `this`.",
      "Why `this` cannot be used in a `static` context.",
    ],
    quickRevisionNotes: [
      "`this` = current instance reference.",
    ],
    relatedQuestionIds: ["q-07-03"],
  },
  {
    id: "lesson-mod07-static",
    moduleId: "mod-07",
    chapterId: "ch-07-01",
    topicId: "mod07-static",
    title: "static Variables, Methods & Blocks",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod07-classes-objects"],
    introduction:
      "Members marked `static` belong to the **class itself** rather than any individual object. All instances share a single copy of a `static` variable.",
    simpleExplanation:
      "Think of `static` as a shared whiteboard in a classroom: every student (object) sees the same whiteboard, whereas each student's notebook (instance field) is private to them.",
    whyItMatters:
      "Powers constants, utility methods (`Math.sqrt`), instance counters, and `main()`.",
    syntax: `class App {
    static int instanceCount = 0;
    static { /* runs once when class loads */ }
    static int doubleIt(int x) { return x * 2; }
}`,
    codeExamples: [
      {
        title: "Tracking Instance Count with a static Variable",
        code: `class Widget {
    static int count = 0;
    Widget() { count++; }
}

public class StaticDemo {
    public static void main(String[] args) {
        new Widget();
        new Widget();
        new Widget();
        System.out.println("Total widgets: " + Widget.count);
    }
}`,
        lineByLine: [
          { line: "static int count = 0;", explanation: "Shared across all `Widget` objects." },
          { line: "Widget.count", explanation: "Accessed via the class name." },
        ],
        expectedOutput: `Total widgets: 3`,
      },
    ],
    realWorldApplications: [
      "Utility classes (`Math`, `Collections`, `Arrays`), shared caches, and counters.",
    ],
    visualExplanation: {
      summary: "Static members live in the Class/Method Area; instance members live per-object on the Heap.",
      diagramType: "memory",
      nodes: [
        { label: "Class Area: Widget.count", detail: "Single shared slot = 3." },
        { label: "Heap: 3 Widget objects", detail: "All increment the same `Widget.count`." },
      ],
    },
    commonMistakes: [
      { mistake: "Accessing an instance field directly from a `static` method.", fix: "Static methods have no `this`; pass an object or make the field static." },
    ],
    interviewConcepts: [
      "Execution order: static blocks run once at class-loading time, before `main` or constructors.",
      "Can `static` methods be overridden? No, they are hidden (resolved at compile time).",
    ],
    quickRevisionNotes: [
      "`static` = class-level, shared, no `this`.",
    ],
    relatedQuestionIds: ["q-07-04"],
  },
  {
    id: "lesson-mod07-encapsulation",
    moduleId: "mod-07",
    chapterId: "ch-07-01",
    topicId: "mod07-encapsulation",
    title: "Encapsulation & Access Modifiers",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod07-this-keyword"],
    introduction:
      "Encapsulation bundles data and methods together while hiding internal state (`private` fields) behind controlled `public` getters and setters.",
    simpleExplanation:
      "You don't let anyone reach into your bank account and set `balance = -5000`. You make `balance` `private` and expose `deposit(amount)` which validates `amount > 0`.",
    whyItMatters:
      "Protects invariants, validates inputs, and lets you change internal representation without breaking callers.",
    syntax: `public class Account {
    private double balance;
    public double getBalance() { return balance; }
    public void deposit(double amt) { if (amt > 0) balance += amt; }
}`,
    codeExamples: [
      {
        title: "Protected BankAccount with Validation",
        code: `class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    public double getBalance() {
        return balance;
    }
}

public class EncapsulationDemo {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount();
        acc.deposit(500);
        acc.deposit(-100); // safely ignored
        System.out.println("Balance: " + acc.getBalance());
    }
}`,
        lineByLine: [
          { line: "private double balance;", explanation: "Cannot be accessed directly from outside `BankAccount`." },
          { line: "if (amount > 0)", explanation: "Enforces business rule inside the setter/mutator." },
        ],
        expectedOutput: `Balance: 500.0`,
      },
    ],
    realWorldApplications: [
      "Every JavaBean, DTO, JPA Entity, and domain model.",
    ],
    visualExplanation: {
      summary: "4 Access Modifiers from strictest to widest: private -> package-private (default) -> protected -> public.",
      diagramType: "table",
      nodes: [
        { label: "private", detail: "Same class only." },
        { label: "(default / package-private)", detail: "Same package only." },
        { label: "protected", detail: "Same package + subclasses anywhere." },
        { label: "public", detail: "Accessible everywhere." },
      ],
    },
    commonMistakes: [
      { mistake: "Making all fields `public` out of laziness.", fix: "Use `private` fields with validated getters/setters." },
    ],
    interviewConcepts: [
      "Visibility matrix of all 4 access modifiers.",
      "Encapsulation vs Abstraction.",
    ],
    quickRevisionNotes: [
      "Keep fields `private`; expose behavior via `public` methods.",
    ],
    relatedQuestionIds: ["q-07-05"],
  },
  {
    id: "lesson-mod07-nested-classes",
    moduleId: "mod-07",
    chapterId: "ch-07-01",
    topicId: "mod07-nested-classes",
    title: "Nested & Inner Classes",
    difficulty: "ADVANCED",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod07-static", "lesson-mod07-encapsulation"],
    introduction:
      "Java lets you define a class inside another class: `static` nested classes (no outer instance needed) and non-static inner classes (tied to an outer instance), plus local and anonymous classes.",
    simpleExplanation:
      "Use a `static` nested class when it's just logically grouped with the outer class (like `Map.Entry` or `User.Builder`). Use a non-static inner class when it needs direct access to the outer object's instance fields.",
    whyItMatters:
      "Used heavily in Builder patterns, iterators, and event listeners.",
    syntax: `class Outer {
    static class StaticNested { }
    class Inner { }
}`,
    codeExamples: [
      {
        title: "Static Nested Class vs Inner Class",
        code: `class Outer {
    private String msg = "OuterInstance";
    static class Helper {
        void greet() { System.out.println("Static Nested Helper"); }
    }
    class Inner {
        void show() { System.out.println("Accessing: " + msg); }
    }
}

public class NestedDemo {
    public static void main(String[] args) {
        Outer.Helper h = new Outer.Helper();
        h.greet();
        Outer o = new Outer();
        Outer.Inner in = o.new Inner();
        in.show();
    }
}`,
        lineByLine: [
          { line: "new Outer.Helper()", explanation: "Static nested class instantiated without an `Outer` object." },
          { line: "o.new Inner()", explanation: "Non-static inner class requires an `Outer` instance." },
        ],
        expectedOutput: `Static Nested Helper
Accessing: OuterInstance`,
      },
    ],
    realWorldApplications: [
      "Builder pattern (`User.Builder`), `HashMap.Node`, and custom `Iterator` implementations.",
    ],
    visualExplanation: {
      summary: "Non-static inner classes hold a hidden reference to `Outer.this`; static nested classes do not.",
      diagramType: "table",
      nodes: [
        { label: "Static Nested Class", detail: "No Outer instance needed; accesses only static outer members." },
        { label: "Non-Static Inner Class", detail: "Needs `outer.new Inner()`; accesses all outer members." },
      ],
    },
    commonMistakes: [
      { mistake: "Using a non-static inner class when `static` would do.", fix: "Non-static inner classes retain a hidden pointer to `Outer`, which can cause memory leaks." },
    ],
    interviewConcepts: [
      "4 kinds of nested classes in Java (static nested, member inner, local, anonymous).",
    ],
    quickRevisionNotes: [
      "Prefer `static class` unless you genuinely need `Outer.this`.",
    ],
    relatedQuestionIds: ["q-07-06"],
  },
];
