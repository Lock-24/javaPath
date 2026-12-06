import type { VisualizationScenario } from "@/types";

export const VISUALIZATIONS_PART_2: VisualizationScenario[] = [
  {
    id: "vis-string-immutability",
    title: "String Immutability",
    category: "Arrays & Strings",
    moduleId: "mod-06",
    description: "Observe how String operations create a new object instead of mutating the original String.",
    code: `String s = "java";
s.toUpperCase();
s = s.toUpperCase();`,
    steps: [
      {
        stepNumber: 1,
        title: "Create \"java\" in Pool",
        explanation: "`s` points to `\"java\"`.",
        activeLine: 1,
        stringPool: [{ literal: "\"java\"", address: "@0xA1", refs: ["s"], active: true }],
      },
      {
        stepNumber: 2,
        title: "s.toUpperCase() without assignment",
        explanation: "Creates `\"JAVA\"` on Heap, but `s` still points to `\"java\"`!",
        activeLine: 2,
        stringPool: [
          { literal: "\"java\"", address: "@0xA1", refs: ["s"], active: true },
          { literal: "\"JAVA\" (unreferenced)", address: "@0xB2", refs: [] },
        ],
      },
      {
        stepNumber: 3,
        title: "s = s.toUpperCase()",
        explanation: "Now `s` is rebound to `\"JAVA\"`; `\"java\"` remains immutable in memory.",
        activeLine: 3,
        stringPool: [
          { literal: "\"java\"", address: "@0xA1", refs: [] },
          { literal: "\"JAVA\"", address: "@0xB3", refs: ["s"], active: true },
        ],
      },
    ],
  },
  {
    id: "vis-string-pool",
    title: "String Constant Pool",
    category: "Arrays & Strings",
    moduleId: "mod-06",
    description: "Compare pooled literals (`==` true) vs `new String(...)` on the general Heap (`==` false).",
    code: `String a = "Code";
String b = "Code";
String c = new String("Code");`,
    steps: [
      {
        stepNumber: 1,
        title: "String a = \"Code\"",
        explanation: "JVM puts `\"Code\"` into the String Constant Pool.",
        activeLine: 1,
        stringPool: [{ literal: "\"Code\" (Pool)", address: "@0xP1", refs: ["a"], active: true }],
      },
      {
        stepNumber: 2,
        title: "String b = \"Code\"",
        explanation: "JVM finds `\"Code\"` already in the Pool and reuses `@0xP1` (`a == b` is true).",
        activeLine: 2,
        stringPool: [{ literal: "\"Code\" (Pool)", address: "@0xP1", refs: ["a", "b"], active: true }],
      },
      {
        stepNumber: 3,
        title: "String c = new String(\"Code\")",
        explanation: "`new` forces a separate object `@0xH9` on the general Heap (`a == c` is false, `a.equals(c)` is true).",
        activeLine: 3,
        stringPool: [
          { literal: "\"Code\" (Pool)", address: "@0xP1", refs: ["a", "b"] },
          { literal: "\"Code\" (Heap)", address: "@0xH9", refs: ["c"], active: true },
        ],
      },
    ],
  },
  {
    id: "vis-objects-constructors",
    title: "Objects & Constructors",
    category: "OOP & Inheritance",
    moduleId: "mod-07",
    description: "Watch `new User(\"Mia\")` allocate on the Heap and run its constructor.",
    code: `class User {
    String name;
    User(String n) { this.name = n; }
}
User u = new User("Mia");`,
    steps: [
      {
        stepNumber: 1,
        title: "Allocate Heap Memory",
        explanation: "`new User(...)` allocates an empty `User` object (`name = null`) on the Heap.",
        activeLine: 5,
        heapObjects: [{ id: "@0xU1", label: "User", type: "Object", fields: [{ name: "name", value: "null" }], highlight: true }],
      },
      {
        stepNumber: 2,
        title: "Run Constructor User(\"Mia\")",
        explanation: "Constructor sets `this.name = \"Mia\"` and returns `@0xU1` to `u`.",
        activeLine: 3,
        stackFrames: [{ method: "main()", variables: [{ name: "u", type: "User", value: "@0xU1", highlight: true }] }],
        heapObjects: [{ id: "@0xU1", label: "User", type: "Object", fields: [{ name: "name", value: "\"Mia\"" }], highlight: true }],
      },
    ],
  },
  {
    id: "vis-this-super",
    title: "this & super Keywords",
    category: "OOP & Inheritance",
    moduleId: "mod-08",
    description: "Trace `super(name)` initializing the parent part before `this.role` initializes the child part.",
    code: `class Person {
    String name;
    Person(String name) { this.name = name; }
}
class Dev extends Person {
    String role;
    Dev(String name, String role) {
        super(name);
        this.role = role;
    }
}`,
    steps: [
      {
        stepNumber: 1,
        title: "Call new Dev(\"Sam\", \"Backend\")",
        explanation: "Enters `Dev` constructor; first line must be `super(name)`.",
        activeLine: 8,
        stackFrames: [{ method: "Dev()", variables: [{ name: "this", type: "Dev", value: "@0xD1" }] }],
      },
      {
        stepNumber: 2,
        title: "Person(name) sets this.name",
        explanation: "`super(\"Sam\")` runs `Person` constructor and sets `name = \"Sam\"`.",
        activeLine: 3,
        heapObjects: [{ id: "@0xD1", label: "Dev (Person part)", type: "Object", fields: [{ name: "name", value: "\"Sam\"" }, { name: "role", value: "null" }], highlight: true }],
      },
      {
        stepNumber: 3,
        title: "Dev() sets this.role",
        explanation: "Control returns to `Dev` constructor which sets `role = \"Backend\"`.",
        activeLine: 9,
        heapObjects: [{ id: "@0xD1", label: "Dev", type: "Object", fields: [{ name: "name", value: "\"Sam\"" }, { name: "role", value: "\"Backend\"" }], highlight: true }],
      },
    ],
  },
  {
    id: "vis-inheritance",
    title: "Inheritance Hierarchy",
    category: "OOP & Inheritance",
    moduleId: "mod-08",
    description: "See how a subclass object contains both inherited superclass fields and its own specialized fields.",
    code: `class Animal { int legs = 4; }
class Dog extends Animal { String breed = "Lab"; }
Dog d = new Dog();`,
    steps: [
      {
        stepNumber: 1,
        title: "Instantiate Dog",
        explanation: "`Dog` object on Heap includes `legs` (from `Animal`) + `breed` (from `Dog`).",
        activeLine: 3,
        stackFrames: [{ method: "main()", variables: [{ name: "d", type: "Dog", value: "@0xG1" }] }],
        heapObjects: [{ id: "@0xG1", label: "Dog extends Animal", type: "Object", fields: [{ name: "Animal.legs", value: "4" }, { name: "Dog.breed", value: "\"Lab\"" }], highlight: true }],
      },
    ],
  },
  {
    id: "vis-method-overriding",
    title: "Method Overriding",
    category: "OOP & Inheritance",
    moduleId: "mod-08",
    description: "See how `@Override` replaces the parent method in the subclass's virtual method table.",
    code: `class Base { void greet() { System.out.println("Base"); } }
class Child extends Base {
    @Override void greet() { System.out.println("Child"); }
}
new Child().greet();`,
    steps: [
      {
        stepNumber: 1,
        title: "Resolve greet() on Child",
        explanation: "JVM checks `Child`'s method table first, finds overridden `greet()`, and prints `Child`.",
        activeLine: 3,
        heapObjects: [{ id: "@0xC1", label: "Child", type: "vtable", fields: [{ name: "greet()", value: "Child.greet()" }], highlight: true }],
        consoleOutput: "Child",
      },
    ],
  },
  {
    id: "vis-dynamic-dispatch",
    title: "Dynamic Method Dispatch",
    category: "OOP & Inheritance",
    moduleId: "mod-08",
    description: "A `Shape` reference points to a `Circle` object; JVM dispatches `draw()` at runtime based on the object.",
    code: `Shape s = new Circle();
s.draw(); // Runtime dispatch -> Circle.draw()`,
    steps: [
      {
        stepNumber: 1,
        title: "Upcast: Shape s = new Circle()",
        explanation: "Compile-time type of `s` is `Shape`, but runtime object on Heap is `Circle`.",
        activeLine: 1,
        stackFrames: [{ method: "main()", variables: [{ name: "s (Shape)", type: "Shape", value: "@0xCR1", highlight: true }] }],
        heapObjects: [{ id: "@0xCR1", label: "Circle", type: "Runtime Object", fields: [{ name: "draw()", value: "Circle.draw()" }] }],
      },
      {
        stepNumber: 2,
        title: "Dynamic Dispatch s.draw()",
        explanation: "JVM follows `@0xCR1` to `Circle` and invokes `Circle.draw()`.",
        activeLine: 2,
        consoleOutput: "Drawing Circle",
      },
    ],
  },
  {
    id: "vis-interfaces",
    title: "Interfaces & Contracts",
    category: "OOP & Inheritance",
    moduleId: "mod-10",
    description: "Decouple caller from concrete implementations via an interface reference.",
    code: `interface Notifier { void send(String msg); }
class EmailNotifier implements Notifier {
    public void send(String msg) { System.out.println("Email: " + msg); }
}
Notifier n = new EmailNotifier();
n.send("Welcome!");`,
    steps: [
      {
        stepNumber: 1,
        title: "Bind Interface Reference",
        explanation: "`Notifier n` holds `@0xE1` (`EmailNotifier`). Caller depends only on the `Notifier` contract.",
        activeLine: 5,
        stackFrames: [{ method: "main()", variables: [{ name: "n (Notifier)", type: "Notifier", value: "@0xE1", highlight: true }] }],
        heapObjects: [{ id: "@0xE1", label: "EmailNotifier", type: "Impl", fields: [{ name: "send()", value: "EmailNotifier.send" }] }],
      },
      {
        stepNumber: 2,
        title: "Invoke n.send(\"Welcome!\")",
        explanation: "Dispatches to `EmailNotifier.send()`.",
        activeLine: 6,
        consoleOutput: "Email: Welcome!",
      },
    ],
  },
  {
    id: "vis-exception-handling",
    title: "Exception Handling Flow",
    category: "Exceptions & Concurrency",
    moduleId: "mod-13",
    description: "Trace stack unwinding from `try` -> `catch` -> `finally` when an exception is thrown.",
    code: `try {
    int x = 10 / 0;
    System.out.println("Skipped");
} catch (ArithmeticException e) {
    System.out.println("Caught!");
} finally {
    System.out.println("Finally!");
}`,
    steps: [
      {
        stepNumber: 1,
        title: "Throw ArithmeticException",
        explanation: "`10 / 0` throws `ArithmeticException`; line 3 is skipped immediately.",
        activeLine: 2,
        heapObjects: [{ id: "@0xEX", label: "ArithmeticException", type: "Exception", fields: [{ name: "message", value: "\"/ by zero\"" }], highlight: true }],
      },
      {
        stepNumber: 2,
        title: "Enter matching catch block",
        explanation: "JVM matches `ArithmeticException` and runs `catch`.",
        activeLine: 5,
        consoleOutput: "Caught!",
      },
      {
        stepNumber: 3,
        title: "Execute finally block",
        explanation: "`finally` always runs for guaranteed cleanup.",
        activeLine: 7,
        consoleOutput: "Caught!\nFinally!",
      },
    ],
  },
  {
    id: "vis-thread-lifecycle",
    title: "Thread Lifecycle & States",
    category: "Exceptions & Concurrency",
    moduleId: "mod-14",
    description: "Watch a Thread transition through NEW -> RUNNABLE -> TIMED_WAITING -> TERMINATED.",
    code: `Thread t = new Thread(() -> {
    try { Thread.sleep(100); } catch (Exception e) {}
});
t.start();
t.join();`,
    steps: [
      {
        stepNumber: 1,
        title: "new Thread(...)",
        explanation: "Thread `t` is created in `NEW` state.",
        activeLine: 1,
        threads: [{ name: "Worker-t", state: "NEW", note: "Instantiated, start() not called" }],
      },
      {
        stepNumber: 2,
        title: "t.start()",
        explanation: "`t` moves to `RUNNABLE` and is scheduled by the OS/JVM.",
        activeLine: 4,
        threads: [{ name: "Worker-t", state: "RUNNABLE", note: "Executing run()" }],
      },
      {
        stepNumber: 3,
        title: "Thread.sleep(100) & main.join()",
        explanation: "`Worker-t` enters `TIMED_WAITING`; `main` enters `WAITING` via `t.join()`.",
        activeLine: 2,
        threads: [
          { name: "Worker-t", state: "TIMED_WAITING", note: "Sleeping 100ms" },
          { name: "main", state: "WAITING", note: "Waiting on t.join()" },
        ],
      },
      {
        stepNumber: 4,
        title: "run() completes",
        explanation: "`Worker-t` becomes `TERMINATED` and `main` resumes `RUNNABLE`.",
        activeLine: 5,
        threads: [
          { name: "Worker-t", state: "TERMINATED", note: "Finished" },
          { name: "main", state: "RUNNABLE", note: "Resumed after join()" },
        ],
      },
    ],
  },
  {
    id: "vis-synchronization",
    title: "Synchronization & Interthread Communication",
    category: "Exceptions & Concurrency",
    moduleId: "mod-14",
    description: "See how `synchronized` monitor locks, `wait()`, and `notify()` coordinate Producer and Consumer threads.",
    code: `synchronized (box) {
    while (!box.ready) box.wait();
    box.take();
}`,
    steps: [
      {
        stepNumber: 1,
        title: "Consumer acquires lock & calls wait()",
        explanation: "Since `box.ready` is false, Consumer calls `wait()`, RELEASING the lock and entering `WAITING`.",
        activeLine: 2,
        threads: [
          { name: "Consumer", state: "WAITING", note: "Released monitor lock via wait()" },
          { name: "Producer", state: "RUNNABLE", note: "Can now acquire box lock" },
        ],
      },
      {
        stepNumber: 2,
        title: "Producer puts item & calls notify()",
        explanation: "Producer acquires `box` lock, sets `ready = true`, calls `notify()`, and exits.",
        activeLine: 2,
        threads: [
          { name: "Producer", state: "RUNNABLE", note: "Called box.notify() & released lock" },
          { name: "Consumer", state: "BLOCKED", note: "Woken up, reacquiring monitor lock" },
        ],
      },
      {
        stepNumber: 3,
        title: "Consumer reacquires lock & consumes",
        explanation: "Consumer wakes from `wait()`, sees `ready == true`, and executes `box.take()`.",
        activeLine: 3,
        threads: [
          { name: "Consumer", state: "RUNNING", note: "Executing box.take()" },
        ],
        consoleOutput: "Consumed item!",
      },
    ],
  },
];
