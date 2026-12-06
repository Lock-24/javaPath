import type { VisualizationScenario } from "@/types";

export const VISUALIZATIONS_PART_1: VisualizationScenario[] = [
  {
    id: "vis-variables-memory",
    title: "Variables & Memory Allocation",
    category: "Memory & Types",
    moduleId: "mod-02",
    description: "Watch how local variables are allocated in a Stack Frame and destroyed when a block exits.",
    code: `public class Main {
    public static void main(String[] args) {
        int score = 85;
        if (score >= 80) {
            int bonus = 10;
            score = score + bonus;
        }
        System.out.println(score);
    }
}`,
    steps: [
      {
        stepNumber: 1,
        title: "Enter main() Stack Frame",
        explanation: "JVM creates a stack frame for main().",
        activeLine: 2,
        stackFrames: [{ method: "main()", variables: [] }],
      },
      {
        stepNumber: 2,
        title: "Allocate int score = 85",
        explanation: "32-bit primitive `score` is stored directly in main()'s stack frame.",
        activeLine: 3,
        stackFrames: [{ method: "main()", variables: [{ name: "score", type: "int", value: "85", highlight: true }] }],
      },
      {
        stepNumber: 3,
        title: "Enter if-block & allocate bonus",
        explanation: "`score >= 80` is true. `bonus = 10` is allocated inside the block scope.",
        activeLine: 5,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "score", type: "int", value: "85" },
              { name: "bonus", type: "int", value: "10", highlight: true },
            ],
          },
        ],
      },
      {
        stepNumber: 4,
        title: "Update score = 95",
        explanation: "`score` updates in-place to 95.",
        activeLine: 6,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "score", type: "int", value: "95", highlight: true },
              { name: "bonus", type: "int", value: "10" },
            ],
          },
        ],
      },
      {
        stepNumber: 5,
        title: "Exit if-block (bonus out of scope)",
        explanation: "`bonus` is popped/reclaimed when the `{}` block ends; `score` prints 95.",
        activeLine: 8,
        stackFrames: [{ method: "main()", variables: [{ name: "score", type: "int", value: "95" }] }],
        consoleOutput: "95",
      },
    ],
  },
  {
    id: "vis-primitives-memory",
    title: "Primitive vs Reference Types",
    category: "Memory & Types",
    moduleId: "mod-02",
    description: "Compare copying a primitive value vs copying an object reference.",
    code: `int a = 10;
int b = a;
b = 20;
int[] arr1 = {1, 2};
int[] arr2 = arr1;
arr2[0] = 99;`,
    steps: [
      {
        stepNumber: 1,
        title: "Primitive a = 10, b = a",
        explanation: "`b` gets an independent copy of `10`.",
        activeLine: 2,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "a", type: "int", value: "10" },
              { name: "b", type: "int", value: "10", highlight: true },
            ],
          },
        ],
      },
      {
        stepNumber: 2,
        title: "Mutate b = 20",
        explanation: "Changing `b` does NOT affect `a`.",
        activeLine: 3,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "a", type: "int", value: "10" },
              { name: "b", type: "int", value: "20", highlight: true },
            ],
          },
        ],
      },
      {
        stepNumber: 3,
        title: "Create array & copy reference",
        explanation: "`arr1` and `arr2` on the Stack both hold `@0x1A` pointing to the SAME Heap array.",
        activeLine: 5,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "arr1", type: "int[]", value: "@0x1A" },
              { name: "arr2", type: "int[]", value: "@0x1A", highlight: true },
            ],
          },
        ],
        heapObjects: [{ id: "@0x1A", label: "int[2]", type: "Array", fields: [{ name: "[0]", value: "1" }, { name: "[1]", value: "2" }] }],
      },
      {
        stepNumber: 4,
        title: "Mutate arr2[0] = 99",
        explanation: "Both `arr1[0]` and `arr2[0]` now see `99` because they point to `@0x1A`.",
        activeLine: 6,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "arr1", type: "int[]", value: "@0x1A" },
              { name: "arr2", type: "int[]", value: "@0x1A" },
            ],
          },
        ],
        heapObjects: [{ id: "@0x1A", label: "int[2]", type: "Array", fields: [{ name: "[0]", value: "99" }, { name: "[1]", value: "2" }], highlight: true }],
      },
    ],
  },
  {
    id: "vis-int-char",
    title: "Integer & Character Representation",
    category: "Memory & Types",
    moduleId: "mod-02",
    description: "See how `char` is stored as a 16-bit UTF-16 numeric code point and interacts with `int`.",
    code: `char letter = 'A';
int code = letter;
char next = (char) (letter + 1);
System.out.println(code + " -> " + next);`,
    steps: [
      {
        stepNumber: 1,
        title: "Store char 'A' (65)",
        explanation: "`'A'` is stored in 16 bits as Unicode value `65` (`0x0041`).",
        activeLine: 1,
        stackFrames: [{ method: "main()", variables: [{ name: "letter", type: "char", value: "'A' (65)", highlight: true }] }],
      },
      {
        stepNumber: 2,
        title: "Widening char -> int",
        explanation: "`char` widens automatically to 32-bit `int` `65`.",
        activeLine: 2,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "letter", type: "char", value: "'A' (65)" },
              { name: "code", type: "int", value: "65", highlight: true },
            ],
          },
        ],
      },
      {
        stepNumber: 3,
        title: "Arithmetic & Explicit Cast",
        explanation: "`letter + 1` promotes to `int` 66, then `(char) 66` becomes `'B'`.",
        activeLine: 3,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "code", type: "int", value: "65" },
              { name: "next", type: "char", value: "'B' (66)", highlight: true },
            ],
          },
        ],
        consoleOutput: "65 -> B",
      },
    ],
  },
  {
    id: "vis-operators-expr",
    title: "Operators & Expressions",
    category: "Operators & Control Flow",
    moduleId: "mod-02",
    description: "Step through pre/post increment and operator precedence.",
    code: `int x = 5;
int a = x++;
int b = ++x;
int c = 2 + 3 * 4;`,
    steps: [
      {
        stepNumber: 1,
        title: "Initialize x = 5",
        explanation: "`x` starts at 5.",
        activeLine: 1,
        stackFrames: [{ method: "main()", variables: [{ name: "x", type: "int", value: "5", highlight: true }] }],
      },
      {
        stepNumber: 2,
        title: "Post-increment: a = x++",
        explanation: "`a` receives old value `5`, THEN `x` increments to `6`.",
        activeLine: 2,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "x", type: "int", value: "6", highlight: true },
              { name: "a", type: "int", value: "5", highlight: true },
            ],
          },
        ],
      },
      {
        stepNumber: 3,
        title: "Pre-increment: b = ++x",
        explanation: "`x` increments to `7` FIRST, then `b` receives `7`.",
        activeLine: 3,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "x", type: "int", value: "7", highlight: true },
              { name: "a", type: "int", value: "5" },
              { name: "b", type: "int", value: "7", highlight: true },
            ],
          },
        ],
      },
      {
        stepNumber: 4,
        title: "Precedence: 2 + 3 * 4",
        explanation: "`3 * 4` (12) evaluates before `2 + 12` -> `c = 14`.",
        activeLine: 4,
        stackFrames: [
          {
            method: "main()",
            variables: [
              { name: "x", type: "int", value: "7" },
              { name: "c", type: "int", value: "14", highlight: true },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "vis-conditionals",
    title: "Conditional Statements (if-else)",
    category: "Operators & Control Flow",
    moduleId: "mod-03",
    description: "Trace how an if / else-if / else chain evaluates top-to-bottom and exits after the first match.",
    code: `int temp = 28;
if (temp > 35) {
    System.out.println("Hot");
} else if (temp >= 20) {
    System.out.println("Warm");
} else {
    System.out.println("Cold");
}`,
    steps: [
      {
        stepNumber: 1,
        title: "Set temp = 28",
        explanation: "Variable `temp` is initialized to 28.",
        activeLine: 1,
        stackFrames: [{ method: "main()", variables: [{ name: "temp", type: "int", value: "28", highlight: true }] }],
      },
      {
        stepNumber: 2,
        title: "Check temp > 35 (false)",
        explanation: "28 > 35 is false; skip first branch.",
        activeLine: 2,
        stackFrames: [{ method: "main()", variables: [{ name: "temp", type: "int", value: "28" }] }],
      },
      {
        stepNumber: 3,
        title: "Check temp >= 20 (true)",
        explanation: "28 >= 20 is true! Enter this branch and skip `else`.",
        activeLine: 5,
        stackFrames: [{ method: "main()", variables: [{ name: "temp", type: "int", value: "28" }] }],
        consoleOutput: "Warm",
      },
    ],
  },
  {
    id: "vis-loops",
    title: "Loops (for Iteration Trace)",
    category: "Operators & Control Flow",
    moduleId: "mod-03",
    description: "Watch loop counter `i` and accumulator `sum` update across iterations.",
    code: `int sum = 0;
for (int i = 1; i <= 3; i++) {
    sum += i;
}
System.out.println(sum);`,
    steps: [
      {
        stepNumber: 1,
        title: "Initialize sum = 0, i = 1",
        explanation: "Loop header initializes `i = 1`; `1 <= 3` is true.",
        activeLine: 2,
        stackFrames: [{ method: "main()", variables: [{ name: "sum", type: "int", value: "0" }, { name: "i", type: "int", value: "1", highlight: true }] }],
      },
      {
        stepNumber: 2,
        title: "Iteration 1: sum = 1",
        explanation: "`sum += 1` -> `sum = 1`, then `i++` makes `i = 2`.",
        activeLine: 3,
        stackFrames: [{ method: "main()", variables: [{ name: "sum", type: "int", value: "1", highlight: true }, { name: "i", type: "int", value: "2" }] }],
      },
      {
        stepNumber: 3,
        title: "Iteration 2: sum = 3",
        explanation: "`sum += 2` -> `sum = 3`, then `i++` makes `i = 3`.",
        activeLine: 3,
        stackFrames: [{ method: "main()", variables: [{ name: "sum", type: "int", value: "3", highlight: true }, { name: "i", type: "int", value: "3" }] }],
      },
      {
        stepNumber: 4,
        title: "Iteration 3: sum = 6, Loop Exits",
        explanation: "`sum += 3` -> `sum = 6`, `i` becomes 4 (`4 <= 3` is false) -> loop ends.",
        activeLine: 5,
        stackFrames: [{ method: "main()", variables: [{ name: "sum", type: "int", value: "6", highlight: true }] }],
        consoleOutput: "6",
      },
    ],
  },
  {
    id: "vis-method-call-stack",
    title: "Method-Call Stack",
    category: "Methods & Stack",
    moduleId: "mod-04",
    description: "Visualize LIFO (Last-In, First-Out) pushing and popping of method calls.",
    code: `static int dbl(int n) { return n * 2; }
static int calc(int x) { return dbl(x) + 1; }
public static void main(String[] args) {
    int res = calc(5);
}`,
    steps: [
      {
        stepNumber: 1,
        title: "main() calls calc(5)",
        explanation: "`main()` pauses and pushes `calc(x=5)` onto the call stack.",
        activeLine: 4,
        stackFrames: [
          { method: "calc(x=5)", variables: [{ name: "x", type: "int", value: "5", highlight: true }] },
          { method: "main()", variables: [] },
        ],
      },
      {
        stepNumber: 2,
        title: "calc() calls dbl(5)",
        explanation: "`calc()` pauses and pushes `dbl(n=5)` onto the top of the stack.",
        activeLine: 2,
        stackFrames: [
          { method: "dbl(n=5)", variables: [{ name: "n", type: "int", value: "5", highlight: true }] },
          { method: "calc(x=5)", variables: [{ name: "x", type: "int", value: "5" }] },
          { method: "main()", variables: [] },
        ],
      },
      {
        stepNumber: 3,
        title: "dbl() returns 10 -> popped",
        explanation: "`dbl()` pops and returns `10` to `calc()`, which computes `10 + 1 = 11`.",
        activeLine: 2,
        stackFrames: [
          { method: "calc(x=5)", variables: [{ name: "x", type: "int", value: "5" }, { name: "return", type: "int", value: "11", highlight: true }] },
          { method: "main()", variables: [] },
        ],
      },
      {
        stepNumber: 4,
        title: "calc() returns 11 -> main() resumes",
        explanation: "`calc()` pops; `main()` stores `res = 11`.",
        activeLine: 4,
        stackFrames: [{ method: "main()", variables: [{ name: "res", type: "int", value: "11", highlight: true }] }],
      },
    ],
  },
  {
    id: "vis-stack-frames",
    title: "Stack Frames & Pass-by-Value",
    category: "Methods & Stack",
    moduleId: "mod-04",
    description: "See why modifying a primitive parameter in a child stack frame does not affect the caller's frame.",
    code: `static void bump(int x) {
    x = x + 10;
}
public static void main(String[] args) {
    int a = 5;
    bump(a);
}`,
    steps: [
      {
        stepNumber: 1,
        title: "main() creates a = 5",
        explanation: "`a` is 5 in `main()`'s frame.",
        activeLine: 5,
        stackFrames: [{ method: "main()", variables: [{ name: "a", type: "int", value: "5", highlight: true }] }],
      },
      {
        stepNumber: 2,
        title: "bump(a) copies 5 into x",
        explanation: "A brand-new frame for `bump()` receives a copy `x = 5`.",
        activeLine: 1,
        stackFrames: [
          { method: "bump()", variables: [{ name: "x", type: "int", value: "5", highlight: true }] },
          { method: "main()", variables: [{ name: "a", type: "int", value: "5" }] },
        ],
      },
      {
        stepNumber: 3,
        title: "x becomes 15 in bump()",
        explanation: "Only `bump()`'s local `x` changes; `main()`'s `a` is untouched.",
        activeLine: 2,
        stackFrames: [
          { method: "bump()", variables: [{ name: "x", type: "int", value: "15", highlight: true }] },
          { method: "main()", variables: [{ name: "a", type: "int", value: "5" }] },
        ],
      },
      {
        stepNumber: 4,
        title: "bump() frame popped",
        explanation: "`x` disappears; `main()` still has `a = 5`.",
        activeLine: 6,
        stackFrames: [{ method: "main()", variables: [{ name: "a", type: "int", value: "5" }] }],
      },
    ],
  },
  {
    id: "vis-arrays",
    title: "1D Arrays in Memory",
    category: "Arrays & Strings",
    moduleId: "mod-05",
    description: "Inspect zero-based indexing and in-place element updates on a 1D array.",
    code: `int[] nums = {10, 20, 30, 40};
nums[2] = 99;
int x = nums[2];`,
    steps: [
      {
        stepNumber: 1,
        title: "Allocate int[4] on Heap",
        explanation: "Contiguous slots 0..3 are initialized to {10, 20, 30, 40}.",
        activeLine: 1,
        arrayCells: [{ name: "nums", cells: [{ index: "0", value: "10" }, { index: "1", value: "20" }, { index: "2", value: "30" }, { index: "3", value: "40" }] }],
      },
      {
        stepNumber: 2,
        title: "Update nums[2] = 99",
        explanation: "Direct O(1) offset jump to index 2 overwrites `30` with `99`.",
        activeLine: 2,
        arrayCells: [{ name: "nums", cells: [{ index: "0", value: "10" }, { index: "1", value: "20" }, { index: "2", value: "99", active: true }, { index: "3", value: "40" }] }],
      },
      {
        stepNumber: 3,
        title: "Read x = nums[2]",
        explanation: "Reads `99` into stack variable `x`.",
        activeLine: 3,
        stackFrames: [{ method: "main()", variables: [{ name: "x", type: "int", value: "99", highlight: true }] }],
        arrayCells: [{ name: "nums", cells: [{ index: "0", value: "10" }, { index: "1", value: "20" }, { index: "2", value: "99", active: true }, { index: "3", value: "40" }] }],
      },
    ],
  },
  {
    id: "vis-multidim-arrays",
    title: "Multidimensional (2D) Arrays",
    category: "Arrays & Strings",
    moduleId: "mod-05",
    description: "See how a 2D array is an array of references to separate 1D row arrays.",
    code: `int[][] grid = { {1, 2}, {3, 4} };
grid[1][0] = 77;`,
    steps: [
      {
        stepNumber: 1,
        title: "Allocate Outer & Row Arrays",
        explanation: "`grid[0]` points to `{1, 2}` and `grid[1]` points to `{3, 4}`.",
        activeLine: 1,
        arrayCells: [
          { name: "grid[0]", cells: [{ index: "[0][0]", value: "1" }, { index: "[0][1]", value: "2" }] },
          { name: "grid[1]", cells: [{ index: "[1][0]", value: "3" }, { index: "[1][1]", value: "4" }] },
        ],
      },
      {
        stepNumber: 2,
        title: "Update grid[1][0] = 77",
        explanation: "Follows `grid[1]` to row 1, then sets column 0 to `77`.",
        activeLine: 2,
        arrayCells: [
          { name: "grid[0]", cells: [{ index: "[0][0]", value: "1" }, { index: "[0][1]", value: "2" }] },
          { name: "grid[1]", cells: [{ index: "[1][0]", value: "77", active: true }, { index: "[1][1]", value: "4" }] },
        ],
      },
    ],
  },
];
