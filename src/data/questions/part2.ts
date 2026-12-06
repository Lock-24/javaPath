import type { Question } from "@/types";

export const QUESTIONS_PART_2: Question[] = [
  // ================= MODULE 05: ARRAYS =================
  {
    id: "q-05-01",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Reverse Print an Array",
    description: "Read `n`, followed by `n` integers into an array, and print them in reverse order separated by spaces.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        // Print in reverse
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Reversed elements space-separated",
    constraints: "1 <= n <= 1000",
    sampleInput: "4\n10 20 30 40",
    sampleOutput: "40 30 20 10",
    testCases: [
      { input: "4\n10 20 30 40", expectedOutput: "40 30 20 10" },
      { input: "3\n5 1 9", expectedOutput: "9 1 5", isHidden: true },
    ],
    hints: {
      hint1: "Start index `i` at `n - 1`.",
      hint2: "Loop down while `i >= 0`.",
      hint3: "Print `arr[i]` with a space when `i > 0`.",
    },
    detailedExplanation: "Traversing from `arr.length - 1` down to `0` outputs elements in reverse order in O(n) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        for (int i = n - 1; i >= 0; i--) {
            System.out.print(arr[i] + (i > 0 ? " " : ""));
        }
    }
}`,
    relatedConcepts: ["1D Arrays", "Reverse Traversal"],
    xpReward: 25,
  },
  {
    id: "q-05-02",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Two Sum (Target Pair)",
    description: "Given `n`, `n` integers, and a `target`, print the 0-based indices `i j` (with `i < j`) of the first pair summing to `target`, or `-1` if none exists.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        // Find pair summing to target
    }
}`,
    inputFormat: "n, n integers, target",
    outputFormat: "i j or -1",
    constraints: "2 <= n <= 1000",
    sampleInput: "4\n2 7 11 15\n9",
    sampleOutput: "0 1",
    testCases: [
      { input: "4\n2 7 11 15\n9", expectedOutput: "0 1" },
      { input: "3\n3 2 4\n6", expectedOutput: "1 2", isHidden: true },
      { input: "3\n1 2 3\n10", expectedOutput: "-1", isHidden: true },
    ],
    hints: {
      hint1: "You can check pairs `(i, j)` with `i < j`, or use a `HashMap<Integer, Integer>` for O(n).",
      hint2: "If using nested loops, return/print as soon as `nums[i] + nums[j] == target`.",
      hint3: "Don't forget to print `-1` if no pair is found.",
    },
    detailedExplanation: "Using a `HashMap` of value -> index finds the complement `target - nums[i]` in O(n) time.",
    optimizedSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int need = target - nums[i];
            if (seen.containsKey(need)) {
                System.out.println(seen.get(need) + " " + i);
                return;
            }
            seen.put(nums[i], i);
        }
        System.out.println(-1);
    }
}`,
    relatedConcepts: ["Arrays", "HashMap", "Two Sum"],
    xpReward: 50,
  },
  {
    id: "q-05-03",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Matrix Diagonal Sum",
    description: "Read `n` and an `n x n` integer matrix, and print the sum of its primary diagonal (`mat[i][i]`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                mat[r][c] = sc.nextInt();
        // Compute primary diagonal sum
    }
}`,
    inputFormat: "n followed by n*n integers",
    outputFormat: "Single integer sum",
    constraints: "1 <= n <= 100",
    sampleInput: "3\n1 2 3\n4 5 6\n7 8 9",
    sampleOutput: "15",
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "15" },
      { input: "2\n10 20\n30 40", expectedOutput: "50", isHidden: true },
    ],
    hints: {
      hint1: "Primary diagonal elements have `row == col`.",
      hint2: "You only need a single loop `for (int i = 0; i < n; i++)`.",
      hint3: "Add `mat[i][i]` to `sum`.",
    },
    detailedExplanation: "Accessing `mat[i][i]` in one loop computes the primary diagonal sum in O(n) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                mat[r][c] = sc.nextInt();
        int sum = 0;
        for (int i = 0; i < n; i++) sum += mat[i][i];
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["2D Arrays", "Matrix"],
    xpReward: 30,
  },
  {
    id: "q-05-04",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Jagged Array Row Lengths",
    description: "What does this jagged array snippet print?",
    codeSnippet: `int[][] a = new int[2][];
a[0] = new int[]{10, 20};
a[1] = new int[]{30, 40, 50};
System.out.println(a.length + " " + a[1].length);`,
    expectedTextAnswer: "2 3",
    inputFormat: "None",
    outputFormat: "Two integers",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "2 3",
    testCases: [],
    hints: {
      hint1: "`a.length` is the number of rows.",
      hint2: "`a[1].length` is the length of the second row.",
      hint3: "2 rows, second row has 3 elements -> `2 3`.",
    },
    detailedExplanation: "`a` has 2 row references, and `a[1]` points to a 3-element array.",
    optimizedSolution: "// Output: 2 3",
    relatedConcepts: ["Jagged Arrays"],
    xpReward: 20,
  },
  {
    id: "q-05-05",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Sort and Find K-th Smallest",
    description: "Read `n`, `n` integers, and `k` (1-indexed), then print the `k`-th smallest element using `Arrays.sort()`.",
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();
        // Sort and print k-th smallest
    }
}`,
    inputFormat: "n, n integers, k",
    outputFormat: "k-th smallest integer",
    constraints: "1 <= k <= n <= 1000",
    sampleInput: "5\n40 10 50 20 30\n2",
    sampleOutput: "20",
    testCases: [
      { input: "5\n40 10 50 20 30\n2", expectedOutput: "20" },
      { input: "4\n9 3 7 1\n1", expectedOutput: "1", isHidden: true },
    ],
    hints: {
      hint1: "Sort with `Arrays.sort(arr)`.",
      hint2: "Since `k` is 1-indexed, which 0-based index is it?",
      hint3: "`arr[k - 1]`.",
    },
    detailedExplanation: "`Arrays.sort(arr)` sorts ascending in O(n log n); the k-th smallest element is at `arr[k - 1]`.",
    optimizedSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();
        Arrays.sort(arr);
        System.out.println(arr[k - 1]);
    }
}`,
    relatedConcepts: ["Arrays.sort"],
    xpReward: 30,
  },

  // ================= MODULE 06: STRING =================
  {
    id: "q-06-01",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "String Pool vs new String",
    description: "What is the output of this code?",
    codeSnippet: `String s1 = "Java";
String s2 = "Java";
String s3 = new String("Java");
System.out.println((s1 == s2) + " " + (s1 == s3) + " " + s1.equals(s3));`,
    expectedTextAnswer: "true false true",
    inputFormat: "None",
    outputFormat: "Three booleans",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "true false true",
    testCases: [],
    hints: {
      hint1: "`s1` and `s2` are literals in the String Constant Pool.",
      hint2: "`s3` is forced onto the general Heap by `new String(...)`.",
      hint3: "`s1 == s2` is true, `s1 == s3` is false, `s1.equals(s3)` is true.",
    },
    detailedExplanation: "Pooled literals share the same reference (`==` true), `new String()` creates a new object (`==` false), and `.equals()` compares characters (`true`).",
    optimizedSolution: "// Output: true false true",
    relatedConcepts: ["String Constant Pool", "== vs equals"],
    xpReward: 20,
  },
  {
    id: "q-06-02",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Safe String Comparison",
    description: "If `String role = null;`, which expression avoids a `NullPointerException`?",
    options: [
      "\"ADMIN\".equals(role)",
      "role.equals(\"ADMIN\")",
      "role.compareTo(\"ADMIN\") == 0",
      "role.equalsIgnoreCase(\"ADMIN\")",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "\"ADMIN\".equals(role)",
    testCases: [],
    hints: {
      hint1: "Calling any instance method on a `null` reference throws `NullPointerException`.",
      hint2: "Call `.equals()` on the non-null literal instead!",
      hint3: "`\"ADMIN\".equals(role)` safely returns `false`.",
    },
    detailedExplanation: "Yoda-style `\"ADMIN\".equals(role)` guarantees the receiver is non-null and returns `false` when `role` is `null`.",
    optimizedSolution: "// Correct Answer: \"ADMIN\".equals(role)",
    relatedConcepts: ["NullPointerException", "equals()"],
    xpReward: 20,
  },
  {
    id: "q-06-03",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "String Immutability Check",
    description: "What is printed by `String s = \"hello\"; s.toUpperCase(); System.out.println(s);`?",
    codeSnippet: `String s = "hello";
s.toUpperCase();
System.out.println(s);`,
    expectedTextAnswer: "hello",
    inputFormat: "None",
    outputFormat: "String",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "hello",
    testCases: [],
    hints: {
      hint1: "Strings are immutable.",
      hint2: "`s.toUpperCase()` returns a new String, which is not assigned back to `s`.",
      hint3: "`s` is still `hello`.",
    },
    detailedExplanation: "Because `String` is immutable and the return value of `toUpperCase()` wasn't reassigned, `s` remains `\"hello\"`.",
    optimizedSolution: "// Output: hello",
    relatedConcepts: ["Immutability"],
    xpReward: 15,
  },
  {
    id: "q-06-04",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Palindrome String Check",
    description: "Read a single word from stdin and print `true` if it is a palindrome (case-insensitive), else `false`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next().toLowerCase();
        // Check palindrome
    }
}`,
    inputFormat: "Single word s",
    outputFormat: "true or false",
    constraints: "1 <= s.length() <= 1000",
    sampleInput: "Racecar",
    sampleOutput: "true",
    testCases: [
      { input: "Racecar", expectedOutput: "true" },
      { input: "Java", expectedOutput: "false", isHidden: true },
      { input: "madam", expectedOutput: "true", isHidden: true },
    ],
    hints: {
      hint1: "Use two pointers `l = 0`, `r = s.length() - 1`.",
      hint2: "Compare `s.charAt(l)` and `s.charAt(r)` while `l < r`.",
      hint3: "If any pair differs, print `false` and return.",
    },
    detailedExplanation: "Two-pointer comparison checks palindrome in O(n) time and O(1) extra space.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next().toLowerCase();
        int l = 0, r = s.length() - 1;
        boolean ok = true;
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) {
                ok = false;
                break;
            }
        }
        System.out.println(ok);
    }
}`,
    relatedConcepts: ["charAt", "Two Pointers"],
    xpReward: 30,
  },
  {
    id: "q-06-05",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Reverse Words Order",
    description: "Read a line of space-separated words and print the words in reverse order (e.g., `Learn Java Daily` -> `Daily Java Learn`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine().trim();
        // Split and rebuild in reverse using StringBuilder
    }
}`,
    inputFormat: "Single line of words",
    outputFormat: "Words in reverse order",
    constraints: "1 <= length <= 1000",
    sampleInput: "Learn Java Daily",
    sampleOutput: "Daily Java Learn",
    testCases: [
      { input: "Learn Java Daily", expectedOutput: "Daily Java Learn" },
      { input: "Hello World", expectedOutput: "World Hello", isHidden: true },
    ],
    hints: {
      hint1: "Split on whitespace with `line.split(\"\\\\s+\")`.",
      hint2: "Append words from `words.length - 1` down to `0` into a `StringBuilder`.",
      hint3: "Print `sb.toString()`.",
    },
    detailedExplanation: "`StringBuilder` builds the reversed sentence in O(n) time without creating intermediate String garbage.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine().trim();
        String[] words = line.split("\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            sb.append(words[i]);
            if (i > 0) sb.append(" ");
        }
        System.out.println(sb.toString());
    }
}`,
    relatedConcepts: ["StringBuilder", "split"],
    xpReward: 35,
  },

  // ================= MODULE 07: OBJECT-ORIENTED PROGRAMMING =================
  {
    id: "q-07-01",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Rectangle Area Class",
    description: "Create a `Rectangle` class with `width` and `height` fields and an `area()` method. Read `w` and `h` from stdin and print the area.",
    starterCode: `import java.util.Scanner;

class Rectangle {
    // fields and area() method
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int w = sc.nextInt(), h = sc.nextInt();
        // create Rectangle and print area()
    }
}`,
    inputFormat: "Two integers w and h",
    outputFormat: "w * h",
    constraints: "1 <= w, h <= 10000",
    sampleInput: "5 8",
    sampleOutput: "40",
    testCases: [
      { input: "5 8", expectedOutput: "40" },
      { input: "12 3", expectedOutput: "36", isHidden: true },
    ],
    hints: {
      hint1: "Add `int width, height;` and `int area() { return width * height; }` to `Rectangle`.",
      hint2: "Instantiate `Rectangle r = new Rectangle();`.",
      hint3: "Set `r.width = w; r.height = h;` and print `r.area()`.",
    },
    detailedExplanation: "Encapsulating `width`, `height`, and `area()` inside `Rectangle` models the domain entity cleanly.",
    optimizedSolution: `import java.util.Scanner;

class Rectangle {
    int width, height;
    Rectangle(int w, int h) { width = w; height = h; }
    int area() { return width * height; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Rectangle r = new Rectangle(sc.nextInt(), sc.nextInt());
        System.out.println(r.area());
    }
}`,
    relatedConcepts: ["Classes", "Objects"],
    xpReward: 25,
  },
  {
    id: "q-07-02",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Constructor with Return Type Bug",
    description: "Why does `new Box(5)` fail to compile here? Fix it so it prints `5`.",
    starterCode: `class Box {
    int size;
    void Box(int s) { size = s; }
}

public class Main {
    public static void main(String[] args) {
        Box b = new Box(5);
        System.out.println(b.size);
    }
}`,
    inputFormat: "None",
    outputFormat: "5",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "5",
    testCases: [{ input: "", expectedOutput: "5" }],
    hints: {
      hint1: "Constructors NEVER have a return type—not even `void`!",
      hint2: "`void Box(int s)` is treated as a regular method, so `Box` only has the default no-arg constructor.",
      hint3: "Remove `void`: `Box(int s) { size = s; }`.",
    },
    detailedExplanation: "Removing `void` turns `Box(int s)` back into a real constructor.",
    optimizedSolution: `class Box {
    int size;
    Box(int s) { size = s; }
}

public class Main {
    public static void main(String[] args) {
        Box b = new Box(5);
        System.out.println(b.size);
    }
}`,
    relatedConcepts: ["Constructors"],
    xpReward: 25,
  },
  {
    id: "q-07-03",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Shadowing Without this",
    description: "What does this code print?",
    codeSnippet: `class Item {
    int price = 10;
    Item(int price) {
        price = price; // forgot 'this.'
    }
}
public class Main {
    public static void main(String[] args) {
        System.out.println(new Item(99).price);
    }
}`,
    expectedTextAnswer: "10",
    inputFormat: "None",
    outputFormat: "Integer",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "10",
    testCases: [],
    hints: {
      hint1: "`price = price;` assigns the parameter to itself!",
      hint2: "The instance field `this.price` is never modified.",
      hint3: "It stays at its initial value `10`.",
    },
    detailedExplanation: "Without `this.price = price`, the parameter shadows the instance field, leaving `this.price` at `10`.",
    optimizedSolution: "// Output: 10",
    relatedConcepts: ["this keyword", "Variable Shadowing"],
    xpReward: 20,
  },
  {
    id: "q-07-04",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Shared Static Counter",
    description: "What does this program print?",
    codeSnippet: `class Node {
    static int count = 0;
    int id;
    Node() { id = ++count; }
}
public class Main {
    public static void main(String[] args) {
        Node a = new Node();
        Node b = new Node();
        System.out.println(a.id + " " + b.id + " " + Node.count);
    }
}`,
    expectedTextAnswer: "1 2 2",
    inputFormat: "None",
    outputFormat: "Three integers",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "1 2 2",
    testCases: [],
    hints: {
      hint1: "`count` is `static`, so both `a` and `b` share it.",
      hint2: "`new Node()` for `a` increments `count` to 1 (`a.id = 1`).",
      hint3: "`new Node()` for `b` increments `count` to 2 (`b.id = 2`).",
    },
    detailedExplanation: "Static `count` is shared across all `Node` instances, while `id` is per-instance.",
    optimizedSolution: "// Output: 1 2 2",
    relatedConcepts: ["static variables"],
    xpReward: 25,
  },
  {
    id: "q-07-05",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Encapsulation Best Practice",
    description: "How is encapsulation properly implemented in a Java class?",
    options: [
      "Declare fields `private` and provide `public` getters/setters with validation",
      "Declare all fields `public static`",
      "Put all code inside `main`",
      "Avoid writing methods in data classes",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "Declare fields `private` and provide `public` getters/setters with validation",
    testCases: [],
    hints: {
      hint1: "Encapsulation is about data hiding.",
      hint2: "Use the strictest modifier for fields.",
      hint3: "`private` fields + `public` controlled methods.",
    },
    detailedExplanation: "Hiding state behind `private` fields and exposing validated `public` methods protects object invariants.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Encapsulation", "Access Modifiers"],
    xpReward: 15,
  },
  {
    id: "q-07-06",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Instantiating a Static Nested Class",
    description: "Given `class Outer { static class Inner {} }`, how do you instantiate `Inner` from outside `Outer`?",
    options: [
      "new Outer.Inner()",
      "new Outer().new Inner()",
      "Outer.new Inner()",
      "new Inner()",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "new Outer.Inner()",
    testCases: [],
    hints: {
      hint1: "A `static` nested class does NOT need an instance of `Outer`.",
      hint2: "Access it using `Outer.Inner`.",
      hint3: "`new Outer.Inner()`.",
    },
    detailedExplanation: "Static nested classes are instantiated via `new Outer.Inner()`, whereas non-static inner classes require `outerObj.new Inner()`.",
    optimizedSolution: "// Correct Answer: new Outer.Inner()",
    relatedConcepts: ["Static Nested Class"],
    xpReward: 30,
  },

  // ================= MODULE 08: INHERITANCE =================
  {
    id: "q-08-01",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Root of All Java Classes",
    description: "Which class does every Java class implicitly extend if no `extends` clause is written?",
    options: ["java.lang.Object", "java.lang.Class", "java.lang.System", "java.util.Base"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "java.lang.Object",
    testCases: [],
    hints: {
      hint1: "It provides `toString()`, `equals()`, and `hashCode()`.",
      hint2: "It lives in `java.lang`.",
      hint3: "`java.lang.Object`.",
    },
    detailedExplanation: "`java.lang.Object` is the root of the Java class hierarchy.",
    optimizedSolution: "// Correct Answer: java.lang.Object",
    relatedConcepts: ["Object class", "Inheritance"],
    xpReward: 15,
  },
  {
    id: "q-08-02",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Constructor Chaining Order",
    description: "What does this inheritance snippet print?",
    codeSnippet: `class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { System.out.print("C"); } }
public class Main {
    public static void main(String[] args) { new C(); }
}`,
    expectedTextAnswer: "ABC",
    inputFormat: "None",
    outputFormat: "String",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "ABC",
    testCases: [],
    hints: {
      hint1: "Each constructor implicitly calls `super()` as its first step.",
      hint2: "So `C()` calls `B()`, which calls `A()`.",
      hint3: "`A` prints first, then `B`, then `C` -> `ABC`.",
    },
    detailedExplanation: "Constructor chaining executes top-down from the highest superclass (`A`) to the subclass (`C`).",
    optimizedSolution: "// Output: ABC",
    relatedConcepts: ["super()", "Constructor Chaining"],
    xpReward: 25,
  },
  {
    id: "q-08-03",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "Methods That Cannot Be Overridden",
    description: "Which kind of method CANNOT be overridden in a subclass?",
    options: [
      "`private`, `static`, and `final` methods",
      "`protected` methods",
      "`public` methods",
      "`abstract` methods",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "`private`, `static`, and `final` methods",
    testCases: [],
    hints: {
      hint1: "`private` is invisible to subclasses; `final` forbids overriding; `static` belongs to the class.",
      hint2: "All three cannot participate in runtime overriding.",
      hint3: "Option 1.",
    },
    detailedExplanation: "`private` methods aren't inherited, `final` methods cannot be overridden, and `static` methods are hidden (resolved at compile time) rather than overridden.",
    optimizedSolution: "// Correct Answer: private, static, and final methods",
    relatedConcepts: ["Overriding", "final", "static"],
    xpReward: 25,
  },
  {
    id: "q-08-04",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Dynamic Dispatch vs Field Hiding",
    description: "What does this program print? (Pay close attention to method vs field!)",
    codeSnippet: `class Base {
    int x = 10;
    int getX() { return x; }
}
class Sub extends Base {
    int x = 20;
    @Override int getX() { return x; }
}
public class Main {
    public static void main(String[] args) {
        Base b = new Sub();
        System.out.println(b.x + " " + b.getX());
    }
}`,
    expectedTextAnswer: "10 20",
    inputFormat: "None",
    outputFormat: "Two integers",
    constraints: "N/A",
    sampleInput: "",
    sampleOutput: "10 20",
    testCases: [],
    hints: {
      hint1: "Methods are dynamically dispatched based on the runtime object (`Sub`).",
      hint2: "Fields are NOT polymorphic—they resolve by the reference type (`Base`)!",
      hint3: "`b.x` is 10, `b.getX()` is 20 -> `10 20`.",
    },
    detailedExplanation: "In Java, fields are resolved at compile time using the reference type (`Base.x = 10`), while overridden methods use dynamic dispatch (`Sub.getX() = 20`).",
    optimizedSolution: "// Output: 10 20",
    relatedConcepts: ["Dynamic Method Dispatch", "Field Hiding"],
    xpReward: 40,
  },
  {
    id: "q-08-05",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Abstract Shape Hierarchy",
    description: "Create an abstract class `Shape` with `abstract int area();` and a concrete `Square` subclass taking `side`. Read `side` from stdin and print `s.area()` via a `Shape` reference.",
    starterCode: `import java.util.Scanner;

abstract class Shape {
    abstract int area();
}

// Define Square extending Shape

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int side = sc.nextInt();
        // Shape s = new Square(side);
        // System.out.println(s.area());
    }
}`,
    inputFormat: "Integer side",
    outputFormat: "side * side",
    constraints: "1 <= side <= 1000",
    sampleInput: "6",
    sampleOutput: "36",
    testCases: [
      { input: "6", expectedOutput: "36" },
      { input: "11", expectedOutput: "121", isHidden: true },
    ],
    hints: {
      hint1: "`class Square extends Shape { int side; Square(int s) { side = s; } ... }`",
      hint2: "Override `int area() { return side * side; }`.",
      hint3: "Assign `Shape s = new Square(side);` and print `s.area()`.",
    },
    detailedExplanation: "Abstract classes define a contract while allowing polymorphic references (`Shape s = new Square(side)`).",
    optimizedSolution: `import java.util.Scanner;

abstract class Shape {
    abstract int area();
}

class Square extends Shape {
    int side;
    Square(int side) { this.side = side; }
    @Override int area() { return side * side; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Shape s = new Square(sc.nextInt());
        System.out.println(s.area());
    }
}`,
    relatedConcepts: ["abstract class", "Polymorphism"],
    xpReward: 30,
  },
  {
    id: "q-08-06",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "equals() and hashCode() Contract",
    description: "If `a.equals(b)` returns `true`, what MUST be true about `hashCode()`?",
    options: [
      "a.hashCode() == b.hashCode()",
      "a.hashCode() != b.hashCode()",
      "a == b must also be true",
      "There is no requirement on hashCode()",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "a.hashCode() == b.hashCode()",
    testCases: [],
    hints: {
      hint1: "`HashMap` and `HashSet` use `hashCode()` first to pick a bucket, then `equals()`.",
      hint2: "If equal objects had different hash codes, `HashSet.contains()` would fail!",
      hint3: "Equal objects MUST have equal hash codes.",
    },
    detailedExplanation: "The Java Object contract requires: `a.equals(b)` => `a.hashCode() == b.hashCode()`.",
    optimizedSolution: "// Correct Answer: a.hashCode() == b.hashCode()",
    relatedConcepts: ["equals", "hashCode"],
    xpReward: 30,
  },
];
