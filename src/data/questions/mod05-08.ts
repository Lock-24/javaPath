import type { Question } from "@/types";

export const QUESTIONS_MOD_05_08: Question[] = [
  // =========================================================================
  // MODULE 05: ARRAYS
  // =========================================================================

  // ----------------- mod05-1d-arrays (2E, 4M, 2H = 8) -----------------
  {
    id: "q-m05-1d-01",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Count Even and Odd Elements",
    description:
      "Read an integer `n`, followed by `n` integers into a 1D array. Print two space-separated integers: the count of even numbers followed by the count of odd numbers.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        // Count even and odd values
    }
}`,
    inputFormat: "Integer n followed by n integers",
    outputFormat: "Two space-separated integers: evenCount oddCount",
    constraints: "1 <= n <= 1000, -10^6 <= arr[i] <= 10^6",
    sampleInput: "5\n1 2 3 4 6",
    sampleOutput: "3 2",
    testCases: [
      { input: "5\n1 2 3 4 6", expectedOutput: "3 2", isHidden: false },
      { input: "4\n-2 0 7 -9", expectedOutput: "2 2", isHidden: true },
      { input: "3\n11 13 15", expectedOutput: "0 3", isHidden: true },
    ],
    hints: {
      hint1: "Use the modulo operator `% 2` to test parity.",
      hint2: "Note that `-2 % 2 == 0`, so checking `x % 2 == 0` works for negative numbers too.",
      hint3: "Increment `even` when `arr[i] % 2 == 0`, otherwise increment `odd`.",
    },
    detailedExplanation:
      "Iterating once through the array and checking `x % 2 == 0` handles zero, positive, and negative integers in O(n) time and O(1) extra space.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        int even = 0, odd = 0;
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
            if (arr[i] % 2 == 0) even++;
            else odd++;
        }
        System.out.println(even + " " + odd);
    }
}`,
    relatedConcepts: ["1D Arrays", "Modulo Operator", "Iteration"],
    xpReward: 20,
  },
  {
    id: "q-m05-1d-02",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Default Array Element Values",
    description:
      "Immediately after executing `int[] nums = new int[3]; boolean[] flags = new boolean[3]; String[] names = new String[3];`, what are `nums[0]`, `flags[0]`, and `names[0]`?",
    options: [
      "0, false, null",
      "0, true, \"\"",
      "null, false, null",
      "Garbage values until initialized",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java always zero-initializes newly allocated arrays on the heap.",
      hint2: "Numeric primitives default to 0, booleans to false.",
      hint3: "Reference types like `String` default to `null`.",
    },
    detailedExplanation:
      "Unlike local scalar variables, heap-allocated arrays in Java are automatically initialized to type defaults: `0` for `int`, `false` for `boolean`, and `null` for object references.",
    optimizedSolution: "// Correct Answer: 0, false, null",
    relatedConcepts: ["Array Allocation", "Default Values"],
    xpReward: 15,
  },
  {
    id: "q-m05-1d-03",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Second Largest Element Bug",
    description:
      "The starter program attempts to print the second largest distinct value in an array (or `NONE` if fewer than 2 distinct values exist), but it fails on negative numbers and duplicate maximums. Fix the bugs.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int first = 0, second = 0;
        for (int x : arr) {
            if (x > first) {
                second = first;
                first = x;
            } else if (x > second) {
                second = x;
            }
        }
        System.out.println(second);
    }
}`,
    inputFormat: "Integer n followed by n integers",
    outputFormat: "Second largest distinct integer, or NONE",
    constraints: "1 <= n <= 1000, -10^9 <= arr[i] <= 10^9",
    sampleInput: "5\n10 20 20 8 15",
    sampleOutput: "15",
    testCases: [
      { input: "5\n10 20 20 8 15", expectedOutput: "15", isHidden: false },
      { input: "4\n-5 -2 -9 -2", expectedOutput: "-5", isHidden: true },
      { input: "3\n7 7 7", expectedOutput: "NONE", isHidden: true },
    ],
    hints: {
      hint1: "Initializing `first` and `second` to `0` fails when all elements are negative.",
      hint2: "When `x == first`, `else if (x > second)` incorrectly sets `second = first`!",
      hint3: "Use `Integer.MIN_VALUE` with a `boolean hasSecond` flag (or `Long.MIN_VALUE`) and require `x != first`.",
    },
    detailedExplanation:
      "Using `long first = Long.MIN_VALUE, second = Long.MIN_VALUE` handles `Integer.MIN_VALUE` safely, and checking `x > second && x != first` prevents duplicates of the maximum from overwriting `second`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long first = Long.MIN_VALUE, second = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            if (x > first) {
                second = first;
                first = x;
            } else if (x > second && x != first) {
                second = x;
            }
        }
        if (second == Long.MIN_VALUE) {
            System.out.println("NONE");
        } else {
            System.out.println(second);
        }
    }
}`,
    relatedConcepts: ["Array Traversal", "Edge Cases", "Sentinel Values"],
    xpReward: 30,
  },
  {
    id: "q-m05-1d-04",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Circular Left Rotate by K Steps",
    description:
      "Complete `rotateLeft(int[] arr, int k)` to rotate the array left by `k` positions in place using the three-reversal algorithm, then print the resulting array.",
    starterCode: `import java.util.Scanner;

public class Main {
    static void reverse(int[] arr, int l, int r) {
        while (l < r) {
            int tmp = arr[l];
            arr[l++] = arr[r];
            arr[r--] = tmp;
        }
    }

    static void rotateLeft(int[] arr, int k) {
        // Complete using reverse()
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();
        rotateLeft(arr, k);
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i + 1 < n ? " " : ""));
        }
    }
}`,
    inputFormat: "n, n integers, k",
    outputFormat: "Rotated array space-separated",
    constraints: "1 <= n <= 1000, 0 <= k <= 10^6",
    sampleInput: "5\n1 2 3 4 5\n2",
    sampleOutput: "3 4 5 1 2",
    testCases: [
      { input: "5\n1 2 3 4 5\n2", expectedOutput: "3 4 5 1 2", isHidden: false },
      { input: "4\n10 20 30 40\n6", expectedOutput: "30 40 10 20", isHidden: true },
      { input: "3\n7 8 9\n0", expectedOutput: "7 8 9", isHidden: true },
    ],
    hints: {
      hint1: "Reduce `k` modulo `arr.length`: `k %= arr.length;`.",
      hint2: "Reverse `[0, k - 1]` and `[k, n - 1]`.",
      hint3: "Finally reverse the whole array `[0, n - 1]`.",
    },
    detailedExplanation:
      "Reversing the first `k` elements, then the remaining `n - k` elements, then the entire array achieves O(n) time and O(1) extra space.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static void reverse(int[] arr, int l, int r) {
        while (l < r) {
            int tmp = arr[l];
            arr[l++] = arr[r];
            arr[r--] = tmp;
        }
    }

    static void rotateLeft(int[] arr, int k) {
        int n = arr.length;
        if (n == 0) return;
        k %= n;
        if (k == 0) return;
        reverse(arr, 0, k - 1);
        reverse(arr, k, n - 1);
        reverse(arr, 0, n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int k = sc.nextInt();
        rotateLeft(arr, k);
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i + 1 < n ? " " : ""));
        }
    }
}`,
    relatedConcepts: ["Array Rotation", "In-Place Reversal"],
    xpReward: 30,
  },
  {
    id: "q-m05-1d-05",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Array Reference Aliasing in Methods",
    description: "What does the following Java code print?",
    codeSnippet: `static void tweak(int[] x, int idx) {
    x[idx] += 10;
    x = new int[]{99, 99};
}
public static void main(String[] args) {
    int[] a = {5, 15, 25};
    int[] b = a;
    tweak(b, 1);
    System.out.println(a[1] + " " + b[0] + " " + b.length);
}`,
    expectedTextAnswer: "25 5 3",
    inputFormat: "N/A",
    outputFormat: "Three space-separated integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`b = a` copies the reference, so `a` and `b` point to the same array.",
      hint2: "`x[idx] += 10` mutates the shared array at index 1 (`15 + 10 = 25`).",
      hint3: "Reassigning `x = new int[]{99, 99}` only changes the local parameter `x`, not `a` or `b`.",
    },
    detailedExplanation:
      "Java passes object references by value. Mutating through `x` affects the shared heap array (`a[1]` becomes `25`), whereas reassigning `x` does not rebind caller variables `a` or `b`.",
    optimizedSolution: "// Output: 25 5 3",
    relatedConcepts: ["Pass-by-Value", "Reference Aliasing"],
    xpReward: 25,
  },
  {
    id: "q-m05-1d-06",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Adjacent Pair Sum Bounds Fix",
    description:
      "The program below reads `n` integers and tries to compute the sum of `Math.abs(arr[i] - arr[i + 1])` across all adjacent pairs, but throws `ArrayIndexOutOfBoundsException`. Fix it.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i <= n; i++) arr[i] = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += Math.abs(arr[i] - arr[i + 1]);
        }
        System.out.println(sum);
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Sum of absolute adjacent differences",
    constraints: "1 <= n <= 1000",
    sampleInput: "4\n3 8 2 5",
    sampleOutput: "14",
    testCases: [
      { input: "4\n3 8 2 5", expectedOutput: "14", isHidden: false },
      { input: "1\n42", expectedOutput: "0", isHidden: true },
      { input: "3\n-5 5 -5", expectedOutput: "20", isHidden: true },
    ],
    hints: {
      hint1: "Check BOTH loops carefully for off-by-one bounds.",
      hint2: "The input loop uses `i <= n`, which accesses index `n`.",
      hint3: "The pair loop accesses `arr[i + 1]`, so `i` must stop at `n - 2` (`i < n - 1`).",
    },
    detailedExplanation:
      "Valid indices are `0..n-1`, and adjacent pairs `(i, i+1)` exist only for `0 <= i < n - 1`. Fixing both bounds eliminates both out-of-bounds errors and handles `n = 1` cleanly.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        long sum = 0;
        for (int i = 0; i < n - 1; i++) {
            sum += Math.abs((long) arr[i] - arr[i + 1]);
        }
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["ArrayIndexOutOfBoundsException", "Loop Bounds"],
    xpReward: 25,
  },
  {
    id: "q-m05-1d-07",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Peak Consecutive Revenue Window",
    description:
      "A retail store logs daily net profit/loss deltas for `n` days. Find the maximum possible total profit over any non-empty contiguous streak of days.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] deltas = new int[n];
        for (int i = 0; i < n; i++) deltas[i] = sc.nextInt();
        // Find maximum contiguous subarray sum
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Maximum contiguous subarray sum",
    constraints: "1 <= n <= 100000, -10^5 <= deltas[i] <= 10^5",
    sampleInput: "7\n-2 5 -1 4 -6 3 2",
    sampleOutput: "8",
    testCases: [
      { input: "7\n-2 5 -1 4 -6 3 2", expectedOutput: "8", isHidden: false },
      { input: "4\n-8 -3 -6 -2", expectedOutput: "-2", isHidden: true },
      { input: "5\n10 -3 4 -2 5", expectedOutput: "14", isHidden: true },
    ],
    hints: {
      hint1: "Kadane's algorithm solves this in a single pass O(n).",
      hint2: "Track `cur = Math.max(deltas[i], cur + deltas[i])`.",
      hint3: "Initialize both `cur` and `best` to `deltas[0]` so all-negative arrays work properly.",
    },
    detailedExplanation:
      "Kadane's algorithm maintains the maximum subarray sum ending at index `i` (`cur`) and updates the global `best` in O(n) time and O(1) space.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] deltas = new int[n];
        for (int i = 0; i < n; i++) deltas[i] = sc.nextInt();
        long cur = deltas[0];
        long best = deltas[0];
        for (int i = 1; i < n; i++) {
            cur = Math.max(deltas[i], cur + deltas[i]);
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}`,
    relatedConcepts: ["Kadane's Algorithm", "Subarray Sum"],
    xpReward: 45,
  },
  {
    id: "q-m05-1d-08",
    moduleId: "mod-05",
    topicId: "mod05-1d-arrays",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Stable Partition Zeros to End",
    description:
      "Read `n` and `n` integers. Move all `0` values to the end of the array in-place while preserving the relative order of all non-zero elements, then print the array.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        // Move zeros to end in-place
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Space-separated array elements",
    constraints: "1 <= n <= 10000",
    sampleInput: "6\n0 4 0 1 3 0",
    sampleOutput: "4 1 3 0 0 0",
    testCases: [
      { input: "6\n0 4 0 1 3 0", expectedOutput: "4 1 3 0 0 0", isHidden: false },
      { input: "4\n0 0 0 0", expectedOutput: "0 0 0 0", isHidden: true },
      { input: "5\n5 2 0 -1 8", expectedOutput: "5 2 -1 8 0", isHidden: true },
    ],
    hints: {
      hint1: "Keep a write pointer `write = 0` for the next non-zero element.",
      hint2: "Copy every non-zero `arr[i]` to `arr[write++]`.",
      hint3: "Fill remaining indices from `write` to `n - 1` with `0`.",
    },
    detailedExplanation:
      "Using a two-pointer compaction pass shifts all non-zero items forward in O(n) time and O(1) space while preserving relative order.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int write = 0;
        for (int i = 0; i < n; i++) {
            if (arr[i] != 0) arr[write++] = arr[i];
        }
        while (write < n) arr[write++] = 0;
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + (i + 1 < n ? " " : ""));
        }
    }
}`,
    relatedConcepts: ["Two Pointers", "In-Place Compaction"],
    xpReward: 40,
  },

  // ----------------- mod05-multidim-arrays (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m05-2d-01",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Row-Wise Sums of a Matrix",
    description:
      "Read dimensions `r` and `c`, followed by an `r x c` integer matrix. Print the sum of each row as space-separated integers on a single line.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        // Print row sums
    }
}`,
    inputFormat: "r, c, followed by r*c integers",
    outputFormat: "r space-separated row sums",
    constraints: "1 <= r, c <= 100",
    sampleInput: "2 3\n1 2 3\n4 5 6",
    sampleOutput: "6 15",
    testCases: [
      { input: "2 3\n1 2 3\n4 5 6", expectedOutput: "6 15", isHidden: false },
      { input: "3 2\n-1 5\n0 0\n10 -3", expectedOutput: "4 0 7", isHidden: true },
      { input: "1 4\n2 4 6 8", expectedOutput: "20", isHidden: true },
    ],
    hints: {
      hint1: "Reset `int rowSum = 0;` at the start of each outer loop iteration.",
      hint2: "Accumulate `mat[i][j]` inside the inner loop over `j`.",
      hint3: "Print `rowSum` with a space if `i + 1 < r`.",
    },
    detailedExplanation:
      "Nested row-major traversal sums each row independently in O(r * c) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        for (int i = 0; i < r; i++) {
            int sum = 0;
            for (int j = 0; j < c; j++) sum += mat[i][j];
            System.out.print(sum + (i + 1 < r ? " " : ""));
        }
    }
}`,
    relatedConcepts: ["2D Arrays", "Row-Major Traversal"],
    xpReward: 20,
  },
  {
    id: "q-m05-2d-02",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "2D Array Dimensions and Element Lookup",
    description: "What does this 2D array snippet print?",
    codeSnippet: `int[][] grid = {
    {10, 20, 30},
    {40, 50, 60}
};
System.out.println(grid.length + " " + grid[0].length + " " + grid[1][2]);`,
    expectedTextAnswer: "2 3 60",
    inputFormat: "N/A",
    outputFormat: "Three space-separated integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`grid.length` is the number of rows.",
      hint2: "`grid[0].length` is the number of columns in row 0.",
      hint3: "`grid[1][2]` is row index 1, column index 2 -> `60`.",
    },
    detailedExplanation:
      "`grid` has 2 rows (`grid.length == 2`), each of length 3 (`grid[0].length == 3`), and `grid[1][2]` is the last element of the second row (`60`).",
    optimizedSolution: "// Output: 2 3 60",
    relatedConcepts: ["2D Arrays", "Indexing"],
    xpReward: 15,
  },
  {
    id: "q-m05-2d-03",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Matrix Transpose",
    description:
      "Complete the code to construct and print the transpose (`c x r`) of an `r x c` integer matrix.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        // Build and print c x r transpose
    }
}`,
    inputFormat: "r, c, followed by r*c integers",
    outputFormat: "c lines, each with r space-separated integers",
    constraints: "1 <= r, c <= 100",
    sampleInput: "2 3\n1 2 3\n4 5 6",
    sampleOutput: "1 4\n2 5\n3 6",
    testCases: [
      { input: "2 3\n1 2 3\n4 5 6", expectedOutput: "1 4\n2 5\n3 6", isHidden: false },
      { input: "1 3\n7 8 9", expectedOutput: "7\n8\n9", isHidden: true },
      { input: "2 2\n5 1\n9 2", expectedOutput: "5 9\n1 2", isHidden: true },
    ],
    hints: {
      hint1: "Create `int[][] trans = new int[c][r];`.",
      hint2: "Assign `trans[j][i] = mat[i][j]`.",
      hint3: "Print each of the `c` rows on its own line.",
    },
    detailedExplanation:
      "Transposing swaps row and column indices (`trans[j][i] = mat[i][j]`), turning an `r x c` matrix into a `c x r` matrix.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        for (int j = 0; j < c; j++) {
            for (int i = 0; i < r; i++) {
                System.out.print(mat[i][j] + (i + 1 < r ? " " : ""));
            }
            System.out.println();
        }
    }
}`,
    relatedConcepts: ["Matrix Transpose", "2D Arrays"],
    xpReward: 25,
  },
  {
    id: "q-m05-2d-04",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Both-Diagonals Matrix Sum",
    description:
      "Fix the code that computes the sum of all elements on BOTH diagonals of an `n x n` matrix without double-counting the center element when `n` is odd.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] m = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                m[i][j] = sc.nextInt();
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += m[i][i] + m[i][n - i];
        }
        System.out.println(sum);
    }
}`,
    inputFormat: "n followed by n*n integers",
    outputFormat: "Single integer sum of both diagonals",
    constraints: "1 <= n <= 100",
    sampleInput: "3\n1 2 3\n4 5 6\n7 8 9",
    sampleOutput: "25",
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "25", isHidden: false },
      { input: "2\n1 2\n3 4", expectedOutput: "10", isHidden: true },
      { input: "1\n99", expectedOutput: "99", isHidden: true },
    ],
    hints: {
      hint1: "Secondary diagonal column index is `n - 1 - i`, not `n - i`.",
      hint2: "When `n` is odd, `i == n - 1 - i` at the center element.",
      hint3: "Only add `m[i][n - 1 - i]` when `n - 1 - i != i`.",
    },
    detailedExplanation:
      "Using `n - 1 - i` fixes the out-of-bounds index, and checking `if (i != n - 1 - i)` avoids counting the center cell twice for odd `n`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] m = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                m[i][j] = sc.nextInt();
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += m[i][i];
            if (n - 1 - i != i) sum += m[i][n - 1 - i];
        }
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["Matrix Diagonals", "Edge Cases"],
    xpReward: 30,
  },
  {
    id: "q-m05-2d-05",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Column with Maximum Sum",
    description:
      "Read `r`, `c`, and an `r x c` matrix. Print the 0-based index of the column with the largest sum (if tied, print the smallest index).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        // Find column index with maximum sum
    }
}`,
    inputFormat: "r, c, followed by r*c integers",
    outputFormat: "0-based column index",
    constraints: "1 <= r, c <= 100",
    sampleInput: "3 3\n1 9 2\n4 1 8\n2 3 5",
    sampleOutput: "2",
    testCases: [
      { input: "3 3\n1 9 2\n4 1 8\n2 3 5", expectedOutput: "2", isHidden: false },
      { input: "2 3\n5 5 1\n5 5 2", expectedOutput: "0", isHidden: true },
      { input: "2 2\n-10 -3\n-5 -2", expectedOutput: "1", isHidden: true },
    ],
    hints: {
      hint1: "Iterate columns `j` in the outer loop and rows `i` in the inner loop.",
      hint2: "Initialize `bestSum` to `Long.MIN_VALUE` and `bestCol = 0`.",
      hint3: "Update only on strict `colSum > bestSum` to keep the smallest index on ties.",
    },
    detailedExplanation:
      "Column-major traversal sums each column cleanly and preserves the earliest column index when comparing strictly (`>`).",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        long bestSum = Long.MIN_VALUE;
        int bestCol = 0;
        for (int j = 0; j < c; j++) {
            long sum = 0;
            for (int i = 0; i < r; i++) sum += mat[i][j];
            if (sum > bestSum) {
                bestSum = sum;
                bestCol = j;
            }
        }
        System.out.println(bestCol);
    }
}`,
    relatedConcepts: ["Column-Major Traversal", "2D Arrays"],
    xpReward: 30,
  },
  {
    id: "q-m05-2d-06",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "2D Array Heap Memory Model",
    description: "How does the JVM represent `int[][] matrix = new int[3][4];` in memory?",
    options: [
      "An array of 3 references on the heap, each pointing to a separate 4-element `int[]` object",
      "A single flat contiguous 12-int memory block with no row references",
      "Three stack variables pointing directly into a single 1D heap array",
      "Four arrays of 3 ints allocated in column-major order",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java has no true C-style flat multidimensional arrays.",
      hint2: "Every array in Java is an object; `int[][]` is an array of `int[]`.",
      hint3: "You can even reassign `matrix[0] = new int[10];`!",
    },
    detailedExplanation:
      "In Java, `new int[3][4]` allocates one `int[][]` object of length 3 and three separate `int[]` objects of length 4 on the heap.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["JVM Heap", "Arrays of Arrays"],
    xpReward: 25,
  },
  {
    id: "q-m05-2d-07",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Spiral Order Matrix Scan",
    description:
      "A robotic scanner sweeps an `r x c` warehouse grid clockwise from the outside inward. Read `r`, `c`, and the `r x c` integers, and print the elements in clockwise spiral order.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        // Print spiral order
    }
}`,
    inputFormat: "r, c, followed by r*c integers",
    outputFormat: "Space-separated elements in clockwise spiral order",
    constraints: "1 <= r, c <= 100",
    sampleInput: "3 3\n1 2 3\n4 5 6\n7 8 9",
    sampleOutput: "1 2 3 6 9 8 7 4 5",
    testCases: [
      { input: "3 3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "1 2 3 6 9 8 7 4 5", isHidden: false },
      { input: "2 4\n1 2 3 4\n5 6 7 8", expectedOutput: "1 2 3 4 8 7 6 5", isHidden: true },
      { input: "3 1\n10\n20\n30", expectedOutput: "10 20 30", isHidden: true },
    ],
    hints: {
      hint1: "Maintain four boundaries: `top = 0, bottom = r - 1, left = 0, right = c - 1`.",
      hint2: "Sweep left->right (`top++`), top->bottom (`right--`), right->left (`bottom--`), bottom->top (`left++`).",
      hint3: "Before sweeping right->left check `top <= bottom`, and before bottom->top check `left <= right`.",
    },
    detailedExplanation:
      "Shrinking four bounding pointers cleanly handles square, rectangular, single-row, and single-column matrices without visiting any cell twice.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        int top = 0, bottom = r - 1, left = 0, right = c - 1;
        StringBuilder sb = new StringBuilder();
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) sb.append(mat[top][j]).append(' ');
            top++;
            for (int i = top; i <= bottom; i++) sb.append(mat[i][right]).append(' ');
            right--;
            if (top <= bottom) {
                for (int j = right; j >= left; j--) sb.append(mat[bottom][j]).append(' ');
                bottom--;
            }
            if (left <= right) {
                for (int i = bottom; i >= top; i--) sb.append(mat[i][left]).append(' ');
                left++;
            }
        }
        System.out.println(sb.toString().trim());
    }
}`,
    relatedConcepts: ["Boundary Pointers", "Spiral Traversal"],
    xpReward: 50,
  },
  {
    id: "q-m05-2d-08",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Rotate Square Matrix 90 Degrees Clockwise",
    description:
      "Read `n` and an `n x n` matrix. Rotate the matrix 90 degrees clockwise in-place and print the resulting matrix.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                mat[i][j] = sc.nextInt();
        // Rotate 90 degrees clockwise in-place
    }
}`,
    inputFormat: "n followed by n*n integers",
    outputFormat: "n lines, each with n space-separated integers",
    constraints: "1 <= n <= 100",
    sampleInput: "3\n1 2 3\n4 5 6\n7 8 9",
    sampleOutput: "7 4 1\n8 5 2\n9 6 3",
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "7 4 1\n8 5 2\n9 6 3", isHidden: false },
      { input: "2\n1 2\n3 4", expectedOutput: "3 1\n4 2", isHidden: true },
      { input: "1\n5", expectedOutput: "5", isHidden: true },
    ],
    hints: {
      hint1: "A 90-degree clockwise rotation equals: transpose, then reverse each row.",
      hint2: "During transpose, only swap `mat[i][j]` with `mat[j][i]` for `j > i`.",
      hint3: "Then reverse elements `0..n-1` within every row.",
    },
    detailedExplanation:
      "In-place transpose across the main diagonal followed by horizontal row reversal rotates an `n x n` matrix 90 degrees clockwise in O(n^2) time and O(1) space.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                mat[i][j] = sc.nextInt();
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int t = mat[i][j];
                mat[i][j] = mat[j][i];
                mat[j][i] = t;
            }
        }
        for (int i = 0; i < n; i++) {
            for (int l = 0, r = n - 1; l < r; l++, r--) {
                int t = mat[i][l];
                mat[i][l] = mat[i][r];
                mat[i][r] = t;
            }
        }
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(mat[i][j] + (j + 1 < n ? " " : ""));
            }
            System.out.println();
        }
    }
}`,
    relatedConcepts: ["Matrix Rotation", "In-Place Transpose"],
    xpReward: 45,
  },
  {
    id: "q-m05-2d-09",
    moduleId: "mod-05",
    topicId: "mod05-multidim-arrays",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Saddle Point in Elevation Grid",
    description:
      "In a terrain grid of size `r x c` with distinct values per row/column, a saddle point is a cell that is the minimum in its row and the maximum in its column. Print its value, or `NONE` if no saddle point exists.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                mat[i][j] = sc.nextInt();
        // Find saddle point
    }
}`,
    inputFormat: "r, c, followed by r*c integers",
    outputFormat: "Saddle point integer or NONE",
    constraints: "1 <= r, c <= 100",
    sampleInput: "3 3\n3 7 8\n9 11 13\n15 16 17",
    sampleOutput: "15",
    testCases: [
      { input: "3 3\n3 7 8\n9 11 13\n15 16 17", expectedOutput: "15", isHidden: false },
      { input: "2 2\n1 4\n3 2", expectedOutput: "NONE", isHidden: true },
      { input: "3 3\n1 10 4\n9 3 8\n15 16 17", expectedOutput: "15", isHidden: true },
    ],
    hints: {
      hint1: "Precompute `rowMin[i]` for each row and `colMax[j]` for each column.",
      hint2: "Any cell `(i, j)` with `mat[i][j] == rowMin[i] && mat[i][j] == colMax[j]` is a saddle point.",
      hint3: "Print the first found value and return; otherwise print `NONE`.",
    },
    detailedExplanation:
      "Precomputing row minimums and column maximums reduces saddle-point verification to O(r * c) total time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        int[] rowMin = new int[r];
        int[] colMax = new int[c];
        for (int i = 0; i < r; i++) rowMin[i] = Integer.MAX_VALUE;
        for (int j = 0; j < c; j++) colMax[j] = Integer.MIN_VALUE;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                mat[i][j] = sc.nextInt();
                if (mat[i][j] < rowMin[i]) rowMin[i] = mat[i][j];
                if (mat[i][j] > colMax[j]) colMax[j] = mat[i][j];
            }
        }
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                if (mat[i][j] == rowMin[i] && mat[i][j] == colMax[j]) {
                    System.out.println(mat[i][j]);
                    return;
                }
            }
        }
        System.out.println("NONE");
    }
}`,
    relatedConcepts: ["2D Arrays", "Row/Column Extrema"],
    xpReward: 45,
  },

  // ----------------- mod05-jagged-arrays (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m05-jag-01",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Build and Sum Jagged Rows",
    description:
      "Read `r` (number of rows). Each of the next `r` lines begins with `len`, followed by `len` integers. Store them in a jagged `int[][]` and print each row's sum on its own line.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] jag = new int[r][];
        // Read each row and print its sum
    }
}`,
    inputFormat: "r, followed by r rows each starting with len and len integers",
    outputFormat: "r lines, each containing the sum of that row",
    constraints: "1 <= r <= 100, 0 <= len <= 100",
    sampleInput: "3\n2 5 10\n4 1 2 3 4\n1 9",
    sampleOutput: "15\n10\n9",
    testCases: [
      { input: "3\n2 5 10\n4 1 2 3 4\n1 9", expectedOutput: "15\n10\n9", isHidden: false },
      { input: "2\n0\n3 -1 4 2", expectedOutput: "0\n5", isHidden: true },
      { input: "1\n3 10 20 30", expectedOutput: "60", isHidden: true },
    ],
    hints: {
      hint1: "Allocate each row dynamically: `jag[i] = new int[len];`.",
      hint2: "Use `jag[i].length` when summing row `i`.",
      hint3: "An empty row (`len == 0`) naturally yields sum `0`.",
    },
    detailedExplanation:
      "Jagged arrays allow each row `jag[i]` to have its own length allocated at runtime with `new int[len]`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] jag = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            jag[i] = new int[len];
            int sum = 0;
            for (int j = 0; j < len; j++) {
                jag[i][j] = sc.nextInt();
                sum += jag[i][j];
            }
            System.out.println(sum);
        }
    }
}`,
    relatedConcepts: ["Jagged Arrays", "Dynamic Row Allocation"],
    xpReward: 20,
  },
  {
    id: "q-m05-jag-02",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Valid Jagged Array Allocation",
    description: "Which of the following declarations compiles cleanly in Java?",
    options: [
      "int[][] a = new int[4][];",
      "int[][] a = new int[][4];",
      "int[][] a = new int[][];",
      "int[4][] a = new int[][];",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Java requires the outermost (leftmost) dimension to be specified when creating an array without an initializer.",
      hint2: "Inner dimensions may be omitted and allocated later per row.",
      hint3: "Only `new int[4][]` specifies the outermost dimension.",
    },
    detailedExplanation:
      "`new int[4][]` creates the outer array of 4 `int[]` references initialized to `null`. Omitting the first dimension (`new int[][4]`) is a compile-time error.",
    optimizedSolution: "// Correct Answer: int[][] a = new int[4][];",
    relatedConcepts: ["Jagged Arrays", "Array Syntax"],
    xpReward: 15,
  },
  {
    id: "q-m05-jag-03",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Uninitialized Jagged Row Reference",
    description: "What does this jagged array snippet print?",
    codeSnippet: `int[][] j = new int[3][];
j[0] = new int[]{7, 8};
j[2] = new int[0];
System.out.println((j[1] == null) + " " + j[2].length);`,
    expectedTextAnswer: "true 0",
    inputFormat: "N/A",
    outputFormat: "Boolean and integer separated by space",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Unassigned elements of `int[][]` remain `null`.",
      hint2: "`j[2]` was assigned a zero-length `int[0]` array, which is NOT `null`.",
      hint3: "So `j[1] == null` is `true` and `j[2].length` is `0`.",
    },
    detailedExplanation:
      "`j[1]` was never allocated so it is `null`, while `j[2]` references a valid empty array of length `0`.",
    optimizedSolution: "// Output: true 0",
    relatedConcepts: ["Null References", "Zero-Length Arrays"],
    xpReward: 15,
  },
  {
    id: "q-m05-jag-04",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Pascal's Triangle via Jagged Array",
    description:
      "Complete the code to construct the first `n` rows of Pascal's triangle in a jagged `int[][]` where row `i` has `i + 1` elements, and print each row.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] tri = new int[n][];
        // Build Pascal's triangle and print each row
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "n lines representing Pascal's triangle",
    constraints: "1 <= n <= 20",
    sampleInput: "4",
    sampleOutput: "1\n1 1\n1 2 1\n1 3 3 1",
    testCases: [
      { input: "4", expectedOutput: "1\n1 1\n1 2 1\n1 3 3 1", isHidden: false },
      { input: "1", expectedOutput: "1", isHidden: true },
      { input: "5", expectedOutput: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1", isHidden: true },
    ],
    hints: {
      hint1: "Allocate `tri[i] = new int[i + 1];`.",
      hint2: "Set `tri[i][0] = 1` and `tri[i][i] = 1`.",
      hint3: "For `0 < j < i`, set `tri[i][j] = tri[i - 1][j - 1] + tri[i - 1][j]`.",
    },
    detailedExplanation:
      "Pascal's triangle naturally fits a jagged array because row `i` requires exactly `i + 1` slots, saving nearly half the memory of a square matrix.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] tri = new int[n][];
        for (int i = 0; i < n; i++) {
            tri[i] = new int[i + 1];
            tri[i][0] = 1;
            tri[i][i] = 1;
            for (int j = 1; j < i; j++) {
                tri[i][j] = tri[i - 1][j - 1] + tri[i - 1][j];
            }
            for (int j = 0; j <= i; j++) {
                System.out.print(tri[i][j] + (j < i ? " " : ""));
            }
            System.out.println();
        }
    }
}`,
    relatedConcepts: ["Jagged Arrays", "Pascal's Triangle"],
    xpReward: 30,
  },
  {
    id: "q-m05-jag-05",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Jagged Array Maximum Search",
    description:
      "This program reads a jagged array and tries to print its global maximum element, but crashes when rows differ in length or contain negative values. Fix all bugs.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] a = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            a[i] = new int[len];
            for (int j = 0; j < len; j++) a[i][j] = sc.nextInt();
        }
        int max = 0;
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a[0].length; j++) {
                if (a[i][j] > max) max = a[i][j];
            }
        }
        System.out.println(max);
    }
}`,
    inputFormat: "r followed by r rows of (len, len integers)",
    outputFormat: "Maximum integer in the jagged array",
    constraints: "1 <= r <= 100, at least one element overall",
    sampleInput: "3\n1 -10\n3 -5 -2 -9\n2 -4 -8",
    sampleOutput: "-2",
    testCases: [
      { input: "3\n1 -10\n3 -5 -2 -9\n2 -4 -8", expectedOutput: "-2", isHidden: false },
      { input: "2\n2 10 20\n4 5 50 1 2", expectedOutput: "50", isHidden: true },
      { input: "3\n0\n2 4 9\n1 3", expectedOutput: "9", isHidden: true },
    ],
    hints: {
      hint1: "The inner loop checks `a[0].length` instead of `a[i].length`!",
      hint2: "Initializing `max = 0` fails when all elements are negative.",
      hint3: "Initialize `max = Integer.MIN_VALUE` and loop `j < a[i].length`.",
    },
    detailedExplanation:
      "Each row in a jagged array must be bounded by `a[i].length`, and `Integer.MIN_VALUE` ensures negative maximums and empty leading rows are handled accurately.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] a = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            a[i] = new int[len];
            for (int j = 0; j < len; j++) a[i][j] = sc.nextInt();
        }
        int max = Integer.MIN_VALUE;
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a[i].length; j++) {
                if (a[i][j] > max) max = a[i][j];
            }
        }
        System.out.println(max);
    }
}`,
    relatedConcepts: ["Jagged Arrays", "Row Length Bounds"],
    xpReward: 25,
  },
  {
    id: "q-m05-jag-06",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Longest Row in Jagged Array",
    description:
      "Read `r` jagged rows (each starting with `len`). Print the 0-based index and length of the longest row separated by a space (tie-break: smallest row index).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] jag = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            jag[i] = new int[len];
            for (int j = 0; j < len; j++) jag[i][j] = sc.nextInt();
        }
        // Print longestRowIndex length
    }
}`,
    inputFormat: "r rows of (len, len integers)",
    outputFormat: "bestRowIndex bestLength",
    constraints: "1 <= r <= 100",
    sampleInput: "3\n2 1 2\n4 9 8 7 6\n4 1 1 1 1",
    sampleOutput: "1 4",
    testCases: [
      { input: "3\n2 1 2\n4 9 8 7 6\n4 1 1 1 1", expectedOutput: "1 4", isHidden: false },
      { input: "2\n0\n0", expectedOutput: "0 0", isHidden: true },
      { input: "3\n1 5\n2 3 4\n5 1 2 3 4 5", expectedOutput: "2 5", isHidden: true },
    ],
    hints: {
      hint1: "Track `bestIdx = 0` initialized to row 0.",
      hint2: "Compare `jag[i].length > jag[bestIdx].length`.",
      hint3: "Using strict `>` keeps the first row in case of ties.",
    },
    detailedExplanation:
      "Inspecting `jag[i].length` across rows in one loop finds the longest row in O(r) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] jag = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            jag[i] = new int[len];
            for (int j = 0; j < len; j++) jag[i][j] = sc.nextInt();
        }
        int bestIdx = 0;
        for (int i = 1; i < r; i++) {
            if (jag[i].length > jag[bestIdx].length) bestIdx = i;
        }
        System.out.println(bestIdx + " " + jag[bestIdx].length);
    }
}`,
    relatedConcepts: ["Jagged Arrays", "Length Inspection"],
    xpReward: 25,
  },
  {
    id: "q-m05-jag-07",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Theater Row Seating Availability",
    description:
      "A theater has `r` rows of different capacities stored as a jagged `int[][]` (`1` = booked, `0` = empty). Print the number of empty seats in each row space-separated, and on a second line print the 0-based index of the row with the most empty seats (tie-break: smallest index).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] seats = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            seats[i] = new int[len];
            for (int j = 0; j < len; j++) seats[i][j] = sc.nextInt();
        }
        // Compute empty seats per row and best row
    }
}`,
    inputFormat: "r rows of (len, len bits 0/1)",
    outputFormat: "Line 1: r empty counts; Line 2: best row index",
    constraints: "1 <= r <= 100",
    sampleInput: "3\n4 1 0 1 0\n3 0 0 0\n2 1 1",
    sampleOutput: "2 3 0\n1",
    testCases: [
      { input: "3\n4 1 0 1 0\n3 0 0 0\n2 1 1", expectedOutput: "2 3 0\n1", isHidden: false },
      { input: "2\n3 1 1 1\n2 1 1", expectedOutput: "0 0\n0", isHidden: true },
      { input: "3\n2 0 0\n4 1 0 0 1\n3 0 1 0", expectedOutput: "2 2 2\n0", isHidden: true },
    ],
    hints: {
      hint1: "For each row, count how many `seat == 0`.",
      hint2: "Track `bestRow` whenever `emptyCount > maxEmpty`.",
      hint3: "Initialize `maxEmpty = -1` so `0` empty seats still selects row `0`.",
    },
    detailedExplanation:
      "Counting zeros per jagged row models uneven auditorium rows naturally without wasting space on dummy columns.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] seats = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            seats[i] = new int[len];
            for (int j = 0; j < len; j++) seats[i][j] = sc.nextInt();
        }
        int bestRow = 0, maxEmpty = -1;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < r; i++) {
            int empty = 0;
            for (int s : seats[i]) if (s == 0) empty++;
            if (i > 0) sb.append(' ');
            sb.append(empty);
            if (empty > maxEmpty) {
                maxEmpty = empty;
                bestRow = i;
            }
        }
        System.out.println(sb.toString());
        System.out.println(bestRow);
    }
}`,
    relatedConcepts: ["Jagged Arrays", "Domain Modeling"],
    xpReward: 40,
  },
  {
    id: "q-m05-jag-08",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Sort Jagged Rows by Row Sum",
    description:
      "Read `r` jagged rows (each starting with `len`). Sort the row references in ascending order of their row sum (tie-break: shorter row length first, then preserve original order) and print each row.",
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] jag = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            jag[i] = new int[len];
            for (int j = 0; j < len; j++) jag[i][j] = sc.nextInt();
        }
        // Sort jag rows by sum then length, and print
    }
}`,
    inputFormat: "r rows of (len, len integers)",
    outputFormat: "r lines with space-separated row elements",
    constraints: "1 <= r <= 100, 1 <= len <= 100",
    sampleInput: "3\n3 5 5 5\n2 1 3\n1 4",
    sampleOutput: "4\n1 3\n5 5 5",
    testCases: [
      { input: "3\n3 5 5 5\n2 1 3\n1 4", expectedOutput: "4\n1 3\n5 5 5", isHidden: false },
      { input: "3\n2 10 10\n2 -5 5\n1 0", expectedOutput: "0\n-5 5\n10 10", isHidden: true },
      { input: "2\n3 1 2 3\n3 2 2 2", expectedOutput: "1 2 3\n2 2 2", isHidden: true },
    ],
    hints: {
      hint1: "`Arrays.sort(jag, comparator)` sorts the outer `int[][]` row references stably (TimSort)!",
      hint2: "Write a helper `long rowSum(int[] row)`.",
      hint3: "Compare `Long.compare(rowSum(a), rowSum(b))`, and if `0`, `Integer.compare(a.length, b.length)`.",
    },
    detailedExplanation:
      "Because `jag` is an array of `int[]` references, `Arrays.sort(jag, comparator)` rearranges rows in O(r log r) reference swaps without copying row contents, and TimSort preserves relative order on ties.",
    optimizedSolution: `import java.util.*;

public class Main {
    static long rowSum(int[] row) {
        long s = 0;
        for (int x : row) s += x;
        return s;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] jag = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            jag[i] = new int[len];
            for (int j = 0; j < len; j++) jag[i][j] = sc.nextInt();
        }
        Arrays.sort(jag, (a, b) -> {
            int cmp = Long.compare(rowSum(a), rowSum(b));
            return cmp != 0 ? cmp : Integer.compare(a.length, b.length);
        });
        for (int[] row : jag) {
            for (int j = 0; j < row.length; j++) {
                System.out.print(row[j] + (j + 1 < row.length ? " " : ""));
            }
            System.out.println();
        }
    }
}`,
    relatedConcepts: ["Jagged Arrays", "Arrays.sort", "TimSort Stability"],
    xpReward: 50,
  },
  {
    id: "q-m05-jag-09",
    moduleId: "mod-05",
    topicId: "mod05-jagged-arrays",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Jagged Array Deep Clone Bug",
    description:
      "This program reads a jagged array, creates a backup copy before doubling every element in the copy, and should print the UNCHANGED original array followed by the doubled copy. Fix the shallow-copy bug.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] orig = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            orig[i] = new int[len];
            for (int j = 0; j < len; j++) orig[i][j] = sc.nextInt();
        }
        int[][] copy = orig.clone();
        for (int i = 0; i < copy.length; i++) {
            for (int j = 0; j < copy[i].length; j++) {
                copy[i][j] *= 2;
            }
        }
        System.out.println(orig[0][0] + " " + copy[0][0]);
    }
}`,
    inputFormat: "r rows of (len, len integers), first row non-empty",
    outputFormat: "orig[0][0] copy[0][0]",
    constraints: "1 <= r <= 50, first row len >= 1",
    sampleInput: "2\n2 5 7\n1 3",
    sampleOutput: "5 10",
    testCases: [
      { input: "2\n2 5 7\n1 3", expectedOutput: "5 10", isHidden: false },
      { input: "2\n1 -4\n2 1 2", expectedOutput: "-4 -8", isHidden: true },
      { input: "1\n3 10 20 30", expectedOutput: "10 20", isHidden: true },
    ],
    hints: {
      hint1: "`orig.clone()` on a 2D array only performs a SHALLOW copy of row references!",
      hint2: "`copy[i]` still points to the same `int[]` as `orig[i]`.",
      hint3: "Allocate a new outer array and clone each row: `copy[i] = orig[i].clone();`.",
    },
    detailedExplanation:
      "Calling `.clone()` on `int[][]` copies only the outer array of row references. Cloning each inner `int[]` (`orig[i].clone()`) creates an independent deep copy.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int[][] orig = new int[r][];
        for (int i = 0; i < r; i++) {
            int len = sc.nextInt();
            orig[i] = new int[len];
            for (int j = 0; j < len; j++) orig[i][j] = sc.nextInt();
        }
        int[][] copy = new int[r][];
        for (int i = 0; i < r; i++) {
            copy[i] = orig[i].clone();
            for (int j = 0; j < copy[i].length; j++) {
                copy[i][j] *= 2;
            }
        }
        System.out.println(orig[0][0] + " " + copy[0][0]);
    }
}`,
    relatedConcepts: ["Shallow vs Deep Copy", "clone()"],
    xpReward: 40,
  },

  // ----------------- mod05-arrays-utility (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m05-util-01",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Range Fill and Format Array",
    description:
      "Read `n`, `val`, `from`, and `to`. Create an `int[n]` initially filled with `0`, use `Arrays.fill(arr, from, to, val)` to fill indices `[from, to)`, and print `Arrays.toString(arr)`.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), val = sc.nextInt(), from = sc.nextInt(), to = sc.nextInt();
        // Create array, fill range, and print Arrays.toString(arr)
    }
}`,
    inputFormat: "Four integers: n val from to",
    outputFormat: "Arrays.toString(arr)",
    constraints: "1 <= n <= 100, 0 <= from <= to <= n",
    sampleInput: "5 9 1 4",
    sampleOutput: "[0, 9, 9, 9, 0]",
    testCases: [
      { input: "5 9 1 4", expectedOutput: "[0, 9, 9, 9, 0]", isHidden: false },
      { input: "4 7 0 4", expectedOutput: "[7, 7, 7, 7]", isHidden: true },
      { input: "3 5 2 2", expectedOutput: "[0, 0, 0]", isHidden: true },
    ],
    hints: {
      hint1: "Allocate `int[] arr = new int[n];`.",
      hint2: "Call `Arrays.fill(arr, from, to, val);` (note `to` is exclusive).",
      hint3: "Print `Arrays.toString(arr)`.",
    },
    detailedExplanation:
      "`Arrays.fill(arr, from, to, val)` fills `[from, to)` and `Arrays.toString(arr)` formats arrays cleanly as `[a, b, ...]`. ",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), val = sc.nextInt(), from = sc.nextInt(), to = sc.nextInt();
        int[] arr = new int[n];
        Arrays.fill(arr, from, to, val);
        System.out.println(Arrays.toString(arr));
    }
}`,
    relatedConcepts: ["Arrays.fill", "Arrays.toString"],
    xpReward: 20,
  },
  {
    id: "q-m05-util-02",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Interpreting Arrays.binarySearch Return Value",
    description:
      "Given `int[] a = {10, 20, 30, 40};`, what does `Arrays.binarySearch(a, 25)` return?",
    options: ["-3", "-2", "2", "-1"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "When not found, `Arrays.binarySearch` returns `-(insertionPoint) - 1`.",
      hint2: "Where would `25` be inserted in `{10, 20, 30, 40}` to keep it sorted?",
      hint3: "Index `2`, so `-(2) - 1 = -3`.",
    },
    detailedExplanation:
      "Because `25` would be inserted at index `2` (between `20` and `30`), `Arrays.binarySearch` returns `-(2) - 1 = -3`.",
    optimizedSolution: "// Correct Answer: -3",
    relatedConcepts: ["Arrays.binarySearch", "Insertion Point"],
    xpReward: 20,
  },
  {
    id: "q-m05-util-03",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Array == vs Arrays.equals vs Arrays.compare",
    description: "What does this snippet print?",
    codeSnippet: `int[] a = {1, 2, 3};
int[] b = {1, 2, 3};
int[] c = {1, 2, 4};
System.out.println((a == b) + " " + Arrays.equals(a, b) + " " + (Arrays.compare(a, c) < 0));`,
    expectedTextAnswer: "false true true",
    inputFormat: "N/A",
    outputFormat: "Three space-separated booleans",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`a == b` compares object references, not array contents.",
      hint2: "`Arrays.equals(a, b)` compares element-by-element.",
      hint3: "`Arrays.compare(a, c)` compares lexicographically (`3 < 4` -> negative).",
    },
    detailedExplanation:
      "`a` and `b` are distinct objects (`==` is `false`), hold identical elements (`Arrays.equals` is `true`), and `a` is lexicographically less than `c` (`Arrays.compare(a, c) < 0` is `true`).",
    optimizedSolution: "// Output: false true true",
    relatedConcepts: ["Arrays.equals", "Arrays.compare"],
    xpReward: 20,
  },
  {
    id: "q-m05-util-04",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Binary Search Found or Insertion Index",
    description:
      "Read `n`, `n` sorted integers, and `key`. Complete the code using `Arrays.binarySearch` to print `FOUND <index>` if present, or `INSERT <insertionPoint>` if absent.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int key = sc.nextInt();
        // Use Arrays.binarySearch and print FOUND or INSERT
    }
}`,
    inputFormat: "n, n sorted integers, key",
    outputFormat: "FOUND idx or INSERT idx",
    constraints: "1 <= n <= 1000, sorted strictly ascending",
    sampleInput: "4\n10 20 30 40\n25",
    sampleOutput: "INSERT 2",
    testCases: [
      { input: "4\n10 20 30 40\n25", expectedOutput: "INSERT 2", isHidden: false },
      { input: "4\n10 20 30 40\n30", expectedOutput: "FOUND 2", isHidden: true },
      { input: "4\n10 20 30 40\n5", expectedOutput: "INSERT 0", isHidden: true },
    ],
    hints: {
      hint1: "Call `int res = Arrays.binarySearch(arr, key);`.",
      hint2: "If `res >= 0`, the key was found at `res`.",
      hint3: "If `res < 0`, the insertion point is `-res - 1`.",
    },
    detailedExplanation:
      "Inverting `res = -(insertionPoint) - 1` yields `insertionPoint = -res - 1` (or `~res`).",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int key = sc.nextInt();
        int res = Arrays.binarySearch(arr, key);
        if (res >= 0) System.out.println("FOUND " + res);
        else System.out.println("INSERT " + (-res - 1));
    }
}`,
    relatedConcepts: ["Arrays.binarySearch", "Insertion Point"],
    xpReward: 25,
  },
  {
    id: "q-m05-util-05",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Slice and Reverse Subarray via copyOfRange",
    description:
      "Read `n`, `n` integers, and indices `from` and `to`. Extract the slice `[from, to)` using `Arrays.copyOfRange`, sort only the extracted slice with `Arrays.sort`, and print it using `Arrays.toString`.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int from = sc.nextInt(), to = sc.nextInt();
        // Copy range, sort slice, and print
    }
}`,
    inputFormat: "n, n integers, from, to",
    outputFormat: "Arrays.toString(slice)",
    constraints: "1 <= n <= 1000, 0 <= from <= to <= n",
    sampleInput: "6\n9 4 1 7 2 8\n1 5",
    sampleOutput: "[1, 2, 4, 7]",
    testCases: [
      { input: "6\n9 4 1 7 2 8\n1 5", expectedOutput: "[1, 2, 4, 7]", isHidden: false },
      { input: "4\n50 10 40 20\n0 4", expectedOutput: "[10, 20, 40, 50]", isHidden: true },
      { input: "3\n8 3 6\n2 2", expectedOutput: "[]", isHidden: true },
    ],
    hints: {
      hint1: "`int[] slice = Arrays.copyOfRange(arr, from, to);` creates an independent array.",
      hint2: "Call `Arrays.sort(slice);`.",
      hint3: "Print `Arrays.toString(slice)`.",
    },
    detailedExplanation:
      "`Arrays.copyOfRange(arr, from, to)` copies `[from, to)` into a new array without mutating `arr`.",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int from = sc.nextInt(), to = sc.nextInt();
        int[] slice = Arrays.copyOfRange(arr, from, to);
        Arrays.sort(slice);
        System.out.println(Arrays.toString(slice));
    }
}`,
    relatedConcepts: ["Arrays.copyOfRange", "Arrays.sort"],
    xpReward: 25,
  },
  {
    id: "q-m05-util-06",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Nested 2D Array Equality Fix",
    description:
      "The program reads two `2 x 2` grids and checks if they contain identical elements, but always prints `false`. Fix the `Arrays` method used.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] a = new int[2][2];
        int[][] b = new int[2][2];
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 2; j++) a[i][j] = sc.nextInt();
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 2; j++) b[i][j] = sc.nextInt();
        System.out.println(Arrays.equals(a, b));
    }
}`,
    inputFormat: "8 integers (first 2x2 matrix, then second 2x2 matrix)",
    outputFormat: "true or false",
    constraints: "2x2 matrices",
    sampleInput: "1 2 3 4\n1 2 3 4",
    sampleOutput: "true",
    testCases: [
      { input: "1 2 3 4\n1 2 3 4", expectedOutput: "true", isHidden: false },
      { input: "1 2 3 4\n1 2 3 5", expectedOutput: "false", isHidden: true },
      { input: "0 0 0 0\n0 0 0 0", expectedOutput: "true", isHidden: true },
    ],
    hints: {
      hint1: "`Arrays.equals(a, b)` only performs a shallow comparison of row references `a[i] == b[i]`!",
      hint2: "Since `a[i]` and `b[i]` are different `int[]` objects, `Arrays.equals` returns `false`.",
      hint3: "Use `Arrays.deepEquals(a, b)` for nested/multidimensional arrays.",
    },
    detailedExplanation:
      "`Arrays.deepEquals` recursively compares nested arrays by value, whereas `Arrays.equals` on `int[][]` only checks `Objects.equals(a[i], b[i])` (reference equality).",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] a = new int[2][2];
        int[][] b = new int[2][2];
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 2; j++) a[i][j] = sc.nextInt();
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 2; j++) b[i][j] = sc.nextInt();
        System.out.println(Arrays.deepEquals(a, b));
    }
}`,
    relatedConcepts: ["Arrays.deepEquals", "Shallow vs Deep Equality"],
    xpReward: 25,
  },
  {
    id: "q-m05-util-07",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Leaderboard Ranking with Arrays.sort",
    description:
      "Read `n` players, each with a single-word `name` and integer `score`. Sort the array of players using `Arrays.sort` with a custom comparator: highest score first, breaking ties alphabetically by name (ascending). Print each player as `name score`.",
    starterCode: `import java.util.*;

public class Main {
    static class Player {
        String name;
        int score;
        Player(String n, int s) { name = n; score = s; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Player[] list = new Player[n];
        for (int i = 0; i < n; i++) list[i] = new Player(sc.next(), sc.nextInt());
        // Sort with Arrays.sort and print
    }
}`,
    inputFormat: "n followed by n lines of (name score)",
    outputFormat: "n lines of (name score) sorted",
    constraints: "1 <= n <= 1000",
    sampleInput: "4\nBob 80\nAlice 95\nDave 80\nCara 95",
    sampleOutput: "Alice 95\nCara 95\nBob 80\nDave 80",
    testCases: [
      { input: "4\nBob 80\nAlice 95\nDave 80\nCara 95", expectedOutput: "Alice 95\nCara 95\nBob 80\nDave 80", isHidden: false },
      { input: "3\nZed 50\nAmy 50\nBen 70", expectedOutput: "Ben 70\nAmy 50\nZed 50", isHidden: true },
      { input: "1\nSolo 100", expectedOutput: "Solo 100", isHidden: true },
    ],
    hints: {
      hint1: "Use `Integer.compare(b.score, a.score)` for descending score (avoids overflow vs `b.score - a.score`).",
      hint2: "When scores are equal, return `a.name.compareTo(b.name)`.",
      hint3: "Pass the lambda comparator directly to `Arrays.sort(list, ...)`.",
    },
    detailedExplanation:
      "`Arrays.sort(T[], Comparator)` uses TimSort and safely orders composite objects when combining `Integer.compare` and `String.compareTo`.",
    optimizedSolution: `import java.util.*;

public class Main {
    static class Player {
        String name;
        int score;
        Player(String n, int s) { name = n; score = s; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Player[] list = new Player[n];
        for (int i = 0; i < n; i++) list[i] = new Player(sc.next(), sc.nextInt());
        Arrays.sort(list, (a, b) -> {
            int cmp = Integer.compare(b.score, a.score);
            return cmp != 0 ? cmp : a.name.compareTo(b.name);
        });
        for (Player p : list) System.out.println(p.name + " " + p.score);
    }
}`,
    relatedConcepts: ["Arrays.sort", "Comparator", "Multi-key Sort"],
    xpReward: 45,
  },
  {
    id: "q-m05-util-08",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Merge and Deduplicate Two Arrays",
    description:
      "Read `n`, `n` integers for array A, `m`, and `m` integers for array B. Combine them into a single sorted array containing only distinct values (using `Arrays.sort` and `Arrays.copyOf`), and print the space-separated result.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.nextInt();
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        // Combine, sort, deduplicate, and print
    }
}`,
    inputFormat: "n, n ints, m, m ints",
    outputFormat: "Sorted unique integers space-separated",
    constraints: "1 <= n, m <= 1000",
    sampleInput: "4\n3 1 5 3\n3\n5 2 1",
    sampleOutput: "1 2 3 5",
    testCases: [
      { input: "4\n3 1 5 3\n3\n5 2 1", expectedOutput: "1 2 3 5", isHidden: false },
      { input: "2\n7 7\n2\n7 7", expectedOutput: "7", isHidden: true },
      { input: "3\n-3 0 4\n2\n-1 -3", expectedOutput: "-3 -1 0 4", isHidden: true },
    ],
    hints: {
      hint1: "Create `int[] merged = Arrays.copyOf(a, n + m);` and copy `b` into `merged[n..n+m-1]` via `System.arraycopy`.",
      hint2: "Sort `merged` with `Arrays.sort(merged)`.",
      hint3: "Compact unique elements in-place and trim with `Arrays.copyOf(merged, uniqueCount)`.",
    },
    detailedExplanation:
      "`Arrays.copyOf` + `System.arraycopy` + `Arrays.sort` + in-place deduplication solves union-sort cleanly using primitive arrays without boxing overhead.",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        int m = sc.nextInt();
        int[] b = new int[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextInt();
        int[] merged = Arrays.copyOf(a, n + m);
        System.arraycopy(b, 0, merged, n, m);
        Arrays.sort(merged);
        int w = 0;
        for (int i = 0; i < merged.length; i++) {
            if (i == 0 || merged[i] != merged[i - 1]) merged[w++] = merged[i];
        }
        int[] unique = Arrays.copyOf(merged, w);
        for (int i = 0; i < unique.length; i++) {
            System.out.print(unique[i] + (i + 1 < unique.length ? " " : ""));
        }
    }
}`,
    relatedConcepts: ["Arrays.copyOf", "System.arraycopy", "Deduplication"],
    xpReward: 45,
  },
  {
    id: "q-m05-util-09",
    moduleId: "mod-05",
    topicId: "mod05-arrays-utility",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Arrays.copyOf Padding and Arrays.mismatch",
    description: "What does this snippet output?",
    codeSnippet: `int[] base = {4, 8, 12};
int[] grown = Arrays.copyOf(base, 5);
int[] shrunk = Arrays.copyOf(base, 2);
System.out.println(grown[4] + " " + Arrays.mismatch(base, grown) + " " + Arrays.mismatch(base, shrunk));`,
    expectedTextAnswer: "0 3 2",
    inputFormat: "N/A",
    outputFormat: "Three space-separated integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Arrays.copyOf(base, 5)` pads extra slots with `0` -> `{4, 8, 12, 0, 0}`.",
      hint2: "`Arrays.mismatch(a, b)` returns the first index where arrays differ, or the shorter length if one is a proper prefix of the other.",
      hint3: "`base` (len 3) is a prefix of `grown` (mismatch 3); `shrunk` (len 2) is a prefix of `base` (mismatch 2).",
    },
    detailedExplanation:
      "`grown[4]` is default-padded `0`. Because `base` matches the first 3 elements of `grown` and differs in length, `Arrays.mismatch(base, grown)` returns `3`. Similarly `Arrays.mismatch(base, shrunk)` returns `2`.",
    optimizedSolution: "// Output: 0 3 2",
    relatedConcepts: ["Arrays.copyOf", "Arrays.mismatch"],
    xpReward: 40,
  },

  // =========================================================================
  // MODULE 06: STRING
  // =========================================================================

  // ----------------- mod06-string-basics (2E, 3M, 3H = 8) -----------------
  {
    id: "q-m06-bas-01",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Exact vs Case-Insensitive String Match",
    description:
      "Read two single-word strings `a` and `b`. Print `EXACT` if they match with identical casing, `CASE_INSENSITIVE` if they match ignoring case, or `DIFFERENT` otherwise.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.next();
        String b = sc.next();
        // Compare a and b
    }
}`,
    inputFormat: "Two whitespace-separated strings a and b",
    outputFormat: "EXACT, CASE_INSENSITIVE, or DIFFERENT",
    constraints: "1 <= a.length(), b.length() <= 200",
    sampleInput: "Java java",
    sampleOutput: "CASE_INSENSITIVE",
    testCases: [
      { input: "Java java", expectedOutput: "CASE_INSENSITIVE", isHidden: false },
      { input: "Hello Hello", expectedOutput: "EXACT", isHidden: true },
      { input: "Code Coder", expectedOutput: "DIFFERENT", isHidden: true },
    ],
    hints: {
      hint1: "Check `a.equals(b)` before `a.equalsIgnoreCase(b)`.",
      hint2: "Never use `==` to compare user-input strings.",
      hint3: "If neither matches, print `DIFFERENT`.",
    },
    detailedExplanation:
      "`equals()` tests exact character-by-character equality, whereas `equalsIgnoreCase()` compares characters ignoring case.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.next();
        String b = sc.next();
        if (a.equals(b)) System.out.println("EXACT");
        else if (a.equalsIgnoreCase(b)) System.out.println("CASE_INSENSITIVE");
        else System.out.println("DIFFERENT");
    }
}`,
    relatedConcepts: ["equals()", "equalsIgnoreCase()"],
    xpReward: 20,
  },
  {
    id: "q-m06-bas-02",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "String Objects Created by new String()",
    description:
      "Assuming `" + "\"Orion\"" + "` is NOT yet in the String Constant Pool, how many String objects are created when executing `String a = new String(\"Orion\");`?",
    options: [
      "2 (one in the String Pool for the literal, one on the general Heap via `new`)",
      "1 (only on the general Heap)",
      "1 (only in the String Pool)",
      "0 (created lazily when accessed)",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The literal `\"Orion\"` itself must exist in the String Constant Pool.",
      hint2: "Calling `new String(...)` explicitly allocates a second distinct `String` object on the heap.",
      hint3: "Total = 2 objects.",
    },
    detailedExplanation:
      "Because `\"Orion\"` is a compile-time literal, the JVM places one instance in the String Pool at class loading/first use, and `new String(...)` allocates a second separate object on the heap.",
    optimizedSolution: "// Correct Answer: 2",
    relatedConcepts: ["String Constant Pool", "Heap Allocation"],
    xpReward: 15,
  },
  {
    id: "q-m06-bas-03",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Compile-Time Constant Folding vs Runtime Concatenation",
    description: "What does this snippet print?",
    codeSnippet: `String a = "Java21";
String b = "Java" + "21";
String p = "Java";
String c = p + "21";
System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));`,
    expectedTextAnswer: "true false true",
    inputFormat: "N/A",
    outputFormat: "Three space-separated booleans",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`\"Java\" + \"21\"` consists solely of compile-time constants, so `javac` folds it to `\"Java21\"`.",
      hint2: "`p` is a non-final variable, so `p + \"21\"` is computed at runtime on the heap.",
      hint3: "`a == b` is `true`, `a == c` is `false`, `a.equals(c)` is `true`.",
    },
    detailedExplanation:
      "Compile-time constant expressions are interned into the String Pool (`a == b` is `true`), whereas runtime concatenation with a non-final variable produces a new heap `String` (`a == c` is `false`).",
    optimizedSolution: "// Output: true false true",
    relatedConcepts: ["Constant Folding", "String Pool"],
    xpReward: 25,
  },
  {
    id: "q-m06-bas-04",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Lexicographical First and Last Word",
    description:
      "Read `n` followed by `n` words. Using `String.compareTo`, print the lexicographically smallest word and largest word separated by a space.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Read n words and find lexicographical min and max
    }
}`,
    inputFormat: "n followed by n single-token words",
    outputFormat: "minWord maxWord",
    constraints: "1 <= n <= 1000",
    sampleInput: "4\nbanana apple cherry apricot",
    sampleOutput: "apple cherry",
    testCases: [
      { input: "4\nbanana apple cherry apricot", expectedOutput: "apple cherry", isHidden: false },
      { input: "3\nZebra ant Bear", expectedOutput: "Bear ant", isHidden: true },
      { input: "1\nJava", expectedOutput: "Java Java", isHidden: true },
    ],
    hints: {
      hint1: "Initialize both `min` and `max` to the first word read.",
      hint2: "`w.compareTo(min) < 0` means `w` comes before `min` in UTF-16 lexicographical order.",
      hint3: "Note uppercase letters have smaller ASCII/Unicode values than lowercase letters (`'B' < 'a'`).",
    },
    detailedExplanation:
      "`compareTo` compares strings lexicographically by UTF-16 code unit order, returning negative if `this < other` and positive if `this > other`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String min = sc.next();
        String max = min;
        for (int i = 1; i < n; i++) {
            String w = sc.next();
            if (w.compareTo(min) < 0) min = w;
            if (w.compareTo(max) > 0) max = w;
        }
        System.out.println(min + " " + max);
    }
}`,
    relatedConcepts: ["compareTo()", "Lexicographical Order"],
    xpReward: 25,
  },
  {
    id: "q-m06-bas-05",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix Null-Safe Token Matching",
    description:
      "The program reads `n` role tokens (`ADMIN`, `USER`, or `NULL` representing a missing null role) and counts how many equal `\"ADMIN\"`. It crashes with `NullPointerException` on `NULL` and uses `==` erroneously. Fix both bugs.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            String token = sc.next();
            String role = token.equals("NULL") ? null : token;
            if (role == "ADMIN") {
                count++;
            }
        }
        System.out.println(count);
    }
}`,
    inputFormat: "n followed by n tokens",
    outputFormat: "Count of ADMIN roles",
    constraints: "1 <= n <= 500",
    sampleInput: "4\nADMIN NULL USER ADMIN",
    sampleOutput: "2",
    testCases: [
      { input: "4\nADMIN NULL USER ADMIN", expectedOutput: "2", isHidden: false },
      { input: "3\nNULL NULL USER", expectedOutput: "0", isHidden: true },
      { input: "2\nADMIN ADMIN", expectedOutput: "2", isHidden: true },
    ],
    hints: {
      hint1: "`role == \"ADMIN\"` compares references, which fails for runtime `Scanner` strings.",
      hint2: "Calling `role.equals(\"ADMIN\")` throws `NullPointerException` when `role` is `null`.",
      hint3: "Use `\"ADMIN\".equals(role)`.",
    },
    detailedExplanation:
      "`\"ADMIN\".equals(role)` performs value comparison safely even when `role` is `null`, returning `false` without throwing.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int count = 0;
        for (int i = 0; i < n; i++) {
            String token = sc.next();
            String role = token.equals("NULL") ? null : token;
            if ("ADMIN".equals(role)) {
                count++;
            }
        }
        System.out.println(count);
    }
}`,
    relatedConcepts: ["Null Safety", "equals()"],
    xpReward: 25,
  },
  {
    id: "q-m06-bas-06",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "String.intern() Pool Reference Resolution",
    description: "What does this snippet output?",
    codeSnippet: `String s1 = new StringBuilder("sp").append("ring").toString();
String s2 = s1.intern();
String s3 = "spring";
System.out.println((s1 == s2) + " " + (s2 == s3));`,
    expectedTextAnswer: "true true",
    inputFormat: "N/A",
    outputFormat: "Two booleans separated by space",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Notice `" + "\"spring\"" + "` was NOT a literal before `s1.intern()` ran!",
      hint2: "In modern JVMs (Java 7+), `intern()` places the heap reference itself into the String Pool if that text isn't pooled yet.",
      hint3: "Then `s3 = \"spring\"` retrieves that exact pooled reference -> `true true`.",
    },
    detailedExplanation:
      "Because `\"spring\"` was built dynamically and hadn't appeared as a literal yet, `s1.intern()` records `s1`'s reference in the pool (`s1 == s2` is `true`), and `s3` resolves to the same pooled reference (`s2 == s3` is `true`).",
    optimizedSolution: "// Output: true true",
    relatedConcepts: ["String.intern()", "String Pool Internals"],
    xpReward: 40,
  },
  {
    id: "q-m06-bas-07",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Password Policy Character Classifier",
    description:
      "Read a password line (trimmed) and classify its characters into 4 counts: `upper lower digit symbol`. Output `STRONG` if length >= 8 and all 4 counts are >= 1, else `WEAK`, followed by the 4 counts on the next line.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String pwd = sc.nextLine().trim();
        // Classify characters and validate strength
    }
}`,
    inputFormat: "Single line password string",
    outputFormat: "Line 1: STRONG or WEAK; Line 2: upper lower digit symbol",
    constraints: "1 <= pwd.length() <= 200",
    sampleInput: "Java@2026",
    sampleOutput: "STRONG\n1 3 4 1",
    testCases: [
      { input: "Java@2026", expectedOutput: "STRONG\n1 3 4 1", isHidden: false },
      { input: "abc123", expectedOutput: "WEAK\n0 3 3 0", isHidden: true },
      { input: "PassWord99", expectedOutput: "WEAK\n2 6 2 0", isHidden: true },
    ],
    hints: {
      hint1: "Iterate with `for (char ch : pwd.toCharArray())`.",
      hint2: "Use `Character.isUpperCase(ch)`, `Character.isLowerCase(ch)`, `Character.isDigit(ch)`.",
      hint3: "Any character matching none of those three is counted as a `symbol`.",
    },
    detailedExplanation:
      "Using `toCharArray()` and `Character` classification helpers cleanly separates character categories in O(n) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String pwd = sc.nextLine().trim();
        int upper = 0, lower = 0, digit = 0, sym = 0;
        for (char ch : pwd.toCharArray()) {
            if (Character.isUpperCase(ch)) upper++;
            else if (Character.isLowerCase(ch)) lower++;
            else if (Character.isDigit(ch)) digit++;
            else sym++;
        }
        boolean strong = pwd.length() >= 8 && upper > 0 && lower > 0 && digit > 0 && sym > 0;
        System.out.println(strong ? "STRONG" : "WEAK");
        System.out.println(upper + " " + lower + " " + digit + " " + sym);
    }
}`,
    relatedConcepts: ["toCharArray()", "Character Class"],
    xpReward: 40,
  },
  {
    id: "q-m06-bas-08",
    moduleId: "mod-06",
    topicId: "mod06-string-basics",
    difficulty: "ADVANCED",
    format: "COMPLETE_CODE",
    title: "Case-Insensitive Dictionary Sort with Tie-Break",
    description:
      "Read `n` words and sort them case-insensitively (`compareToIgnoreCase`), breaking case-insensitive ties by exact lexicographical order (`compareTo`, so uppercase precedes lowercase). Print each word on one line space-separated.",
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        // Sort words using compareToIgnoreCase then compareTo
    }
}`,
    inputFormat: "n followed by n words",
    outputFormat: "Sorted words space-separated",
    constraints: "1 <= n <= 1000",
    sampleInput: "5\nbanana Apple apple apricot Banana",
    sampleOutput: "Apple apple apricot Banana banana",
    testCases: [
      { input: "5\nbanana Apple apple apricot Banana", expectedOutput: "Apple apple apricot Banana banana", isHidden: false },
      { input: "3\nzebra Alpha beta", expectedOutput: "Alpha beta zebra", isHidden: true },
      { input: "2\ncode Code", expectedOutput: "Code code", isHidden: true },
    ],
    hints: {
      hint1: "Compare `int c = a.compareToIgnoreCase(b);` first.",
      hint2: "If `c == 0`, return `a.compareTo(b)`.",
      hint3: "Pass this comparator to `Arrays.sort(words, ...)`.",
    },
    detailedExplanation:
      "Chaining `compareToIgnoreCase` with `compareTo` provides natural alphabetical sorting while ensuring deterministic ordering among words differing only in case.",
    optimizedSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        Arrays.sort(words, (a, b) -> {
            int c = a.compareToIgnoreCase(b);
            return c != 0 ? c : a.compareTo(b);
        });
        System.out.println(String.join(" ", words));
    }
}`,
    relatedConcepts: ["compareToIgnoreCase", "compareTo", "String.join"],
    xpReward: 40,
  },

  // ----------------- mod06-immutability (2E, 4M, 3H = 9) -----------------
  {
    id: "q-m06-imm-01",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Why java.lang.String Is Immutable and Final",
    description: "Which benefit is NOT a direct consequence of making `java.lang.String` immutable and `final`?",
    options: [
      "Allows `String` objects to be mutated in-place by `replace()` without allocating memory",
      "Makes String Constant Pool sharing safe across variables and threads",
      "Allows `String` to cache its `hashCode()` safely for `HashMap` and `HashSet` keys",
      "Prevents malicious subclasses from altering file paths or network URLs after security checks",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Immutability literally forbids in-place mutation!",
      hint2: "String Pool sharing, thread safety, hashCode caching, and security are all real benefits.",
      hint3: "`replace()` always returns a NEW String object.",
    },
    detailedExplanation:
      "String immutability enables pooling, thread-safety, security, and hash caching, precisely because methods like `replace()` never mutate existing instances.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Immutability", "Security", "HashCode Caching"],
    xpReward: 15,
  },
  {
    id: "q-m06-imm-02",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Normalize Slug by Chaining Immutable Methods",
    description:
      "Read a line of text. Produce a URL slug by trimming leading/trailing spaces, converting to lowercase, and replacing spaces with hyphens (`-`), then print the slug.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.nextLine();
        // Normalize raw into slug and print
    }
}`,
    inputFormat: "Single line of text",
    outputFormat: "Normalized lowercase hyphenated slug",
    constraints: "1 <= raw.length() <= 500",
    sampleInput: "   Learn Java Strings   ",
    sampleOutput: "learn-java-strings",
    testCases: [
      { input: "   Learn Java Strings   ", expectedOutput: "learn-java-strings", isHidden: false },
      { input: "OOP Basics", expectedOutput: "oop-basics", isHidden: true },
      { input: "  SingleWord ", expectedOutput: "singleword", isHidden: true },
    ],
    hints: {
      hint1: "Because `String` is immutable, assign the result: `String slug = raw.trim()...`.",
      hint2: "Chain `.toLowerCase()` and `.replace(' ', '-')`.",
      hint3: "Print `slug`.",
    },
    detailedExplanation:
      "Chaining `raw.trim().toLowerCase().replace(' ', '-')` creates intermediate immutable Strings and binds the final normalized string to `slug`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String raw = sc.nextLine();
        String slug = raw.trim().toLowerCase().replace(' ', '-');
        System.out.println(slug);
    }
}`,
    relatedConcepts: ["Immutability", "Method Chaining"],
    xpReward: 20,
  },
  {
    id: "q-m06-imm-03",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Discarded Return Value in String Cleanup",
    description:
      "This program intends to strip all digits `'0'..'9'` from an input line using `replace`, but prints the original unchanged string. Fix it.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        for (char d = '0'; d <= '9'; d++) {
            s.replace(String.valueOf(d), "");
        }
        System.out.println(s);
    }
}`,
    inputFormat: "Single line of text",
    outputFormat: "Input line with all ASCII digits removed",
    constraints: "1 <= s.length() <= 500",
    sampleInput: "Java21_Module06",
    sampleOutput: "Java_Module",
    testCases: [
      { input: "Java21_Module06", expectedOutput: "Java_Module", isHidden: false },
      { input: "2026", expectedOutput: "", isHidden: true },
      { input: "abc", expectedOutput: "abc", isHidden: true },
    ],
    hints: {
      hint1: "`s.replace(...)` returns a new `String`; calling it without assignment discards the result.",
      hint2: "Assign `s = s.replace(...)` (or use `s.replaceAll(\"[0-9]\", \"\")`).",
      hint3: "Print `s` after reassignment.",
    },
    detailedExplanation:
      "Every transformation method on `String` returns a new instance. Reassigning `s = s.replace(...)` updates the reference `s` to the new `String`.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        s = s.replaceAll("[0-9]", "");
        System.out.println(s);
    }
}`,
    relatedConcepts: ["Immutability", "Reassignment"],
    xpReward: 25,
  },
  {
    id: "q-m06-imm-04",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Tracking Reference Identity Across Mutations",
    description: "What does this program print?",
    codeSnippet: `String s1 = "Core";
String s2 = s1;
s1 = s1.concat("Java");
s2.concat("OOP");
System.out.println(s1 + " " + s2 + " " + (s1 == s2));`,
    expectedTextAnswer: "CoreJava Core false",
    inputFormat: "N/A",
    outputFormat: "Two strings and a boolean space-separated",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Initially `s1` and `s2` both refer to `\"Core\"`.",
      hint2: "`s1 = s1.concat(\"Java\")` rebinds `s1` to a new string `\"CoreJava\"`, leaving `s2` pointing to `\"Core\"`.",
      hint3: "`s2.concat(\"OOP\")` isn't assigned anywhere, so `s2` stays `\"Core\"`.",
    },
    detailedExplanation:
      "Reassigning `s1` moves only `s1`'s reference to `\"CoreJava\"`. `s2` remains bound to `\"Core\"` because `String` cannot be mutated in place.",
    optimizedSolution: "// Output: CoreJava Core false",
    relatedConcepts: ["Immutability", "Reference Rebinding"],
    xpReward: 25,
  },
  {
    id: "q-m06-imm-05",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Immutable Money Value Object",
    description:
      "Complete the immutable `final class Money` so that `add(int extra)` returns a NEW `Money` object without modifying `this`. Read `initial` and `extra`, call `m.add(extra)`, and print `m.cents() + \" \" + m2.cents()`.",
    starterCode: `import java.util.Scanner;

final class Money {
    private final int cents;
    Money(int cents) { this.cents = cents; }
    int cents() { return cents; }
    Money add(int extra) {
        // Return a new Money instance
        return null;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Money m = new Money(sc.nextInt());
        Money m2 = m.add(sc.nextInt());
        System.out.println(m.cents() + " " + m2.cents());
    }
}`,
    inputFormat: "Two integers: initialCents extraCents",
    outputFormat: "originalCents newCents",
    constraints: "0 <= initialCents, extraCents <= 10^6",
    sampleInput: "500 250",
    sampleOutput: "500 750",
    testCases: [
      { input: "500 250", expectedOutput: "500 750", isHidden: false },
      { input: "100 0", expectedOutput: "100 100", isHidden: true },
      { input: "0 99", expectedOutput: "0 99", isHidden: true },
    ],
    hints: {
      hint1: "Since `cents` is `final`, you cannot mutate `this.cents`.",
      hint2: "Return `new Money(this.cents + extra)`.",
      hint3: "This mirrors how `String` and `BigDecimal` work!",
    },
    detailedExplanation:
      "An immutable value class marks the class and fields `final` and returns a new instance from transformation methods instead of mutating state.",
    optimizedSolution: `import java.util.Scanner;

final class Money {
    private final int cents;
    Money(int cents) { this.cents = cents; }
    int cents() { return cents; }
    Money add(int extra) {
        return new Money(this.cents + extra);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Money m = new Money(sc.nextInt());
        Money m2 = m.add(sc.nextInt());
        System.out.println(m.cents() + " " + m2.cents());
    }
}`,
    relatedConcepts: ["Immutable Class Design", "Value Objects"],
    xpReward: 30,
  },
  {
    id: "q-m06-imm-06",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "HashMap Key Corruption Risk with Mutable Keys",
    description:
      "Why is an immutable `String` ideal as a `HashMap` key compared to a mutable `StringBuilder`?",
    options: [
      "A `String`'s content and cached `hashCode` never change after insertion, preventing lost map entries",
      "`String` implements `Comparable` while `StringBuilder` cannot be compared",
      "`HashMap` forbids non-`final` classes from being keys at compile time",
      "`StringBuilder` cannot store Unicode characters",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "What happens if a key's hashCode changes after you `put(key, val)` into a `HashMap`?",
      hint2: "Lookup hashes the key to find its bucket; if the key mutated, it looks in the wrong bucket!",
      hint3: "Immutability guarantees the hash never changes.",
    },
    detailedExplanation:
      "Because `String` is immutable, its `hashCode()` is guaranteed constant for its lifetime (and even cached lazily), ensuring `HashMap` buckets never become unreachable.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Immutability", "HashMap Keys", "hashCode()"],
    xpReward: 25,
  },
  {
    id: "q-m06-imm-07",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Defensive Copying in Immutable Receipt",
    description:
      "Implement an immutable `final class Receipt` that stores an array of item names `String[] items`. Read `n`, `n` item names into `callerArr`, construct `Receipt`, then overwrite `callerArr[0] = \"HACKED\"` and mutate the array returned by `receipt.getItems()[0] = \"TAMPERED\"`. Print `receipt.getItems()[0]` — it must still equal the original first item!",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

final class Receipt {
    private final String[] items;

    Receipt(String[] items) {
        // Perform defensive copy
        this.items = items;
    }

    String[] getItems() {
        // Return defensive copy
        return items;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] callerArr = new String[n];
        for (int i = 0; i < n; i++) callerArr[i] = sc.next();
        Receipt r = new Receipt(callerArr);
        callerArr[0] = "HACKED";
        r.getItems()[0] = "TAMPERED";
        System.out.println(r.getItems()[0] + " " + callerArr[0]);
    }
}`,
    inputFormat: "n followed by n single-word item names",
    outputFormat: "originalFirstItem HACKED",
    constraints: "1 <= n <= 100",
    sampleInput: "3\nCoffee Bagel Tea",
    sampleOutput: "Coffee HACKED",
    testCases: [
      { input: "3\nCoffee Bagel Tea", expectedOutput: "Coffee HACKED", isHidden: false },
      { input: "1\nLaptop", expectedOutput: "Laptop HACKED", isHidden: true },
      { input: "2\nPen Notebook", expectedOutput: "Pen HACKED", isHidden: true },
    ],
    hints: {
      hint1: "Making a field `private final String[] items` only freezes the reference, NOT the array contents!",
      hint2: "Copy on the way in: `this.items = Arrays.copyOf(items, items.length);`.",
      hint3: "Copy on the way out: `return Arrays.copyOf(items, items.length);`.",
    },
    detailedExplanation:
      "True immutability requires defensive copying both in the constructor and in getters for any mutable component (like arrays or collections).",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

final class Receipt {
    private final String[] items;

    Receipt(String[] items) {
        this.items = Arrays.copyOf(items, items.length);
    }

    String[] getItems() {
        return Arrays.copyOf(items, items.length);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] callerArr = new String[n];
        for (int i = 0; i < n; i++) callerArr[i] = sc.next();
        Receipt r = new Receipt(callerArr);
        callerArr[0] = "HACKED";
        r.getItems()[0] = "TAMPERED";
        System.out.println(r.getItems()[0] + " " + callerArr[0]);
    }
}`,
    relatedConcepts: ["Defensive Copying", "Immutable Classes"],
    xpReward: 45,
  },
  {
    id: "q-m06-imm-08",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Secret Redaction Using Mutable char[]",
    description:
      "In security-sensitive Java code, `char[]` is preferred over immutable `String` because it can be wiped after use. Read a secret token, copy it to a `char[]`, produce a redacted string keeping only the first and last characters (replacing all middle characters with `'*'`, or keeping length <= 2 unchanged as `\"**\"` if length == 2 or `\"*\"` if length == 1), wipe the working `char[]` with `'\\0'`, and print `<redacted> <wipedNullCount>`.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] secret = sc.next().toCharArray();
        // Build redacted output, wipe secret with '\\0', and print
    }
}`,
    inputFormat: "Single non-empty token",
    outputFormat: "redactedString wipedLength",
    constraints: "1 <= length <= 200",
    sampleInput: "SecretKey9",
    sampleOutput: "S********9 10",
    testCases: [
      { input: "SecretKey9", expectedOutput: "S********9 10", isHidden: false },
      { input: "ab", expectedOutput: "** 2", isHidden: true },
      { input: "X", expectedOutput: "* 1", isHidden: true },
    ],
    hints: {
      hint1: "If `secret.length <= 2`, output `\"*\".repeat(secret.length)`.",
      hint2: "Otherwise keep `secret[0]` and `secret[secret.length - 1]` and set middle characters to `'*'`.",
      hint3: "Finally `Arrays.fill(secret, '\\0')` and count `'\\0'` entries to confirm wiping.",
    },
    detailedExplanation:
      "Immutable `String` instances stay in heap/pool until GC, whereas mutable `char[]` buffers can be explicitly overwritten with `'\\0'` immediately after use.",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char[] secret = sc.next().toCharArray();
        String redacted;
        if (secret.length <= 2) {
            redacted = "*".repeat(secret.length);
        } else {
            char[] out = new char[secret.length];
            out[0] = secret[0];
            for (int i = 1; i < secret.length - 1; i++) out[i] = '*';
            out[secret.length - 1] = secret[secret.length - 1];
            redacted = new String(out);
        }
        Arrays.fill(secret, '\\0');
        int wiped = 0;
        for (char c : secret) if (c == '\\0') wiped++;
        System.out.println(redacted + " " + wiped);
    }
}`,
    relatedConcepts: ["Security", "char[] vs String"],
    xpReward: 45,
  },
  {
    id: "q-m06-imm-09",
    moduleId: "mod-06",
    topicId: "mod06-immutability",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Final Variable vs String Pool Concatenation",
    description: "What does this snippet print?",
    codeSnippet: `final String prefix = "Pro";
String nonFinal = "Pro";
String a = prefix + "gram";
String b = nonFinal + "gram";
String c = "Program";
System.out.println((a == c) + " " + (b == c) + " " + (b.intern() == c));`,
    expectedTextAnswer: "true false true",
    inputFormat: "N/A",
    outputFormat: "Three space-separated booleans",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A `final String` initialized with a literal is a compile-time constant expression!",
      hint2: "Therefore `prefix + \"gram\"` is folded to `\"Program\"` at compile time (`a == c` is `true`).",
      hint3: "`nonFinal + \"gram\"` creates a runtime heap string (`b == c` is `false`), and `b.intern()` returns the pooled `\"Program\"` (`true`).",
    },
    detailedExplanation:
      "Marking `prefix` as `final` allows `javac` to inline `prefix + \"gram\"` as a constant literal in the String Pool, whereas `nonFinal` prevents compile-time constant folding.",
    optimizedSolution: "// Output: true false true",
    relatedConcepts: ["Compile-Time Constants", "final", "intern()"],
    xpReward: 40,
  },

  // ----------------- mod06-string-methods (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m06-mth-01",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Count Vowels and Consonants",
    description:
      "Read a line of text. Count how many alphabetic letters are vowels (`a, e, i, o, u`, case-insensitive) and how many are consonants, ignoring spaces, digits, and punctuation.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine().toLowerCase();
        // Count vowels and consonants
    }
}`,
    inputFormat: "Single line of text",
    outputFormat: "vowels consonants",
    constraints: "1 <= line.length() <= 1000",
    sampleInput: "Java 21!",
    sampleOutput: "2 2",
    testCases: [
      { input: "Java 21!", expectedOutput: "2 2", isHidden: false },
      { input: "AEIOU xyz", expectedOutput: "5 3", isHidden: true },
      { input: "12345 !?", expectedOutput: "0 0", isHidden: true },
    ],
    hints: {
      hint1: "Check `ch >= 'a' && ch <= 'z'` (or `Character.isLetter(ch)`) before classifying.",
      hint2: "Use `\"aeiou\".indexOf(ch) >= 0` to test for vowels cleanly.",
      hint3: "Any letter not in `\"aeiou\"` is a consonant.",
    },
    detailedExplanation:
      "Lowercasing the input once and checking `\"aeiou\".indexOf(ch) >= 0` for ASCII letters classifies vowels and consonants cleanly in O(n) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine().toLowerCase();
        int vowels = 0, consonants = 0;
        for (int i = 0; i < line.length(); i++) {
            char ch = line.charAt(i);
            if (ch >= 'a' && ch <= 'z') {
                if ("aeiou".indexOf(ch) >= 0) vowels++;
                else consonants++;
            }
        }
        System.out.println(vowels + " " + consonants);
    }
}`,
    relatedConcepts: ["charAt", "indexOf", "toLowerCase"],
    xpReward: 20,
  },
  {
    id: "q-m06-mth-02",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "substring() Bounds and lastIndexOf()",
    description: "What does this snippet output?",
    codeSnippet: `String s = "banana";
System.out.println(s.substring(1, 4) + " " + s.indexOf('a') + " " + s.lastIndexOf('a'));`,
    expectedTextAnswer: "ana 1 5",
    inputFormat: "N/A",
    outputFormat: "String and two integers space-separated",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`substring(1, 4)` takes indices `1, 2, 3` (`4` is exclusive).",
      hint2: "In `\"banana\"`, `'a'` is at indices `1`, `3`, and `5`.",
      hint3: "Output is `ana 1 5`.",
    },
    detailedExplanation:
      "`substring(beginIndex, endIndex)` is half-open `[begin, end)`, yielding `\"ana\"`. `indexOf('a')` finds the first occurrence (`1`) and `lastIndexOf('a')` finds the last (`5`).",
    optimizedSolution: "// Output: ana 1 5",
    relatedConcepts: ["substring", "indexOf", "lastIndexOf"],
    xpReward: 15,
  },
  {
    id: "q-m06-mth-03",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "BEGINNER",
    format: "COMPLETE_CODE",
    title: "Extract Email Domain",
    description:
      "Read a single-token email string. Complete the code to extract and print the domain part after `'@'` (e.g., `alex@mail.org` -> `mail.org`). If there is no `'@'`, or `'@'` is at the start/end, or there are multiple `'@'` symbols, print `INVALID`.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String email = sc.next();
        // Validate single '@' with non-empty local and domain parts
    }
}`,
    inputFormat: "Single string token",
    outputFormat: "Domain string or INVALID",
    constraints: "1 <= email.length() <= 200",
    sampleInput: "alex@mail.org",
    sampleOutput: "mail.org",
    testCases: [
      { input: "alex@mail.org", expectedOutput: "mail.org", isHidden: false },
      { input: "@example.com", expectedOutput: "INVALID", isHidden: true },
      { input: "a@b@c.com", expectedOutput: "INVALID", isHidden: true },
    ],
    hints: {
      hint1: "Find `int first = email.indexOf('@');` and `int last = email.lastIndexOf('@');`.",
      hint2: "Valid requires `first > 0 && first == last && first < email.length() - 1`.",
      hint3: "Extract with `email.substring(first + 1)`.",
    },
    detailedExplanation:
      "Comparing `indexOf('@')` and `lastIndexOf('@')` guarantees exactly one `'@'` appears strictly between non-empty local and domain parts.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String email = sc.next();
        int first = email.indexOf('@');
        int last = email.lastIndexOf('@');
        if (first > 0 && first == last && first < email.length() - 1) {
            System.out.println(email.substring(first + 1));
        } else {
            System.out.println("INVALID");
        }
    }
}`,
    relatedConcepts: ["indexOf", "lastIndexOf", "substring"],
    xpReward: 20,
  },
  {
    id: "q-m06-mth-04",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Case-Insensitive Anagram Checker",
    description:
      "Read two single-word strings `a` and `b`. Print `ANAGRAM` if they contain the exact same letters with the same frequencies (case-insensitive), otherwise print `NOT_ANAGRAM`.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.next().toLowerCase();
        String b = sc.next().toLowerCase();
        // Check if a and b are anagrams
    }
}`,
    inputFormat: "Two strings a and b",
    outputFormat: "ANAGRAM or NOT_ANAGRAM",
    constraints: "1 <= a.length(), b.length() <= 1000",
    sampleInput: "Listen Silent",
    sampleOutput: "ANAGRAM",
    testCases: [
      { input: "Listen Silent", expectedOutput: "ANAGRAM", isHidden: false },
      { input: "Hello World", expectedOutput: "NOT_ANAGRAM", isHidden: true },
      { input: "aabb abab", expectedOutput: "ANAGRAM", isHidden: true },
    ],
    hints: {
      hint1: "If `a.length() != b.length()`, they cannot be anagrams.",
      hint2: "Convert both to `char[]` with `toCharArray()`, call `Arrays.sort(...)`, and compare with `Arrays.equals(...)`.",
      hint3: "Alternatively, use an `int[26]` frequency array if inputs are lowercase ASCII.",
    },
    detailedExplanation:
      "Sorting `toCharArray()` and comparing via `Arrays.equals` works for any characters in O(n log n) time (or O(n) with a frequency table).",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.next().toLowerCase();
        String b = sc.next().toLowerCase();
        if (a.length() != b.length()) {
            System.out.println("NOT_ANAGRAM");
            return;
        }
        char[] ca = a.toCharArray();
        char[] cb = b.toCharArray();
        Arrays.sort(ca);
        Arrays.sort(cb);
        System.out.println(Arrays.equals(ca, cb) ? "ANAGRAM" : "NOT_ANAGRAM");
    }
}`,
    relatedConcepts: ["toCharArray", "Arrays.sort", "Anagrams"],
    xpReward: 30,
  },
  {
    id: "q-m06-mth-05",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Regex Trap in String.split(\".\")",
    description:
      "This program reads an IPv4 address like `192.168.1.10` and tries to print the sum of its 4 octets, but prints `0` because `split(\".\")` treats `.` as a regex wildcard! Fix it.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String ip = sc.next();
        String[] parts = ip.split(".");
        int sum = 0;
        for (String p : parts) sum += Integer.parseInt(p);
        System.out.println(sum);
    }
}`,
    inputFormat: "Dotted IPv4 string",
    outputFormat: "Sum of the 4 integer octets",
    constraints: "Valid 4-part dotted integer IP",
    sampleInput: "192.168.1.10",
    sampleOutput: "371",
    testCases: [
      { input: "192.168.1.10", expectedOutput: "371", isHidden: false },
      { input: "10.0.0.1", expectedOutput: "11", isHidden: true },
      { input: "255.255.255.0", expectedOutput: "765", isHidden: true },
    ],
    hints: {
      hint1: "`String.split(String regex)` expects a regular expression, not a literal delimiter.",
      hint2: "In regex, `.` matches ANY character, producing an empty array after stripping trailing empty matches!",
      hint3: "Escape the dot: `ip.split(\"\\\\.\")` (or `Pattern.quote(\".\")`).",
    },
    detailedExplanation:
      "Escaping the regex metacharacter `.` as `\"\\\\.\"` (or `Pattern.quote(\".\")`) makes `split` divide on literal periods.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String ip = sc.next();
        String[] parts = ip.split("\\\\.");
        int sum = 0;
        for (String p : parts) sum += Integer.parseInt(p);
        System.out.println(sum);
    }
}`,
    relatedConcepts: ["String.split", "Regex Escaping"],
    xpReward: 25,
  },
  {
    id: "q-m06-mth-06",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "INTERMEDIATE",
    format: "MCQ",
    title: "isEmpty() vs isBlank() Behavior",
    description:
      "Given `String s = \" \\t\\n \";`, what do `s.isEmpty()` and `s.isBlank()` return respectively?",
    options: [
      "false, true",
      "true, true",
      "false, false",
      "true, false",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`isEmpty()` strictly checks `length() == 0`.",
      hint2: "`isBlank()` (Java 11+) returns `true` if the string is empty OR contains only whitespace.",
      hint3: "`s` has length 4, so `isEmpty()` is `false` and `isBlank()` is `true`.",
    },
    detailedExplanation:
      "`isEmpty()` checks only `s.length() == 0`, whereas `isBlank()` checks whether all characters satisfy `Character.isWhitespace`.",
    optimizedSolution: "// Correct Answer: false, true",
    relatedConcepts: ["isEmpty()", "isBlank()"],
    xpReward: 20,
  },
  {
    id: "q-m06-mth-07",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "CSV Token Sanitizer and Joiner",
    description:
      "Read a comma-separated line of tags (some with extra spaces or empty items like `\" java , , oop , arrays \"`). Split on `,`, trim each token, discard blank tokens, convert non-empty tokens to uppercase, and print them joined by `\" | \"` (or `EMPTY` if none remain).",
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        // Clean, filter, uppercase, and join with " | "
    }
}`,
    inputFormat: "Single CSV line",
    outputFormat: "Cleaned uppercase tags joined by ' | ', or EMPTY",
    constraints: "1 <= line.length() <= 1000",
    sampleInput: " java , , oop , arrays ",
    sampleOutput: "JAVA | OOP | ARRAYS",
    testCases: [
      { input: " java , , oop , arrays ", expectedOutput: "JAVA | OOP | ARRAYS", isHidden: false },
      { input: " ,  , ", expectedOutput: "EMPTY", isHidden: true },
      { input: "  core ", expectedOutput: "CORE", isHidden: true },
    ],
    hints: {
      hint1: "Split with `line.split(\",\", -1)` or `line.split(\",\")`, then call `.strip()`/`.trim()` on each piece.",
      hint2: "Skip pieces where `trimmed.isEmpty()`.",
      hint3: "Collect valid uppercased tokens into a `List<String>` and join via `String.join(\" | \", list)`.",
    },
    detailedExplanation:
      "Combining `split`, `trim`, blank filtering, `toUpperCase`, and `String.join` cleans messy CSV lines concisely.",
    optimizedSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        List<String> clean = new ArrayList<>();
        for (String part : line.split(",")) {
            String t = part.trim();
            if (!t.isEmpty()) clean.add(t.toUpperCase());
        }
        System.out.println(clean.isEmpty() ? "EMPTY" : String.join(" | ", clean));
    }
}`,
    relatedConcepts: ["split", "trim", "String.join"],
    xpReward: 40,
  },
  {
    id: "q-m06-mth-08",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Longest Common Prefix of Words",
    description:
      "Read `n` followed by `n` words. Find and print their longest common prefix string, or `NONE` if they share no common prefix.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        // Find longest common prefix
    }
}`,
    inputFormat: "n followed by n words",
    outputFormat: "Longest common prefix or NONE",
    constraints: "1 <= n <= 500, 1 <= word.length() <= 200",
    sampleInput: "3\nflower flow flight",
    sampleOutput: "fl",
    testCases: [
      { input: "3\nflower flow flight", expectedOutput: "fl", isHidden: false },
      { input: "3\ndog racecar car", expectedOutput: "NONE", isHidden: true },
      { input: "2\njava javascript", expectedOutput: "java", isHidden: true },
    ],
    hints: {
      hint1: "Start with `String prefix = words[0];`.",
      hint2: "For each subsequent word, while `!words[i].startsWith(prefix)`, shrink `prefix = prefix.substring(0, prefix.length() - 1)`.",
      hint3: "If `prefix.isEmpty()`, print `NONE`.",
    },
    detailedExplanation:
      "Using `startsWith` and `substring` to trim the candidate prefix horizontally runs in O(S) total characters compared.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        String prefix = words[0];
        for (int i = 1; i < n && !prefix.isEmpty(); i++) {
            while (!words[i].startsWith(prefix)) {
                prefix = prefix.substring(0, prefix.length() - 1);
            }
        }
        System.out.println(prefix.isEmpty() ? "NONE" : prefix);
    }
}`,
    relatedConcepts: ["startsWith", "substring"],
    xpReward: 40,
  },
  {
    id: "q-m06-mth-09",
    moduleId: "mod-06",
    topicId: "mod06-string-methods",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "CamelCase to snake_case Identifier Converter",
    description:
      "Read a camelCase or PascalCase identifier (letters and digits) and convert it to `snake_case`: insert `'_'` before any uppercase letter (except at index 0) and lowercase all letters.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String id = sc.next();
        // Convert id to snake_case
    }
}`,
    inputFormat: "Single identifier token",
    outputFormat: "snake_case string",
    constraints: "1 <= id.length() <= 200",
    sampleInput: "userAccountBalance2",
    sampleOutput: "user_account_balance2",
    testCases: [
      { input: "userAccountBalance2", expectedOutput: "user_account_balance2", isHidden: false },
      { input: "HttpServer", expectedOutput: "http_server", isHidden: true },
      { input: "simple", expectedOutput: "simple", isHidden: true },
    ],
    hints: {
      hint1: "Loop over indices `i = 0..id.length() - 1`.",
      hint2: "If `i > 0 && Character.isUpperCase(ch)`, append `'_'` before appending `Character.toLowerCase(ch)`.",
      hint3: "Otherwise just append `Character.toLowerCase(ch)`.",
    },
    detailedExplanation:
      "Scanning characters once and checking `Character.isUpperCase(ch)` at `i > 0` converts camelCase and PascalCase identifiers cleanly in O(n) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String id = sc.next();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < id.length(); i++) {
            char ch = id.charAt(i);
            if (i > 0 && Character.isUpperCase(ch)) sb.append('_');
            sb.append(Character.toLowerCase(ch));
        }
        System.out.println(sb.toString());
    }
}`,
    relatedConcepts: ["Character.isUpperCase", "StringBuilder"],
    xpReward: 40,
  },

  // ----------------- mod06-stringbuilder (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m06-sb-01",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Hyphenated Number Range Builder",
    description:
      "Read two integers `a` and `b` (`a <= b`). Use `StringBuilder` to build and print the numbers from `a` to `b` inclusive separated by hyphens (e.g., `3 6` -> `3-4-5-6`).",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        // Build range string with StringBuilder
    }
}`,
    inputFormat: "Two integers a and b",
    outputFormat: "Hyphen-separated range",
    constraints: "-1000 <= a <= b <= 1000, b - a <= 1000",
    sampleInput: "3 6",
    sampleOutput: "3-4-5-6",
    testCases: [
      { input: "3 6", expectedOutput: "3-4-5-6", isHidden: false },
      { input: "5 5", expectedOutput: "5", isHidden: true },
      { input: "-2 1", expectedOutput: "-2--1-0-1", isHidden: true },
    ],
    hints: {
      hint1: "Create `StringBuilder sb = new StringBuilder();`.",
      hint2: "Append `i` and append `'-'` only when `i < b`.",
      hint3: "Print `sb.toString()`.",
    },
    detailedExplanation:
      "`StringBuilder` appends integers and delimiters into a resizable internal buffer in O(n) amortized time, avoiding O(n^2) String concatenation.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int i = a; i <= b; i++) {
            sb.append(i);
            if (i < b) sb.append('-');
        }
        System.out.println(sb.toString());
    }
}`,
    relatedConcepts: ["StringBuilder", "append()"],
    xpReward: 20,
  },
  {
    id: "q-m06-sb-02",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "StringBuilder vs StringBuffer",
    description:
      "When building a mutable string inside a single-threaded method, why is `StringBuilder` preferred over `StringBuffer`?",
    options: [
      "`StringBuilder` is unsynchronized, avoiding lock overhead and running faster",
      "`StringBuilder` is immutable while `StringBuffer` is mutable",
      "`StringBuffer` has a fixed capacity of 16 characters",
      "`StringBuilder` stores strings inside the String Constant Pool",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Both have identical APIs (`append`, `insert`, `reverse`, etc.).",
      hint2: "`StringBuffer` marks its methods `synchronized` for legacy thread-safety.",
      hint3: "Single-threaded code doesn't need synchronization overhead.",
    },
    detailedExplanation:
      "`StringBuilder` provides the same mutable API as `StringBuffer` without `synchronized` method locks, making it faster in local/single-threaded contexts.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["StringBuilder", "StringBuffer", "Synchronization"],
    xpReward: 15,
  },
  {
    id: "q-m06-sb-03",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "StringBuilder Chained Mutations",
    description: "What does this snippet output?",
    codeSnippet: `StringBuilder sb = new StringBuilder("Java");
sb.append("21").insert(4, "-").deleteCharAt(5).reverse();
System.out.println(sb);`,
    expectedTextAnswer: "1-avaJ",
    inputFormat: "N/A",
    outputFormat: "Single string",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "After `append(\"21\")`: `\"Java21\"`.",
      hint2: "After `insert(4, \"-\")`: `\"Java-21\"`. Then `deleteCharAt(5)` removes `'2'` -> `\"Java-1\"`.",
      hint3: "`reverse()` flips `\"Java-1\"` to `\"1-avaJ\"`.",
    },
    detailedExplanation:
      "Each `StringBuilder` mutator modifies the same buffer in place and returns `this`, allowing chained calls: `Java` -> `Java21` -> `Java-21` -> `Java-1` -> `1-avaJ`.",
    optimizedSolution: "// Output: 1-avaJ",
    relatedConcepts: ["StringBuilder", "Method Chaining"],
    xpReward: 20,
  },
  {
    id: "q-m06-sb-04",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Run-Length String Compression",
    description:
      "Complete the method using `StringBuilder` to perform run-length encoding on a non-empty string (e.g., `aaabbc` -> `a3b2c1`).",
    starterCode: `import java.util.Scanner;

public class Main {
    static String compress(String s) {
        StringBuilder sb = new StringBuilder();
        // Append each character followed by its consecutive run count
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(compress(sc.next()));
    }
}`,
    inputFormat: "Single non-empty string s",
    outputFormat: "Run-length encoded string",
    constraints: "1 <= s.length() <= 1000",
    sampleInput: "aaabbc",
    sampleOutput: "a3b2c1",
    testCases: [
      { input: "aaabbc", expectedOutput: "a3b2c1", isHidden: false },
      { input: "abcd", expectedOutput: "a1b1c1d1", isHidden: true },
      { input: "zzzzzz", expectedOutput: "z6", isHidden: true },
    ],
    hints: {
      hint1: "Track a `count` starting at `1`.",
      hint2: "Compare `s.charAt(i)` with `s.charAt(i - 1)`; if equal, `count++`.",
      hint3: "Whenever a run ends (or at the end of the string), append the character and `count`.",
    },
    detailedExplanation:
      "Scanning once and flushing `(char, count)` into a `StringBuilder` at run boundaries runs in O(n) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static String compress(String s) {
        StringBuilder sb = new StringBuilder();
        int count = 1;
        for (int i = 1; i <= s.length(); i++) {
            if (i < s.length() && s.charAt(i) == s.charAt(i - 1)) {
                count++;
            } else {
                sb.append(s.charAt(i - 1)).append(count);
                count = 1;
            }
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(compress(sc.next()));
    }
}`,
    relatedConcepts: ["StringBuilder", "Run-Length Encoding"],
    xpReward: 30,
  },
  {
    id: "q-m06-sb-05",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "StringBuilder Equality Comparison Trap",
    description:
      "This program reads a word, checks if its `StringBuilder` reverse equals the original `StringBuilder` (palindrome test), but always prints `false`. Fix the comparison bug.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        StringBuilder orig = new StringBuilder(word);
        StringBuilder rev = new StringBuilder(word).reverse();
        System.out.println(orig.equals(rev));
    }
}`,
    inputFormat: "Single word",
    outputFormat: "true if palindrome, false otherwise",
    constraints: "1 <= word.length() <= 1000",
    sampleInput: "level",
    sampleOutput: "true",
    testCases: [
      { input: "level", expectedOutput: "true", isHidden: false },
      { input: "java", expectedOutput: "false", isHidden: true },
      { input: "noon", expectedOutput: "true", isHidden: true },
    ],
    hints: {
      hint1: "`StringBuilder` does NOT override `Object.equals()`!",
      hint2: "`orig.equals(rev)` checks reference identity (`orig == rev`), which is always `false`.",
      hint3: "Compare `orig.toString().equals(rev.toString())` (or `CharSequence.compare(orig, rev) == 0`).",
    },
    detailedExplanation:
      "Unlike `String`, `StringBuilder` inherits `Object.equals()` (reference equality). Converting with `.toString()` or using `CharSequence.compare` compares content.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        StringBuilder orig = new StringBuilder(word);
        StringBuilder rev = new StringBuilder(word).reverse();
        System.out.println(orig.toString().equals(rev.toString()));
    }
}`,
    relatedConcepts: ["StringBuilder.equals", "toString()"],
    xpReward: 25,
  },
  {
    id: "q-m06-sb-06",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Collapse Adjacent Duplicate Pairs",
    description:
      "Read a lowercase string `s`. Repeatedly remove adjacent identical character pairs until none remain (e.g., `abbaca` -> `aaca` -> `ca`), using `StringBuilder` as a character stack. Print the final string, or `EMPTY` if all characters cancel.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        // Use StringBuilder as a stack to remove adjacent duplicates
    }
}`,
    inputFormat: "Single string s",
    outputFormat: "Reduced string or EMPTY",
    constraints: "1 <= s.length() <= 100000",
    sampleInput: "abbaca",
    sampleOutput: "ca",
    testCases: [
      { input: "abbaca", expectedOutput: "ca", isHidden: false },
      { input: "abba", expectedOutput: "EMPTY", isHidden: true },
      { input: "azxxzy", expectedOutput: "ay", isHidden: true },
    ],
    hints: {
      hint1: "Maintain `StringBuilder stack = new StringBuilder();`.",
      hint2: "For each char `c`, if `stack.length() > 0 && stack.charAt(stack.length() - 1) == c`, pop with `stack.deleteCharAt(stack.length() - 1)`.",
      hint3: "Otherwise `stack.append(c)`.",
    },
    detailedExplanation:
      "Using `StringBuilder` as an O(1)-amortized stack collapses cascading adjacent duplicates in a single O(n) pass.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        StringBuilder stack = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            int len = stack.length();
            if (len > 0 && stack.charAt(len - 1) == c) {
                stack.deleteCharAt(len - 1);
            } else {
                stack.append(c);
            }
        }
        System.out.println(stack.length() == 0 ? "EMPTY" : stack.toString());
    }
}`,
    relatedConcepts: ["StringBuilder", "Stack Pattern"],
    xpReward: 35,
  },
  {
    id: "q-m06-sb-07",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Decode Nested Repeat Template",
    description:
      "A template engine encodes repeated text like `3[a2[c]]` -> `accaccacc`. Read an encoded string (with positive integer counts, `[`, `]`, and lowercase letters) and decode it using `StringBuilder`.",
    starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String enc = sc.next();
        // Decode nested k[pattern] into StringBuilder
    }
}`,
    inputFormat: "Encoded pattern string",
    outputFormat: "Decoded string",
    constraints: "1 <= enc.length() <= 200, decoded length <= 10000",
    sampleInput: "3[a2[c]]",
    sampleOutput: "accaccacc",
    testCases: [
      { input: "3[a2[c]]", expectedOutput: "accaccacc", isHidden: false },
      { input: "2[ab]3[cd]ef", expectedOutput: "ababcdcdcdef", isHidden: true },
      { input: "10[x]", expectedOutput: "xxxxxxxxxx", isHidden: true },
    ],
    hints: {
      hint1: "Keep two stacks: `Deque<Integer> counts` and `Deque<StringBuilder> builders`, plus a current `StringBuilder cur`.",
      hint2: "Accumulate multi-digit numbers in `k`; on `'['`, push `k` and `cur`, reset `cur = new StringBuilder()` and `k = 0`.",
      hint3: "On `']'`, pop `repeat` and `prev`, and append `cur` `repeat` times onto `prev`, then set `cur = prev`.",
    },
    detailedExplanation:
      "Stacking `StringBuilder` frames handles arbitrary nesting of `k[...]` segments cleanly in linear time proportional to output size.",
    optimizedSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String enc = sc.next();
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> builders = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int k = 0;
        for (char ch : enc.toCharArray()) {
            if (Character.isDigit(ch)) {
                k = k * 10 + (ch - '0');
            } else if (ch == '[') {
                counts.push(k);
                builders.push(cur);
                cur = new StringBuilder();
                k = 0;
            } else if (ch == ']') {
                int rep = counts.pop();
                StringBuilder prev = builders.pop();
                for (int i = 0; i < rep; i++) prev.append(cur);
                cur = prev;
            } else {
                cur.append(ch);
            }
        }
        System.out.println(cur.toString());
    }
}`,
    relatedConcepts: ["StringBuilder", "Stack Decoding"],
    xpReward: 50,
  },
  {
    id: "q-m06-sb-08",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "StringBuilder Capacity Growth Formula",
    description: "What does this snippet output?",
    codeSnippet: `StringBuilder sb = new StringBuilder("Hi");
int c1 = sb.capacity();
sb.append("012345678901234567");
int c2 = sb.capacity();
System.out.println(c1 + " " + sb.length() + " " + c2);`,
    expectedTextAnswer: "18 20 38",
    inputFormat: "N/A",
    outputFormat: "Three space-separated integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`new StringBuilder(str)` starts with capacity `16 + str.length()` (`16 + 2 = 18`).",
      hint2: "Appending 18 chars brings `length()` to `2 + 18 = 20`, exceeding `18`.",
      hint3: "Standard growth formula is `oldCapacity * 2 + 2` -> `18 * 2 + 2 = 38`.",
    },
    detailedExplanation:
      "`new StringBuilder(\"Hi\")` allocates `16 + 2 = 18` chars. Exceeding `18` triggers reallocation to `max(needed, old * 2 + 2) = 38`.",
    optimizedSolution: "// Output: 18 20 38",
    relatedConcepts: ["capacity()", "Buffer Growth"],
    xpReward: 40,
  },
  {
    id: "q-m06-sb-09",
    moduleId: "mod-06",
    topicId: "mod06-stringbuilder",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Reverse Only Vowels In-Place with StringBuilder",
    description:
      "Read a line of text. Using `StringBuilder` (`charAt` and `setCharAt`), reverse ONLY the vowels (`a, e, i, o, u`, both cases) while keeping all other characters in their original positions.",
    starterCode: `import java.util.Scanner;

public class Main {
    static boolean isVowel(char c) {
        return "aeiouAEIOU".indexOf(c) >= 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        StringBuilder sb = new StringBuilder(sc.nextLine());
        // Reverse only vowels in sb using two pointers
    }
}`,
    inputFormat: "Single line of text",
    outputFormat: "Line with vowels reversed",
    constraints: "1 <= length <= 10000",
    sampleInput: "Hello World",
    sampleOutput: "Hollo Werld",
    testCases: [
      { input: "Hello World", expectedOutput: "Hollo Werld", isHidden: false },
      { input: "JavaProgramming", expectedOutput: "JivaProgrammang", isHidden: true },
      { input: "bcdfg", expectedOutput: "bcdfg", isHidden: true },
    ],
    hints: {
      hint1: "Maintain two pointers `l = 0` and `r = sb.length() - 1`.",
      hint2: "Advance `l` until `isVowel(sb.charAt(l))`, and decrement `r` until `isVowel(sb.charAt(r))`.",
      hint3: "Swap `sb.charAt(l)` and `sb.charAt(r)` using `sb.setCharAt(...)`.",
    },
    detailedExplanation:
      "`StringBuilder.setCharAt` lets us swap characters in-place with two converging pointers in O(n) time.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    static boolean isVowel(char c) {
        return "aeiouAEIOU".indexOf(c) >= 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        StringBuilder sb = new StringBuilder(sc.nextLine());
        int l = 0, r = sb.length() - 1;
        while (l < r) {
            while (l < r && !isVowel(sb.charAt(l))) l++;
            while (l < r && !isVowel(sb.charAt(r))) r--;
            if (l < r) {
                char tmp = sb.charAt(l);
                sb.setCharAt(l, sb.charAt(r));
                sb.setCharAt(r, tmp);
                l++;
                r--;
            }
        }
        System.out.println(sb.toString());
    }
}`,
    relatedConcepts: ["StringBuilder.setCharAt", "Two Pointers"],
    xpReward: 40,
  },

  // =========================================================================
  // MODULE 07: OBJECT-ORIENTED PROGRAMMING
  // =========================================================================

  // ----------------- mod07-classes-objects (2E, 4M, 3H = 9) -----------------
  {
    id: "q-m07-cls-01",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Circle Area and Circumference Class",
    description:
      "Define a `Circle` class with a `double radius` field and methods `area()` and `circumference()` (using `Math.PI`). Read `radius` from stdin and print `area` and `circumference` formatted to 2 decimal places separated by a space.",
    starterCode: `import java.util.Locale;
import java.util.Scanner;

class Circle {
    double radius;
    // Add area() and circumference()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double r = sc.nextDouble();
        // Instantiate Circle and print formatted area and circumference
    }
}`,
    inputFormat: "Double radius",
    outputFormat: "area circumference (2 decimal places each)",
    constraints: "0 < radius <= 10000",
    sampleInput: "3",
    sampleOutput: "28.27 18.85",
    testCases: [
      { input: "3", expectedOutput: "28.27 18.85", isHidden: false },
      { input: "1", expectedOutput: "3.14 6.28", isHidden: true },
      { input: "5.5", expectedOutput: "95.03 34.56", isHidden: true },
    ],
    hints: {
      hint1: "`area()` returns `Math.PI * radius * radius`.",
      hint2: "`circumference()` returns `2 * Math.PI * radius`.",
      hint3: "Use `System.out.printf(Locale.US, \"%.2f %.2f%n\", c.area(), c.circumference());`.",
    },
    detailedExplanation:
      "Grouping state (`radius`) and behavior (`area()`, `circumference()`) into `Circle` models the geometry entity cleanly.",
    optimizedSolution: `import java.util.Locale;
import java.util.Scanner;

class Circle {
    double radius;
    double area() { return Math.PI * radius * radius; }
    double circumference() { return 2.0 * Math.PI * radius; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        Circle c = new Circle();
        c.radius = sc.nextDouble();
        System.out.printf(Locale.US, "%.2f %.2f%n", c.area(), c.circumference());
    }
}`,
    relatedConcepts: ["Classes", "Fields & Methods", "Formatting"],
    xpReward: 20,
  },
  {
    id: "q-m07-cls-02",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Object Reference vs Instance Storage",
    description:
      "Inside `void demo() { Car c = new Car(); }`, where are the local variable `c` and the `Car` object itself stored?",
    options: [
      "`c` (the reference) lives on the Stack frame; the `Car` object lives on the Heap",
      "Both `c` and the `Car` object live on the Stack",
      "Both `c` and the `Car` object live in the String Constant Pool",
      "`c` lives on the Heap; the `Car` object lives on the Stack",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Local variables in a method belong to that method's Stack frame.",
      hint2: "Every `new` expression allocates an object instance on the Heap.",
      hint3: "`c` holds the memory reference pointing to the Heap object.",
    },
    detailedExplanation:
      "Local variables—including object references—are stored in the method's stack frame, while objects created with `new` are allocated on the JVM Heap.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Stack vs Heap", "Object References"],
    xpReward: 15,
  },
  {
    id: "q-m07-cls-03",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Student Grade Evaluator Class",
    description:
      "Complete the `Student` class with `name` and three integer marks `m1, m2, m3`, an `average()` returning `double`, and a `grade()` method returning `'A'` (>=90), `'B'` (>=75), `'C'` (>=60), or `'F'` (<60). Print `<name> <grade>`.",
    starterCode: `import java.util.Scanner;

class Student {
    String name;
    int m1, m2, m3;

    double average() {
        // Return average of 3 marks
        return 0;
    }

    char grade() {
        // Return 'A', 'B', 'C', or 'F'
        return 'F';
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Student s = new Student();
        s.name = sc.next();
        s.m1 = sc.nextInt();
        s.m2 = sc.nextInt();
        s.m3 = sc.nextInt();
        System.out.println(s.name + " " + s.grade());
    }
}`,
    inputFormat: "name m1 m2 m3",
    outputFormat: "name grade",
    constraints: "0 <= m1, m2, m3 <= 100",
    sampleInput: "Maya 88 92 95",
    sampleOutput: "Maya A",
    testCases: [
      { input: "Maya 88 92 95", expectedOutput: "Maya A", isHidden: false },
      { input: "Liam 75 75 75", expectedOutput: "Liam B", isHidden: true },
      { input: "Noah 50 60 65", expectedOutput: "Noah F", isHidden: true },
    ],
    hints: {
      hint1: "Divide by `3.0` (not integer `3`) in `average()`.",
      hint2: "Use `double avg = average();` inside `grade()`.",
      hint3: "Check `avg >= 90`, `avg >= 75`, `avg >= 60`, else `'F'`.",
    },
    detailedExplanation:
      "Computing `(m1 + m2 + m3) / 3.0` avoids integer truncation, and encapsulating `grade()` inside `Student` keeps domain rules cohesive.",
    optimizedSolution: `import java.util.Scanner;

class Student {
    String name;
    int m1, m2, m3;

    double average() {
        return (m1 + m2 + m3) / 3.0;
    }

    char grade() {
        double avg = average();
        if (avg >= 90) return 'A';
        if (avg >= 75) return 'B';
        if (avg >= 60) return 'C';
        return 'F';
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Student s = new Student();
        s.name = sc.next();
        s.m1 = sc.nextInt();
        s.m2 = sc.nextInt();
        s.m3 = sc.nextInt();
        System.out.println(s.name + " " + s.grade());
    }
}`,
    relatedConcepts: ["Instance Methods", "Object Behavior"],
    xpReward: 25,
  },
  {
    id: "q-m07-cls-04",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Object Reference Aliasing and Rebinding",
    description: "What does this snippet output?",
    codeSnippet: `class Counter { int val = 1; }
public class Main {
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = a;
        b.val = 10;
        b = new Counter();
        b.val = 20;
        System.out.println(a.val + " " + b.val);
    }
}`,
    expectedTextAnswer: "10 20",
    inputFormat: "N/A",
    outputFormat: "Two integers space-separated",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`b = a` makes both point to the first `Counter`, so `b.val = 10` sets the first `Counter` to `10`.",
      hint2: "`b = new Counter()` creates a SECOND object and moves only `b` to it.",
      hint3: "`a.val` stays `10`, `b.val` becomes `20`.",
    },
    detailedExplanation:
      "Mutating through an aliased reference (`b.val = 10`) affects `a`, whereas rebinding `b = new Counter()` detaches `b` onto a brand-new instance.",
    optimizedSolution: "// Output: 10 20",
    relatedConcepts: ["Object References", "Aliasing"],
    xpReward: 25,
  },
  {
    id: "q-m07-cls-05",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Fix NullPointerException on Nested Object Field",
    description:
      "This program models an `Employee` containing an `Address` object, reads `name` and `city`, and crashes with `NullPointerException` when assigning `emp.address.city`. Fix the initialization bug.",
    starterCode: `import java.util.Scanner;

class Address {
    String city;
}

class Employee {
    String name;
    Address address;
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Employee emp = new Employee();
        emp.name = sc.next();
        emp.address.city = sc.next();
        System.out.println(emp.name + " @ " + emp.address.city);
    }
}`,
    inputFormat: "name city",
    outputFormat: "name @ city",
    constraints: "Single-token name and city",
    sampleInput: "Elena Austin",
    sampleOutput: "Elena @ Austin",
    testCases: [
      { input: "Elena Austin", expectedOutput: "Elena @ Austin", isHidden: false },
      { input: "Raj Pune", expectedOutput: "Raj @ Pune", isHidden: true },
      { input: "Ken Tokyo", expectedOutput: "Ken @ Tokyo", isHidden: true },
    ],
    hints: {
      hint1: "Reference fields like `Address address;` default to `null` when `new Employee()` runs!",
      hint2: "Dereferencing `emp.address.city` throws `NullPointerException` unless `emp.address` is instantiated.",
      hint3: "Initialize `Address address = new Address();` in `Employee` (or in `main`).",
    },
    detailedExplanation:
      "Nested reference fields default to `null` until explicitly initialized with `new Address()`.",
    optimizedSolution: `import java.util.Scanner;

class Address {
    String city;
}

class Employee {
    String name;
    Address address = new Address();
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Employee emp = new Employee();
        emp.name = sc.next();
        emp.address.city = sc.next();
        System.out.println(emp.name + " @ " + emp.address.city);
    }
}`,
    relatedConcepts: ["Object Composition", "NullPointerException"],
    xpReward: 25,
  },
  {
    id: "q-m07-cls-06",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Array of Book Objects Valuation",
    description:
      "Define a `Book` class (`title`, `price`, `qty`) with a `totalValue()` method (`price * qty`). Read `n`, then `n` records (`title price qty`), store them in a `Book[]`, and print the most expensive single-book title (highest `price`, tie-break: first) followed by total inventory value.",
    starterCode: `import java.util.Scanner;

class Book {
    String title;
    int price, qty;
    // Add constructor/fields and totalValue()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Read n books into Book[] and compute output
    }
}`,
    inputFormat: "n followed by n lines of (title price qty)",
    outputFormat: "topTitle totalInventoryValue",
    constraints: "1 <= n <= 1000, 1 <= price, qty <= 10000",
    sampleInput: "3\nJava 50 2\nDSA 70 1\nOOP 40 3",
    sampleOutput: "DSA 290",
    testCases: [
      { input: "3\nJava 50 2\nDSA 70 1\nOOP 40 3", expectedOutput: "DSA 290", isHidden: false },
      { input: "2\nAlpha 30 4\nBeta 30 1", expectedOutput: "Alpha 150", isHidden: true },
      { input: "1\nSolo 15 10", expectedOutput: "Solo 150", isHidden: true },
    ],
    hints: {
      hint1: "Store `Book[] books = new Book[n];` and instantiate each slot with `new Book(...)`.",
      hint2: "Track `Book top = books[0];` and update only if `b.price > top.price`.",
      hint3: "Sum `b.totalValue()` into a `long` accumulator.",
    },
    detailedExplanation:
      "Creating an array `new Book[n]` allocates references; each index must be populated with `new Book(...)` before calling `totalValue()`.",
    optimizedSolution: `import java.util.Scanner;

class Book {
    String title;
    int price, qty;
    Book(String title, int price, int qty) {
        this.title = title;
        this.price = price;
        this.qty = qty;
    }
    long totalValue() { return (long) price * qty; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Book[] books = new Book[n];
        for (int i = 0; i < n; i++) {
            books[i] = new Book(sc.next(), sc.nextInt(), sc.nextInt());
        }
        Book top = books[0];
        long total = 0;
        for (Book b : books) {
            total += b.totalValue();
            if (b.price > top.price) top = b;
        }
        System.out.println(top.title + " " + total);
    }
}`,
    relatedConcepts: ["Array of Objects", "Domain Classes"],
    xpReward: 30,
  },
  {
    id: "q-m07-cls-07",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "BankAccount Transfer Ledger",
    description:
      "Implement a `BankAccount` class with `id` and `balance`, plus `deposit(amt)`, `withdraw(amt)` (returns `boolean`, rejects if `amt <= 0 || amt > balance`), and `transferTo(BankAccount target, int amt)`. Read two initial balances `b1 b2`, then `q` commands (`DEP idx amt`, `WDR idx amt`, `XFER from to amt` with 1-based account index 1 or 2). Print final `b1 b2`.",
    starterCode: `import java.util.Scanner;

class BankAccount {
    int balance;
    BankAccount(int balance) { this.balance = balance; }
    // Add deposit, withdraw, transferTo
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        BankAccount[] acc = { new BankAccount(sc.nextInt()), new BankAccount(sc.nextInt()) };
        int q = sc.nextInt();
        // Process commands and print final balances
    }
}`,
    inputFormat: "b1 b2, q, followed by q commands",
    outputFormat: "finalBalance1 finalBalance2",
    constraints: "0 <= b1, b2 <= 10^6, 1 <= q <= 500",
    sampleInput: "100 50\n4\nDEP 1 40\nXFER 1 2 80\nWDR 2 200\nWDR 2 30",
    sampleOutput: "60 100",
    testCases: [
      { input: "100 50\n4\nDEP 1 40\nXFER 1 2 80\nWDR 2 200\nWDR 2 30", expectedOutput: "60 100", isHidden: false },
      { input: "50 50\n2\nXFER 1 2 60\nDEP 2 -10", expectedOutput: "50 50", isHidden: true },
      { input: "200 0\n2\nXFER 1 2 200\nWDR 1 1", expectedOutput: "0 200", isHidden: true },
    ],
    hints: {
      hint1: "`deposit(amt)` should ignore `amt <= 0`.",
      hint2: "`transferTo(target, amt)` should call `if (this.withdraw(amt)) target.deposit(amt);`.",
      hint3: "Convert 1-based account index `idx` to `acc[idx - 1]`.",
    },
    detailedExplanation:
      "Delegating `transferTo` to `withdraw` + `deposit` keeps balance invariants consistent and prevents partial transfers on insufficient funds.",
    optimizedSolution: `import java.util.Scanner;

class BankAccount {
    int balance;
    BankAccount(int balance) { this.balance = balance; }
    void deposit(int amt) {
        if (amt > 0) balance += amt;
    }
    boolean withdraw(int amt) {
        if (amt <= 0 || amt > balance) return false;
        balance -= amt;
        return true;
    }
    void transferTo(BankAccount target, int amt) {
        if (this != target && withdraw(amt)) target.deposit(amt);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        BankAccount[] acc = { new BankAccount(sc.nextInt()), new BankAccount(sc.nextInt()) };
        int q = sc.nextInt();
        for (int i = 0; i < q; i++) {
            String op = sc.next();
            if (op.equals("DEP")) {
                int idx = sc.nextInt() - 1;
                acc[idx].deposit(sc.nextInt());
            } else if (op.equals("WDR")) {
                int idx = sc.nextInt() - 1;
                acc[idx].withdraw(sc.nextInt());
            } else if (op.equals("XFER")) {
                int from = sc.nextInt() - 1;
                int to = sc.nextInt() - 1;
                acc[from].transferTo(acc[to], sc.nextInt());
            }
        }
        System.out.println(acc[0].balance + " " + acc[1].balance);
    }
}`,
    relatedConcepts: ["Object Collaboration", "State Invariants"],
    xpReward: 45,
  },
  {
    id: "q-m07-cls-08",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Closest Pair Among 2D Point Objects",
    description:
      "Create a `Point` class with `int x, y` and `long distSq(Point other)`. Read `n` points (`n >= 2`), store them in `Point[]`, and print the minimum squared Euclidean distance between any two distinct indices `i < j`.",
    starterCode: `import java.util.Scanner;

class Point {
    int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
    // Add distSq(Point other)
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Read points and find minimum squared distance
    }
}`,
    inputFormat: "n followed by n pairs of (x y)",
    outputFormat: "Minimum squared distance (long)",
    constraints: "2 <= n <= 500, -10^4 <= x, y <= 10^4",
    sampleInput: "4\n0 0\n3 4\n1 1\n10 10",
    sampleOutput: "2",
    testCases: [
      { input: "4\n0 0\n3 4\n1 1\n10 10", expectedOutput: "2", isHidden: false },
      { input: "3\n2 2\n2 2\n5 5", expectedOutput: "0", isHidden: true },
      { input: "2\n-5000 -5000\n5000 5000", expectedOutput: "200000000", isHidden: true },
    ],
    hints: {
      hint1: "Cast `long dx = (long) x - other.x;` and `long dy = (long) y - other.y;` before squaring to prevent `int` overflow.",
      hint2: "Loop `i` from `0` to `n - 1` and `j` from `i + 1` to `n - 1`.",
      hint3: "Track `best = Math.min(best, pts[i].distSq(pts[j]))`.",
    },
    detailedExplanation:
      "Encapsulating `distSq` on `Point` keeps geometric math cleanly inside the class, and using `long` avoids 32-bit overflow for large coordinates.",
    optimizedSolution: `import java.util.Scanner;

class Point {
    int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
    long distSq(Point other) {
        long dx = (long) x - other.x;
        long dy = (long) y - other.y;
        return dx * dx + dy * dy;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Point[] pts = new Point[n];
        for (int i = 0; i < n; i++) pts[i] = new Point(sc.nextInt(), sc.nextInt());
        long best = Long.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                best = Math.min(best, pts[i].distSq(pts[j]));
            }
        }
        System.out.println(best);
    }
}`,
    relatedConcepts: ["Objects", "Method Parameters", "Overflow Prevention"],
    xpReward: 40,
  },
  {
    id: "q-m07-cls-09",
    moduleId: "mod-07",
    topicId: "mod07-classes-objects",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Object Reference Swap Bug",
    description:
      "The `swap` method below tries to swap two `Box` objects' values, but prints them unswapped because Java passes object references by value. Fix `swap` so the contents of `b1` and `b2` are actually swapped.",
    starterCode: `import java.util.Scanner;

class Box {
    int val;
    Box(int v) { val = v; }
}

public class Main {
    static void swap(Box a, Box b) {
        Box tmp = a;
        a = b;
        b = tmp;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Box b1 = new Box(sc.nextInt());
        Box b2 = new Box(sc.nextInt());
        swap(b1, b2);
        System.out.println(b1.val + " " + b2.val);
    }
}`,
    inputFormat: "Two integers v1 v2",
    outputFormat: "v2 v1",
    constraints: "-10^6 <= v1, v2 <= 10^6",
    sampleInput: "10 25",
    sampleOutput: "25 10",
    testCases: [
      { input: "10 25", expectedOutput: "25 10", isHidden: false },
      { input: "-3 7", expectedOutput: "7 -3", isHidden: true },
      { input: "0 0", expectedOutput: "0 0", isHidden: true },
    ],
    hints: {
      hint1: "Reassigning parameters `a` and `b` inside `swap` only swaps the local copies of the references!",
      hint2: "To affect the caller's objects `b1` and `b2`, mutate the fields through the references (`a.val` and `b.val`).",
      hint3: "`int tmp = a.val; a.val = b.val; b.val = tmp;`.",
    },
    detailedExplanation:
      "Because Java passes references by value, swapping local reference parameters has no effect outside `swap`; swapping the heap objects' fields (`a.val` and `b.val`) updates the caller's objects.",
    optimizedSolution: `import java.util.Scanner;

class Box {
    int val;
    Box(int v) { val = v; }
}

public class Main {
    static void swap(Box a, Box b) {
        int tmp = a.val;
        a.val = b.val;
        b.val = tmp;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Box b1 = new Box(sc.nextInt());
        Box b2 = new Box(sc.nextInt());
        swap(b1, b2);
        System.out.println(b1.val + " " + b2.val);
    }
}`,
    relatedConcepts: ["Pass-by-Value", "Object Mutation"],
    xpReward: 40,
  },

  // ----------------- mod07-constructors (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m07-con-01",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Overloaded Cube and Cuboid Constructors",
    description:
      "Create a `Cuboid` class with two constructors: `Cuboid(int side)` for a cube and `Cuboid(int l, int w, int h)` for a general cuboid, plus `int volume()`. Read `mode` (`1` -> read 1 int; `3` -> read 3 ints) and print the volume.",
    starterCode: `import java.util.Scanner;

class Cuboid {
    int l, w, h;
    // Add overloaded constructors and volume()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int mode = sc.nextInt();
        // Construct Cuboid using mode and print volume
    }
}`,
    inputFormat: "mode (1 or 3), followed by 1 or 3 integers",
    outputFormat: "Volume integer",
    constraints: "1 <= dimensions <= 1000",
    sampleInput: "1 4",
    sampleOutput: "64",
    testCases: [
      { input: "1 4", expectedOutput: "64", isHidden: false },
      { input: "3 2 5 6", expectedOutput: "60", isHidden: true },
      { input: "1 10", expectedOutput: "1000", isHidden: true },
    ],
    hints: {
      hint1: "`Cuboid(int side)` can initialize `l = w = h = side;` (or call `this(side, side, side);`).",
      hint2: "`Cuboid(int l, int w, int h)` sets all three dimensions.",
      hint3: "If `mode == 1` call `new Cuboid(sc.nextInt())`, else `new Cuboid(sc.nextInt(), sc.nextInt(), sc.nextInt())`.",
    },
    detailedExplanation:
      "Constructor overloading lets callers initialize objects with different parameter arities cleanly.",
    optimizedSolution: `import java.util.Scanner;

class Cuboid {
    int l, w, h;
    Cuboid(int side) { this(side, side, side); }
    Cuboid(int l, int w, int h) { this.l = l; this.w = w; this.h = h; }
    int volume() { return l * w * h; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int mode = sc.nextInt();
        Cuboid c = (mode == 1)
            ? new Cuboid(sc.nextInt())
            : new Cuboid(sc.nextInt(), sc.nextInt(), sc.nextInt());
        System.out.println(c.volume());
    }
}`,
    relatedConcepts: ["Constructor Overloading"],
    xpReward: 20,
  },
  {
    id: "q-m07-con-02",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "When the Default Constructor Is Not Generated",
    description:
      "If you define `class User { User(String name) {} }` with NO other constructors, what happens when another class writes `new User()`?",
    options: [
      "Compile-time error, because Java only synthesizes a default no-arg constructor when zero constructors are declared",
      "It compiles and sets `name` to `null`",
      "It throws `NoSuchMethodException` at runtime",
      "Java automatically calls `User(null)`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The compiler generates a default `User()` ONLY if you write zero constructors.",
      hint2: "Once any explicit constructor exists, the default no-arg constructor disappears.",
      hint3: "Calling `new User()` becomes a compile-time error unless you explicitly add `User() {}`.",
    },
    detailedExplanation:
      "Defining any constructor suppresses the compiler-synthesized default no-arg constructor, causing `new User()` to fail compilation.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Default Constructor", "Compiler Rules"],
    xpReward: 15,
  },
  {
    id: "q-m07-con-03",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Field Initializer vs Instance Block vs Constructor Order",
    description: "What does this snippet output?",
    codeSnippet: `class Demo {
    int x = initX();
    { System.out.print("B"); }
    Demo() { System.out.print("C"); }
    int initX() { System.out.print("F"); return 1; }
}
public class Main {
    public static void main(String[] args) { new Demo(); }
}`,
    expectedTextAnswer: "FBC",
    inputFormat: "N/A",
    outputFormat: "Three uppercase letters",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Field initializers and instance initializer blocks (`{ ... }`) execute in textual top-to-bottom order BEFORE the constructor body.",
      hint2: "`x = initX()` comes first -> `'F'`, then `{ ... }` -> `'B'`.",
      hint3: "Finally the constructor body runs -> `'C'`.",
    },
    detailedExplanation:
      "During object creation, instance field initializers and instance initializer blocks execute in source order prior to the constructor body: `F`, `B`, `C`.",
    optimizedSolution: "// Output: FBC",
    relatedConcepts: ["Instance Initializer Block", "Initialization Order"],
    xpReward: 20,
  },
  {
    id: "q-m07-con-04",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Deep Copy Constructor for Schedule",
    description:
      "Complete the copy constructor `Schedule(Schedule other)` so it copies the `int[] hours` array deeply. Read `n`, `n` hours into `s1`, copy `s2 = new Schedule(s1)`, modify `s2.hours[0] = 999`, and print `s1.hours[0] + \" \" + s2.hours[0]`.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

class Schedule {
    int[] hours;
    Schedule(int[] hours) { this.hours = Arrays.copyOf(hours, hours.length); }
    Schedule(Schedule other) {
        // Implement deep copy constructor
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        Schedule s1 = new Schedule(arr);
        Schedule s2 = new Schedule(s1);
        s2.hours[0] = 999;
        System.out.println(s1.hours[0] + " " + s2.hours[0]);
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "originalFirst 999",
    constraints: "1 <= n <= 100",
    sampleInput: "3\n8 6 7",
    sampleOutput: "8 999",
    testCases: [
      { input: "3\n8 6 7", expectedOutput: "8 999", isHidden: false },
      { input: "1\n12", expectedOutput: "12 999", isHidden: true },
      { input: "2\n0 5", expectedOutput: "0 999", isHidden: true },
    ],
    hints: {
      hint1: "Do NOT write `this.hours = other.hours;` (that shares the same array!).",
      hint2: "Use `Arrays.copyOf(other.hours, other.hours.length)`.",
      hint3: "Then mutating `s2.hours[0]` leaves `s1.hours[0]` untouched.",
    },
    detailedExplanation:
      "A deep copy constructor allocates independent copies of mutable fields (`Arrays.copyOf`), isolating original and copied instances.",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

class Schedule {
    int[] hours;
    Schedule(int[] hours) { this.hours = Arrays.copyOf(hours, hours.length); }
    Schedule(Schedule other) {
        this.hours = Arrays.copyOf(other.hours, other.hours.length);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        Schedule s1 = new Schedule(arr);
        Schedule s2 = new Schedule(s1);
        s2.hours[0] = 999;
        System.out.println(s1.hours[0] + " " + s2.hours[0]);
    }
}`,
    relatedConcepts: ["Copy Constructor", "Deep Copy"],
    xpReward: 30,
  },
  {
    id: "q-m07-con-05",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Restore Missing No-Arg Constructor",
    description:
      "This program fails to compile because `Config` defines a parameterized constructor `Config(int timeout)` while `main` also needs `new Config()` (defaulting `timeout` to `30`) when input is `0`. Fix `Config`.",
    starterCode: `import java.util.Scanner;

class Config {
    int timeout;
    Config(int timeout) { this.timeout = timeout; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        Config c = (t == 0) ? new Config() : new Config(t);
        System.out.println(c.timeout);
    }
}`,
    inputFormat: "Integer t (0 uses default, >0 uses custom timeout)",
    outputFormat: "timeout integer",
    constraints: "0 <= t <= 10000",
    sampleInput: "0",
    sampleOutput: "30",
    testCases: [
      { input: "0", expectedOutput: "30", isHidden: false },
      { input: "120", expectedOutput: "120", isHidden: true },
      { input: "5", expectedOutput: "5", isHidden: true },
    ],
    hints: {
      hint1: "Adding `Config(int timeout)` removed the implicit `Config()` constructor.",
      hint2: "Add an explicit `Config() { this(30); }` constructor.",
      hint3: "Check that `t == 0` prints `30`.",
    },
    detailedExplanation:
      "Adding an explicit `Config()` constructor that delegates to `this(30)` restores no-arg construction with the desired default.",
    optimizedSolution: `import java.util.Scanner;

class Config {
    int timeout;
    Config() { this(30); }
    Config(int timeout) { this.timeout = timeout; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        Config c = (t == 0) ? new Config() : new Config(t);
        System.out.println(c.timeout);
    }
}`,
    relatedConcepts: ["No-Arg Constructor", "Constructor Chaining"],
    xpReward: 25,
  },
  {
    id: "q-m07-con-06",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Validating Product Constructor",
    description:
      "Define `Product(String name, int price)` that normalizes `name` (if blank, sets `\"UNKNOWN\"`) and clamps `price` (`Math.max(0, price)`). Read `n` lines of `name price` (using `sc.next()` and `sc.nextInt()`, where `\"-\"` represents blank) and print each normalized `<name> <price>`.",
    starterCode: `import java.util.Scanner;

class Product {
    final String name;
    final int price;
    // Add validating constructor
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Read n products ("-" -> "") and print normalized fields
    }
}`,
    inputFormat: "n followed by n pairs of (nameToken price)",
    outputFormat: "n lines of (normalizedName normalizedPrice)",
    constraints: "1 <= n <= 100",
    sampleInput: "2\nLaptop 1200\n- -50",
    sampleOutput: "Laptop 1200\nUNKNOWN 0",
    testCases: [
      { input: "2\nLaptop 1200\n- -50", expectedOutput: "Laptop 1200\nUNKNOWN 0", isHidden: false },
      { input: "2\nMouse -10\n- 25", expectedOutput: "Mouse 0\nUNKNOWN 25", isHidden: true },
      { input: "1\nCable 0", expectedOutput: "Cable 0", isHidden: true },
    ],
    hints: {
      hint1: "Convert `\"-\"` input token to `\"\"` before passing to `new Product(rawName, price)`.",
      hint2: "Inside `Product`, check `(name == null || name.isBlank()) ? \"UNKNOWN\" : name.trim()`.",
      hint3: "Set `this.price = Math.max(0, price);`.",
    },
    detailedExplanation:
      "Validating arguments inside the constructor guarantees every constructed `Product` instance satisfies its invariants from birth.",
    optimizedSolution: `import java.util.Scanner;

class Product {
    final String name;
    final int price;
    Product(String name, int price) {
        this.name = (name == null || name.isBlank()) ? "UNKNOWN" : name.trim();
        this.price = Math.max(0, price);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            String raw = sc.next();
            int price = sc.nextInt();
            Product p = new Product(raw.equals("-") ? "" : raw, price);
            System.out.println(p.name + " " + p.price);
        }
    }
}`,
    relatedConcepts: ["Constructor Validation", "Invariants"],
    xpReward: 30,
  },
  {
    id: "q-m07-con-07",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Private Constructor with Static Factory Methods",
    description:
      "Implement a `Color` class with a `private` constructor `Color(int r, int g, int b)` (clamping each channel to `[0, 255]`) and two static factory methods: `Color.rgb(int r, int g, int b)` and `Color.gray(int v)`. Read `type` (`RGB` or `GRAY`) and values, and print `rgb(r,g,b)`.",
    starterCode: `import java.util.Scanner;

class Color {
    private final int r, g, b;
    // Private constructor + static factory methods rgb() and gray() + format()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String kind = sc.next();
        // Construct via factory method and print
    }
}`,
    inputFormat: "RGB r g b OR GRAY v",
    outputFormat: "rgb(r,g,b)",
    constraints: "-100 <= r, g, b, v <= 400",
    sampleInput: "RGB 300 -10 128",
    sampleOutput: "rgb(255,0,128)",
    testCases: [
      { input: "RGB 300 -10 128", expectedOutput: "rgb(255,0,128)", isHidden: false },
      { input: "GRAY 90", expectedOutput: "rgb(90,90,90)", isHidden: true },
      { input: "GRAY -5", expectedOutput: "rgb(0,0,0)", isHidden: true },
    ],
    hints: {
      hint1: "Write a helper `static int clamp(int v) { return Math.max(0, Math.min(255, v)); }`.",
      hint2: "Make `private Color(int r, int g, int b)` clamp all 3 fields.",
      hint3: "Expose `static Color rgb(int r, int g, int b)` and `static Color gray(int v)` returning `new Color(v, v, v)`.",
    },
    detailedExplanation:
      "Combining a `private` constructor with named static factories (`Color.rgb`, `Color.gray`) improves readability and centralizes validation.",
    optimizedSolution: `import java.util.Scanner;

class Color {
    private final int r, g, b;
    private static int clamp(int v) { return Math.max(0, Math.min(255, v)); }
    private Color(int r, int g, int b) {
        this.r = clamp(r);
        this.g = clamp(g);
        this.b = clamp(b);
    }
    static Color rgb(int r, int g, int b) { return new Color(r, g, b); }
    static Color gray(int v) { return new Color(v, v, v); }
    String format() { return "rgb(" + r + "," + g + "," + b + ")"; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String kind = sc.next();
        Color c = kind.equals("RGB")
            ? Color.rgb(sc.nextInt(), sc.nextInt(), sc.nextInt())
            : Color.gray(sc.nextInt());
        System.out.println(c.format());
    }
}`,
    relatedConcepts: ["Private Constructors", "Static Factory Pattern"],
    xpReward: 45,
  },
  {
    id: "q-m07-con-08",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Normalized Fraction Constructor",
    description:
      "Create a `Fraction(int num, int den)` constructor that normalizes the fraction: if `den < 0`, negate both `num` and `den`; divide both by their GCD so it is in lowest terms (if `num == 0`, set `den = 1`). Read `num den` and print `num/den`.",
    starterCode: `import java.util.Scanner;

class Fraction {
    final int num, den;
    // Normalize in constructor
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Fraction f = new Fraction(sc.nextInt(), sc.nextInt());
        System.out.println(f.num + "/" + f.den);
    }
}`,
    inputFormat: "Two integers num and den (den != 0)",
    outputFormat: "Reduced num/den",
    constraints: "-10^6 <= num, den <= 10^6, den != 0",
    sampleInput: "6 -8",
    sampleOutput: "-3/4",
    testCases: [
      { input: "6 -8", expectedOutput: "-3/4", isHidden: false },
      { input: "0 -5", expectedOutput: "0/1", isHidden: true },
      { input: "-12 -18", expectedOutput: "2/3", isHidden: true },
    ],
    hints: {
      hint1: "Handle `den < 0` first by setting `num = -num; den = -den;`.",
      hint2: "Compute `int g = gcd(Math.abs(num), den);` using Euclid's algorithm.",
      hint3: "Divide `num / g` and `den / g` (`gcd(0, x) == x`, which automatically makes `den = 1` when `num == 0`!).",
    },
    detailedExplanation:
      "Normalizing sign and dividing by GCD inside the constructor ensures every `Fraction` object is always stored in canonical reduced form.",
    optimizedSolution: `import java.util.Scanner;

class Fraction {
    final int num, den;
    private static int gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
    Fraction(int num, int den) {
        if (den < 0) {
            num = -num;
            den = -den;
        }
        int g = gcd(Math.abs(num), den);
        this.num = num / g;
        this.den = den / g;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Fraction f = new Fraction(sc.nextInt(), sc.nextInt());
        System.out.println(f.num + "/" + f.den);
    }
}`,
    relatedConcepts: ["Constructors", "Canonical Form", "GCD"],
    xpReward: 40,
  },
  {
    id: "q-m07-con-09",
    moduleId: "mod-07",
    topicId: "mod07-constructors",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Recursive Constructor Invocation Cycle",
    description:
      "The `PortConfig` class fails to compile with `recursive constructor invocation` because `PortConfig()` delegates to `PortConfig(int)` which delegates back to `PortConfig()`. Fix the constructors so `new PortConfig()` uses port `8080` and `new PortConfig(p)` uses `p` (read `p` from stdin: if `0`, use `new PortConfig()`, else `new PortConfig(p)`).",
    starterCode: `import java.util.Scanner;

class PortConfig {
    int port;
    PortConfig() {
        this(8080);
    }
    PortConfig(int port) {
        this();
        this.port = port;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int p = sc.nextInt();
        PortConfig cfg = (p == 0) ? new PortConfig() : new PortConfig(p);
        System.out.println(cfg.port);
    }
}`,
    inputFormat: "Integer p (0 or port number)",
    outputFormat: "Selected port number",
    constraints: "0 <= p <= 65535",
    sampleInput: "0",
    sampleOutput: "8080",
    testCases: [
      { input: "0", expectedOutput: "8080", isHidden: false },
      { input: "443", expectedOutput: "443", isHidden: true },
      { input: "3000", expectedOutput: "3000", isHidden: true },
    ],
    hints: {
      hint1: "Constructor chaining via `this(...)` must form a DAG (acyclic tree) ending at one primary constructor!",
      hint2: "Make `PortConfig(int port)` the primary constructor that assigns `this.port = port;` directly without calling `this()`.",
      hint3: "Keep `PortConfig() { this(8080); }`.",
    },
    detailedExplanation:
      "Java's compiler rejects cyclic `this(...)` calls at compile time. Always funnel secondary constructors into one designated primary constructor.",
    optimizedSolution: `import java.util.Scanner;

class PortConfig {
    int port;
    PortConfig() {
        this(8080);
    }
    PortConfig(int port) {
        this.port = port;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int p = sc.nextInt();
        PortConfig cfg = (p == 0) ? new PortConfig() : new PortConfig(p);
        System.out.println(cfg.port);
    }
}`,
    relatedConcepts: ["Constructor Chaining", "Compile-Time Cycle Check"],
    xpReward: 40,
  },

  // ----------------- mod07-this-keyword (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m07-this-01",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Disambiguate Shadowed Fields with this",
    description:
      "Define a `Member` class with fields `String name` and `int level`, and a constructor `Member(String name, int level)` using `this` to assign both fields. Read `name` and `level` from stdin and print `<name>:<level>`.",
    starterCode: `import java.util.Scanner;

class Member {
    String name;
    int level;
    // Add Member(String name, int level) using this
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Member m = new Member(sc.next(), sc.nextInt());
        System.out.println(m.name + ":" + m.level);
    }
}`,
    inputFormat: "name level",
    outputFormat: "name:level",
    constraints: "1 <= level <= 100",
    sampleInput: "Aria 7",
    sampleOutput: "Aria:7",
    testCases: [
      { input: "Aria 7", expectedOutput: "Aria:7", isHidden: false },
      { input: "Leo 1", expectedOutput: "Leo:1", isHidden: true },
      { input: "Zoe 99", expectedOutput: "Zoe:99", isHidden: true },
    ],
    hints: {
      hint1: "Inside `Member(String name, int level)`, parameter names shadow the instance fields.",
      hint2: "Use `this.name = name;` and `this.level = level;`.",
      hint3: "`this` refers to the current object being constructed.",
    },
    detailedExplanation:
      "Qualifying fields with `this.` resolves variable shadowing between constructor parameters and instance fields.",
    optimizedSolution: `import java.util.Scanner;

class Member {
    String name;
    int level;
    Member(String name, int level) {
        this.name = name;
        this.level = level;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Member m = new Member(sc.next(), sc.nextInt());
        System.out.println(m.name + ":" + m.level);
    }
}`,
    relatedConcepts: ["this keyword", "Shadowing"],
    xpReward: 15,
  },
  {
    id: "q-m07-this-02",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Why this Is Illegal in Static Methods",
    description: "Why does `System.out.println(this);` fail to compile inside a `static` method?",
    options: [
      "A `static` method belongs to the class and executes without a receiver object instance, so `this` does not exist",
      "`this` is only valid inside constructors, not regular instance methods",
      "`System.out.println` cannot accept object references",
      "`this` is a reserved keyword only in subclasses",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`this` represents the current object instance on which a method was invoked.",
      hint2: "Static methods are called on the class (`ClassName.method()`), with no instance.",
      hint3: "Without an instance, `this` has no meaning.",
    },
    detailedExplanation:
      "Instance methods receive an implicit `this` reference, whereas `static` methods have no target instance and cannot use `this` or `super`.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["this keyword", "static methods"],
    xpReward: 15,
  },
  {
    id: "q-m07-this-03",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Constructor Chaining Order via this(...)",
    description: "What does this snippet output?",
    codeSnippet: `class Car {
    Car() {
        this("Sedan");
        System.out.print("1");
    }
    Car(String type) {
        this(type, 4);
        System.out.print("2");
    }
    Car(String type, int doors) {
        System.out.print(type + doors + "-");
    }
}
public class Main {
    public static void main(String[] args) { new Car(); }
}`,
    expectedTextAnswer: "Sedan4-21",
    inputFormat: "N/A",
    outputFormat: "Single string",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`new Car()` calls `Car(\"Sedan\")` first, which calls `Car(\"Sedan\", 4)` first!",
      hint2: "`Car(\"Sedan\", 4)` prints `Sedan4-` and returns to `Car(String)` which prints `2`.",
      hint3: "Finally control returns to `Car()` which prints `1` -> `Sedan4-21`.",
    },
    detailedExplanation:
      "Because `this(...)` must be the first statement, chained constructor bodies unwind in LIFO order: `Sedan4-`, then `2`, then `1`.",
    optimizedSolution: "// Output: Sedan4-21",
    relatedConcepts: ["this()", "Constructor Chaining"],
    xpReward: 20,
  },
  {
    id: "q-m07-this-04",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Fluent Method Chaining Returning this",
    description:
      "Complete `TagBuilder` so `append(String word)`, `prefix(String p)`, and `upper()` each return `this` to allow fluent chaining. Read `w` and `p`, run `new TagBuilder().append(w).prefix(p).upper().build()`, and print the result.",
    starterCode: `import java.util.Scanner;

class TagBuilder {
    private String text = "";

    TagBuilder append(String word) {
        // Append word and return this
        return this;
    }

    TagBuilder prefix(String p) {
        // Prepend p and return this
        return this;
    }

    TagBuilder upper() {
        // Uppercase text and return this
        return this;
    }

    String build() { return text; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String w = sc.next(), p = sc.next();
        System.out.println(new TagBuilder().append(w).prefix(p).upper().build());
    }
}`,
    inputFormat: "Two words w and p",
    outputFormat: "Uppercased (p + w)",
    constraints: "1 <= w.length(), p.length() <= 100",
    sampleInput: "java core_",
    sampleOutput: "CORE_JAVA",
    testCases: [
      { input: "java core_", expectedOutput: "CORE_JAVA", isHidden: false },
      { input: "oop v2-", expectedOutput: "V2-OOP", isHidden: true },
      { input: "test pre:", expectedOutput: "PRE:TEST", isHidden: true },
    ],
    hints: {
      hint1: "`append(word)` updates `text = text + word;` and returns `this`.",
      hint2: "`prefix(p)` updates `text = p + text;` and returns `this`.",
      hint3: "`upper()` updates `text = text.toUpperCase();` and returns `this`.",
    },
    detailedExplanation:
      "Returning `this` from mutator methods enables fluent APIs where multiple calls chain cleanly on the same object.",
    optimizedSolution: `import java.util.Scanner;

class TagBuilder {
    private String text = "";

    TagBuilder append(String word) {
        this.text = this.text + word;
        return this;
    }

    TagBuilder prefix(String p) {
        this.text = p + this.text;
        return this;
    }

    TagBuilder upper() {
        this.text = this.text.toUpperCase();
        return this;
    }

    String build() { return text; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String w = sc.next(), p = sc.next();
        System.out.println(new TagBuilder().append(w).prefix(p).upper().build());
    }
}`,
    relatedConcepts: ["Fluent Interface", "return this"],
    xpReward: 25,
  },
  {
    id: "q-m07-this-05",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "this() Must Be First Constructor Statement",
    description:
      "The `Window` class fails to compile because statements appear before `this(...)` in the no-arg constructor. Fix the constructor so `new Window()` initializes `w = 800, h = 600` and prints `INIT 800x600` (when input is `0`), while custom inputs `w h` print `INIT wxh`.",
    starterCode: `import java.util.Scanner;

class Window {
    int w, h;
    Window() {
        System.out.print("INIT ");
        this(800, 600);
    }
    Window(int w, int h) {
        this.w = w;
        this.h = h;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int w = sc.nextInt();
        Window win;
        if (w == 0) {
            win = new Window();
        } else {
            System.out.print("INIT ");
            win = new Window(w, sc.nextInt());
        }
        System.out.println(win.w + "x" + win.h);
    }
}`,
    inputFormat: "0 OR two integers w h",
    outputFormat: "INIT wxh",
    constraints: "0 <= w, h <= 10000",
    sampleInput: "0",
    sampleOutput: "INIT 800x600",
    testCases: [
      { input: "0", expectedOutput: "INIT 800x600", isHidden: false },
      { input: "1920 1080", expectedOutput: "INIT 1920x1080", isHidden: true },
      { input: "640 480", expectedOutput: "INIT 640x480", isHidden: true },
    ],
    hints: {
      hint1: "In Java, `this(...)` MUST be the very first statement in a constructor.",
      hint2: "Move `System.out.print(\"INIT \");` AFTER `this(800, 600);`.",
      hint3: "Both branches will then print `INIT wxh`.",
    },
    detailedExplanation:
      "Java requires explicit constructor invocations (`this(...)` or `super(...)`) to appear as the first statement in a constructor body.",
    optimizedSolution: `import java.util.Scanner;

class Window {
    int w, h;
    Window() {
        this(800, 600);
        System.out.print("INIT ");
    }
    Window(int w, int h) {
        this.w = w;
        this.h = h;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int w = sc.nextInt();
        Window win;
        if (w == 0) {
            win = new Window();
        } else {
            System.out.print("INIT ");
            win = new Window(w, sc.nextInt());
        }
        System.out.println(win.w + "x" + win.h);
    }
}`,
    relatedConcepts: ["this()", "Constructor Rules"],
    xpReward: 25,
  },
  {
    id: "q-m07-this-06",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Pass Current Instance (this) to Service Helper",
    description:
      "Define `Invoice` (`amount`, `taxRatePct`) with a method `int finalTotal()` that delegates calculation to `TaxService.calculate(this)` (rounding down integer `amount + amount * taxRatePct / 100`). Read `amount` and `taxRatePct` and print `finalTotal()`.",
    starterCode: `import java.util.Scanner;

class TaxService {
    static int calculate(Invoice inv) {
        return inv.amount + (inv.amount * inv.taxRatePct) / 100;
    }
}

class Invoice {
    int amount, taxRatePct;
    Invoice(int amount, int taxRatePct) {
        this.amount = amount;
        this.taxRatePct = taxRatePct;
    }
    // Add finalTotal() calling TaxService.calculate(this)
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Invoice inv = new Invoice(sc.nextInt(), sc.nextInt());
        // Print inv.finalTotal()
    }
}`,
    inputFormat: "Two integers: amount taxRatePct",
    outputFormat: "Final total integer",
    constraints: "0 <= amount <= 100000, 0 <= taxRatePct <= 50",
    sampleInput: "200 15",
    sampleOutput: "230",
    testCases: [
      { input: "200 15", expectedOutput: "230", isHidden: false },
      { input: "99 10", expectedOutput: "108", isHidden: true },
      { input: "500 0", expectedOutput: "500", isHidden: true },
    ],
    hints: {
      hint1: "Inside `Invoice.finalTotal()`, pass `this` to `TaxService.calculate(this)`.",
      hint2: "Return the integer result.",
      hint3: "Call `System.out.println(inv.finalTotal());` in `main`.",
    },
    detailedExplanation:
      "Passing `this` as an argument lets an object hand a reference to itself to collaborator or service classes.",
    optimizedSolution: `import java.util.Scanner;

class TaxService {
    static int calculate(Invoice inv) {
        return inv.amount + (inv.amount * inv.taxRatePct) / 100;
    }
}

class Invoice {
    int amount, taxRatePct;
    Invoice(int amount, int taxRatePct) {
        this.amount = amount;
        this.taxRatePct = taxRatePct;
    }
    int finalTotal() {
        return TaxService.calculate(this);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Invoice inv = new Invoice(sc.nextInt(), sc.nextInt());
        System.out.println(inv.finalTotal());
    }
}`,
    relatedConcepts: ["this as Argument", "Delegation"],
    xpReward: 25,
  },
  {
    id: "q-m07-this-07",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Fluent Pipeline Calculator",
    description:
      "Build a fluent `Calc` class starting from an initial `long` value and supporting `add(long x)`, `sub(long x)`, `mul(long x)` (each returning `this`), and `long result()`. Read `init`, `q`, and `q` operations (`ADD x`, `SUB x`, `MUL x`), apply them via chained or looped calls returning `this`, and print `result()`.",
    starterCode: `import java.util.Scanner;

class Calc {
    private long val;
    Calc(long init) { this.val = init; }
    // Add fluent add, sub, mul returning this, and result()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Calc c = new Calc(sc.nextLong());
        int q = sc.nextInt();
        // Process operations using c = c.op(...)
    }
}`,
    inputFormat: "init, q, followed by q pairs of (OP x)",
    outputFormat: "Final long result",
    constraints: "1 <= q <= 1000",
    sampleInput: "10\n3\nADD 5\nMUL 2\nSUB 4",
    sampleOutput: "26",
    testCases: [
      { input: "10\n3\nADD 5\nMUL 2\nSUB 4", expectedOutput: "26", isHidden: false },
      { input: "0\n2\nSUB 7\nMUL -3", expectedOutput: "21", isHidden: true },
      { input: "5\n1\nADD 0", expectedOutput: "5", isHidden: true },
    ],
    hints: {
      hint1: "Each mutator updates `this.val` and ends with `return this;`.",
      hint2: "Use a `switch` on the command string (`\"ADD\"`, `\"SUB\"`, `\"MUL\"`).",
      hint3: "Print `c.result()` after the loop.",
    },
    detailedExplanation:
      "Fluent builders/calculators return `this` from every state transition method, enabling readable sequential pipelines.",
    optimizedSolution: `import java.util.Scanner;

class Calc {
    private long val;
    Calc(long init) { this.val = init; }
    Calc add(long x) { this.val += x; return this; }
    Calc sub(long x) { this.val -= x; return this; }
    Calc mul(long x) { this.val *= x; return this; }
    long result() { return val; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Calc c = new Calc(sc.nextLong());
        int q = sc.nextInt();
        for (int i = 0; i < q; i++) {
            String op = sc.next();
            long x = sc.nextLong();
            if (op.equals("ADD")) c = c.add(x);
            else if (op.equals("SUB")) c = c.sub(x);
            else if (op.equals("MUL")) c = c.mul(x);
        }
        System.out.println(c.result());
    }
}`,
    relatedConcepts: ["Fluent Builder", "return this"],
    xpReward: 40,
  },
  {
    id: "q-m07-this-08",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Qualified Outer.this vs Inner this",
    description: "What does this nested class snippet output?",
    codeSnippet: `class Outer {
    int x = 100;
    class Inner {
        int x = 20;
        void show(int x) {
            System.out.println(x + " " + this.x + " " + Outer.this.x);
        }
    }
}
public class Main {
    public static void main(String[] args) {
        new Outer().new Inner().show(3);
    }
}`,
    expectedTextAnswer: "3 20 100",
    inputFormat: "N/A",
    outputFormat: "Three space-separated integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Unqualified `x` inside `show(int x)` resolves to the innermost scope: the parameter `3`.",
      hint2: "`this.x` refers to `Inner`'s field (`20`).",
      hint3: "`Outer.this.x` accesses the enclosing `Outer` instance's field (`100`).",
    },
    detailedExplanation:
      "When a parameter, inner field, and outer field share the same identifier, `x` resolves to the parameter, `this.x` to the inner object, and `Outer.this.x` to the enclosing outer object.",
    optimizedSolution: "// Output: 3 20 100",
    relatedConcepts: ["Qualified this", "Shadowing", "Inner Classes"],
    xpReward: 40,
  },
  {
    id: "q-m07-this-09",
    moduleId: "mod-07",
    topicId: "mod07-this-keyword",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Leaking Incomplete this During Construction",
    description:
      "In the buggy `Sensor` constructor below, `Registry.register(this)` is called BEFORE `this.label` is initialized, causing `Registry` to record `null` instead of the sensor label! Fix the constructor order.",
    starterCode: `import java.util.Scanner;

class Registry {
    static String lastLabel;
    static void register(Sensor s) {
        lastLabel = s.label;
    }
}

class Sensor {
    String label;
    Sensor(String label) {
        Registry.register(this);
        this.label = label;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Sensor s = new Sensor(sc.next());
        System.out.println(Registry.lastLabel + " " + s.label);
    }
}`,
    inputFormat: "Single token label",
    outputFormat: "label label",
    constraints: "Non-empty token",
    sampleInput: "TEMP_01",
    sampleOutput: "TEMP_01 TEMP_01",
    testCases: [
      { input: "TEMP_01", expectedOutput: "TEMP_01 TEMP_01", isHidden: false },
      { input: "PRESS_A", expectedOutput: "PRESS_A PRESS_A", isHidden: true },
      { input: "HUMID_9", expectedOutput: "HUMID_9 HUMID_9", isHidden: true },
    ],
    hints: {
      hint1: "Passing `this` out of a constructor before all fields are initialized exposes a partially constructed object!",
      hint2: "At the moment `Registry.register(this)` runs, `this.label` is still `null`.",
      hint3: "Initialize `this.label = label;` BEFORE calling `Registry.register(this);`.",
    },
    detailedExplanation:
      "Publishing `this` prematurely during construction lets external code observe uninitialized fields (`null`). Always complete field initialization before passing `this` externally.",
    optimizedSolution: `import java.util.Scanner;

class Registry {
    static String lastLabel;
    static void register(Sensor s) {
        lastLabel = s.label;
    }
}

class Sensor {
    String label;
    Sensor(String label) {
        this.label = label;
        Registry.register(this);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Sensor s = new Sensor(sc.next());
        System.out.println(Registry.lastLabel + " " + s.label);
    }
}`,
    relatedConcepts: ["Safe Publication", "this Escape"],
    xpReward: 40,
  },

  // ----------------- mod07-static (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m07-stat-01",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Auto-Incrementing Ticket IDs",
    description:
      "Create a `Ticket` class with a `private static int nextId = 1001` counter and instance field `final int id` and `String title`. Each created `Ticket` gets `nextId++`. Read `n` followed by `n` titles, create the tickets, and print `<id>:<title>` on each line.",
    starterCode: `import java.util.Scanner;

class Ticket {
    private static int nextId = 1001;
    final int id;
    final String title;
    // Initialize id using nextId++
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Create n Tickets and print id:title
    }
}`,
    inputFormat: "n followed by n single-word titles",
    outputFormat: "n lines of id:title starting from 1001",
    constraints: "1 <= n <= 100",
    sampleInput: "3\nLoginBug\nSlowQuery\nCrash",
    sampleOutput: "1001:LoginBug\n1002:SlowQuery\n1003:Crash",
    testCases: [
      { input: "3\nLoginBug\nSlowQuery\nCrash", expectedOutput: "1001:LoginBug\n1002:SlowQuery\n1003:Crash", isHidden: false },
      { input: "1\nAuth", expectedOutput: "1001:Auth", isHidden: true },
      { input: "2\nAlpha Beta", expectedOutput: "1001:Alpha\n1002:Beta", isHidden: true },
    ],
    hints: {
      hint1: "`nextId` is shared across all `Ticket` instances because it is `static`.",
      hint2: "In `Ticket(String title)`, set `this.id = nextId++;`.",
      hint3: "Print `t.id + \":\" + t.title` for each created ticket.",
    },
    detailedExplanation:
      "A `static` counter lives on the class itself rather than per object, letting each new instance claim a unique sequential ID.",
    optimizedSolution: `import java.util.Scanner;

class Ticket {
    private static int nextId = 1001;
    final int id;
    final String title;
    Ticket(String title) {
        this.id = nextId++;
        this.title = title;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            Ticket t = new Ticket(sc.next());
            System.out.println(t.id + ":" + t.title);
        }
    }
}`,
    relatedConcepts: ["static fields", "Auto-Increment Counter"],
    xpReward: 20,
  },
  {
    id: "q-m07-stat-02",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Accessing Instance Members from Static Context",
    description:
      "Inside `public class Main { int count = 5; public static void main(String[] args) { System.out.println(count); } }`, why does compilation fail?",
    options: [
      "`main` is `static` and has no `Main` instance, so it cannot reference non-static field `count` directly",
      "`count` must be marked `public` to be read in `main`",
      "`int` fields cannot be initialized at declaration time",
      "`main` can only access `final` variables",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Non-static fields belong to specific object instances (`new Main().count`).",
      hint2: "`static` methods execute without an instance of the enclosing class.",
      hint3: "Compiler reports: `non-static variable count cannot be referenced from a static context`.",
    },
    detailedExplanation:
      "Static methods have no `this` reference, so accessing instance fields or methods requires an explicit object reference (e.g., `new Main().count`) or making the member `static`.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Static Context", "Instance Members"],
    xpReward: 15,
  },
  {
    id: "q-m07-stat-03",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Static Initializer Block Execution",
    description: "What does this program print?",
    codeSnippet: `class Engine {
    static { System.out.print("S"); }
    { System.out.print("I"); }
    Engine() { System.out.print("C"); }
}
public class Main {
    public static void main(String[] args) {
        new Engine();
        new Engine();
    }
}`,
    expectedTextAnswer: "SICIC",
    inputFormat: "N/A",
    outputFormat: "Five uppercase letters",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "The `static { ... }` block runs ONCE when `Engine` is first loaded by the JVM.",
      hint2: "The instance initializer `{ ... }` and constructor run on EVERY `new Engine()`.",
      hint3: "First `new Engine()` -> `S`, `I`, `C`; second `new Engine()` -> `I`, `C`.",
    },
    detailedExplanation:
      "Static blocks execute once at class initialization (`S`), whereas instance blocks and constructors execute on every object creation (`IC`, then `IC`).",
    optimizedSolution: "// Output: SICIC",
    relatedConcepts: ["Static Block", "Class Loading"],
    xpReward: 20,
  },
  {
    id: "q-m07-stat-04",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Static MathHelper Utility Class",
    description:
      "Complete the `MathHelper` utility class (with a `private` constructor so it cannot be instantiated) providing `static long gcd(long a, long b)` and `static long lcm(long a, long b)`. Read `a` and `b` and print `gcd lcm`.",
    starterCode: `import java.util.Scanner;

final class MathHelper {
    private MathHelper() {}

    static long gcd(long a, long b) {
        // Compute GCD
        return 1;
    }

    static long lcm(long a, long b) {
        // Compute LCM without overflow
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong(), b = sc.nextLong();
        System.out.println(MathHelper.gcd(a, b) + " " + MathHelper.lcm(a, b));
    }
}`,
    inputFormat: "Two positive integers a and b",
    outputFormat: "gcd lcm",
    constraints: "1 <= a, b <= 10^9",
    sampleInput: "12 18",
    sampleOutput: "6 36",
    testCases: [
      { input: "12 18", expectedOutput: "6 36", isHidden: false },
      { input: "7 13", expectedOutput: "1 91", isHidden: true },
      { input: "100000 250000", expectedOutput: "50000 500000", isHidden: true },
    ],
    hints: {
      hint1: "Euclid's algorithm: `while (b != 0) { long t = a % b; a = b; b = t; } return a;`.",
      hint2: "Divide before multiplying in LCM to avoid `long` overflow: `(a / gcd(a, b)) * b`.",
      hint3: "Both methods are `static`, called directly as `MathHelper.gcd(a, b)`.",
    },
    detailedExplanation:
      "Utility classes like `java.lang.Math` combine a `private` constructor with `static` stateless methods; dividing by `gcd` first minimizes intermediate overflow in `lcm`.",
    optimizedSolution: `import java.util.Scanner;

final class MathHelper {
    private MathHelper() {}

    static long gcd(long a, long b) {
        a = Math.abs(a);
        b = Math.abs(b);
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    static long lcm(long a, long b) {
        if (a == 0 || b == 0) return 0;
        return (a / gcd(a, b)) * b;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong(), b = sc.nextLong();
        System.out.println(MathHelper.gcd(a, b) + " " + MathHelper.lcm(a, b));
    }
}`,
    relatedConcepts: ["Utility Classes", "Static Methods", "Private Constructor"],
    xpReward: 25,
  },
  {
    id: "q-m07-stat-05",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Shared Static State Polluting Shopping Carts",
    description:
      "Two customers create separate `Cart` objects, add items to each, and expect independent totals. Instead, both carts print the combined sum because `total` was accidentally declared `static`! Fix the bug.",
    starterCode: `import java.util.Scanner;

class Cart {
    static int total = 0;
    void add(int price) { total += price; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cart c1 = new Cart();
        Cart c2 = new Cart();
        c1.add(sc.nextInt());
        c2.add(sc.nextInt());
        c1.add(sc.nextInt());
        System.out.println(c1.total + " " + c2.total);
    }
}`,
    inputFormat: "Three integers: itemForC1 itemForC2 secondItemForC1",
    outputFormat: "c1Total c2Total",
    constraints: "0 <= prices <= 10000",
    sampleInput: "10 25 5",
    sampleOutput: "15 25",
    testCases: [
      { input: "10 25 5", expectedOutput: "15 25", isHidden: false },
      { input: "100 0 50", expectedOutput: "150 0", isHidden: true },
      { input: "7 8 9", expectedOutput: "16 8", isHidden: true },
    ],
    hints: {
      hint1: "Per-object state must NOT be marked `static`!",
      hint2: "Removing `static` from `total` gives each `Cart` instance its own `total` field.",
      hint3: "Then `c1.total` is `10 + 5 = 15` and `c2.total` is `25`.",
    },
    detailedExplanation:
      "Marking per-instance state as `static` causes all instances to overwrite one shared variable. Removing `static` restores instance isolation.",
    optimizedSolution: `import java.util.Scanner;

class Cart {
    int total = 0;
    void add(int price) { total += price; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cart c1 = new Cart();
        Cart c2 = new Cart();
        c1.add(sc.nextInt());
        c2.add(sc.nextInt());
        c1.add(sc.nextInt());
        System.out.println(c1.total + " " + c2.total);
    }
}`,
    relatedConcepts: ["Static vs Instance Fields"],
    xpReward: 25,
  },
  {
    id: "q-m07-stat-06",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Static Connection Pool Limiter",
    description:
      "Create a `DbConn` class with a static `maxConnections` limit and a static `active` counter. Provide `static DbConn open()` (returns a new `DbConn` if `active < maxConnections`, else `null`) and `void close()` (decrements `active` if open). Read `maxConnections`, `q`, and `q` commands (`OPEN` or `CLOSE <id>` using 1-based list of open attempts). Print `OPENED` or `FULL` on `OPEN`, and final `DbConn.getActive()` at the end.",
    starterCode: `import java.util.*;

class DbConn {
    private static int maxConnections;
    private static int active = 0;
    private boolean closed = false;
    // Add static setLimit(int), open(), getActive(), and instance close()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int limit = sc.nextInt(), q = sc.nextInt();
        // Process OPEN / CLOSE commands and print final active count
    }
}`,
    inputFormat: "limit, q, followed by q commands (OPEN or CLOSE idx)",
    outputFormat: "OPENED or FULL per OPEN, then final active count on last line",
    constraints: "1 <= limit <= 50, 1 <= q <= 200",
    sampleInput: "2 5\nOPEN\nOPEN\nOPEN\nCLOSE 1\nOPEN",
    sampleOutput: "OPENED\nOPENED\nFULL\nOPENED\n2",
    testCases: [
      { input: "2 5\nOPEN\nOPEN\nOPEN\nCLOSE 1\nOPEN", expectedOutput: "OPENED\nOPENED\nFULL\nOPENED\n2", isHidden: false },
      { input: "1 3\nOPEN\nCLOSE 1\nCLOSE 1", expectedOutput: "OPENED\n0", isHidden: true },
      { input: "2 2\nOPEN\nOPEN", expectedOutput: "OPENED\nOPENED\n2", isHidden: true },
    ],
    hints: {
      hint1: "Store every `open()` result (including `null`) in a `List<DbConn>` so 1-based `CLOSE idx` maps to `list.get(idx - 1)`.",
      hint2: "Inside `close()`, guard with `if (!closed) { closed = true; active--; }` so closing twice doesn't double-decrement.",
      hint3: "Make the `DbConn()` constructor `private` so callers must go through `DbConn.open()`.",
    },
    detailedExplanation:
      "Using a `private` constructor with `static` pool counters lets `DbConn.open()` enforce a global active-instance cap cleanly.",
    optimizedSolution: `import java.util.*;

class DbConn {
    private static int maxConnections = 0;
    private static int active = 0;
    private boolean closed = false;

    private DbConn() { active++; }

    static void setLimit(int limit) {
        maxConnections = limit;
        active = 0;
    }

    static DbConn open() {
        if (active >= maxConnections) return null;
        return new DbConn();
    }

    static int getActive() { return active; }

    void close() {
        if (!closed) {
            closed = true;
            active--;
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        DbConn.setLimit(sc.nextInt());
        int q = sc.nextInt();
        List<DbConn> attempts = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            String cmd = sc.next();
            if (cmd.equals("OPEN")) {
                DbConn c = DbConn.open();
                attempts.add(c);
                System.out.println(c != null ? "OPENED" : "FULL");
            } else if (cmd.equals("CLOSE")) {
                int idx = sc.nextInt() - 1;
                if (idx >= 0 && idx < attempts.size() && attempts.get(idx) != null) {
                    attempts.get(idx).close();
                }
            }
        }
        System.out.println(DbConn.getActive());
    }
}`,
    relatedConcepts: ["Static Counters", "Factory Guard", "Resource Pool"],
    xpReward: 35,
  },
  {
    id: "q-m07-stat-07",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Static and Instance Initialization Order in Inheritance",
    description: "What does this program print?",
    codeSnippet: `class Base {
    static { System.out.print("1"); }
    { System.out.print("3"); }
    Base() { System.out.print("4"); }
}
class Sub extends Base {
    static { System.out.print("2"); }
    { System.out.print("5"); }
    Sub() { System.out.print("6"); }
}
public class Main {
    public static void main(String[] args) {
        new Sub();
        new Sub();
    }
}`,
    expectedTextAnswer: "1234563456",
    inputFormat: "N/A",
    outputFormat: "Ten digits without spaces",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Class initialization runs top-down once: `Base` static (`1`), then `Sub` static (`2`).",
      hint2: "Then for the first `new Sub()`: `Base` instance block (`3`), `Base` constructor (`4`), `Sub` instance block (`5`), `Sub` constructor (`6`).",
      hint3: "The second `new Sub()` repeats only the instance steps: `3456`.",
    },
    detailedExplanation:
      "JVM initializes static blocks once from superclass to subclass (`12`), then runs `Base` IIB+ctor (`34`) followed by `Sub` IIB+ctor (`56`) on each instantiation.",
    optimizedSolution: "// Output: 1234563456",
    relatedConcepts: ["Static Initialization", "Class Hierarchy Lifecycle"],
    xpReward: 40,
  },
  {
    id: "q-m07-stat-08",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Thread-Safe Singleton Config Registry",
    description:
      "Implement a `ConfigRegistry` singleton (using a `private` constructor and `public static ConfigRegistry getInstance()`) backed by a `Map<String, String>`. Read `q`, then `q` commands: `SET key val`, `GET key` (print value or `NULL`), or `SAME` (verify `getInstance() == getInstance()` prints `true`).",
    starterCode: `import java.util.*;

class ConfigRegistry {
    // Implement Singleton getInstance(), set(k, v), get(k)
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        // Dispatch commands using ConfigRegistry.getInstance()
    }
}`,
    inputFormat: "q followed by q commands (SET k v | GET k | SAME)",
    outputFormat: "Output for each GET and SAME command",
    constraints: "1 <= q <= 500",
    sampleInput: "4\nSET env prod\nGET env\nGET port\nSAME",
    sampleOutput: "prod\nNULL\ntrue",
    testCases: [
      { input: "4\nSET env prod\nGET env\nGET port\nSAME", expectedOutput: "prod\nNULL\ntrue", isHidden: false },
      { input: "3\nSET mode dev\nSET mode stage\nGET mode", expectedOutput: "stage", isHidden: true },
      { input: "2\nSAME\nGET missing", expectedOutput: "true\nNULL", isHidden: true },
    ],
    hints: {
      hint1: "Eager or holder-idiom singleton: `private static class Holder { static final ConfigRegistry INSTANCE = new ConfigRegistry(); }`.",
      hint2: "`getInstance()` always returns the exact same `INSTANCE` reference.",
      hint3: "`get(k)` returns `map.getOrDefault(k, \"NULL\")`.",
    },
    detailedExplanation:
      "The initialization-on-demand holder idiom gives lazy, thread-safe Singleton initialization using JVM class-loading guarantees without synchronization overhead.",
    optimizedSolution: `import java.util.*;

class ConfigRegistry {
    private final Map<String, String> map = new HashMap<>();
    private ConfigRegistry() {}
    private static class Holder {
        static final ConfigRegistry INSTANCE = new ConfigRegistry();
    }
    static ConfigRegistry getInstance() { return Holder.INSTANCE; }
    void set(String k, String v) { map.put(k, v); }
    String get(String k) { return map.getOrDefault(k, "NULL"); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        for (int i = 0; i < q; i++) {
            String cmd = sc.next();
            if (cmd.equals("SET")) {
                ConfigRegistry.getInstance().set(sc.next(), sc.next());
            } else if (cmd.equals("GET")) {
                System.out.println(ConfigRegistry.getInstance().get(sc.next()));
            } else if (cmd.equals("SAME")) {
                System.out.println(ConfigRegistry.getInstance() == ConfigRegistry.getInstance());
            }
        }
    }
}`,
    relatedConcepts: ["Singleton Pattern", "Static Holder Idiom"],
    xpReward: 45,
  },
  {
    id: "q-m07-stat-09",
    moduleId: "mod-07",
    topicId: "mod07-static",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Illegal Forward Reference in Static Initializer",
    description:
      "The `TaxTable` class fails to compile with `illegal forward reference` because the static initializer block reads `baseRate` before `baseRate` is declared. Fix the static declaration order so `total = baseRate + extra` computes correctly for any `extra` read from stdin.",
    starterCode: `import java.util.Scanner;

class TaxTable {
    static int extra;
    static {
        total = baseRate + extra;
    }
    static int baseRate = 10;
    static int total;
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TaxTable.extra = sc.nextInt();
        System.out.println(TaxTable.baseRate + " " + (TaxTable.baseRate + TaxTable.extra));
    }
}`,
    inputFormat: "Integer extra",
    outputFormat: "10 (10 + extra)",
    constraints: "0 <= extra <= 1000",
    sampleInput: "5",
    sampleOutput: "10 15",
    testCases: [
      { input: "5", expectedOutput: "10 15", isHidden: false },
      { input: "0", expectedOutput: "10 10", isHidden: true },
      { input: "25", expectedOutput: "10 35", isHidden: true },
    ],
    hints: {
      hint1: "Java forbids reading a static field by simple name in a static initializer BEFORE its declaration line.",
      hint2: "Move `static int baseRate = 10;` and `static int total;` ABOVE the `static { ... }` block.",
      hint3: "Static initializers run in textual top-to-bottom order.",
    },
    detailedExplanation:
      "Java prevents forward reads of static fields during initialization to avoid observing uninitialized default values; placing declarations before the `static` block fixes the compile error.",
    optimizedSolution: `import java.util.Scanner;

class TaxTable {
    static int baseRate = 10;
    static int extra = 0;
    static int total;
    static {
        total = baseRate + extra;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TaxTable.extra = sc.nextInt();
        System.out.println(TaxTable.baseRate + " " + (TaxTable.baseRate + TaxTable.extra));
    }
}`,
    relatedConcepts: ["Static Initialization Order", "Forward Reference"],
    xpReward: 40,
  },

  // ----------------- mod07-encapsulation (2E, 4M, 3H = 9) -----------------
  {
    id: "q-m07-enc-01",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Thermostat Encapsulating Absolute Zero",
    description:
      "Create a `Thermostat` class with a `private double celsius` field (default `20.0`), `double getCelsius()`, and `boolean setCelsius(double c)` that rejects values `< -273.15` (returns `false` without changing `celsius`). Read `n` candidate values, call `setCelsius` for each, and print the final `getCelsius()` formatted to 2 decimals.",
    starterCode: `import java.util.Locale;
import java.util.Scanner;

class Thermostat {
    private double celsius = 20.0;
    // Add getCelsius() and setCelsius(double c)
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        int n = sc.nextInt();
        Thermostat t = new Thermostat();
        for (int i = 0; i < n; i++) t.setCelsius(sc.nextDouble());
        // Print final temperature
    }
}`,
    inputFormat: "n followed by n doubles",
    outputFormat: "Final temperature formatted to 2 decimal places",
    constraints: "1 <= n <= 100",
    sampleInput: "3\n25.5 -300.0 -10.25",
    sampleOutput: "-10.25",
    testCases: [
      { input: "3\n25.5 -300.0 -10.25", expectedOutput: "-10.25", isHidden: false },
      { input: "2\n-280.0 -500.0", expectedOutput: "20.00", isHidden: true },
      { input: "1\n-273.15", expectedOutput: "-273.15", isHidden: true },
    ],
    hints: {
      hint1: "Keep `celsius` `private` so external code cannot bypass validation.",
      hint2: "In `setCelsius(double c)`, if `c < -273.15` return `false`.",
      hint3: "Otherwise assign `this.celsius = c;` and return `true`.",
    },
    detailedExplanation:
      "Encapsulation shields `celsius` behind a validating setter so the physical invariant `>= -273.15` is never violated.",
    optimizedSolution: `import java.util.Locale;
import java.util.Scanner;

class Thermostat {
    private double celsius = 20.0;
    double getCelsius() { return celsius; }
    boolean setCelsius(double c) {
        if (c < -273.15) return false;
        this.celsius = c;
        return true;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        int n = sc.nextInt();
        Thermostat t = new Thermostat();
        for (int i = 0; i < n; i++) t.setCelsius(sc.nextDouble());
        System.out.printf(Locale.US, "%.2f%n", t.getCelsius());
    }
}`,
    relatedConcepts: ["Encapsulation", "Private Fields", "Setter Validation"],
    xpReward: 20,
  },
  {
    id: "q-m07-enc-02",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Scope of Java Access Modifiers",
    description:
      "Which access modifier makes a member visible within the same package AND to subclasses in OTHER packages, while hiding it from unrelated classes in other packages?",
    options: ["protected", "private", "default (package-private)", "public"],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`private` is class-only; `public` is everywhere.",
      hint2: "Default (no modifier) allows same package ONLY (not subclasses in other packages).",
      hint3: "`protected` extends package-private visibility to subclasses in other packages.",
    },
    detailedExplanation:
      "`protected` grants access to all classes in the same package plus subclasses in any package.",
    optimizedSolution: "// Correct Answer: protected",
    relatedConcepts: ["Access Modifiers", "protected"],
    xpReward: 15,
  },
  {
    id: "q-m07-enc-03",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Encapsulated Wallet with Daily Spend Cap",
    description:
      "Complete the `Wallet` class with `private int balance` and `private int spentToday`, enforcing a daily spending cap (`dailyCap`). `deposit(amt)` accepts `amt > 0`; `spend(amt)` succeeds only if `amt > 0 && amt <= balance && spentToday + amt <= dailyCap`. Read `initial cap q` and `q` operations (`DEP x`, `SPEND x`), then print `balance spentToday`.",
    starterCode: `import java.util.Scanner;

class Wallet {
    private int balance;
    private final int dailyCap;
    private int spentToday = 0;

    Wallet(int balance, int dailyCap) {
        this.balance = Math.max(0, balance);
        this.dailyCap = Math.max(0, dailyCap);
    }

    // Implement deposit, spend, getBalance, getSpentToday
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Wallet w = new Wallet(sc.nextInt(), sc.nextInt());
        int q = sc.nextInt();
        // Process operations and print balance and spentToday
    }
}`,
    inputFormat: "initial cap q, followed by q commands (DEP x | SPEND x)",
    outputFormat: "finalBalance spentToday",
    constraints: "0 <= initial, cap <= 10^6, 1 <= q <= 500",
    sampleInput: "500 200 4\nSPEND 120\nSPEND 100\nDEP 50\nSPEND 80",
    sampleOutput: "350 200",
    testCases: [
      { input: "500 200 4\nSPEND 120\nSPEND 100\nDEP 50\nSPEND 80", expectedOutput: "350 200", isHidden: false },
      { input: "50 200 2\nSPEND 60\nDEP -20", expectedOutput: "50 0", isHidden: true },
      { input: "100 100 1\nSPEND 100", expectedOutput: "0 100", isHidden: true },
    ],
    hints: {
      hint1: "`SPEND 100` after `SPEND 120` fails because `120 + 100 > 200`.",
      hint2: "Then `SPEND 80` succeeds because `120 + 80 <= 200` and `balance >= 80`.",
      hint3: "Keep fields `private` and expose `getBalance()` and `getSpentToday()`.",
    },
    detailedExplanation:
      "Encapsulating both `balance` and `spentToday` inside `Wallet` ensures external callers cannot spend without updating the daily counter or violating the cap.",
    optimizedSolution: `import java.util.Scanner;

class Wallet {
    private int balance;
    private final int dailyCap;
    private int spentToday = 0;

    Wallet(int balance, int dailyCap) {
        this.balance = Math.max(0, balance);
        this.dailyCap = Math.max(0, dailyCap);
    }

    void deposit(int amt) {
        if (amt > 0) balance += amt;
    }

    boolean spend(int amt) {
        if (amt <= 0 || amt > balance || spentToday + amt > dailyCap) return false;
        balance -= amt;
        spentToday += amt;
        return true;
    }

    int getBalance() { return balance; }
    int getSpentToday() { return spentToday; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Wallet w = new Wallet(sc.nextInt(), sc.nextInt());
        int q = sc.nextInt();
        for (int i = 0; i < q; i++) {
            String op = sc.next();
            int amt = sc.nextInt();
            if (op.equals("DEP")) w.deposit(amt);
            else if (op.equals("SPEND")) w.spend(amt);
        }
        System.out.println(w.getBalance() + " " + w.getSpentToday());
    }
}`,
    relatedConcepts: ["Encapsulation", "Invariant Protection"],
    xpReward: 30,
  },
  {
    id: "q-m07-enc-04",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Getter Leaking Mutable Internal Array",
    description:
      "Although `GradeBook.scores` is `private`, `getScores()` returns the internal array directly, allowing callers to tamper with grades (`gb.getScores()[0] = 0;`). Fix `GradeBook` so external modifications to the constructor input or getter output cannot alter internal scores.",
    starterCode: `import java.util.Arrays;
import java.util.Scanner;

class GradeBook {
    private int[] scores;
    GradeBook(int[] scores) { this.scores = scores; }
    int[] getScores() { return scores; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] raw = new int[n];
        for (int i = 0; i < n; i++) raw[i] = sc.nextInt();
        GradeBook gb = new GradeBook(raw);
        raw[0] = -1;
        gb.getScores()[0] = -99;
        System.out.println(gb.getScores()[0]);
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Unchanged original first score",
    constraints: "1 <= n <= 100",
    sampleInput: "3\n95 88 91",
    sampleOutput: "95",
    testCases: [
      { input: "3\n95 88 91", expectedOutput: "95", isHidden: false },
      { input: "1\n100", expectedOutput: "100", isHidden: true },
      { input: "2\n72 84", expectedOutput: "72", isHidden: true },
    ],
    hints: {
      hint1: "Returning `this.scores` exposes the private array reference directly!",
      hint2: "Use `Arrays.copyOf(scores, scores.length)` in BOTH the constructor and `getScores()`.",
      hint3: "Then neither `raw[0] = -1` nor `gb.getScores()[0] = -99` alters the internal array.",
    },
    detailedExplanation:
      "Even with `private` fields, returning a mutable array or collection reference leaks internal state; defensive copies preserve true encapsulation.",
    optimizedSolution: `import java.util.Arrays;
import java.util.Scanner;

class GradeBook {
    private final int[] scores;
    GradeBook(int[] scores) { this.scores = Arrays.copyOf(scores, scores.length); }
    int[] getScores() { return Arrays.copyOf(scores, scores.length); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] raw = new int[n];
        for (int i = 0; i < n; i++) raw[i] = sc.nextInt();
        GradeBook gb = new GradeBook(raw);
        raw[0] = -1;
        gb.getScores()[0] = -99;
        System.out.println(gb.getScores()[0]);
    }
}`,
    relatedConcepts: ["Encapsulation Leak", "Defensive Copying"],
    xpReward: 30,
  },
  {
    id: "q-m07-enc-05",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Read-Only AuditEntry Value Class",
    description:
      "Design a read-only `AuditEntry` class with `private final` fields `actor`, `action`, and `timestamp` (long), plus getters only (no setters). Read `n` entries and a `targetActor`, then print the `action` of every entry matching `targetActor` in order (or `NONE` if none match).",
    starterCode: `import java.util.*;

class AuditEntry {
    // private final fields + constructor + getters
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Read n entries, targetActor, and print matching actions
    }
}`,
    inputFormat: "n, n lines of (actor action timestamp), then targetActor",
    outputFormat: "Matching actions one per line, or NONE",
    constraints: "1 <= n <= 200",
    sampleInput: "3\nadmin LOGIN 100\nbob VIEW 105\nadmin EXPORT 110\nadmin",
    sampleOutput: "LOGIN\nEXPORT",
    testCases: [
      { input: "3\nadmin LOGIN 100\nbob VIEW 105\nadmin EXPORT 110\nadmin", expectedOutput: "LOGIN\nEXPORT", isHidden: false },
      { input: "2\nalice EDIT 50\nbob READ 60\ncharlie", expectedOutput: "NONE", isHidden: true },
      { input: "1\nsys BOOT 1\nsys", expectedOutput: "BOOT", isHidden: true },
    ],
    hints: {
      hint1: "Expose `getActor()`, `getAction()`, `getTimestamp()` without any setters.",
      hint2: "Store entries in `AuditEntry[]`.",
      hint3: "Filter with `e.getActor().equals(targetActor)` and track a `boolean found` flag.",
    },
    detailedExplanation:
      "Read-only encapsulation omits mutators entirely, guaranteeing audit records cannot be altered after creation.",
    optimizedSolution: `import java.util.*;

class AuditEntry {
    private final String actor;
    private final String action;
    private final long timestamp;

    AuditEntry(String actor, String action, long timestamp) {
        this.actor = actor;
        this.action = action;
        this.timestamp = timestamp;
    }

    String getActor() { return actor; }
    String getAction() { return action; }
    long getTimestamp() { return timestamp; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        AuditEntry[] logs = new AuditEntry[n];
        for (int i = 0; i < n; i++) {
            logs[i] = new AuditEntry(sc.next(), sc.next(), sc.nextLong());
        }
        String target = sc.next();
        boolean found = false;
        for (AuditEntry e : logs) {
            if (e.getActor().equals(target)) {
                System.out.println(e.getAction());
                found = true;
            }
        }
        if (!found) System.out.println("NONE");
    }
}`,
    relatedConcepts: ["Read-Only Objects", "Getters Without Setters"],
    xpReward: 25,
  },
  {
    id: "q-m07-enc-06",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Encapsulated Unmodifiable List View",
    description: "What does this snippet print?",
    codeSnippet: `class Team {
    private final List<String> members = new ArrayList<>();
    void add(String m) { members.add(m); }
    List<String> view() { return Collections.unmodifiableList(members); }
}
public class Main {
    public static void main(String[] args) {
        Team t = new Team();
        t.add("Ava");
        List<String> v = t.view();
        t.add("Ben");
        System.out.print(v.size() + " ");
        try { v.add("Cal"); } catch (UnsupportedOperationException e) { System.out.println("LOCKED"); }
    }
}`,
    expectedTextAnswer: "2 LOCKED",
    inputFormat: "N/A",
    outputFormat: "Integer and word separated by space",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Collections.unmodifiableList(members)` returns a read-only LIVE VIEW backed by `members`.",
      hint2: "Because it's a live view, `t.add(\"Ben\")` makes `v.size()` become `2`!",
      hint3: "Attempting `v.add(\"Cal\")` throws `UnsupportedOperationException`, printing `LOCKED`.",
    },
    detailedExplanation:
      "`Collections.unmodifiableList` wraps the backing list in a read-only view (reflecting owner mutations -> size `2`) while blocking caller mutations with `UnsupportedOperationException`.",
    optimizedSolution: "// Output: 2 LOCKED",
    relatedConcepts: ["Unmodifiable Collections", "Encapsulation"],
    xpReward: 30,
  },
  {
    id: "q-m07-enc-07",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Vehicle Speedometer & Monotonic Odometer",
    description:
      "Implement an encapsulated `Vehicle` with `private int speed` (clamped `[0, maxSpeed]`), `private final int maxSpeed`, and `private int odometer` (strictly non-decreasing). Support `accel(int d)` (adds `d`, clamped to `maxSpeed`), `brake(int d)` (subtracts `d`, clamped to `0`), and `drive(int hours)` (adds `speed * hours` to `odometer` only if `hours > 0`). Read `maxSpeed`, `q`, and `q` commands (`ACC x`, `BRK x`, `DRV h`), then print `speed odometer`.",
    starterCode: `import java.util.Scanner;

class Vehicle {
    private int speed = 0;
    private final int maxSpeed;
    private int odometer = 0;
    // Constructor, accel, brake, drive, getters
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Vehicle v = new Vehicle(sc.nextInt());
        int q = sc.nextInt();
        // Process commands and print speed odometer
    }
}`,
    inputFormat: "maxSpeed q, followed by q commands (ACC x | BRK x | DRV h)",
    outputFormat: "finalSpeed finalOdometer",
    constraints: "1 <= maxSpeed <= 300, 1 <= q <= 500",
    sampleInput: "120 5\nACC 80\nDRV 2\nACC 70\nBRK 30\nDRV 1",
    sampleOutput: "90 250",
    testCases: [
      { input: "120 5\nACC 80\nDRV 2\nACC 70\nBRK 30\nDRV 1", expectedOutput: "90 250", isHidden: false },
      { input: "100 3\nBRK 50\nDRV -5\nACC 200", expectedOutput: "100 0", isHidden: true },
      { input: "60 2\nACC 40\nDRV 3", expectedOutput: "40 120", isHidden: true },
    ],
    hints: {
      hint1: "In `accel(int d)`: ignore `d < 0`, clamp `speed = Math.min(maxSpeed, speed + d)`.",
      hint2: "In `brake(int d)`: ignore `d < 0`, clamp `speed = Math.max(0, speed - d)`.",
      hint3: "In `drive(int hours)`: only add `speed * hours` if `hours > 0`.",
    },
    detailedExplanation:
      "Clamping speed and guarding odometer updates inside `Vehicle` methods guarantees state invariants hold regardless of caller inputs.",
    optimizedSolution: `import java.util.Scanner;

class Vehicle {
    private int speed = 0;
    private final int maxSpeed;
    private int odometer = 0;

    Vehicle(int maxSpeed) { this.maxSpeed = Math.max(0, maxSpeed); }

    void accel(int d) {
        if (d > 0) speed = Math.min(maxSpeed, speed + d);
    }

    void brake(int d) {
        if (d > 0) speed = Math.max(0, speed - d);
    }

    void drive(int hours) {
        if (hours > 0) odometer += speed * hours;
    }

    int getSpeed() { return speed; }
    int getOdometer() { return odometer; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Vehicle v = new Vehicle(sc.nextInt());
        int q = sc.nextInt();
        for (int i = 0; i < q; i++) {
            String op = sc.next();
            int val = sc.nextInt();
            if (op.equals("ACC")) v.accel(val);
            else if (op.equals("BRK")) v.brake(val);
            else if (op.equals("DRV")) v.drive(val);
        }
        System.out.println(v.getSpeed() + " " + v.getOdometer());
    }
}`,
    relatedConcepts: ["Encapsulation", "State Machines"],
    xpReward: 40,
  },
  {
    id: "q-m07-enc-08",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Encapsulated SafeMatrix with Bounds Protection",
    description:
      "Build `SafeMatrix(int rows, int cols)` hiding `private final int[][] data`. Provide `boolean set(int r, int c, int val)` (returns `false` and ignores out-of-bounds indices) and `int get(int r, int c)` (returns `-1` on out-of-bounds). Read `rows cols q`, then `q` commands (`SET r c val` or `GET r c`). Print the result of every `GET`.",
    starterCode: `import java.util.Scanner;

class SafeMatrix {
    private final int[][] data;
    private final int rows, cols;
    // Constructor, inBounds, set, get
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SafeMatrix m = new SafeMatrix(sc.nextInt(), sc.nextInt());
        int q = sc.nextInt();
        // Execute SET and GET queries
    }
}`,
    inputFormat: "rows cols q, followed by q queries",
    outputFormat: "One integer line per GET query",
    constraints: "1 <= rows, cols <= 100, 1 <= q <= 500",
    sampleInput: "2 3 5\nSET 0 2 42\nSET 5 1 99\nGET 0 2\nGET -1 0\nGET 1 1",
    sampleOutput: "42\n-1\n0",
    testCases: [
      { input: "2 3 5\nSET 0 2 42\nSET 5 1 99\nGET 0 2\nGET -1 0\nGET 1 1", expectedOutput: "42\n-1\n0", isHidden: false },
      { input: "1 1 3\nSET 0 0 7\nGET 0 0\nGET 0 1", expectedOutput: "7\n-1", isHidden: true },
      { input: "2 2 2\nSET 1 1 15\nGET 1 1", expectedOutput: "15", isHidden: true },
    ],
    hints: {
      hint1: "Write `private boolean inBounds(int r, int c)` checking `r >= 0 && r < rows && c >= 0 && c < cols`.",
      hint2: "Use `inBounds` in both `set` and `get`.",
      hint3: "Never expose `data` directly to callers.",
    },
    detailedExplanation:
      "Wrapping raw arrays inside `SafeMatrix` lets the class enforce bounds checking uniformly without exposing the underlying 2D array.",
    optimizedSolution: `import java.util.Scanner;

class SafeMatrix {
    private final int[][] data;
    private final int rows, cols;

    SafeMatrix(int rows, int cols) {
        this.rows = rows;
        this.cols = cols;
        this.data = new int[rows][cols];
    }

    private boolean inBounds(int r, int c) {
        return r >= 0 && r < rows && c >= 0 && c < cols;
    }

    boolean set(int r, int c, int val) {
        if (!inBounds(r, c)) return false;
        data[r][c] = val;
        return true;
    }

    int get(int r, int c) {
        return inBounds(r, c) ? data[r][c] : -1;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SafeMatrix m = new SafeMatrix(sc.nextInt(), sc.nextInt());
        int q = sc.nextInt();
        for (int i = 0; i < q; i++) {
            String op = sc.next();
            if (op.equals("SET")) m.set(sc.nextInt(), sc.nextInt(), sc.nextInt());
            else if (op.equals("GET")) System.out.println(m.get(sc.nextInt(), sc.nextInt()));
        }
    }
}`,
    relatedConcepts: ["Encapsulation", "Bounds Checking"],
    xpReward: 40,
  },
  {
    id: "q-m07-enc-09",
    moduleId: "mod-07",
    topicId: "mod07-encapsulation",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Encapsulation Bypass via Public Mutable List",
    description:
      "`AccessControl` exposes `public List<String> roles`, allowing `main` to inject `\"SUPERADMIN\"` directly (`ac.roles.add(\"SUPERADMIN\")`), bypassing `grantRole` validation! Fix `AccessControl` so `roles` is `private`, `getRoles()` returns an unmodifiable/copied list, and direct mutation throws/fails while valid roles (`USER`, `MOD`) work.",
    starterCode: `import java.util.*;

class AccessControl {
    public List<String> roles = new ArrayList<>();

    void grantRole(String r) {
        if (r.equals("USER") || r.equals("MOD")) roles.add(r);
    }

    List<String> getRoles() {
        return roles;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        AccessControl ac = new AccessControl();
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) ac.grantRole(sc.next());
        try {
            ac.getRoles().add("SUPERADMIN");
        } catch (UnsupportedOperationException ignored) {}
        System.out.println(ac.getRoles().size());
    }
}`,
    inputFormat: "n followed by n candidate role tokens",
    outputFormat: "Count of valid granted roles",
    constraints: "1 <= n <= 100",
    sampleInput: "3\nUSER SUPERADMIN MOD",
    sampleOutput: "2",
    testCases: [
      { input: "3\nUSER SUPERADMIN MOD", expectedOutput: "2", isHidden: false },
      { input: "2\nADMIN ROOT", expectedOutput: "0", isHidden: true },
      { input: "2\nUSER USER", expectedOutput: "2", isHidden: true },
    ],
    hints: {
      hint1: "Change `public List<String> roles` to `private final List<String> roles`.",
      hint2: "In `getRoles()`, return `Collections.unmodifiableList(roles)` (or `List.copyOf(roles)`).",
      hint3: "Then `ac.getRoles().add(\"SUPERADMIN\")` throws `UnsupportedOperationException`, leaving only validated roles.",
    },
    detailedExplanation:
      "Making `roles` `private` and returning `Collections.unmodifiableList(roles)` closes both direct field access and getter mutation leaks.",
    optimizedSolution: `import java.util.*;

class AccessControl {
    private final List<String> roles = new ArrayList<>();

    void grantRole(String r) {
        if (r.equals("USER") || r.equals("MOD")) roles.add(r);
    }

    List<String> getRoles() {
        return Collections.unmodifiableList(roles);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        AccessControl ac = new AccessControl();
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) ac.grantRole(sc.next());
        try {
            ac.getRoles().add("SUPERADMIN");
        } catch (UnsupportedOperationException ignored) {}
        System.out.println(ac.getRoles().size());
    }
}`,
    relatedConcepts: ["Private Fields", "Unmodifiable Views"],
    xpReward: 40,
  },

  // ----------------- mod07-nested-classes (3E, 4M, 2H = 9) -----------------
  {
    id: "q-m07-nest-01",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Static Nested Pair Container",
    description:
      "Define a `static class Pair` inside `Container` with `final int a, b` and `int sum()`. Read `n` pairs `(a b)` from stdin, instantiate `new Container.Pair(a, b)` for each, and print the sum of each pair space-separated.",
    starterCode: `import java.util.Scanner;

class Container {
    // Define static class Pair with a, b and sum()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Read pairs into Container.Pair and print sums
    }
}`,
    inputFormat: "n followed by n pairs of integers",
    outputFormat: "n space-separated sums",
    constraints: "1 <= n <= 100",
    sampleInput: "3\n2 5\n10 -3\n4 4",
    sampleOutput: "7 7 8",
    testCases: [
      { input: "3\n2 5\n10 -3\n4 4", expectedOutput: "7 7 8", isHidden: false },
      { input: "1\n0 9", expectedOutput: "9", isHidden: true },
      { input: "2\n-5 -5\n3 7", expectedOutput: "-10 10", isHidden: true },
    ],
    hints: {
      hint1: "Inside `Container`, declare `static class Pair { final int a, b; ... }`.",
      hint2: "Instantiate via `new Container.Pair(sc.nextInt(), sc.nextInt())`.",
      hint3: "No `Container` instance is needed for a `static` nested class!",
    },
    detailedExplanation:
      "A `static` nested class is scoped inside its outer class namespace (`Container.Pair`) without holding a reference to any `Container` instance.",
    optimizedSolution: `import java.util.Scanner;

class Container {
    static class Pair {
        final int a, b;
        Pair(int a, int b) { this.a = a; this.b = b; }
        int sum() { return a + b; }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            Container.Pair p = new Container.Pair(sc.nextInt(), sc.nextInt());
            System.out.print(p.sum() + (i + 1 < n ? " " : ""));
        }
    }
}`,
    relatedConcepts: ["Static Nested Class"],
    xpReward: 20,
  },
  {
    id: "q-m07-nest-02",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Enclosing Reference in Nested Classes",
    description:
      "Which kind of nested class does NOT hold an implicit reference to an enclosing outer class instance (and therefore avoids memory leaks when kept alive longer than the outer object)?",
    options: [
      "Static nested class",
      "Non-static member inner class",
      "Anonymous inner class created inside an instance method",
      "Local class defined inside an instance method",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Non-static inner classes, local classes in instance methods, and anonymous classes in instance methods all capture `Outer.this`.",
      hint2: "Only a `static` nested class is independent of outer instances.",
      hint3: "Prefer `static` nested classes whenever the nested class doesn't need outer instance fields.",
    },
    detailedExplanation:
      "A `static` nested class has no hidden `this$0` reference to an enclosing instance, preventing accidental memory retention of the outer object.",
    optimizedSolution: "// Correct Answer: Static nested class",
    relatedConcepts: ["Static Nested Class", "Memory Leaks"],
    xpReward: 15,
  },
  {
    id: "q-m07-nest-03",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Inner Class Accessing Private Outer Field",
    description: "What does this snippet output?",
    codeSnippet: `class Vault {
    private int pin = 42;
    class Reader {
        int read(int offset) { return pin + offset; }
    }
}
public class Main {
    public static void main(String[] args) {
        Vault v = new Vault();
        Vault.Reader r = v.new Reader();
        System.out.println(r.read(8));
    }
}`,
    expectedTextAnswer: "50",
    inputFormat: "N/A",
    outputFormat: "Single integer",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A non-static member inner class has full access to ALL members—even `private` fields—of its enclosing `Vault` instance!",
      hint2: "`v.new Reader()` binds `r` to `v`.",
      hint3: "`42 + 8 = 50`.",
    },
    detailedExplanation:
      "Inner classes are members of the outer class and can directly read and modify even `private` fields of their enclosing `Vault` instance.",
    optimizedSolution: "// Output: 50",
    relatedConcepts: ["Member Inner Class", "Private Member Access"],
    xpReward: 20,
  },
  {
    id: "q-m07-nest-04",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Builder Pattern via Static Nested Class",
    description:
      "Complete the `static class Builder` inside `Profile` so `new Profile.Builder(username).role(r).active(a).build()` constructs an immutable `Profile`. Read `username role active(true/false)` and print `<username>|<role>|<active>`.",
    starterCode: `import java.util.Scanner;

class Profile {
    private final String username;
    private final String role;
    private final boolean active;

    private Profile(Builder b) {
        this.username = b.username;
        this.role = b.role;
        this.active = b.active;
    }

    static class Builder {
        private final String username;
        private String role = "GUEST";
        private boolean active = false;

        Builder(String username) { this.username = username; }
        // Implement role(String), active(boolean), and build()
    }

    String summary() { return username + "|" + role + "|" + active; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Profile p = new Profile.Builder(sc.next())
            .role(sc.next())
            .active(sc.nextBoolean())
            .build();
        System.out.println(p.summary());
    }
}`,
    inputFormat: "username role activeBoolean",
    outputFormat: "username|role|active",
    constraints: "Single-token username and role",
    sampleInput: "nina ADMIN true",
    sampleOutput: "nina|ADMIN|true",
    testCases: [
      { input: "nina ADMIN true", expectedOutput: "nina|ADMIN|true", isHidden: false },
      { input: "sam USER false", expectedOutput: "sam|USER|false", isHidden: true },
      { input: "kai MOD true", expectedOutput: "kai|MOD|true", isHidden: true },
    ],
    hints: {
      hint1: "`role(String r)` sets `this.role = r; return this;`.",
      hint2: "`active(boolean a)` sets `this.active = a; return this;`.",
      hint3: "`build()` returns `new Profile(this);`.",
    },
    detailedExplanation:
      "The classic Bloch Builder pattern uses a `public static class Builder` inside the target class so it can invoke the target's `private` constructor.",
    optimizedSolution: `import java.util.Scanner;

class Profile {
    private final String username;
    private final String role;
    private final boolean active;

    private Profile(Builder b) {
        this.username = b.username;
        this.role = b.role;
        this.active = b.active;
    }

    static class Builder {
        private final String username;
        private String role = "GUEST";
        private boolean active = false;

        Builder(String username) { this.username = username; }
        Builder role(String role) { this.role = role; return this; }
        Builder active(boolean active) { this.active = active; return this; }
        Profile build() { return new Profile(this); }
    }

    String summary() { return username + "|" + role + "|" + active; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Profile p = new Profile.Builder(sc.next())
            .role(sc.next())
            .active(sc.nextBoolean())
            .build();
        System.out.println(p.summary());
    }
}`,
    relatedConcepts: ["Builder Pattern", "Static Nested Class"],
    xpReward: 30,
  },
  {
    id: "q-m07-nest-05",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Private Static Node Inside LinkedIntList",
    description:
      "Implement `LinkedIntList` containing a `private static class Node { int val; Node next; }` with `addLast(int val)` and `printAll()`. Read `n` followed by `n` integers, append each to the list, and print space-separated elements.",
    starterCode: `import java.util.Scanner;

class LinkedIntList {
    private static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }
    private Node head, tail;
    // Implement addLast(int) and printAll()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        LinkedIntList list = new LinkedIntList();
        for (int i = 0; i < n; i++) list.addLast(sc.nextInt());
        list.printAll();
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Space-separated elements",
    constraints: "1 <= n <= 1000",
    sampleInput: "4\n10 20 30 40",
    sampleOutput: "10 20 30 40",
    testCases: [
      { input: "4\n10 20 30 40", expectedOutput: "10 20 30 40", isHidden: false },
      { input: "1\n99", expectedOutput: "99", isHidden: true },
      { input: "3\n-1 0 1", expectedOutput: "-1 0 1", isHidden: true },
    ],
    hints: {
      hint1: "When `head == null`, set both `head = tail = new Node(val)`.",
      hint2: "Otherwise set `tail.next = new Node(val); tail = tail.next;`.",
      hint3: "Making `Node` `private static` hides internal structure from callers and avoids outer-instance overhead per node.",
    },
    detailedExplanation:
      "`private static class Node` is the standard Java idiom for internal data structure nodes (like `java.util.LinkedList.Node`).",
    optimizedSolution: `import java.util.Scanner;

class LinkedIntList {
    private static class Node {
        int val;
        Node next;
        Node(int val) { this.val = val; }
    }
    private Node head, tail;

    void addLast(int val) {
        Node node = new Node(val);
        if (head == null) {
            head = tail = node;
        } else {
            tail.next = node;
            tail = node;
        }
    }

    void printAll() {
        StringBuilder sb = new StringBuilder();
        Node cur = head;
        while (cur != null) {
            if (cur != head) sb.append(' ');
            sb.append(cur.val);
            cur = cur.next;
        }
        System.out.println(sb.toString());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        LinkedIntList list = new LinkedIntList();
        for (int i = 0; i < n; i++) list.addLast(sc.nextInt());
        list.printAll();
    }
}`,
    relatedConcepts: ["Private Static Nested Class", "Linked List"],
    xpReward: 30,
  },
  {
    id: "q-m07-nest-06",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Effectively Final Capture in Anonymous Class",
    description:
      "The program creates `n` anonymous `Runnable` tasks in a loop, attempting to print each task's 1-based index `idx`, but fails to compile because `idx` is mutated (`idx++`), violating Java's effectively-final rule! Fix it so tasks print `1..n` space-separated.",
    starterCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Runnable[] tasks = new Runnable[n];
        int idx = 1;
        for (int i = 0; i < n; i++) {
            tasks[i] = new Runnable() {
                public void run() {
                    System.out.print(idx + " ");
                }
            };
            idx++;
        }
        for (Runnable r : tasks) r.run();
    }
}`,
    inputFormat: "Integer n",
    outputFormat: "1 2 ... n",
    constraints: "1 <= n <= 50",
    sampleInput: "4",
    sampleOutput: "1 2 3 4",
    testCases: [
      { input: "4", expectedOutput: "1 2 3 4", isHidden: false },
      { input: "1", expectedOutput: "1", isHidden: true },
      { input: "3", expectedOutput: "1 2 3", isHidden: true },
    ],
    hints: {
      hint1: "Local variables referenced from an anonymous or local class must be `final` or effectively `final`.",
      hint2: "Create a fresh per-iteration variable: `final int taskNum = idx;` inside the `for` loop.",
      hint3: "Reference `taskNum` inside `run()` instead of `idx`.",
    },
    detailedExplanation:
      "Anonymous and local classes capture local variables by value, requiring them to be effectively final. Copying `idx` into `final int taskNum = idx;` inside the loop satisfies the rule.",
    optimizedSolution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Runnable[] tasks = new Runnable[n];
        int idx = 1;
        for (int i = 0; i < n; i++) {
            final int taskNum = idx;
            tasks[i] = new Runnable() {
                public void run() {
                    System.out.print(taskNum + (taskNum < n ? " " : ""));
                }
            };
            idx++;
        }
        for (Runnable r : tasks) r.run();
    }
}`,
    relatedConcepts: ["Effectively Final", "Anonymous Inner Class"],
    xpReward: 30,
  },
  {
    id: "q-m07-nest-07",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Instantiating Member Inner Class from Static Main",
    description:
      "This program fails to compile because `main` tries `new Shop.Receipt(x)` when `Receipt` is a NON-static inner class of `Shop` (needing `Shop.discount` from a `Shop` instance). Fix the instantiation in `main` so it applies `Shop`'s discount.",
    starterCode: `import java.util.Scanner;

class Shop {
    private final int discount;
    Shop(int discount) { this.discount = discount; }

    class Receipt {
        int price;
        Receipt(int price) { this.price = price; }
        int finalPrice() { return Math.max(0, price - discount); }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int discount = sc.nextInt();
        int price = sc.nextInt();
        Shop.Receipt r = new Shop.Receipt(price);
        System.out.println(r.finalPrice());
    }
}`,
    inputFormat: "Two integers: discount price",
    outputFormat: "max(0, price - discount)",
    constraints: "0 <= discount, price <= 10000",
    sampleInput: "15 100",
    sampleOutput: "85",
    testCases: [
      { input: "15 100", expectedOutput: "85", isHidden: false },
      { input: "50 30", expectedOutput: "0", isHidden: true },
      { input: "0 42", expectedOutput: "42", isHidden: true },
    ],
    hints: {
      hint1: "A non-static inner class cannot be created with `new Shop.Receipt(...)`.",
      hint2: "First create `Shop shop = new Shop(discount);`.",
      hint3: "Then instantiate the inner class via `shop.new Receipt(price)`.",
    },
    detailedExplanation:
      "Non-static inner classes require an enclosing instance (`shop.new Receipt(price)`) so they can bind their implicit reference to `Shop` and access `discount`.",
    optimizedSolution: `import java.util.Scanner;

class Shop {
    private final int discount;
    Shop(int discount) { this.discount = discount; }

    class Receipt {
        int price;
        Receipt(int price) { this.price = price; }
        int finalPrice() { return Math.max(0, price - discount); }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int discount = sc.nextInt();
        int price = sc.nextInt();
        Shop shop = new Shop(discount);
        Shop.Receipt r = shop.new Receipt(price);
        System.out.println(r.finalPrice());
    }
}`,
    relatedConcepts: ["Member Inner Class", "Outer.new Inner()"],
    xpReward: 25,
  },
  {
    id: "q-m07-nest-08",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Task Scheduler Using Anonymous Comparator",
    description:
      "Read `n` tasks, each with `priority` (int, lower number = higher urgency) and `name` (String). Using an anonymous inner class implementing `Comparator<Task>`, sort tasks by `priority` ascending, breaking ties by `name` ascending, and print `<priority> <name>` per line.",
    starterCode: `import java.util.*;

public class Main {
    static class Task {
        final int priority;
        final String name;
        Task(int p, String n) { priority = p; name = n; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Task[] tasks = new Task[n];
        for (int i = 0; i < n; i++) tasks[i] = new Task(sc.nextInt(), sc.next());
        // Sort using anonymous Comparator<Task> class and print
    }
}`,
    inputFormat: "n followed by n lines of (priority name)",
    outputFormat: "Sorted tasks one per line: priority name",
    constraints: "1 <= n <= 500",
    sampleInput: "4\n2 Backup\n1 CrashFix\n2 Alerts\n1 Auth",
    sampleOutput: "1 Auth\n1 CrashFix\n2 Alerts\n2 Backup",
    testCases: [
      { input: "4\n2 Backup\n1 CrashFix\n2 Alerts\n1 Auth", expectedOutput: "1 Auth\n1 CrashFix\n2 Alerts\n2 Backup", isHidden: false },
      { input: "2\n5 Zeta\n5 Alpha", expectedOutput: "5 Alpha\n5 Zeta", isHidden: true },
      { input: "1\n3 Deploy", expectedOutput: "3 Deploy", isHidden: true },
    ],
    hints: {
      hint1: "Write `new Comparator<Task>() { public int compare(Task a, Task b) { ... } }`.",
      hint2: "Compare `Integer.compare(a.priority, b.priority)` first.",
      hint3: "If equal (`0`), return `a.name.compareTo(b.name)`.",
    },
    detailedExplanation:
      "Anonymous inner classes allow one-off interface implementations inline; `Comparator<Task>` cleanly encapsulates multi-key priority ordering.",
    optimizedSolution: `import java.util.*;

public class Main {
    static class Task {
        final int priority;
        final String name;
        Task(int p, String n) { priority = p; name = n; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Task[] tasks = new Task[n];
        for (int i = 0; i < n; i++) tasks[i] = new Task(sc.nextInt(), sc.next());
        Arrays.sort(tasks, new Comparator<Task>() {
            @Override
            public int compare(Task a, Task b) {
                int c = Integer.compare(a.priority, b.priority);
                return c != 0 ? c : a.name.compareTo(b.name);
            }
        });
        for (Task t : tasks) System.out.println(t.priority + " " + t.name);
    }
}`,
    relatedConcepts: ["Anonymous Inner Class", "Comparator"],
    xpReward: 40,
  },
  {
    id: "q-m07-nest-09",
    moduleId: "mod-07",
    topicId: "mod07-nested-classes",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Custom Reverse Iterator Inner Class",
    description:
      "Implement `IntBag` storing `private final int[] items` and a non-static inner class `ReverseIterator` (with `boolean hasNext()` and `int next()`) that traverses `items` from the last index down to `0` using its access to the private `items` field. Read `n` and `n` ints, then iterate via `bag.reverseIterator()` and print space-separated.",
    starterCode: `import java.util.Scanner;

class IntBag {
    private final int[] items;
    IntBag(int[] items) { this.items = items; }
    // Define inner class ReverseIterator and reverseIterator() factory
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        IntBag bag = new IntBag(arr);
        // Traverse using bag.reverseIterator()
    }
}`,
    inputFormat: "n followed by n integers",
    outputFormat: "Elements in reverse order space-separated",
    constraints: "1 <= n <= 500",
    sampleInput: "4\n5 10 15 20",
    sampleOutput: "20 15 10 5",
    testCases: [
      { input: "4\n5 10 15 20", expectedOutput: "20 15 10 5", isHidden: false },
      { input: "1\n7", expectedOutput: "7", isHidden: true },
      { input: "3\n-1 0 1", expectedOutput: "1 0 -1", isHidden: true },
    ],
    hints: {
      hint1: "Inside `ReverseIterator`, initialize `private int cursor = items.length - 1;`.",
      hint2: "`hasNext()` returns `cursor >= 0`.",
      hint3: "`next()` returns `items[cursor--]`.",
    },
    detailedExplanation:
      "Iterators are the textbook use case for non-static member inner classes: each `ReverseIterator` needs direct access to the enclosing `IntBag`'s private `items` array.",
    optimizedSolution: `import java.util.Scanner;

class IntBag {
    private final int[] items;
    IntBag(int[] items) { this.items = items; }

    class ReverseIterator {
        private int cursor = items.length - 1;
        boolean hasNext() { return cursor >= 0; }
        int next() { return items[cursor--]; }
    }

    ReverseIterator reverseIterator() { return new ReverseIterator(); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        IntBag bag = new IntBag(arr);
        IntBag.ReverseIterator it = bag.reverseIterator();
        StringBuilder sb = new StringBuilder();
        while (it.hasNext()) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(it.next());
        }
        System.out.println(sb.toString());
    }
}`,
    relatedConcepts: ["Member Inner Class", "Iterator Pattern"],
    xpReward: 45,
  },

  // =========================================================================
  // MODULE 08: INHERITANCE & POLYMORPHISM
  // =========================================================================

  // ----------------- mod08-inheritance-basics (2E, 4M, 3H = 9) -----------------
  {
    id: "q-m08-inh-01",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Animal and Dog Single Inheritance",
    description:
      "Create a base class `Animal` with `protected String name` and a subclass `Dog extends Animal` adding `String breed`. Read `name` and `breed` from stdin and print `<name> (<breed>)`.",
    starterCode: `import java.util.Scanner;

class Animal {
    protected String name;
}

class Dog extends Animal {
    String breed;
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Create Dog, set name and breed, and print "<name> (<breed>)"
    }
}`,
    inputFormat: "Two tokens: name breed",
    outputFormat: "name (breed)",
    constraints: "Single-token name and breed",
    sampleInput: "Rex Husky",
    sampleOutput: "Rex (Husky)",
    testCases: [
      { input: "Rex Husky", expectedOutput: "Rex (Husky)", isHidden: false },
      { input: "Luna Beagle", expectedOutput: "Luna (Beagle)", isHidden: true },
      { input: "Max Poodle", expectedOutput: "Max (Poodle)", isHidden: true },
    ],
    hints: {
      hint1: "`Dog` inherits `name` directly from `Animal`.",
      hint2: "Instantiate `Dog d = new Dog();`.",
      hint3: "Set `d.name = sc.next(); d.breed = sc.next();` and print `d.name + \" (\" + d.breed + \")\"`.",
    },
    detailedExplanation:
      "Using `extends`, `Dog` inherits `protected String name` from `Animal` while adding its own specialized `breed` field.",
    optimizedSolution: `import java.util.Scanner;

class Animal {
    protected String name;
}

class Dog extends Animal {
    String breed;
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Dog d = new Dog();
        d.name = sc.next();
        d.breed = sc.next();
        System.out.println(d.name + " (" + d.breed + ")");
    }
}`,
    relatedConcepts: ["extends", "Single Inheritance"],
    xpReward: 20,
  },
  {
    id: "q-m08-inh-02",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Why Java Forbids Multiple Class Inheritance",
    description:
      "Why does Java allow a class to `extends` at most ONE superclass while allowing it to `implements` multiple interfaces?",
    options: [
      "To avoid the Diamond Problem ambiguity in inheriting conflicting state and method implementations",
      "Because the JVM stack can only hold one class pointer per thread",
      "Because constructors cannot be overloaded if two superclasses exist",
      "Because interfaces cannot contain any methods",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think about what happens if classes `B` and `C` both extend `A` with different fields/implementations, and `D` tried to extend both `B` and `C`.",
      hint2: "This classic ambiguity is called the Diamond Problem.",
      hint3: "Java keeps class inheritance strictly single-parent to avoid state and dispatch ambiguity.",
    },
    detailedExplanation:
      "Single class inheritance eliminates the Diamond Problem for inherited state (`fields`) and constructor chains, while multiple interfaces let types adopt multiple contracts.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Diamond Problem", "Single Inheritance"],
    xpReward: 15,
  },
  {
    id: "q-m08-inh-03",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Employee and Manager Total Compensation",
    description:
      "Complete `Employee` (holding `protected int baseSalary`) and `Manager extends Employee` (adding `int bonus` and `int totalPay()`). Read `base` and `bonus` from stdin and print `totalPay()`.",
    starterCode: `import java.util.Scanner;

class Employee {
    protected int baseSalary;
    Employee(int baseSalary) { this.baseSalary = baseSalary; }
    int totalPay() { return baseSalary; }
}

class Manager extends Employee {
    private int bonus;
    // Add constructor and override totalPay()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Manager m = new Manager(sc.nextInt(), sc.nextInt());
        System.out.println(m.totalPay());
    }
}`,
    inputFormat: "Two integers: baseSalary bonus",
    outputFormat: "baseSalary + bonus",
    constraints: "0 <= baseSalary, bonus <= 10^6",
    sampleInput: "80000 15000",
    sampleOutput: "95000",
    testCases: [
      { input: "80000 15000", expectedOutput: "95000", isHidden: false },
      { input: "50000 0", expectedOutput: "50000", isHidden: true },
      { input: "120000 30000", expectedOutput: "150000", isHidden: true },
    ],
    hints: {
      hint1: "`Manager(int baseSalary, int bonus)` should call `super(baseSalary);` first.",
      hint2: "Store `this.bonus = bonus;`.",
      hint3: "Override `totalPay()` to return `baseSalary + bonus` (or `super.totalPay() + bonus`).",
    },
    detailedExplanation:
      "`Manager` reuses `Employee`'s `baseSalary` initialization via `super(baseSalary)` and specializes `totalPay()`.",
    optimizedSolution: `import java.util.Scanner;

class Employee {
    protected int baseSalary;
    Employee(int baseSalary) { this.baseSalary = baseSalary; }
    int totalPay() { return baseSalary; }
}

class Manager extends Employee {
    private final int bonus;
    Manager(int baseSalary, int bonus) {
        super(baseSalary);
        this.bonus = bonus;
    }
    @Override
    int totalPay() { return super.totalPay() + bonus; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Manager m = new Manager(sc.nextInt(), sc.nextInt());
        System.out.println(m.totalPay());
    }
}`,
    relatedConcepts: ["Inheritance", "Subclass Specialization"],
    xpReward: 25,
  },
  {
    id: "q-m08-inh-04",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "IS-A Hierarchy and instanceof Checks",
    description: "What does this snippet output?",
    codeSnippet: `class Vehicle {}
class Car extends Vehicle {}
class ElectricCar extends Car {}

public class Main {
    public static void main(String[] args) {
        Vehicle v = new Car();
        System.out.println((v instanceof Vehicle) + " " + (v instanceof Car) + " " + (v instanceof ElectricCar));
    }
}`,
    expectedTextAnswer: "true true false",
    inputFormat: "N/A",
    outputFormat: "Three space-separated booleans",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`instanceof` checks the RUNTIME object (`new Car()`), not the reference type (`Vehicle`).",
      hint2: "A `Car` IS-A `Vehicle` (`true`) and IS-A `Car` (`true`).",
      hint3: "A `Car` is NOT an `ElectricCar` (`false`).",
    },
    detailedExplanation:
      "`v` points to a runtime `Car` instance, which is an instance of `Car` and its ancestor `Vehicle`, but not its subclass `ElectricCar`.",
    optimizedSolution: "// Output: true true false",
    relatedConcepts: ["IS-A Relationship", "instanceof"],
    xpReward: 20,
  },
  {
    id: "q-m08-inh-05",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Private Superclass Field Access Fix",
    description:
      "The `SavingsAccount` subclass fails to compile because it directly reads `balance`, which is `private` in `Account`. Fix `Account` and `SavingsAccount` so `applyInterest(int pct)` adds `balance * pct / 100` to `balance` and prints the new balance.",
    starterCode: `import java.util.Scanner;

class Account {
    private int balance;
    Account(int balance) { this.balance = balance; }
    int getBalance() { return balance; }
}

class SavingsAccount extends Account {
    SavingsAccount(int balance) { super(balance); }
    void applyInterest(int pct) {
        balance += (balance * pct) / 100;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SavingsAccount sa = new SavingsAccount(sc.nextInt());
        sa.applyInterest(sc.nextInt());
        System.out.println(sa.getBalance());
    }
}`,
    inputFormat: "Two integers: initialBalance interestPercent",
    outputFormat: "Updated balance",
    constraints: "0 <= initialBalance <= 10^6, 0 <= interestPercent <= 100",
    sampleInput: "1000 5",
    sampleOutput: "1050",
    testCases: [
      { input: "1000 5", expectedOutput: "1050", isHidden: false },
      { input: "250 10", expectedOutput: "275", isHidden: true },
      { input: "99 1", expectedOutput: "99", isHidden: true },
    ],
    hints: {
      hint1: "`private` fields in a parent class are NOT directly accessible by subclasses!",
      hint2: "Either make `balance` `protected` OR provide a `protected void deposit(int amt)` method in `Account`.",
      hint3: "Using `protected` (or a protected mutator) lets `SavingsAccount` update the balance cleanly.",
    },
    detailedExplanation:
      "Subclasses inherit `private` fields in memory layout, but cannot name them directly; `protected` visibility or a `protected` helper method grants controlled subclass access.",
    optimizedSolution: `import java.util.Scanner;

class Account {
    private int balance;
    Account(int balance) { this.balance = balance; }
    int getBalance() { return balance; }
    protected void credit(int amt) { balance += amt; }
}

class SavingsAccount extends Account {
    SavingsAccount(int balance) { super(balance); }
    void applyInterest(int pct) {
        credit((getBalance() * pct) / 100);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SavingsAccount sa = new SavingsAccount(sc.nextInt());
        sa.applyInterest(sc.nextInt());
        System.out.println(sa.getBalance());
    }
}`,
    relatedConcepts: ["private vs protected", "Subclass Access"],
    xpReward: 25,
  },
  {
    id: "q-m08-inh-06",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Multilevel Inheritance: Polygon -> Rectangle -> Square",
    description:
      "Implement a 3-level hierarchy: `Polygon` (holds `int sides`), `Rectangle extends Polygon` (adds `width, height`, `area()`, `perimeter()`), and `Square extends Rectangle` (constructor `Square(int s)` calling `super(s, s)`). Read `s` from stdin and print `<sides> <perimeter> <area>`.",
    starterCode: `import java.util.Scanner;

class Polygon {
    final int sides;
    Polygon(int sides) { this.sides = sides; }
}

// Define Rectangle extends Polygon, and Square extends Rectangle

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int s = sc.nextInt();
        // Instantiate Square(s) and print sides, perimeter, area
    }
}`,
    inputFormat: "Integer side length s",
    outputFormat: "4 perimeter area",
    constraints: "1 <= s <= 10000",
    sampleInput: "5",
    sampleOutput: "4 20 25",
    testCases: [
      { input: "5", expectedOutput: "4 20 25", isHidden: false },
      { input: "1", expectedOutput: "4 4 1", isHidden: true },
      { input: "12", expectedOutput: "4 48 144", isHidden: true },
    ],
    hints: {
      hint1: "`Rectangle(int w, int h)` calls `super(4);`.",
      hint2: "`Rectangle` defines `int area() { return width * height; }` and `int perimeter() { return 2 * (width + height); }`.",
      hint3: "`Square(int s)` calls `super(s, s);` and inherits `sides`, `perimeter()`, and `area()`.",
    },
    detailedExplanation:
      "Multilevel inheritance passes `sides = 4` from `Polygon`, geometric formulas from `Rectangle`, and equal-side constraint from `Square`.",
    optimizedSolution: `import java.util.Scanner;

class Polygon {
    final int sides;
    Polygon(int sides) { this.sides = sides; }
}

class Rectangle extends Polygon {
    final int width, height;
    Rectangle(int width, int height) {
        super(4);
        this.width = width;
        this.height = height;
    }
    int area() { return width * height; }
    int perimeter() { return 2 * (width + height); }
}

class Square extends Rectangle {
    Square(int s) { super(s, s); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Square sq = new Square(sc.nextInt());
        System.out.println(sq.sides + " " + sq.perimeter() + " " + sq.area());
    }
}`,
    relatedConcepts: ["Multilevel Inheritance", "IS-A Hierarchy"],
    xpReward: 30,
  },
  {
    id: "q-m08-inh-07",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Mixed Staff Payroll Calculator",
    description:
      "Model `Staff` (with `String name` and `int pay()`), `FullTimeStaff extends Staff` (`monthlySalary`), and `ContractorStaff extends Staff` (`hourlyRate, hours`). Read `n` followed by `n` lines: `FT name salary` or `CT name rate hours`. Store all in a `Staff[]` and print `<name>:<pay>` per line, then `TOTAL <sum>`.",
    starterCode: `import java.util.Scanner;

class Staff {
    final String name;
    Staff(String name) { this.name = name; }
    int pay() { return 0; }
}

// Define FullTimeStaff and ContractorStaff

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Staff[] staff = new Staff[n];
        // Read staff records, print each pay and TOTAL
    }
}`,
    inputFormat: "n followed by n lines of (FT name salary | CT name rate hours)",
    outputFormat: "n lines of name:pay, then TOTAL sum",
    constraints: "1 <= n <= 200",
    sampleInput: "3\nFT Alice 5000\nCT Bob 50 40\nFT Cara 4500",
    sampleOutput: "Alice:5000\nBob:2000\nCara:4500\nTOTAL 11500",
    testCases: [
      { input: "3\nFT Alice 5000\nCT Bob 50 40\nFT Cara 4500", expectedOutput: "Alice:5000\nBob:2000\nCara:4500\nTOTAL 11500", isHidden: false },
      { input: "2\nCT Dan 100 0\nCT Eve 25 10", expectedOutput: "Dan:0\nEve:250\nTOTAL 250", isHidden: true },
      { input: "1\nFT Solo 3000", expectedOutput: "Solo:3000\nTOTAL 3000", isHidden: true },
    ],
    hints: {
      hint1: "Both `FullTimeStaff` and `ContractorStaff` extend `Staff` so both fit inside `Staff[]`.",
      hint2: "`ContractorStaff.pay()` returns `hourlyRate * hours`.",
      hint3: "Loop over `Staff s : staff`, print `s.name + \":\" + s.pay()`, and accumulate `long total`.",
    },
    detailedExplanation:
      "Inheritance lets heterogeneous employee types be stored uniformly in a `Staff[]` array and processed through a single loop.",
    optimizedSolution: `import java.util.Scanner;

class Staff {
    final String name;
    Staff(String name) { this.name = name; }
    int pay() { return 0; }
}

class FullTimeStaff extends Staff {
    private final int salary;
    FullTimeStaff(String name, int salary) { super(name); this.salary = salary; }
    @Override int pay() { return salary; }
}

class ContractorStaff extends Staff {
    private final int rate, hours;
    ContractorStaff(String name, int rate, int hours) {
        super(name);
        this.rate = rate;
        this.hours = hours;
    }
    @Override int pay() { return rate * hours; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Staff[] staff = new Staff[n];
        for (int i = 0; i < n; i++) {
            String kind = sc.next();
            if (kind.equals("FT")) staff[i] = new FullTimeStaff(sc.next(), sc.nextInt());
            else staff[i] = new ContractorStaff(sc.next(), sc.nextInt(), sc.nextInt());
        }
        long total = 0;
        for (Staff s : staff) {
            int p = s.pay();
            total += p;
            System.out.println(s.name + ":" + p);
        }
        System.out.println("TOTAL " + total);
    }
}`,
    relatedConcepts: ["Inheritance", "Heterogeneous Array"],
    xpReward: 40,
  },
  {
    id: "q-m08-inh-08",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "ADVANCED",
    format: "FIND_ERROR",
    title: "Unsafe Downcast Causing ClassCastException",
    description:
      "This program reads `n` notifications (`EMAIL` or `SMS`) into `Notification[]`, then tries to count how many are `EmailNotification` by blindly downcasting `(EmailNotification) notif` — crashing with `ClassCastException` whenever an `SmsNotification` appears! Fix the downcast with `instanceof`.",
    starterCode: `import java.util.Scanner;

class Notification {}
class EmailNotification extends Notification {
    boolean urgent;
    EmailNotification(boolean urgent) { this.urgent = urgent; }
}
class SmsNotification extends Notification {}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Notification[] items = new Notification[n];
        for (int i = 0; i < n; i++) {
            String t = sc.next();
            if (t.equals("EMAIL")) items[i] = new EmailNotification(sc.nextBoolean());
            else items[i] = new SmsNotification();
        }
        int urgentEmails = 0;
        for (Notification item : items) {
            EmailNotification em = (EmailNotification) item;
            if (em.urgent) urgentEmails++;
        }
        System.out.println(urgentEmails);
    }
}`,
    inputFormat: "n followed by n lines of (EMAIL true|false | SMS)",
    outputFormat: "Count of urgent EmailNotifications",
    constraints: "1 <= n <= 200",
    sampleInput: "3\nEMAIL true\nSMS\nEMAIL false",
    sampleOutput: "1",
    testCases: [
      { input: "3\nEMAIL true\nSMS\nEMAIL false", expectedOutput: "1", isHidden: false },
      { input: "2\nSMS\nSMS", expectedOutput: "0", isHidden: true },
      { input: "2\nEMAIL true\nEMAIL true", expectedOutput: "2", isHidden: true },
    ],
    hints: {
      hint1: "Downcasting `(EmailNotification) item` fails at runtime if `item` is actually an `SmsNotification`.",
      hint2: "Guard the downcast with `if (item instanceof EmailNotification em)` (Java 16+ pattern matching) or `instanceof` + cast.",
      hint3: "Only increment `urgentEmails` when `em.urgent` is true.",
    },
    detailedExplanation:
      "Always guard downcasts with `instanceof` (or pattern matching `item instanceof EmailNotification em`) to prevent `ClassCastException` on mixed hierarchies.",
    optimizedSolution: `import java.util.Scanner;

class Notification {}
class EmailNotification extends Notification {
    boolean urgent;
    EmailNotification(boolean urgent) { this.urgent = urgent; }
}
class SmsNotification extends Notification {}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Notification[] items = new Notification[n];
        for (int i = 0; i < n; i++) {
            String t = sc.next();
            if (t.equals("EMAIL")) items[i] = new EmailNotification(sc.nextBoolean());
            else items[i] = new SmsNotification();
        }
        int urgentEmails = 0;
        for (Notification item : items) {
            if (item instanceof EmailNotification em && em.urgent) {
                urgentEmails++;
            }
        }
        System.out.println(urgentEmails);
    }
}`,
    relatedConcepts: ["Downcasting", "ClassCastException", "instanceof"],
    xpReward: 40,
  },
  {
    id: "q-m08-inh-09",
    moduleId: "mod-08",
    topicId: "mod08-inheritance-basics",
    difficulty: "ADVANCED",
    format: "MCQ",
    title: "Composition (HAS-A) vs Inheritance (IS-A)",
    description:
      "You need a `BoundedStack` with `push()`, `pop()`, and `size()`. Why should `BoundedStack` use composition (holding a `private final ArrayDeque` field) instead of `extends ArrayList`?",
    options: [
      "`BoundedStack` IS NOT an `ArrayList`; extending `ArrayList` exposes unwanted methods like `add(index, elem)` and `clear()` that break stack invariants",
      "Because `ArrayList` is declared `final` in the JDK and cannot be extended",
      "Because composition makes `BoundedStack` automatically thread-safe",
      "Because inheritance uses twice as much stack memory per method call",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Classic JDK anti-pattern: `java.util.Stack extends Vector`, allowing callers to insert/remove at arbitrary indices!",
      hint2: "Use inheritance ONLY for genuine IS-A relationships obeying Liskov Substitution.",
      hint3: "Composition hides internal representation and exposes only stack operations.",
    },
    detailedExplanation:
      "Composition (`HAS-A`) prevents leaking superclass methods that could violate invariants (unlike `java.util.Stack extends Vector`), upholding encapsulation and Liskov Substitution.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Composition over Inheritance", "Liskov Substitution"],
    xpReward: 35,
  },

  // ----------------- mod08-super-keyword (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m08-sup-01",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Delegating to Parent Constructor via super(name)",
    description:
      "Define `Person` with `final String name` initialized by `Person(String name)`, and `Learner extends Person` adding `final int score` initialized by `Learner(String name, int score)` using `super(name)`. Read `name` and `score` and print `<name>:<score>`.",
    starterCode: `import java.util.Scanner;

class Person {
    final String name;
    Person(String name) { this.name = name; }
}

class Learner extends Person {
    final int score;
    // Add Learner(String name, int score) calling super(name)
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Learner l = new Learner(sc.next(), sc.nextInt());
        System.out.println(l.name + ":" + l.score);
    }
}`,
    inputFormat: "name score",
    outputFormat: "name:score",
    constraints: "Single-token name, 0 <= score <= 100",
    sampleInput: "Owen 94",
    sampleOutput: "Owen:94",
    testCases: [
      { input: "Owen 94", expectedOutput: "Owen:94", isHidden: false },
      { input: "Mia 100", expectedOutput: "Mia:100", isHidden: true },
      { input: "Eli 72", expectedOutput: "Eli:72", isHidden: true },
    ],
    hints: {
      hint1: "`Person` has no no-arg constructor, so `Learner` MUST explicitly call `super(name);`.",
      hint2: "`super(name);` must be the first line of `Learner(String name, int score)`.",
      hint3: "Then assign `this.score = score;`.",
    },
    detailedExplanation:
      "`super(name)` invokes the superclass constructor to initialize inherited `final` fields before the subclass initializes its own fields.",
    optimizedSolution: `import java.util.Scanner;

class Person {
    final String name;
    Person(String name) { this.name = name; }
}

class Learner extends Person {
    final int score;
    Learner(String name, int score) {
        super(name);
        this.score = score;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Learner l = new Learner(sc.next(), sc.nextInt());
        System.out.println(l.name + ":" + l.score);
    }
}`,
    relatedConcepts: ["super()", "Constructor Chaining"],
    xpReward: 20,
  },
  {
    id: "q-m08-sup-02",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Implicit super() When Parent Lacks No-Arg Constructor",
    description:
      "Given `class Base { Base(int x) {} }` and `class Sub extends Base { Sub() {} }`, what happens at compile time?",
    options: [
      "Compilation fails because `Sub()` implicitly inserts `super()`, which does not exist in `Base`",
      "Compilation succeeds and passes `0` to `Base(int x)`",
      "Compilation succeeds and skips `Base`'s constructor",
      "`Sub()` throws `InstantiationError` at runtime",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "If a constructor doesn't start with `super(...)` or `this(...)`, `javac` inserts `super()`.",
      hint2: "Since `Base` defines `Base(int x)`, `Base` has NO default no-arg constructor.",
      hint3: "`Sub()` must explicitly call `super(someInt)`.",
    },
    detailedExplanation:
      "Every constructor without an explicit `this(...)` or `super(...)` receives an implicit `super()`. When the superclass lacks a no-arg constructor, compilation fails unless `super(args)` is specified.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Implicit super()", "Constructor Rules"],
    xpReward: 15,
  },
  {
    id: "q-m08-sup-03",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Accessing Shadowed Parent Field with super",
    description: "What does this snippet output?",
    codeSnippet: `class Parent { int code = 10; }
class Child extends Parent {
    int code = 20;
    void show() {
        int code = 30;
        System.out.println(code + " " + this.code + " " + super.code);
    }
}
public class Main {
    public static void main(String[] args) { new Child().show(); }
}`,
    expectedTextAnswer: "30 20 10",
    inputFormat: "N/A",
    outputFormat: "Three space-separated integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Local `code` shadows `this.code` -> `30`.",
      hint2: "`this.code` refers to `Child`'s field -> `20`.",
      hint3: "`super.code` accesses `Parent`'s hidden field -> `10`.",
    },
    detailedExplanation:
      "`super.field` bypasses field hiding in the subclass to read the superclass's declaration directly.",
    optimizedSolution: "// Output: 30 20 10",
    relatedConcepts: ["super.field", "Field Hiding"],
    xpReward: 20,
  },
  {
    id: "q-m08-sup-04",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Extending Parent Method Behavior with super.format()",
    description:
      "Complete `TaggedLogger extends Logger` so its overridden `format(String msg)` delegates to `super.format(msg)` and prepends `[<tag>] ` in front of the parent's output. Read `tag` and `msg` (rest of line) and print `logger.format(msg)`.",
    starterCode: `import java.util.Scanner;

class Logger {
    String format(String msg) {
        return "[INFO] " + msg;
    }
}

class TaggedLogger extends Logger {
    private final String tag;
    TaggedLogger(String tag) { this.tag = tag; }

    @Override
    String format(String msg) {
        // Call super.format(msg) and prepend "[" + tag + "] "
        return "";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String tag = sc.next();
        String msg = sc.nextLine().trim();
        Logger logger = new TaggedLogger(tag);
        System.out.println(logger.format(msg));
    }
}`,
    inputFormat: "tag followed by message on the same line",
    outputFormat: "[tag] [INFO] msg",
    constraints: "1 <= tag.length(), msg.length() <= 200",
    sampleInput: "AUTH User signed in",
    sampleOutput: "[AUTH] [INFO] User signed in",
    testCases: [
      { input: "AUTH User signed in", expectedOutput: "[AUTH] [INFO] User signed in", isHidden: false },
      { input: "DB Connection ready", expectedOutput: "[DB] [INFO] Connection ready", isHidden: true },
      { input: "API OK", expectedOutput: "[API] [INFO] OK", isHidden: true },
    ],
    hints: {
      hint1: "Call `super.format(msg)` instead of duplicating `\"[INFO] \" + msg`.",
      hint2: "Prepend `\"[\" + tag + \"] \" + super.format(msg)`.",
      hint3: "Dynamic dispatch invokes `TaggedLogger.format` even via a `Logger` reference.",
    },
    detailedExplanation:
      "Calling `super.format(msg)` extends superclass behavior rather than replacing or duplicating it.",
    optimizedSolution: `import java.util.Scanner;

class Logger {
    String format(String msg) {
        return "[INFO] " + msg;
    }
}

class TaggedLogger extends Logger {
    private final String tag;
    TaggedLogger(String tag) { this.tag = tag; }

    @Override
    String format(String msg) {
        return "[" + tag + "] " + super.format(msg);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String tag = sc.next();
        String msg = sc.nextLine().trim();
        Logger logger = new TaggedLogger(tag);
        System.out.println(logger.format(msg));
    }
}`,
    relatedConcepts: ["super.method()", "Method Extension"],
    xpReward: 25,
  },
  {
    id: "q-m08-sup-05",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "super() Not the First Constructor Statement",
    description:
      "`ColoredBox` fails to compile because `this.color = color;` appears before `super(side);`. Fix `ColoredBox` so it compiles and prints `<side> <color>`.",
    starterCode: `import java.util.Scanner;

class Box {
    int side;
    Box(int side) { this.side = side; }
}

class ColoredBox extends Box {
    String color;
    ColoredBox(int side, String color) {
        this.color = color;
        super(side);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ColoredBox cb = new ColoredBox(sc.nextInt(), sc.next());
        System.out.println(cb.side + " " + cb.color);
    }
}`,
    inputFormat: "side color",
    outputFormat: "side color",
    constraints: "1 <= side <= 1000",
    sampleInput: "12 Blue",
    sampleOutput: "12 Blue",
    testCases: [
      { input: "12 Blue", expectedOutput: "12 Blue", isHidden: false },
      { input: "5 Red", expectedOutput: "5 Red", isHidden: true },
      { input: "99 Green", expectedOutput: "99 Green", isHidden: true },
    ],
    hints: {
      hint1: "In Java constructors, `super(...)` MUST appear before assigning subclass fields.",
      hint2: "Swap the two statements: `super(side);` first, then `this.color = color;`.",
      hint3: "Now `Box` initializes `side` before `ColoredBox` initializes `color`.",
    },
    detailedExplanation:
      "Superclass state must be constructed before subclass code runs, so `super(...)` is strictly required to be the first statement.",
    optimizedSolution: `import java.util.Scanner;

class Box {
    int side;
    Box(int side) { this.side = side; }
}

class ColoredBox extends Box {
    String color;
    ColoredBox(int side, String color) {
        super(side);
        this.color = color;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ColoredBox cb = new ColoredBox(sc.nextInt(), sc.next());
        System.out.println(cb.side + " " + cb.color);
    }
}`,
    relatedConcepts: ["super()", "Constructor Rules"],
    xpReward: 25,
  },
  {
    id: "q-m08-sup-06",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "MemberOrder Discount via super.total()",
    description:
      "Create `Order(int price, int qty)` with `int total()` returning `price * qty`, and `MemberOrder extends Order` adding `int discountPct` whose `total()` computes `base - (base * discountPct) / 100` where `base = super.total()`. Read `price qty discountPct` and print `total()`.",
    starterCode: `import java.util.Scanner;

class Order {
    final int price, qty;
    Order(int price, int qty) { this.price = price; this.qty = qty; }
    int total() { return price * qty; }
}

// Define MemberOrder extends Order

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Order o = new MemberOrder(sc.nextInt(), sc.nextInt(), sc.nextInt());
        System.out.println(o.total());
    }
}`,
    inputFormat: "Three integers: price qty discountPct",
    outputFormat: "Discounted integer total",
    constraints: "0 <= price, qty <= 10000, 0 <= discountPct <= 100",
    sampleInput: "100 3 20",
    sampleOutput: "240",
    testCases: [
      { input: "100 3 20", expectedOutput: "240", isHidden: false },
      { input: "50 2 0", expectedOutput: "100", isHidden: true },
      { input: "99 1 10", expectedOutput: "90", isHidden: true },
    ],
    hints: {
      hint1: "`MemberOrder(int price, int qty, int discountPct)` calls `super(price, qty);`.",
      hint2: "Inside `@Override int total()`, store `int base = super.total();`.",
      hint3: "Return `base - (base * discountPct) / 100`.",
    },
    detailedExplanation:
      "`super.total()` invokes the parent implementation directly without infinite recursion, letting `MemberOrder` apply its percentage discount on top.",
    optimizedSolution: `import java.util.Scanner;

class Order {
    final int price, qty;
    Order(int price, int qty) { this.price = price; this.qty = qty; }
    int total() { return price * qty; }
}

class MemberOrder extends Order {
    private final int discountPct;
    MemberOrder(int price, int qty, int discountPct) {
        super(price, qty);
        this.discountPct = discountPct;
    }
    @Override
    int total() {
        int base = super.total();
        return base - (base * discountPct) / 100;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Order o = new MemberOrder(sc.nextInt(), sc.nextInt(), sc.nextInt());
        System.out.println(o.total());
    }
}`,
    relatedConcepts: ["super.method()", "Overriding"],
    xpReward: 30,
  },
  {
    id: "q-m08-sup-07",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Overridable Method Called from Parent Constructor Trap",
    description: "What does this classic Java inheritance trap print?",
    codeSnippet: `class Base {
    Base() { print(); }
    void print() { System.out.print("B"); }
}
class Sub extends Base {
    int x = 42;
    Sub() { print(); }
    @Override
    void print() { System.out.print(x + " "); }
}
public class Main {
    public static void main(String[] args) { new Sub(); }
}`,
    expectedTextAnswer: "0 42",
    inputFormat: "N/A",
    outputFormat: "Two integers separated by space",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`new Sub()` runs `Base()` BEFORE `Sub`'s field initializer `int x = 42` executes!",
      hint2: "Inside `Base()`, `print()` dispatches dynamically to `Sub.print()`, while `Sub.x` is still at its default value `0`!",
      hint3: "Then `x = 42` runs, and `Sub()` calls `print()` again -> `42`.",
    },
    detailedExplanation:
      "Calling an overridable method from a superclass constructor dispatches to the subclass override BEFORE subclass field initializers run, observing `x = 0` first and `42` second.",
    optimizedSolution: "// Output: 0 42",
    relatedConcepts: ["Constructor Lifecycle", "Dynamic Dispatch Trap"],
    xpReward: 45,
  },
  {
    id: "q-m08-sup-08",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Multi-Tier Shipping Rate Pipeline",
    description:
      "Build a 3-tier hierarchy: `StandardShipping` (`cost(int kg)` = `5 + 2 * kg`), `ExpressShipping extends StandardShipping` (`cost(int kg)` = `super.cost(kg) + 10`), and `InsuredExpressShipping extends ExpressShipping` (`cost(int kg)` = `super.cost(kg) + kg`). Read `tier` (`STD`, `EXP`, `INS`) and `kg`, and print `cost(kg)`.",
    starterCode: `import java.util.Scanner;

class StandardShipping {
    int cost(int kg) { return 5 + 2 * kg; }
}

// Define ExpressShipping and InsuredExpressShipping using super.cost(kg)

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String tier = sc.next();
        int kg = sc.nextInt();
        // Instantiate appropriate tier as StandardShipping and print cost(kg)
    }
}`,
    inputFormat: "tier (STD | EXP | INS) and integer kg",
    outputFormat: "Total shipping cost integer",
    constraints: "1 <= kg <= 1000",
    sampleInput: "INS 4",
    sampleOutput: "27",
    testCases: [
      { input: "INS 4", expectedOutput: "27", isHidden: false },
      { input: "EXP 4", expectedOutput: "23", isHidden: true },
      { input: "STD 4", expectedOutput: "13", isHidden: true },
    ],
    hints: {
      hint1: "`STD 4` = `5 + 8 = 13`; `EXP 4` = `13 + 10 = 23`; `INS 4` = `23 + 4 = 27`.",
      hint2: "Each subclass calls `super.cost(kg)` to layer its surcharge without duplicating lower-tier formulas.",
      hint3: "Note `super.super.cost()` is NOT legal in Java—each layer cleanly delegates to its immediate parent.",
    },
    detailedExplanation:
      "Layered `super.cost(kg)` calls compose pricing tiers cleanly across a multilevel hierarchy without duplicating base rate logic.",
    optimizedSolution: `import java.util.Scanner;

class StandardShipping {
    int cost(int kg) { return 5 + 2 * kg; }
}

class ExpressShipping extends StandardShipping {
    @Override int cost(int kg) { return super.cost(kg) + 10; }
}

class InsuredExpressShipping extends ExpressShipping {
    @Override int cost(int kg) { return super.cost(kg) + kg; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String tier = sc.next();
        int kg = sc.nextInt();
        StandardShipping s;
        if (tier.equals("INS")) s = new InsuredExpressShipping();
        else if (tier.equals("EXP")) s = new ExpressShipping();
        else s = new StandardShipping();
        System.out.println(s.cost(kg));
    }
}`,
    relatedConcepts: ["Multilevel super", "Layered Pricing"],
    xpReward: 40,
  },
  {
    id: "q-m08-sup-09",
    moduleId: "mod-08",
    topicId: "mod08-super-keyword",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Combining super() and this() in One Constructor",
    description:
      "`Manager` fails to compile because its no-arg constructor tries to call BOTH `super(name)` and `this(name, 0)`. Fix `Manager`'s constructors so `new Manager(name)` delegates via `this(name, 1000)` and `Manager(name, bonus)` calls `super(name)`. Read `name bonus` (if `bonus < 0`, use `new Manager(name)`, else `new Manager(name, bonus)`) and print `<name>:<bonus>`.",
    starterCode: `import java.util.Scanner;

class Worker {
    final String name;
    Worker(String name) { this.name = name; }
}

class Manager extends Worker {
    final int bonus;
    Manager(String name) {
        super(name);
        this(name, 1000);
    }
    Manager(String name, int bonus) {
        super(name);
        this.bonus = bonus;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        int b = sc.nextInt();
        Manager m = (b < 0) ? new Manager(name) : new Manager(name, b);
        System.out.println(m.name + ":" + m.bonus);
    }
}`,
    inputFormat: "name bonus",
    outputFormat: "name:effectiveBonus",
    constraints: "Single-token name, -1000 <= bonus <= 100000",
    sampleInput: "Priya -1",
    sampleOutput: "Priya:1000",
    testCases: [
      { input: "Priya -1", expectedOutput: "Priya:1000", isHidden: false },
      { input: "Sam 2500", expectedOutput: "Sam:2500", isHidden: true },
      { input: "Lee 0", expectedOutput: "Lee:0", isHidden: true },
    ],
    hints: {
      hint1: "A constructor CANNOT contain both `super(...)` and `this(...)` because each must be the first statement!",
      hint2: "Remove `super(name);` from `Manager(String name)` and keep only `this(name, 1000);`.",
      hint3: "`Manager(String name, int bonus)` will call `super(name)` on its behalf.",
    },
    detailedExplanation:
      "Every constructor may invoke at most one of `this(...)` or `super(...)`. Delegating via `this(name, 1000)` routes through the primary constructor, which calls `super(name)`.",
    optimizedSolution: `import java.util.Scanner;

class Worker {
    final String name;
    Worker(String name) { this.name = name; }
}

class Manager extends Worker {
    final int bonus;
    Manager(String name) {
        this(name, 1000);
    }
    Manager(String name, int bonus) {
        super(name);
        this.bonus = bonus;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        int b = sc.nextInt();
        Manager m = (b < 0) ? new Manager(name) : new Manager(name, b);
        System.out.println(m.name + ":" + m.bonus);
    }
}`,
    relatedConcepts: ["super() vs this()", "Constructor Rules"],
    xpReward: 40,
  },

  // ----------------- mod08-overriding (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m08-ovr-01",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Override sound() in Subclasses",
    description:
      "Define `Creature` with `String sound() { return \"...\"; }`, `Cat extends Creature` overriding `sound()` to `\"Meow\"`, and `Duck extends Creature` overriding `sound()` to `\"Quack\"`. Read `type` (`CAT`, `DUCK`, or `OTHER`) and print `c.sound()` via a `Creature` variable.",
    starterCode: `import java.util.Scanner;

class Creature {
    String sound() { return "..."; }
}

// Define Cat and Duck overriding sound()

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String type = sc.next();
        // Instantiate matching Creature and print c.sound()
    }
}`,
    inputFormat: "Single token: CAT, DUCK, or OTHER",
    outputFormat: "Meow, Quack, or ...",
    constraints: "Uppercase token",
    sampleInput: "CAT",
    sampleOutput: "Meow",
    testCases: [
      { input: "CAT", expectedOutput: "Meow", isHidden: false },
      { input: "DUCK", expectedOutput: "Quack", isHidden: true },
      { input: "OTHER", expectedOutput: "...", isHidden: true },
    ],
    hints: {
      hint1: "Use `@Override String sound()` in both `Cat` and `Duck`.",
      hint2: "Store the chosen instance in `Creature c`.",
      hint3: "Print `c.sound()`.",
    },
    detailedExplanation:
      "Overriding `sound()` with the exact same signature lets each subclass supply its own behavior through a shared `Creature` interface.",
    optimizedSolution: `import java.util.Scanner;

class Creature {
    String sound() { return "..."; }
}

class Cat extends Creature {
    @Override String sound() { return "Meow"; }
}

class Duck extends Creature {
    @Override String sound() { return "Quack"; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String type = sc.next();
        Creature c = type.equals("CAT") ? new Cat()
            : (type.equals("DUCK") ? new Duck() : new Creature());
        System.out.println(c.sound());
    }
}`,
    relatedConcepts: ["Method Overriding", "@Override"],
    xpReward: 20,
  },
  {
    id: "q-m08-ovr-02",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Why Use the @Override Annotation?",
    description: "What practical bug does adding `@Override` to a subclass method prevent?",
    options: [
      "Accidentally overloading or misspelling the method name/parameters so the compiler catches it instead of silently not overriding",
      "Preventing further subclasses from overriding the method",
      "Forcing the JVM to inline the method at compile time",
      "Allowing a subclass to reduce the method's visibility to `private`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`@Override` is a compile-time check, not a runtime modifier.",
      hint2: "For instance, writing `public boolean equals(Point o)` instead of `equals(Object o)` is an accidental overload!",
      hint3: "With `@Override`, `javac` immediately flags the mismatch as a compile error.",
    },
    detailedExplanation:
      "`@Override` instructs the compiler to verify that the method actually overrides a superclass or interface method, catching typos and parameter mismatches immediately.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["@Override", "Overriding vs Overloading"],
    xpReward: 15,
  },
  {
    id: "q-m08-ovr-03",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Accidental Overloading Instead of Overriding",
    description: "What does this snippet output?",
    codeSnippet: `class Base {
    void display(int x) { System.out.println("Base:" + x); }
}
class Sub extends Base {
    void display(double x) { System.out.println("Sub:" + x); }
}
public class Main {
    public static void main(String[] args) {
        Base b = new Sub();
        b.display(5);
    }
}`,
    expectedTextAnswer: "Base:5",
    inputFormat: "N/A",
    outputFormat: "Single string",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Sub.display(double)` has a DIFFERENT parameter type than `Base.display(int)`, so it OVERLOADS rather than overrides!",
      hint2: "The reference `b` has static type `Base`, which only knows `display(int)`.",
      hint3: "`b.display(5)` invokes `Base.display(int)` -> `Base:5`.",
    },
    detailedExplanation:
      "Changing parameter types creates an overload rather than an override. Because `b` is typed as `Base`, overload resolution picks `Base.display(int)` at compile time.",
    optimizedSolution: "// Output: Base:5",
    relatedConcepts: ["Overloading vs Overriding", "Parameter Signature"],
    xpReward: 20,
  },
  {
    id: "q-m08-ovr-04",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Weakening Access Visibility When Overriding",
    description:
      "`SecretMessenger` fails to compile because it tries to override a `public` method with package-private (default) visibility (`attempting to assign weaker access privileges`). Fix `SecretMessenger` so it compiles and returns `\"[ENC] \" + msg`.",
    starterCode: `import java.util.Scanner;

class Messenger {
    public String format(String msg) { return msg; }
}

class SecretMessenger extends Messenger {
    @Override
    String format(String msg) { return "[ENC] " + msg; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Messenger m = new SecretMessenger();
        System.out.println(m.format(sc.nextLine().trim()));
    }
}`,
    inputFormat: "Single message line",
    outputFormat: "[ENC] message",
    constraints: "1 <= message.length() <= 200",
    sampleInput: "Hello",
    sampleOutput: "[ENC] Hello",
    testCases: [
      { input: "Hello", expectedOutput: "[ENC] Hello", isHidden: false },
      { input: "Top Secret", expectedOutput: "[ENC] Top Secret", isHidden: true },
      { input: "42", expectedOutput: "[ENC] 42", isHidden: true },
    ],
    hints: {
      hint1: "An overriding method CANNOT be more restrictive than the superclass method!",
      hint2: "`Messenger.format` is `public`, so `SecretMessenger.format` must also be `public`.",
      hint3: "Add `public` to `SecretMessenger.format`.",
    },
    detailedExplanation:
      "By the Liskov Substitution Principle, an override may keep or widen visibility (e.g., `protected` -> `public`) but never narrow it (`public` -> package-private).",
    optimizedSolution: `import java.util.Scanner;

class Messenger {
    public String format(String msg) { return msg; }
}

class SecretMessenger extends Messenger {
    @Override
    public String format(String msg) { return "[ENC] " + msg; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Messenger m = new SecretMessenger();
        System.out.println(m.format(sc.nextLine().trim()));
    }
}`,
    relatedConcepts: ["Visibility Rules", "Liskov Substitution"],
    xpReward: 25,
  },
  {
    id: "q-m08-ovr-05",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Covariant Return Type in Factory Override",
    description:
      "Complete `BookFactory extends ItemFactory` by overriding `create(String title)` with a covariant return type `Book` (where `Book extends Item` adds `int pages`). Read `title` and `pages`, create a `Book` via `BookFactory` without casting, and print `<title>:<pages>`.",
    starterCode: `import java.util.Scanner;

class Item {
    final String title;
    Item(String title) { this.title = title; }
}

class Book extends Item {
    final int pages;
    Book(String title, int pages) { super(title); this.pages = pages; }
}

class ItemFactory {
    Item create(String title, int extra) { return new Item(title); }
}

class BookFactory extends ItemFactory {
    // Override create() with covariant return type Book
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        BookFactory bf = new BookFactory();
        Book b = bf.create(sc.next(), sc.nextInt());
        System.out.println(b.title + ":" + b.pages);
    }
}`,
    inputFormat: "title pages",
    outputFormat: "title:pages",
    constraints: "Single-token title, 1 <= pages <= 5000",
    sampleInput: "EffectiveJava 416",
    sampleOutput: "EffectiveJava:416",
    testCases: [
      { input: "EffectiveJava 416", expectedOutput: "EffectiveJava:416", isHidden: false },
      { input: "CleanCode 464", expectedOutput: "CleanCode:464", isHidden: true },
      { input: "JavaGuide 200", expectedOutput: "JavaGuide:200", isHidden: true },
    ],
    hints: {
      hint1: "Since `Book extends Item`, an override of `Item create(...)` may declare return type `Book`!",
      hint2: "Write `@Override Book create(String title, int extra) { return new Book(title, extra); }`.",
      hint3: "Callers holding `BookFactory` receive `Book` directly without downcasting.",
    },
    detailedExplanation:
      "Java supports covariant return types: an overriding method can return a subtype of the superclass method's return type.",
    optimizedSolution: `import java.util.Scanner;

class Item {
    final String title;
    Item(String title) { this.title = title; }
}

class Book extends Item {
    final int pages;
    Book(String title, int pages) { super(title); this.pages = pages; }
}

class ItemFactory {
    Item create(String title, int extra) { return new Item(title); }
}

class BookFactory extends ItemFactory {
    @Override
    Book create(String title, int extra) {
        return new Book(title, extra);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        BookFactory bf = new BookFactory();
        Book b = bf.create(sc.next(), sc.nextInt());
        System.out.println(b.title + ":" + b.pages);
    }
}`,
    relatedConcepts: ["Covariant Return Type", "@Override"],
    xpReward: 30,
  },
  {
    id: "q-m08-ovr-06",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Overridden Tax Rules by Category",
    description:
      "Create `TaxRule` with `int computeTax(int amount)` (10% = `amount * 10 / 100`), `FoodTaxRule extends TaxRule` (0% = `0`), and `LuxuryTaxRule extends TaxRule` (25% = `amount * 25 / 100`). Read `n`, then `n` pairs `(CAT amount)` where `CAT` is `STD`, `FOOD`, or `LUX`, and print the total tax across all items.",
    starterCode: `import java.util.Scanner;

class TaxRule {
    int computeTax(int amount) { return (amount * 10) / 100; }
}

// Define FoodTaxRule and LuxuryTaxRule

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Sum computed tax using TaxRule polymorphism
    }
}`,
    inputFormat: "n followed by n lines of (STD|FOOD|LUX amount)",
    outputFormat: "Total tax integer",
    constraints: "1 <= n <= 500, 0 <= amount <= 100000",
    sampleInput: "3\nSTD 100\nFOOD 200\nLUX 400",
    sampleOutput: "110",
    testCases: [
      { input: "3\nSTD 100\nFOOD 200\nLUX 400", expectedOutput: "110", isHidden: false },
      { input: "2\nFOOD 500\nFOOD 100", expectedOutput: "0", isHidden: true },
      { input: "2\nLUX 80\nSTD 50", expectedOutput: "25", isHidden: true },
    ],
    hints: {
      hint1: "Pick `TaxRule rule` based on the category string.",
      hint2: "Override `computeTax(int amount)` in both subclasses with `@Override`.",
      hint3: "Add `rule.computeTax(amount)` to a `long total`.",
    },
    detailedExplanation:
      "Each tax category overrides `computeTax`, allowing the billing loop to stay completely decoupled from tax rate details.",
    optimizedSolution: `import java.util.Scanner;

class TaxRule {
    int computeTax(int amount) { return (amount * 10) / 100; }
}

class FoodTaxRule extends TaxRule {
    @Override int computeTax(int amount) { return 0; }
}

class LuxuryTaxRule extends TaxRule {
    @Override int computeTax(int amount) { return (amount * 25) / 100; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long total = 0;
        for (int i = 0; i < n; i++) {
            String cat = sc.next();
            int amt = sc.nextInt();
            TaxRule rule = cat.equals("FOOD") ? new FoodTaxRule()
                : (cat.equals("LUX") ? new LuxuryTaxRule() : new TaxRule());
            total += rule.computeTax(amt);
        }
        System.out.println(total);
    }
}`,
    relatedConcepts: ["Method Overriding", "Strategy Pattern"],
    xpReward: 30,
  },
  {
    id: "q-m08-ovr-07",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Static Method Hiding vs Instance Method Overriding",
    description: "What does this snippet output?",
    codeSnippet: `class Parent {
    static String tag() { return "P_STAT"; }
    String id() { return "P_INST"; }
}
class Child extends Parent {
    static String tag() { return "C_STAT"; }
    @Override String id() { return "C_INST"; }
}
public class Main {
    public static void main(String[] args) {
        Parent ref = new Child();
        System.out.println(ref.tag() + " " + ref.id());
    }
}`,
    expectedTextAnswer: "P_STAT C_INST",
    inputFormat: "N/A",
    outputFormat: "Two tokens separated by space",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`static` methods cannot be overridden—they are HIDDEN and bound at compile time by the REFERENCE type (`Parent`).",
      hint2: "Instance methods are OVERRIDDEN and bound at runtime by the OBJECT type (`Child`).",
      hint3: "`ref.tag()` -> `P_STAT`, `ref.id()` -> `C_INST`.",
    },
    detailedExplanation:
      "Static methods use static (compile-time) binding on `Parent`, producing `P_STAT`, whereas overridden instance methods use dynamic dispatch on `Child`, producing `C_INST`.",
    optimizedSolution: "// Output: P_STAT C_INST",
    relatedConcepts: ["Method Hiding", "Static vs Dynamic Binding"],
    xpReward: 40,
  },
  {
    id: "q-m08-ovr-08",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Multi-Channel Notification Formatter",
    description:
      "Create `Notifier` with `String format(String user, String msg)` (`user + \": \" + msg`) and `void send(String user, String msg)` printing `format(user, msg)`. Subclass `SmsNotifier` overrides `format` to truncate `msg` to at most 10 chars (appending `\"...\"` if truncated, i.e., `msg.substring(0, 7) + \"...\"`) and `EmailNotifier` overrides `format` to `[EMAIL -> <user>] <msg>`. Read `n` lines of `CHANNEL user msg` and send each.",
    starterCode: `import java.util.Scanner;

class Notifier {
    String format(String user, String msg) { return user + ": " + msg; }
    void send(String user, String msg) { System.out.println(format(user, msg)); }
}

// Define SmsNotifier and EmailNotifier

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        // Process n notifications
    }
}`,
    inputFormat: "n followed by n lines of (SMS|EMAIL user message)",
    outputFormat: "Formatted notification per line",
    constraints: "1 <= n <= 100",
    sampleInput: "2\nSMS Ava HelloWorldToday\nEMAIL Bob Welcome aboard",
    sampleOutput: "Ava: HelloWo...\n[EMAIL -> Bob] Welcome aboard",
    testCases: [
      { input: "2\nSMS Ava HelloWorldToday\nEMAIL Bob Welcome aboard", expectedOutput: "Ava: HelloWo...\n[EMAIL -> Bob] Welcome aboard", isHidden: false },
      { input: "2\nSMS Leo Short\nSMS Mia ExactlyTen", expectedOutput: "Leo: Short\nMia: ExactlyTen", isHidden: true },
      { input: "1\nEMAIL Zoe System Ready", expectedOutput: "[EMAIL -> Zoe] System Ready", isHidden: true },
    ],
    hints: {
      hint1: "Note how `Notifier.send()` calls `format(user, msg)` — dynamic dispatch automatically invokes the subclass override!",
      hint2: "In `SmsNotifier.format`: if `msg.length() > 10`, replace `msg` with `msg.substring(0, 7) + \"...\"`, then call `super.format(user, msg)`.",
      hint3: "Split each input line into 3 parts with `line.split(\"\\\\s+\", 3)` so spaces inside `msg` stay intact.",
    },
    detailedExplanation:
      "Combining Template Method (`send` calling overridable `format`) with `super.format` eliminates duplicated formatting code across channels.",
    optimizedSolution: `import java.util.Scanner;

class Notifier {
    String format(String user, String msg) { return user + ": " + msg; }
    void send(String user, String msg) { System.out.println(format(user, msg)); }
}

class SmsNotifier extends Notifier {
    @Override
    String format(String user, String msg) {
        String clipped = msg.length() > 10 ? msg.substring(0, 7) + "..." : msg;
        return super.format(user, clipped);
    }
}

class EmailNotifier extends Notifier {
    @Override
    String format(String user, String msg) {
        return "[EMAIL -> " + user + "] " + msg;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split("\\\\s+", 3);
            Notifier notifier = parts[0].equals("SMS") ? new SmsNotifier() : new EmailNotifier();
            notifier.send(parts[1], parts[2]);
        }
    }
}`,
    relatedConcepts: ["Overriding", "Template Hook"],
    xpReward: 45,
  },
  {
    id: "q-m08-ovr-09",
    moduleId: "mod-08",
    topicId: "mod08-overriding",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Checked Exception Narrowing Rule in Overrides",
    description:
      "`StrictParser` fails to compile because its overridden `parse(String s)` throws `Exception` (broader checked exception) while `Parser.parse(String s)` only declares `throws IllegalArgumentException` (unchecked) / `IOException`. Fix `StrictParser.parse` to throw `NumberFormatException` (or `IllegalArgumentException`) on invalid tokens, returning `-1` in `main` when caught.",
    starterCode: `import java.io.IOException;
import java.util.Scanner;

class Parser {
    int parse(String s) throws IOException {
        return Integer.parseInt(s);
    }
}

class StrictParser extends Parser {
    @Override
    int parse(String s) throws Exception {
        for (char c : s.toCharArray()) {
            if (!Character.isDigit(c)) throw new Exception("bad");
        }
        return Integer.parseInt(s);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Parser p = new StrictParser();
        try {
            System.out.println(p.parse(sc.next()));
        } catch (IOException e) {
            System.out.println(-1);
        }
    }
}`,
    inputFormat: "Single string token",
    outputFormat: "Parsed non-negative integer or -1",
    constraints: "1 <= token.length() <= 9",
    sampleInput: "12a",
    sampleOutput: "-1",
    testCases: [
      { input: "12a", expectedOutput: "-1", isHidden: false },
      { input: "450", expectedOutput: "450", isHidden: true },
      { input: "-5", expectedOutput: "-1", isHidden: true },
    ],
    hints: {
      hint1: "An overriding method CANNOT declare broader checked exceptions than the overridden superclass method!",
      hint2: "`Parser.parse` declares `throws IOException`, so `StrictParser.parse` can declare `throws IOException` (or a subclass of it, or no checked exception).",
      hint3: "Throw `new IOException(\"bad\")` when a non-digit character is found.",
    },
    detailedExplanation:
      "Java's exception overriding rule ensures callers catching `IOException` on `Parser` won't be surprised by undeclared checked exceptions like `Exception` from subclasses.",
    optimizedSolution: `import java.io.IOException;
import java.util.Scanner;

class Parser {
    int parse(String s) throws IOException {
        return Integer.parseInt(s);
    }
}

class StrictParser extends Parser {
    @Override
    int parse(String s) throws IOException {
        for (char c : s.toCharArray()) {
            if (!Character.isDigit(c)) throw new IOException("bad");
        }
        return Integer.parseInt(s);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Parser p = new StrictParser();
        try {
            System.out.println(p.parse(sc.next()));
        } catch (IOException e) {
            System.out.println(-1);
        }
    }
}`,
    relatedConcepts: ["Exception Overriding Rules", "Checked Exceptions"],
    xpReward: 45,
  },

  // ----------------- mod08-dynamic-dispatch (3E, 4M, 2H = 9) -----------------
  {
    id: "q-m08-dyn-01",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Polymorphic Payment Fee Calculator",
    description:
      "Create `Payment` with `int fee(int amt) { return 0; }`, `CardPayment extends Payment` (`fee` = `amt * 3 / 100`), and `CashPayment extends Payment` (`fee` = `0`). Read `n`, then `n` lines `(CARD|CASH amount)`, store in `Payment[]` / process polymorphically, and print the total fees.",
    starterCode: `import java.util.Scanner;

class Payment {
    int fee(int amt) { return 0; }
}

// Define CardPayment and CashPayment

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Process payments polymorphically and print total fees
    }
}`,
    inputFormat: "n followed by n lines of (CARD|CASH amount)",
    outputFormat: "Total integer fee",
    constraints: "1 <= n <= 500, 0 <= amount <= 100000",
    sampleInput: "3\nCARD 200\nCASH 500\nCARD 1000",
    sampleOutput: "36",
    testCases: [
      { input: "3\nCARD 200\nCASH 500\nCARD 1000", expectedOutput: "36", isHidden: false },
      { input: "2\nCASH 100\nCASH 200", expectedOutput: "0", isHidden: true },
      { input: "2\nCARD 50\nCARD 300", expectedOutput: "10", isHidden: true },
    ],
    hints: {
      hint1: "Assign `Payment p = kind.equals(\"CARD\") ? new CardPayment() : new CashPayment();`.",
      hint2: "Call `p.fee(amt)` without checking types with `if`/`instanceof`.",
      hint3: "The JVM dynamically dispatches `fee()` to the actual runtime subclass.",
    },
    detailedExplanation:
      "Upcasting `CardPayment` and `CashPayment` to `Payment` lets the loop invoke `p.fee(amt)` uniformly via dynamic method dispatch.",
    optimizedSolution: `import java.util.Scanner;

class Payment {
    int fee(int amt) { return 0; }
}

class CardPayment extends Payment {
    @Override int fee(int amt) { return (amt * 3) / 100; }
}

class CashPayment extends Payment {
    @Override int fee(int amt) { return 0; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long totalFee = 0;
        for (int i = 0; i < n; i++) {
            String kind = sc.next();
            int amt = sc.nextInt();
            Payment p = kind.equals("CARD") ? new CardPayment() : new CashPayment();
            totalFee += p.fee(amt);
        }
        System.out.println(totalFee);
    }
}`,
    relatedConcepts: ["Dynamic Method Dispatch", "Upcasting"],
    xpReward: 20,
  },
  {
    id: "q-m08-dyn-02",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Compile-Time Type vs Runtime Dispatch",
    description:
      "Given `Parent p = new Child(); p.work();`, how does Java resolve `p.work()`?",
    options: [
      "The compiler verifies `work()` exists on `Parent`; at runtime the JVM invokes `Child`'s overridden `work()`",
      "The compiler chooses `Child.work()` directly using flow analysis",
      "The JVM invokes `Parent.work()` because `p` is declared as `Parent`",
      "It fails to compile unless `p` is cast to `Child`",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Compile-time type checking uses the declared variable type (`Parent`).",
      hint2: "Runtime virtual method dispatch (`invokevirtual`) uses the actual object's class (`Child`).",
      hint3: "Option 1 states both phases accurately.",
    },
    detailedExplanation:
      "Method signature lookup happens at compile time against the reference type (`Parent`), while actual implementation selection happens at runtime via the object's vtable (`Child`).",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Dynamic Binding", "Compile-Time vs Runtime"],
    xpReward: 15,
  },
  {
    id: "q-m08-dyn-03",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Upcast Reference Dispatching to Subclass",
    description: "What does this snippet output?",
    codeSnippet: `class Greeter {
    String greet(String name) { return "Hi " + name; }
}
class FormalGreeter extends Greeter {
    @Override String greet(String name) { return "Hello, Mx. " + name; }
}
public class Main {
    public static void main(String[] args) {
        Greeter g = new FormalGreeter();
        System.out.println(g.greet("Sam"));
    }
}`,
    expectedTextAnswer: "Hello, Mx. Sam",
    inputFormat: "N/A",
    outputFormat: "Single line greeting",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Although `g` is typed `Greeter`, the object in memory is a `FormalGreeter`.",
      hint2: "Overridden `greet` dispatches dynamically to `FormalGreeter`.",
      hint3: "Output is `Hello, Mx. Sam`.",
    },
    detailedExplanation:
      "Java dispatches non-private, non-static, non-final instance methods dynamically based on the runtime class (`FormalGreeter`).",
    optimizedSolution: "// Output: Hello, Mx. Sam",
    relatedConcepts: ["Dynamic Dispatch", "Polymorphism"],
    xpReward: 15,
  },
  {
    id: "q-m08-dyn-04",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Polymorphic Shape Perimeter Sum",
    description:
      "Complete `Circle` and `Rect` extending `Shape` (where `double perimeter()` is overridden). Read `n`, then `n` shapes (`C r` or `R w h`) into `Shape[]`, sum their perimeters via dynamic dispatch, and print rounded to 2 decimals.",
    starterCode: `import java.util.Locale;
import java.util.Scanner;

class Shape {
    double perimeter() { return 0; }
}

// Complete Circle(double r) and Rect(double w, double h) extending Shape

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        int n = sc.nextInt();
        Shape[] shapes = new Shape[n];
        // Read shapes into Shape[], sum perimeter() polymorphically, print %.2f
    }
}`,
    inputFormat: "n followed by n lines of (C r | R w h)",
    outputFormat: "Total perimeter rounded to 2 decimal places",
    constraints: "1 <= n <= 200, 0 < dimensions <= 1000",
    sampleInput: "2\nC 1\nR 3 4",
    sampleOutput: "20.28",
    testCases: [
      { input: "2\nC 1\nR 3 4", expectedOutput: "20.28", isHidden: false },
      { input: "1\nR 5 5", expectedOutput: "20.00", isHidden: true },
      { input: "2\nC 2\nC 3", expectedOutput: "31.42", isHidden: true },
    ],
    hints: {
      hint1: "`Circle.perimeter()` = `2 * Math.PI * r`.",
      hint2: "`Rect.perimeter()` = `2 * (w + h)`.",
      hint3: "Loop over `Shape s : shapes` and add `s.perimeter()`.",
    },
    detailedExplanation:
      "Storing heterogeneous shapes inside `Shape[]` lets one summation loop compute total perimeters without type-branching.",
    optimizedSolution: `import java.util.Locale;
import java.util.Scanner;

class Shape {
    double perimeter() { return 0; }
}

class Circle extends Shape {
    private final double r;
    Circle(double r) { this.r = r; }
    @Override double perimeter() { return 2.0 * Math.PI * r; }
}

class Rect extends Shape {
    private final double w, h;
    Rect(double w, double h) { this.w = w; this.h = h; }
    @Override double perimeter() { return 2.0 * (w + h); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        int n = sc.nextInt();
        Shape[] shapes = new Shape[n];
        for (int i = 0; i < n; i++) {
            String kind = sc.next();
            if (kind.equals("C")) shapes[i] = new Circle(sc.nextDouble());
            else shapes[i] = new Rect(sc.nextDouble(), sc.nextDouble());
        }
        double total = 0;
        for (Shape s : shapes) total += s.perimeter();
        System.out.printf(Locale.US, "%.2f%n", total);
    }
}`,
    relatedConcepts: ["Polymorphic Arrays", "Dynamic Dispatch"],
    xpReward: 30,
  },
  {
    id: "q-m08-dyn-05",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Compile Error Calling Subclass-Specific Method",
    description:
      "`main` stores `SmartLight` and `SmartLock` in a `Device[]` array, but fails to compile when calling `d.dim(level)` because `dim()` is not declared on `Device`. Fix the design cleanly (either via polymorphic method on `Device` or safe `instanceof` pattern dispatch) so `LIGHT <level>` prints `Dim:<level>` and `LOCK <code_ignored>` prints `Locked`.",
    starterCode: `import java.util.Scanner;

class Device {
    String status(int arg) { return "OK"; }
}

class SmartLight extends Device {
    String dim(int level) { return "Dim:" + level; }
}

class SmartLock extends Device {
    String lock() { return "Locked"; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            String kind = sc.next();
            int arg = sc.nextInt();
            Device d = kind.equals("LIGHT") ? new SmartLight() : new SmartLock();
            System.out.println(d.dim(arg));
        }
    }
}`,
    inputFormat: "n followed by n lines of (LIGHT|LOCK intArg)",
    outputFormat: "Dim:<arg> or Locked per line",
    constraints: "1 <= n <= 100",
    sampleInput: "2\nLIGHT 60\nLOCK 1",
    sampleOutput: "Dim:60\nLocked",
    testCases: [
      { input: "2\nLIGHT 60\nLOCK 1", expectedOutput: "Dim:60\nLocked", isHidden: false },
      { input: "2\nLOCK 0\nLIGHT 100", expectedOutput: "Locked\nDim:100", isHidden: true },
      { input: "1\nLIGHT 25", expectedOutput: "Dim:25", isHidden: true },
    ],
    hints: {
      hint1: "When holding a `Device` reference, the compiler only allows methods declared on `Device`.",
      hint2: "Overriding `status(int arg)` in both `SmartLight` and `SmartLock` gives true polymorphism without `instanceof`!",
      hint3: "Then `d.status(arg)` dispatches cleanly to `dim(arg)` or `lock()`.",
    },
    detailedExplanation:
      "Declaring a common polymorphic method (`status(int arg)`) on `Device` and overriding it in subclasses eliminates compile-time missing-method errors and avoids brittle type checks.",
    optimizedSolution: `import java.util.Scanner;

class Device {
    String status(int arg) { return "OK"; }
}

class SmartLight extends Device {
    String dim(int level) { return "Dim:" + level; }
    @Override String status(int arg) { return dim(arg); }
}

class SmartLock extends Device {
    String lock() { return "Locked"; }
    @Override String status(int arg) { return lock(); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            String kind = sc.next();
            int arg = sc.nextInt();
            Device d = kind.equals("LIGHT") ? new SmartLight() : new SmartLock();
            System.out.println(d.status(arg));
        }
    }
}`,
    relatedConcepts: ["Polymorphic Contract", "Reference Type Visibility"],
    xpReward: 30,
  },
  {
    id: "q-m08-dyn-06",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Sequential Discount Pipeline via Dynamic Dispatch",
    description:
      "Create `Discount` (`int apply(int price)`), `FlatDiscount(int off)` returning `Math.max(0, price - off)`, and `PercentDiscount(int pct)` returning `price - (price * pct) / 100`. Read `price`, `n`, and `n` discounts (`FLAT x` or `PCT x`) into `Discount[]`. Apply them in sequence and print the final price.",
    starterCode: `import java.util.Scanner;

class Discount {
    int apply(int price) { return price; }
}

// Define FlatDiscount and PercentDiscount

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int price = sc.nextInt(), n = sc.nextInt();
        // Build Discount[] and apply sequentially
    }
}`,
    inputFormat: "price n, followed by n lines of (FLAT x | PCT x)",
    outputFormat: "Final discounted integer price",
    constraints: "0 <= price <= 10^6, 1 <= n <= 50",
    sampleInput: "200 2\nPCT 10\nFLAT 30",
    sampleOutput: "150",
    testCases: [
      { input: "200 2\nPCT 10\nFLAT 30", expectedOutput: "150", isHidden: false },
      { input: "100 2\nFLAT 150\nPCT 50", expectedOutput: "0", isHidden: true },
      { input: "500 2\nFLAT 100\nPCT 25", expectedOutput: "300", isHidden: true },
    ],
    hints: {
      hint1: "Store `Discount[] pipeline = new Discount[n];`.",
      hint2: "Loop `for (Discount d : pipeline) price = d.apply(price);`.",
      hint3: "Dynamic dispatch selects `FlatDiscount.apply` or `PercentDiscount.apply` automatically.",
    },
    detailedExplanation:
      "Pipeline steps modeled as polymorphic `Discount` objects compose sequentially with zero `if/else` branching inside the execution loop.",
    optimizedSolution: `import java.util.Scanner;

class Discount {
    int apply(int price) { return price; }
}

class FlatDiscount extends Discount {
    private final int off;
    FlatDiscount(int off) { this.off = off; }
    @Override int apply(int price) { return Math.max(0, price - off); }
}

class PercentDiscount extends Discount {
    private final int pct;
    PercentDiscount(int pct) { this.pct = pct; }
    @Override int apply(int price) { return price - (price * pct) / 100; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int price = sc.nextInt();
        int n = sc.nextInt();
        Discount[] pipeline = new Discount[n];
        for (int i = 0; i < n; i++) {
            String t = sc.next();
            int x = sc.nextInt();
            pipeline[i] = t.equals("FLAT") ? new FlatDiscount(x) : new PercentDiscount(x);
        }
        for (Discount d : pipeline) price = d.apply(price);
        System.out.println(price);
    }
}`,
    relatedConcepts: ["Polymorphism", "Pipeline Strategy"],
    xpReward: 30,
  },
  {
    id: "q-m08-dyn-07",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "Multi-Level Dispatch Chain with Self-Call",
    description: "What does this snippet output?",
    codeSnippet: `class A {
    void f() { System.out.print("Af+"); g(); }
    void g() { System.out.print("Ag "); }
}
class B extends A {
    @Override void f() { super.f(); System.out.print("Bf "); }
}
class C extends B {
    @Override void g() { System.out.print("Cg "); }
}
public class Main {
    public static void main(String[] args) {
        A obj = new C();
        obj.f();
    }
}`,
    expectedTextAnswer: "Af+Cg Bf",
    inputFormat: "N/A",
    outputFormat: "String output (trimmed)",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`obj` is an instance of `C`. `obj.f()` finds `B.f()` (since `C` doesn't override `f()`).",
      hint2: "`B.f()` calls `super.f()` (`A.f()`), which prints `Af+` and then calls `g()`.",
      hint3: "Inside `A.f()`, `this` is STILL the `C` instance, so `g()` dispatches to `C.g()` (`Cg `), then `B.f()` resumes and prints `Bf`!",
    },
    detailedExplanation:
      "`super.f()` disables dispatch only for `f()`, not for subsequent `this.g()` calls inside `A.f()`. Because `this` is `C`, `g()` dynamically dispatches to `C.g()`, producing `Af+Cg Bf`.",
    optimizedSolution: "// Output: Af+Cg Bf",
    relatedConcepts: ["Dynamic Dispatch", "super.method() + this"],
    xpReward: 35,
  },
  {
    id: "q-m08-dyn-08",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Extensible Command Pipeline Dispatcher",
    description:
      "Model a `Command` base class with `long run(long x)` and three subclasses: `AddCmd(long k)`, `MulCmd(long k)`, and `SquareCmd()`. Read initial `x`, `n`, and `n` commands (`ADD k`, `MUL k`, `SQ`) into a `Command[]`, execute them sequentially via `x = cmd.run(x)`, and print the final `x`.",
    starterCode: `import java.util.Scanner;

class Command {
    long run(long x) { return x; }
}

// Define AddCmd, MulCmd, SquareCmd

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long x = sc.nextLong();
        int n = sc.nextInt();
        // Parse commands into Command[] and run pipeline
    }
}`,
    inputFormat: "x n, followed by n commands (ADD k | MUL k | SQ)",
    outputFormat: "Final long value x",
    constraints: "1 <= n <= 100",
    sampleInput: "3 3\nADD 2\nSQ\nMUL 4",
    sampleOutput: "100",
    testCases: [
      { input: "3 3\nADD 2\nSQ\nMUL 4", expectedOutput: "100", isHidden: false },
      { input: "-4 2\nSQ\nADD -6", expectedOutput: "10", isHidden: true },
      { input: "5 1\nMUL 0", expectedOutput: "0", isHidden: true },
    ],
    hints: {
      hint1: "Represent every operation as a `Command` subclass stored in `Command[] cmds = new Command[n];`.",
      hint2: "`SquareCmd` takes no arguments and returns `x * x`.",
      hint3: "Execute `for (Command c : cmds) x = c.run(x);`.",
    },
    detailedExplanation:
      "The Command Pattern leverages dynamic dispatch so a uniform `Command[]` pipeline can combine heterogeneous transformations cleanly.",
    optimizedSolution: `import java.util.Scanner;

class Command {
    long run(long x) { return x; }
}

class AddCmd extends Command {
    private final long k;
    AddCmd(long k) { this.k = k; }
    @Override long run(long x) { return x + k; }
}

class MulCmd extends Command {
    private final long k;
    MulCmd(long k) { this.k = k; }
    @Override long run(long x) { return x * k; }
}

class SquareCmd extends Command {
    @Override long run(long x) { return x * x; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long x = sc.nextLong();
        int n = sc.nextInt();
        Command[] cmds = new Command[n];
        for (int i = 0; i < n; i++) {
            String op = sc.next();
            if (op.equals("ADD")) cmds[i] = new AddCmd(sc.nextLong());
            else if (op.equals("MUL")) cmds[i] = new MulCmd(sc.nextLong());
            else cmds[i] = new SquareCmd();
        }
        for (Command c : cmds) x = c.run(x);
        System.out.println(x);
    }
}`,
    relatedConcepts: ["Command Pattern", "Dynamic Dispatch"],
    xpReward: 40,
  },
  {
    id: "q-m08-dyn-09",
    moduleId: "mod-08",
    topicId: "mod08-dynamic-dispatch",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Expression AST Evaluator via Dynamic Dispatch",
    description:
      "Build a polymorphic expression tree: `Expr` (`long eval()`), `LitExpr(long v)`, `AddExpr(Expr l, Expr r)`, and `MulExpr(Expr l, Expr r)`. Read a space-separated Reverse Polish Notation (postfix) expression on one line (integers, `+`, `*`), construct the `Expr` tree using a stack, and print `root.eval()`.",
    starterCode: `import java.util.*;

class Expr {
    long eval() { return 0; }
}

// Define LitExpr, AddExpr, MulExpr

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] tokens = sc.nextLine().trim().split("\\\\s+");
        // Build Expr tree using Deque<Expr> and print root.eval()
    }
}`,
    inputFormat: "Single line of space-separated postfix tokens",
    outputFormat: "Evaluated long result",
    constraints: "Valid RPN expression with 1..100 tokens",
    sampleInput: "2 3 + 4 *",
    sampleOutput: "20",
    testCases: [
      { input: "2 3 + 4 *", expectedOutput: "20", isHidden: false },
      { input: "5 1 2 + 4 * +", expectedOutput: "17", isHidden: true },
      { input: "42", expectedOutput: "42", isHidden: true },
    ],
    hints: {
      hint1: "For `+` or `*`, pop `Expr right = stack.pop()`, then `Expr left = stack.pop()`, and push `new AddExpr(left, right)` or `new MulExpr(left, right)`.",
      hint2: "For integer tokens, push `new LitExpr(Long.parseLong(tok))`.",
      hint3: "`stack.pop().eval()` recursively dispatches through the tree without any `switch` during evaluation!",
    },
    detailedExplanation:
      "Interpreter / AST trees showcase OOP dynamic dispatch: `AddExpr.eval()` simply returns `left.eval() + right.eval()`, delegating recursively to whatever node subtypes sit below it.",
    optimizedSolution: `import java.util.*;

class Expr {
    long eval() { return 0; }
}

class LitExpr extends Expr {
    private final long val;
    LitExpr(long val) { this.val = val; }
    @Override long eval() { return val; }
}

class AddExpr extends Expr {
    private final Expr left, right;
    AddExpr(Expr left, Expr right) { this.left = left; this.right = right; }
    @Override long eval() { return left.eval() + right.eval(); }
}

class MulExpr extends Expr {
    private final Expr left, right;
    MulExpr(Expr left, Expr right) { this.left = left; this.right = right; }
    @Override long eval() { return left.eval() * right.eval(); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] tokens = sc.nextLine().trim().split("\\\\s+");
        Deque<Expr> stack = new ArrayDeque<>();
        for (String tok : tokens) {
            if (tok.equals("+")) {
                Expr r = stack.pop(), l = stack.pop();
                stack.push(new AddExpr(l, r));
            } else if (tok.equals("*")) {
                Expr r = stack.pop(), l = stack.pop();
                stack.push(new MulExpr(l, r));
            } else {
                stack.push(new LitExpr(Long.parseLong(tok)));
            }
        }
        System.out.println(stack.pop().eval());
    }
}`,
    relatedConcepts: ["AST Polymorphism", "Interpreter Pattern", "Dynamic Dispatch"],
    xpReward: 50,
  },

  // ----------------- mod08-abstract-final (3E, 3M, 3H = 9) -----------------
  {
    id: "q-m08-abs-01",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Abstract Appliance Subclasses",
    description:
      "Create `abstract class Appliance` with `final String name`, constructor `Appliance(String name)`, and `abstract int watts()`. Subclass `Lamp` returns `60` and `Heater` returns `1500`. Read `type` (`LAMP` or `HEATER`) and `name`, store in `Appliance`, and print `<name>:<watts>`.",
    starterCode: `import java.util.Scanner;

abstract class Appliance {
    final String name;
    Appliance(String name) { this.name = name; }
    abstract int watts();
}

// Define Lamp and Heater extending Appliance

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String type = sc.next(), name = sc.next();
        // Instantiate and print name:watts
    }
}`,
    inputFormat: "type (LAMP | HEATER) and single-word name",
    outputFormat: "name:watts",
    constraints: "Non-empty name",
    sampleInput: "LAMP DeskLamp",
    sampleOutput: "DeskLamp:60",
    testCases: [
      { input: "LAMP DeskLamp", expectedOutput: "DeskLamp:60", isHidden: false },
      { input: "HEATER RoomUnit", expectedOutput: "RoomUnit:1500", isHidden: true },
      { input: "LAMP Porch", expectedOutput: "Porch:60", isHidden: true },
    ],
    hints: {
      hint1: "Both `Lamp` and `Heater` call `super(name);` in their constructors.",
      hint2: "Implement `@Override int watts()` in each concrete subclass.",
      hint3: "Assign to `Appliance a` and print `a.name + \":\" + a.watts()`.",
    },
    detailedExplanation:
      "An `abstract class` can hold shared fields and constructors while forcing subclasses to provide concrete implementations for `abstract` methods.",
    optimizedSolution: `import java.util.Scanner;

abstract class Appliance {
    final String name;
    Appliance(String name) { this.name = name; }
    abstract int watts();
}

class Lamp extends Appliance {
    Lamp(String name) { super(name); }
    @Override int watts() { return 60; }
}

class Heater extends Appliance {
    Heater(String name) { super(name); }
    @Override int watts() { return 1500; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String type = sc.next(), name = sc.next();
        Appliance a = type.equals("LAMP") ? new Lamp(name) : new Heater(name);
        System.out.println(a.name + ":" + a.watts());
    }
}`,
    relatedConcepts: ["abstract class", "abstract methods"],
    xpReward: 20,
  },
  {
    id: "q-m08-abs-02",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Constructors Inside an Abstract Class",
    description:
      "Since an `abstract` class cannot be instantiated directly with `new`, why does Java allow an `abstract` class to declare constructors?",
    options: [
      "So concrete subclasses can call `super(...)` during construction to initialize inherited fields",
      "Because `abstract` classes are instantiated automatically at JVM startup",
      "Only so `static` methods inside the abstract class can run",
      "Java actually forbids constructors inside `abstract` classes",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "When `new Subclass()` runs, the superclass constructor always executes first!",
      hint2: "Abstract classes often hold shared state (even `private final` fields).",
      hint3: "Subclass constructors invoke `super(...)` to initialize that shared state.",
    },
    detailedExplanation:
      "Even though `new AbstractClass()` is illegal, concrete subclass constructors chain into the abstract superclass constructor via `super(...)` to initialize inherited state.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Abstract Class Constructors", "super()"],
    xpReward: 15,
  },
  {
    id: "q-m08-abs-03",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Three Roles of the final Keyword",
    description: "What does applying `final` to a class, a method, and a variable enforce respectively?",
    options: [
      "Cannot be subclassed; cannot be overridden; cannot be reassigned after initialization",
      "Cannot be instantiated; cannot be overloaded; cannot be mutated internally",
      "Cannot contain static methods; cannot be called twice; must be initialized to 0",
      "Is loaded lazily; runs synchronously; lives on the stack",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "Think of `final class String` -> nobody can `extends String`.",
      hint2: "A `final` method locks its implementation against subclass overriding.",
      hint3: "A `final` variable can be assigned only once.",
    },
    detailedExplanation:
      "`final` stops inheritance on classes, stops overriding on methods, and stops reassignment on variables/fields.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["final class", "final method", "final variable"],
    xpReward: 15,
  },
  {
    id: "q-m08-abs-04",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Template Method Pattern with final Skeleton",
    description:
      "Complete `abstract class DataExporter` with a `final String export(String data)` template method that returns `header() + \":\" + formatBody(data) + \":END\"`, where `header()` and `formatBody(String)` are `abstract`. Implement `UpperCsvExporter` (`header` = `\"CSV\"`, `formatBody` = `data.toUpperCase()`) and print `export(line)`.",
    starterCode: `import java.util.Scanner;

abstract class DataExporter {
    final String export(String data) {
        return header() + ":" + formatBody(data) + ":END";
    }
    abstract String header();
    abstract String formatBody(String data);
}

// Define UpperCsvExporter extending DataExporter

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        DataExporter exp = new UpperCsvExporter();
        System.out.println(exp.export(sc.nextLine().trim()));
    }
}`,
    inputFormat: "Single data string line",
    outputFormat: "CSV:<UPPERCASE_DATA>:END",
    constraints: "1 <= length <= 200",
    sampleInput: "a,b,c",
    sampleOutput: "CSV:A,B,C:END",
    testCases: [
      { input: "a,b,c", expectedOutput: "CSV:A,B,C:END", isHidden: false },
      { input: "java21", expectedOutput: "CSV:JAVA21:END", isHidden: true },
      { input: "1,2", expectedOutput: "CSV:1,2:END", isHidden: true },
    ],
    hints: {
      hint1: "Marking `export()` as `final` locks the overall algorithm structure so subclasses cannot break it.",
      hint2: "Subclasses only customize the abstract hooks `header()` and `formatBody(data)`.",
      hint3: "Implement `UpperCsvExporter extends DataExporter` overriding both abstract methods.",
    },
    detailedExplanation:
      "The Template Method pattern pairs a `final` skeleton method in an `abstract` superclass with `abstract` hook methods filled in by subclasses.",
    optimizedSolution: `import java.util.Scanner;

abstract class DataExporter {
    final String export(String data) {
        return header() + ":" + formatBody(data) + ":END";
    }
    abstract String header();
    abstract String formatBody(String data);
}

class UpperCsvExporter extends DataExporter {
    @Override String header() { return "CSV"; }
    @Override String formatBody(String data) { return data.toUpperCase(); }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        DataExporter exp = new UpperCsvExporter();
        System.out.println(exp.export(sc.nextLine().trim()));
    }
}`,
    relatedConcepts: ["Template Method Pattern", "final method", "abstract class"],
    xpReward: 25,
  },
  {
    id: "q-m08-abs-05",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "INTERMEDIATE",
    format: "FIND_ERROR",
    title: "Cannot Override a final Method",
    description:
      "`CustomAuth` fails to compile because it attempts to override `verify(String)` which is declared `final` in `SecurityBase`. Instead of overriding `verify`, fix `SecurityBase` and `CustomAuth` so `verify(token)` remains `final` and delegates prefix validation to a hook method `String expectedPrefix()` overridden by `CustomAuth` (prefix read from stdin).",
    starterCode: `import java.util.Scanner;

class SecurityBase {
    final boolean verify(String token) {
        return token.startsWith("BASE-");
    }
}

class CustomAuth extends SecurityBase {
    private final String prefix;
    CustomAuth(String prefix) { this.prefix = prefix; }

    @Override
    boolean verify(String token) {
        return token.startsWith(prefix);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SecurityBase auth = new CustomAuth(sc.next());
        System.out.println(auth.verify(sc.next()));
    }
}`,
    inputFormat: "prefix token",
    outputFormat: "true or false",
    constraints: "Single-token prefix and token",
    sampleInput: "APP- APP-991",
    sampleOutput: "true",
    testCases: [
      { input: "APP- APP-991", expectedOutput: "true", isHidden: false },
      { input: "APP- BASE-991", expectedOutput: "false", isHidden: true },
      { input: "KEY_ KEY_42", expectedOutput: "true", isHidden: true },
    ],
    hints: {
      hint1: "Keep `final boolean verify(String token)` intact in `SecurityBase`!",
      hint2: "Add `protected String expectedPrefix() { return \"BASE-\"; }` in `SecurityBase` and call `token.startsWith(expectedPrefix())` inside `verify`.",
      hint3: "In `CustomAuth`, override `expectedPrefix()` instead of `verify()`.",
    },
    detailedExplanation:
      "When a core security check is `final`, safe customization happens via an overridable hook method (`expectedPrefix()`) called by the `final` method.",
    optimizedSolution: `import java.util.Scanner;

class SecurityBase {
    final boolean verify(String token) {
        return token.startsWith(expectedPrefix());
    }
    protected String expectedPrefix() { return "BASE-"; }
}

class CustomAuth extends SecurityBase {
    private final String prefix;
    CustomAuth(String prefix) { this.prefix = prefix; }

    @Override
    protected String expectedPrefix() { return prefix; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        SecurityBase auth = new CustomAuth(sc.next());
        System.out.println(auth.verify(sc.next()));
    }
}`,
    relatedConcepts: ["final method", "Safe Extensibility"],
    xpReward: 30,
  },
  {
    id: "q-m08-abs-06",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Abstract BankFee Policy Hierarchy",
    description:
      "Create `abstract class BankAccount` with `protected int balance`, concrete `void applyMonthlyCycle()` (`balance -= monthlyFee()`), and `abstract int monthlyFee()`. `Savings` has fee `5` (or `0` if `balance >= 1000`), and `Checking` has fee `12`. Read `n`, then `n` records (`SAV balance` or `CHK balance`), call `applyMonthlyCycle()`, and print each ending balance on its own line.",
    starterCode: `import java.util.Scanner;

abstract class BankAccount {
    protected int balance;
    BankAccount(int balance) { this.balance = balance; }
    final void applyMonthlyCycle() { balance -= monthlyFee(); }
    abstract int monthlyFee();
    int getBalance() { return balance; }
}

// Define Savings and Checking extending BankAccount

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Process accounts and print ending balances
    }
}`,
    inputFormat: "n followed by n lines of (SAV|CHK balance)",
    outputFormat: "n lines of updated balance",
    constraints: "1 <= n <= 200, 100 <= balance <= 100000",
    sampleInput: "3\nSAV 1200\nSAV 500\nCHK 500",
    sampleOutput: "1200\n495\n488",
    testCases: [
      { input: "3\nSAV 1200\nSAV 500\nCHK 500", expectedOutput: "1200\n495\n488", isHidden: false },
      { input: "2\nSAV 1000\nSAV 999", expectedOutput: "1000\n994", isHidden: true },
      { input: "1\nCHK 100", expectedOutput: "88", isHidden: true },
    ],
    hints: {
      hint1: "In `Savings.monthlyFee()`, return `balance >= 1000 ? 0 : 5`.",
      hint2: "In `Checking.monthlyFee()`, return `12`.",
      hint3: "Store each in `BankAccount acc`, call `acc.applyMonthlyCycle()`, and print `acc.getBalance()`.",
    },
    detailedExplanation:
      "`BankAccount` shares balance storage and the `final` monthly cycle logic while delegating account-specific fees to `abstract monthlyFee()`.",
    optimizedSolution: `import java.util.Scanner;

abstract class BankAccount {
    protected int balance;
    BankAccount(int balance) { this.balance = balance; }
    final void applyMonthlyCycle() { balance -= monthlyFee(); }
    abstract int monthlyFee();
    int getBalance() { return balance; }
}

class Savings extends BankAccount {
    Savings(int balance) { super(balance); }
    @Override int monthlyFee() { return balance >= 1000 ? 0 : 5; }
}

class Checking extends BankAccount {
    Checking(int balance) { super(balance); }
    @Override int monthlyFee() { return 12; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            String kind = sc.next();
            int bal = sc.nextInt();
            BankAccount acc = kind.equals("SAV") ? new Savings(bal) : new Checking(bal);
            acc.applyMonthlyCycle();
            System.out.println(acc.getBalance());
        }
    }
}`,
    relatedConcepts: ["Abstract Class", "Template Method"],
    xpReward: 30,
  },
  {
    id: "q-m08-abs-07",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Multi-Format Report Renderer Pipeline",
    description:
      "Implement `abstract class ReportRenderer` with `final String render(String title, String[] items)` calling abstract `renderTitle(title)`, `renderItem(item)`, and `renderFooter(items.length)` joined by newlines. Implement `MarkdownRenderer` (`# <title>`, `- <item>`, `Total: <count>`) and `HtmlRenderer` (`<h1><title></h1>`, `<li><item></li>`, `<p><count></p>`). Read `fmt` (`MD` or `HTML`), `title`, `n`, and `n` items, and print the rendered report.",
    starterCode: `import java.util.Scanner;

abstract class ReportRenderer {
    final String render(String title, String[] items) {
        StringBuilder sb = new StringBuilder();
        sb.append(renderTitle(title)).append("\\n");
        for (String item : items) sb.append(renderItem(item)).append("\\n");
        sb.append(renderFooter(items.length));
        return sb.toString();
    }
    abstract String renderTitle(String title);
    abstract String renderItem(String item);
    abstract String renderFooter(int count);
}

// Define MarkdownRenderer and HtmlRenderer

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String fmt = sc.next();
        String title = sc.next();
        int n = sc.nextInt();
        String[] items = new String[n];
        for (int i = 0; i < n; i++) items[i] = sc.next();
        // Instantiate renderer and print render(title, items)
    }
}`,
    inputFormat: "fmt (MD|HTML) title n, followed by n single-word items",
    outputFormat: "Rendered multi-line report",
    constraints: "1 <= n <= 50",
    sampleInput: "MD Tasks 2\nCode Test",
    sampleOutput: "# Tasks\n- Code\n- Test\nTotal: 2",
    testCases: [
      { input: "MD Tasks 2\nCode Test", expectedOutput: "# Tasks\n- Code\n- Test\nTotal: 2", isHidden: false },
      { input: "HTML Menu 2\nSoup Salad", expectedOutput: "<h1>Menu</h1>\n<li>Soup</li>\n<li>Salad</li>\n<p>2</p>", isHidden: true },
      { input: "MD Empty 0", expectedOutput: "# Empty\nTotal: 0", isHidden: true },
    ],
    hints: {
      hint1: "`render()` is already `final` in `ReportRenderer` and calls the three abstract hooks.",
      hint2: "For `MarkdownRenderer`: `\"# \" + title`, `\"- \" + item`, `\"Total: \" + count`.",
      hint3: "For `HtmlRenderer`: `\"<h1>\" + title + \"</h1>\"`, `\"<li>\" + item + \"</li>\"`, `\"<p>\" + count + \"</p>\"`.",
    },
    detailedExplanation:
      "Separating the fixed document assembly (`final render`) from abstract element formatters keeps both Markdown and HTML renderers concise and DRY.",
    optimizedSolution: `import java.util.Scanner;

abstract class ReportRenderer {
    final String render(String title, String[] items) {
        StringBuilder sb = new StringBuilder();
        sb.append(renderTitle(title)).append("\\n");
        for (String item : items) sb.append(renderItem(item)).append("\\n");
        sb.append(renderFooter(items.length));
        return sb.toString();
    }
    abstract String renderTitle(String title);
    abstract String renderItem(String item);
    abstract String renderFooter(int count);
}

class MarkdownRenderer extends ReportRenderer {
    @Override String renderTitle(String title) { return "# " + title; }
    @Override String renderItem(String item) { return "- " + item; }
    @Override String renderFooter(int count) { return "Total: " + count; }
}

class HtmlRenderer extends ReportRenderer {
    @Override String renderTitle(String title) { return "<h1>" + title + "</h1>"; }
    @Override String renderItem(String item) { return "<li>" + item + "</li>"; }
    @Override String renderFooter(int count) { return "<p>" + count + "</p>"; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String fmt = sc.next();
        String title = sc.next();
        int n = sc.nextInt();
        String[] items = new String[n];
        for (int i = 0; i < n; i++) items[i] = sc.next();
        ReportRenderer r = fmt.equals("MD") ? new MarkdownRenderer() : new HtmlRenderer();
        System.out.println(r.render(title, items));
    }
}`,
    relatedConcepts: ["Abstract Class", "final Template Method"],
    xpReward: 45,
  },
  {
    id: "q-m08-abs-08",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "ADVANCED",
    format: "PREDICT_OUTPUT",
    title: "Blank final Field and final Reference Mutability",
    description: "What does this snippet output?",
    codeSnippet: `class Holder {
    final int code;
    final int[] arr = {1, 2};
    Holder() { code = 10; }
    Holder(int c) { code = c; }
}
public class Main {
    public static void main(String[] args) {
        final Holder h = new Holder(7);
        h.arr[0] = 99;
        System.out.println(new Holder().code + " " + h.code + " " + h.arr[0]);
    }
}`,
    expectedTextAnswer: "10 7 99",
    inputFormat: "N/A",
    outputFormat: "Three space-separated integers",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "A blank `final` field (`final int code;`) does NOT have to be assigned at declaration—every constructor must assign it once!",
      hint2: "`final Holder h` prevents reassigning `h = ...`, NOT mutating fields/elements inside the object.",
      hint3: "`h.arr[0] = 99` is completely legal -> `10 7 99`.",
    },
    detailedExplanation:
      "Blank `final` instance fields may be assigned once per constructor path (`10` and `7`). Meanwhile, `final` on an object/array reference freezes the reference, not the heap object's contents (`h.arr[0]` becomes `99`).",
    optimizedSolution: "// Output: 10 7 99",
    relatedConcepts: ["Blank final", "final Reference vs Immutability"],
    xpReward: 35,
  },
  {
    id: "q-m08-abs-09",
    moduleId: "mod-08",
    topicId: "mod08-abstract-final",
    difficulty: "ADVANCED",
    format: "DEBUG_PROGRAM",
    title: "Partial Abstract Implementation Hierarchy",
    description:
      "`BasicBot` extends `abstract class Robot` (which has two abstract methods `move()` and `speak()`), implementing only `move()`, and `SmartBot extends BasicBot` implements `speak()`. Currently `BasicBot` fails to compile because it is concrete without implementing `speak()`. Fix the modifiers so `BasicBot` is `abstract` and `new SmartBot()` prints `<move>|<speak>`.",
    starterCode: `import java.util.Scanner;

abstract class Robot {
    abstract String move();
    abstract String speak();
}

class BasicBot extends Robot {
    private final String mode;
    BasicBot(String mode) { this.mode = mode; }
    @Override String move() { return "Roll:" + mode; }
}

class SmartBot extends BasicBot {
    private final String phrase;
    SmartBot(String mode, String phrase) {
        super(mode);
        this.phrase = phrase;
    }
    @Override String speak() { return phrase; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Robot r = new SmartBot(sc.next(), sc.next());
        System.out.println(r.move() + "|" + r.speak());
    }
}`,
    inputFormat: "mode phrase",
    outputFormat: "Roll:<mode>|<phrase>",
    constraints: "Single-token mode and phrase",
    sampleInput: "FAST Ready",
    sampleOutput: "Roll:FAST|Ready",
    testCases: [
      { input: "FAST Ready", expectedOutput: "Roll:FAST|Ready", isHidden: false },
      { input: "ECO Standby", expectedOutput: "Roll:ECO|Standby", isHidden: true },
      { input: "TURBO Go", expectedOutput: "Roll:TURBO|Go", isHidden: true },
    ],
    hints: {
      hint1: "A subclass that implements only SOME abstract methods of its parent must itself be declared `abstract`!",
      hint2: "Add `abstract` to `abstract class BasicBot extends Robot`.",
      hint3: "Then concrete `SmartBot` satisfies the remaining `speak()` contract.",
    },
    detailedExplanation:
      "An intermediate class providing partial implementations of an abstract superclass must be declared `abstract` until a concrete descendant implements every remaining abstract method.",
    optimizedSolution: `import java.util.Scanner;

abstract class Robot {
    abstract String move();
    abstract String speak();
}

abstract class BasicBot extends Robot {
    private final String mode;
    BasicBot(String mode) { this.mode = mode; }
    @Override String move() { return "Roll:" + mode; }
}

class SmartBot extends BasicBot {
    private final String phrase;
    SmartBot(String mode, String phrase) {
        super(mode);
        this.phrase = phrase;
    }
    @Override String speak() { return phrase; }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Robot r = new SmartBot(sc.next(), sc.next());
        System.out.println(r.move() + "|" + r.speak());
    }
}`,
    relatedConcepts: ["Partial Implementation", "Abstract Subclasses"],
    xpReward: 40,
  },

  // ----------------- mod08-object-class (3E, 4M, 2H = 9) -----------------
  {
    id: "q-m08-obj-01",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "BEGINNER",
    format: "WRITE_PROGRAM",
    title: "Override Object.toString() for Course",
    description:
      "Create `Course(String code, int credits)` overriding `public String toString()` to return `\"<code> (<credits> cr)\"`. Read `code` and `credits`, and print the `Course` object directly via `System.out.println(course)`.",
    starterCode: `import java.util.Scanner;

class Course {
    final String code;
    final int credits;
    Course(String code, int credits) { this.code = code; this.credits = credits; }
    // Override public String toString()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Course c = new Course(sc.next(), sc.nextInt());
        System.out.println(c);
    }
}`,
    inputFormat: "code credits",
    outputFormat: "<code> (<credits> cr)",
    constraints: "Single-token code, 1 <= credits <= 10",
    sampleInput: "CS101 4",
    sampleOutput: "CS101 (4 cr)",
    testCases: [
      { input: "CS101 4", expectedOutput: "CS101 (4 cr)", isHidden: false },
      { input: "MATH202 3", expectedOutput: "MATH202 (3 cr)", isHidden: true },
      { input: "JAVA100 5", expectedOutput: "JAVA100 (5 cr)", isHidden: true },
    ],
    hints: {
      hint1: "`Object.toString()` is `public`, so the override MUST be `public String toString()`.",
      hint2: "Use `@Override public String toString()`.",
      hint3: "Return `code + \" (\" + credits + \" cr)\"`.",
    },
    detailedExplanation:
      "`System.out.println(obj)` calls `String.valueOf(obj)` which invokes `obj.toString()`; overriding `toString()` replaces `Course@1a2b3c` with human-readable output.",
    optimizedSolution: `import java.util.Scanner;

class Course {
    final String code;
    final int credits;
    Course(String code, int credits) { this.code = code; this.credits = credits; }
    @Override
    public String toString() {
        return code + " (" + credits + " cr)";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Course c = new Course(sc.next(), sc.nextInt());
        System.out.println(c);
    }
}`,
    relatedConcepts: ["Object.toString()", "@Override"],
    xpReward: 20,
  },
  {
    id: "q-m08-obj-02",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "BEGINNER",
    format: "MCQ",
    title: "Default Object.toString() Format",
    description:
      "When a class `Item` does NOT override `toString()`, what does `new Item().toString()` return?",
    options: [
      "getClass().getName() + '@' + Integer.toHexString(hashCode())",
      "A JSON representation of all fields in `Item`",
      "The simple class name `Item` without a hash code",
      "null",
    ],
    correctOptionIndex: 0,
    inputFormat: "N/A",
    outputFormat: "Single selected option",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Object.toString()` prints the runtime class name, `@`, and unsigned hex hashCode.",
      hint2: "For example: `Item@4554617c`.",
      hint3: "Option 1 matches the exact Javadoc specification.",
    },
    detailedExplanation:
      "Per `java.lang.Object.toString()` Javadoc, the default implementation returns `getClass().getName() + \"@\" + Integer.toHexString(hashCode())`.",
    optimizedSolution: "// Correct Answer: Option 1",
    relatedConcepts: ["Object.toString()", "hashCode()"],
    xpReward: 15,
  },
  {
    id: "q-m08-obj-03",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "BEGINNER",
    format: "PREDICT_OUTPUT",
    title: "Default Object.equals() Reference Identity",
    description: "What does this snippet output?",
    codeSnippet: `class Node {
    int id;
    Node(int id) { this.id = id; }
}
public class Main {
    public static void main(String[] args) {
        Node a = new Node(7);
        Node b = new Node(7);
        Node c = a;
        System.out.println((a == b) + " " + a.equals(b) + " " + a.equals(c));
    }
}`,
    expectedTextAnswer: "false false true",
    inputFormat: "N/A",
    outputFormat: "Three space-separated booleans",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`Node` did NOT override `Object.equals(Object)`.",
      hint2: "The default `Object.equals` simply executes `return (this == obj);`!",
      hint3: "`a` and `b` are distinct instances (`false`), while `c` aliases `a` (`true`).",
    },
    detailedExplanation:
      "Without overriding `equals`, `a.equals(b)` checks reference identity (`==`), returning `false` for separate objects even when their fields match.",
    optimizedSolution: "// Output: false false true",
    relatedConcepts: ["Object.equals()", "Reference Identity"],
    xpReward: 15,
  },
  {
    id: "q-m08-obj-04",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "INTERMEDIATE",
    format: "COMPLETE_CODE",
    title: "Implement equals() and hashCode() for Coordinate",
    description:
      "Complete `equals(Object o)` and `hashCode()` in `Coord(int x, int y)` using `Objects.hash(x, y)`. Read `n`, then `n` coordinates `(x y)`, insert them into a `HashSet<Coord>`, and print the number of unique coordinates.",
    starterCode: `import java.util.*;

class Coord {
    final int x, y;
    Coord(int x, int y) { this.x = x; this.y = y; }
    // Override equals(Object o) and hashCode()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Set<Coord> set = new HashSet<>();
        for (int i = 0; i < n; i++) set.add(new Coord(sc.nextInt(), sc.nextInt()));
        System.out.println(set.size());
    }
}`,
    inputFormat: "n followed by n pairs of (x y)",
    outputFormat: "Count of distinct coordinates",
    constraints: "1 <= n <= 1000",
    sampleInput: "4\n1 2\n3 4\n1 2\n3 4",
    sampleOutput: "2",
    testCases: [
      { input: "4\n1 2\n3 4\n1 2\n3 4", expectedOutput: "2", isHidden: false },
      { input: "3\n0 0\n0 0\n0 0", expectedOutput: "1", isHidden: true },
      { input: "3\n1 2\n2 1\n1 3", expectedOutput: "3", isHidden: true },
    ],
    hints: {
      hint1: "In `equals(Object o)`: check `if (this == o) return true; if (!(o instanceof Coord c)) return false; return x == c.x && y == c.y;`.",
      hint2: "In `hashCode()`: `return Objects.hash(x, y);`.",
      hint3: "Overriding BOTH `equals` and `hashCode` is essential for `HashSet` deduplication.",
    },
    detailedExplanation:
      "`HashSet` uses `hashCode()` to locate a bucket and `equals(Object)` to check membership within that bucket; implementing both consistently guarantees proper value equality.",
    optimizedSolution: `import java.util.*;

class Coord {
    final int x, y;
    Coord(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Coord c)) return false;
        return x == c.x && y == c.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Set<Coord> set = new HashSet<>();
        for (int i = 0; i < n; i++) set.add(new Coord(sc.nextInt(), sc.nextInt()));
        System.out.println(set.size());
    }
}`,
    relatedConcepts: ["equals()", "hashCode()", "HashSet"],
    xpReward: 30,
  },
  {
    id: "q-m08-obj-05",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "INTERMEDIATE",
    format: "DEBUG_PROGRAM",
    title: "Overloaded equals(Tag) Instead of Overridden equals(Object)",
    description:
      "`Tag` defines `public boolean equals(Tag other)`, which OVERLOADS rather than overrides `Object.equals(Object)` — so `HashSet<Tag>` and `List<Tag>.contains` ignore it! Fix `Tag` so `equals` properly overrides `Object.equals(Object)` and `hashCode()` is consistent.",
    starterCode: `import java.util.*;

class Tag {
    final String label;
    Tag(String label) { this.label = label; }

    public boolean equals(Tag other) {
        return other != null && Objects.equals(label, other.label);
    }

    @Override
    public int hashCode() {
        return Objects.hash(label);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Set<Tag> tags = new HashSet<>();
        for (int i = 0; i < n; i++) tags.add(new Tag(sc.next()));
        System.out.println(tags.size());
    }
}`,
    inputFormat: "n followed by n single-word tags",
    outputFormat: "Unique tag count",
    constraints: "1 <= n <= 500",
    sampleInput: "4\njava oop java core",
    sampleOutput: "3",
    testCases: [
      { input: "4\njava oop java core", expectedOutput: "3", isHidden: false },
      { input: "3\napi api api", expectedOutput: "1", isHidden: true },
      { input: "2\nA a", expectedOutput: "2", isHidden: true },
    ],
    hints: {
      hint1: "`Object.equals` takes `Object`, NOT `Tag`!",
      hint2: "Add `@Override` to catch the wrong signature: `@Override public boolean equals(Object o)`.",
      hint3: "Check `if (this == o) return true; if (!(o instanceof Tag t)) return false; return Objects.equals(label, t.label);`.",
    },
    detailedExplanation:
      "`HashSet` calls `Object.equals(Object)` polymorphically; overloading `equals(Tag)` leaves `Object.equals(Object)` un-overridden (identity equality). Always annotate with `@Override`.",
    optimizedSolution: `import java.util.*;

class Tag {
    final String label;
    Tag(String label) { this.label = label; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Tag t)) return false;
        return Objects.equals(label, t.label);
    }

    @Override
    public int hashCode() {
        return Objects.hash(label);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Set<Tag> tags = new HashSet<>();
        for (int i = 0; i < n; i++) tags.add(new Tag(sc.next()));
        System.out.println(tags.size());
    }
}`,
    relatedConcepts: ["equals(Object)", "Overloading Trap", "@Override"],
    xpReward: 30,
  },
  {
    id: "q-m08-obj-06",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "INTERMEDIATE",
    format: "WRITE_PROGRAM",
    title: "Case-Insensitive Email User Deduplication",
    description:
      "Define `Account(String email, String name)` where two `Account` objects are equal if their `email` matches ignoring case (`email.toLowerCase(Locale.ROOT)`), with a matching `hashCode()`. Read `n` accounts (`email name`), insert into a `LinkedHashSet<Account>`, and print each retained `email` in insertion order on its own line.",
    starterCode: `import java.util.*;

class Account {
    final String email, name;
    Account(String email, String name) { this.email = email; this.name = name; }
    // Implement case-insensitive email equals() and hashCode()
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        // Insert into LinkedHashSet<Account> and print retained emails
    }
}`,
    inputFormat: "n followed by n lines of (email name)",
    outputFormat: "Retained unique emails in insertion order",
    constraints: "1 <= n <= 500",
    sampleInput: "3\nAlice@Mail.com Alice\nalice@mail.com A2\nBob@Mail.com Bob",
    sampleOutput: "Alice@Mail.com\nBob@Mail.com",
    testCases: [
      { input: "3\nAlice@Mail.com Alice\nalice@mail.com A2\nBob@Mail.com Bob", expectedOutput: "Alice@Mail.com\nBob@Mail.com", isHidden: false },
      { input: "2\nUSER@X.IO U1\nuser@x.io U2", expectedOutput: "USER@X.IO", isHidden: true },
      { input: "2\na@b.c A\nc@d.e C", expectedOutput: "a@b.c\nc@d.e", isHidden: true },
    ],
    hints: {
      hint1: "CRITICAL: `hashCode()` MUST also use `email.toLowerCase(Locale.ROOT).hashCode()` so equal emails produce equal hash codes!",
      hint2: "`equals(Object o)` checks `email.equalsIgnoreCase(other.email)`.",
      hint3: "`LinkedHashSet` preserves first-seen insertion order while skipping duplicates.",
    },
    detailedExplanation:
      "When `equals` normalizes case, `hashCode` must normalize case identically (`email.toLowerCase(Locale.ROOT)`), preserving the `equals`/`hashCode` contract.",
    optimizedSolution: `import java.util.*;

class Account {
    final String email, name;
    Account(String email, String name) { this.email = email; this.name = name; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Account a)) return false;
        return email.equalsIgnoreCase(a.email);
    }

    @Override
    public int hashCode() {
        return Objects.hash(email.toLowerCase(Locale.ROOT));
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Set<Account> accounts = new LinkedHashSet<>();
        for (int i = 0; i < n; i++) accounts.add(new Account(sc.next(), sc.next()));
        for (Account a : accounts) System.out.println(a.email);
    }
}`,
    relatedConcepts: ["equals/hashCode Contract", "LinkedHashSet"],
    xpReward: 30,
  },
  {
    id: "q-m08-obj-07",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "INTERMEDIATE",
    format: "PREDICT_OUTPUT",
    title: "getClass() vs instanceof in equals()",
    description: "What does this snippet output?",
    codeSnippet: `class Base {
    int x = 1;
    @Override public boolean equals(Object o) {
        return (o instanceof Base b) && x == b.x;
    }
}
class Sub extends Base {}
public class Main {
    public static void main(String[] args) {
        Base a = new Base();
        Base b = new Sub();
        System.out.println((a.getClass() == b.getClass()) + " " + a.equals(b));
    }
}`,
    expectedTextAnswer: "false true",
    inputFormat: "N/A",
    outputFormat: "Two booleans separated by space",
    constraints: "N/A",
    sampleInput: "N/A",
    sampleOutput: "N/A",
    testCases: [],
    hints: {
      hint1: "`getClass()` returns the exact runtime class token (`Base.class` vs `Sub.class`).",
      hint2: "Because `Sub` is a different runtime class than `Base`, `a.getClass() == b.getClass()` is `false`.",
      hint3: "`b instanceof Base` is `true` and `x == b.x` is `1 == 1`, so `a.equals(b)` is `true`.",
    },
    detailedExplanation:
      "`getClass() == o.getClass()` enforces strict same-class equality (`false` for `Base` vs `Sub`), while `instanceof` accepts subtypes (`true`).",
    optimizedSolution: "// Output: false true",
    relatedConcepts: ["Object.getClass()", "equals Symmetry"],
    xpReward: 25,
  },
  {
    id: "q-m08-obj-08",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "ADVANCED",
    format: "REAL_WORLD",
    title: "Deep clone() Implementation via Cloneable",
    description:
      "Implement `Cloneable` on `Squad(String name, int[] scores)` and override `public Squad clone()` so it calls `super.clone()` and deeply clones `scores` (`this.scores.clone()`). Read `name`, `n`, `n` scores, clone `s2 = s1.clone()`, mutate `s2.scores[0] = -1`, and print `s1.scores[0] + \" \" + s2.scores[0]`.",
    starterCode: `import java.util.Scanner;

class Squad implements Cloneable {
    String name;
    int[] scores;
    Squad(String name, int[] scores) { this.name = name; this.scores = scores; }
    // Override public Squad clone() with deep copy of scores
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        Squad s1 = new Squad(name, arr);
        Squad s2 = s1.clone();
        s2.scores[0] = -1;
        System.out.println(s1.scores[0] + " " + s2.scores[0]);
    }
}`,
    inputFormat: "name n followed by n integers",
    outputFormat: "originalFirstScore -1",
    constraints: "1 <= n <= 100",
    sampleInput: "Alpha 3 10 20 30",
    sampleOutput: "10 -1",
    testCases: [
      { input: "Alpha 3 10 20 30", expectedOutput: "10 -1", isHidden: false },
      { input: "Beta 1 99", expectedOutput: "99 -1", isHidden: true },
      { input: "Gamma 2 0 5", expectedOutput: "0 -1", isHidden: true },
    ],
    hints: {
      hint1: "Inside `clone()`, wrap `super.clone()` in a `try/catch (CloneNotSupportedException e)` throwing `AssertionError`.",
      hint2: "Cast to `(Squad) super.clone()` (covariant return type `public Squad clone()`).",
      hint3: "Set `copy.scores = this.scores.clone();` before returning `copy`.",
    },
    detailedExplanation:
      "`Object.clone()` performs a shallow field-by-field copy; overriding `clone()` to also clone mutable array fields (`scores.clone()`) avoids shared-array aliasing.",
    optimizedSolution: `import java.util.Scanner;

class Squad implements Cloneable {
    String name;
    int[] scores;
    Squad(String name, int[] scores) { this.name = name; this.scores = scores; }

    @Override
    public Squad clone() {
        try {
            Squad copy = (Squad) super.clone();
            copy.scores = this.scores.clone();
            return copy;
        } catch (CloneNotSupportedException e) {
            throw new AssertionError(e);
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.next();
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        Squad s1 = new Squad(name, arr);
        Squad s2 = s1.clone();
        s2.scores[0] = -1;
        System.out.println(s1.scores[0] + " " + s2.scores[0]);
    }
}`,
    relatedConcepts: ["Object.clone()", "Cloneable", "Deep Copy"],
    xpReward: 45,
  },
  {
    id: "q-m08-obj-09",
    moduleId: "mod-08",
    topicId: "mod08-object-class",
    difficulty: "ADVANCED",
    format: "WRITE_PROGRAM",
    title: "Composite GridKey Lookup in HashMap",
    description:
      "Create `CellKey(int r, int c)` overriding `equals(Object)`, `hashCode()`, and `toString()` (`\"(r,c)\"`). Read `q` operations (`PUT r c val` or `GET r c`) backed by `HashMap<CellKey, Integer>`. On `GET r c`, print `\"<key>=<val>\"` using `key.toString()` (defaulting `val` to `0` if absent).",
    starterCode: `import java.util.*;

class CellKey {
    final int r, c;
    CellKey(int r, int c) { this.r = r; this.c = c; }
    // Override equals, hashCode, and toString
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        Map<CellKey, Integer> grid = new HashMap<>();
        // Process PUT and GET queries
    }
}`,
    inputFormat: "q followed by q queries (PUT r c val | GET r c)",
    outputFormat: "(r,c)=val per GET query",
    constraints: "1 <= q <= 1000",
    sampleInput: "4\nPUT 2 5 42\nPUT 2 5 99\nGET 2 5\nGET 0 1",
    sampleOutput: "(2,5)=99\n(0,1)=0",
    testCases: [
      { input: "4\nPUT 2 5 42\nPUT 2 5 99\nGET 2 5\nGET 0 1", expectedOutput: "(2,5)=99\n(0,1)=0", isHidden: false },
      { input: "3\nPUT -1 3 15\nGET -1 3\nGET 3 -1", expectedOutput: "(-1,3)=15\n(3,-1)=0", isHidden: true },
      { input: "2\nPUT 0 0 7\nGET 0 0", expectedOutput: "(0,0)=7", isHidden: true },
    ],
    hints: {
      hint1: "`Objects.hash(r, c)` computes a combined hash for both coordinates.",
      hint2: "`toString()` returns `\"(\" + r + \",\" + c + \")\"`.",
      hint3: "Use `grid.getOrDefault(key, 0)` on `GET`.",
    },
    detailedExplanation:
      "Implementing `equals`, `hashCode`, and `toString` together turns `CellKey` into a clean, hash-safe composite key for `HashMap`.",
    optimizedSolution: `import java.util.*;

class CellKey {
    final int r, c;
    CellKey(int r, int c) { this.r = r; this.c = c; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof CellKey k)) return false;
        return r == k.r && c == k.c;
    }

    @Override
    public int hashCode() {
        return Objects.hash(r, c);
    }

    @Override
    public String toString() {
        return "(" + r + "," + c + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        Map<CellKey, Integer> grid = new HashMap<>();
        for (int i = 0; i < q; i++) {
            String op = sc.next();
            int r = sc.nextInt(), c = sc.nextInt();
            CellKey key = new CellKey(r, c);
            if (op.equals("PUT")) {
                grid.put(key, sc.nextInt());
            } else if (op.equals("GET")) {
                System.out.println(key + "=" + grid.getOrDefault(key, 0));
            }
        }
    }
}`,
    relatedConcepts: ["Composite Keys", "equals/hashCode", "toString()"],
    xpReward: 40,
  },
];
