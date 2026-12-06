import type { Lesson } from "@/types";

export const LESSONS_PART_3: Lesson[] = [
  // ================= MODULE 08: INHERITANCE =================
  {
    id: "lesson-mod08-inheritance-basics",
    moduleId: "mod-08",
    chapterId: "ch-08-01",
    topicId: "mod08-inheritance-basics",
    title: "extends & Types of Inheritance",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod07-encapsulation"],
    introduction:
      "Inheritance lets a subclass (`extends`) reuse fields and methods from a superclass, forming an **IS-A** relationship.",
    simpleExplanation:
      "`Dog extends Animal` means a `Dog` IS-A `Animal`: it inherits `eat()` and `sleep()` automatically, and can add its own `bark()` method. Java supports single, multilevel, and hierarchical inheritance for classes (no multiple class inheritance to avoid the Diamond Problem).",
    whyItMatters:
      "Eliminates duplicate code across related types and enables polymorphism.",
    syntax: `class Animal { void eat() { System.out.println("Eating"); } }
class Dog extends Animal { void bark() { System.out.println("Barking"); } }`,
    codeExamples: [
      {
        title: "Single & Multilevel Inheritance",
        code: `class Vehicle {
    void start() { System.out.println("Engine started"); }
}
class Car extends Vehicle {
    void drive() { System.out.println("Car driving"); }
}

public class InheritanceDemo {
    public static void main(String[] args) {
        Car c = new Car();
        c.start();
        c.drive();
    }
}`,
        lineByLine: [
          { line: "class Car extends Vehicle", explanation: "`Car` inherits `start()` from `Vehicle`." },
          { line: "c.start();", explanation: "Calls inherited method on `Car` instance." },
        ],
        expectedOutput: `Engine started
Car driving`,
      },
    ],
    realWorldApplications: [
      "Framework base classes (`Exception` -> `RuntimeException` -> `IllegalArgumentException`).",
    ],
    visualExplanation: {
      summary: "IS-A hierarchy: Dog -> Mammal -> Animal -> Object.",
      diagramType: "hierarchy",
      nodes: [
        { label: "Superclass: Vehicle", detail: "Defines shared `start()`." },
        { label: "Subclass: Car", detail: "Inherits `start()` + adds `drive()`." },
      ],
      visualizationId: "vis-inheritance",
    },
    commonMistakes: [
      { mistake: "Expecting `private` fields of superclass to be directly accessible in subclass.", fix: "`private` members are not directly visible; use `protected` or `public` getters." },
    ],
    interviewConcepts: [
      "Why Java does not support multiple inheritance of classes (Diamond Problem).",
      "IS-A (inheritance) vs HAS-A (composition).",
    ],
    quickRevisionNotes: [
      "Every class implicitly extends `java.lang.Object`.",
      "Constructors are NOT inherited, they are chained via `super()`.",
    ],
    relatedQuestionIds: ["q-08-01"],
  },
  {
    id: "lesson-mod08-super-keyword",
    moduleId: "mod-08",
    chapterId: "ch-08-01",
    topicId: "mod08-super-keyword",
    title: "The super Keyword & Constructor Chaining",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod08-inheritance-basics"],
    introduction:
      "`super` refers to the immediate parent class. It is used to call a parent constructor (`super(...)`), access a shadowed parent field (`super.x`), or invoke an overridden parent method (`super.show()`).",
    simpleExplanation:
      "When you construct a `Dog`, Java must construct the `Animal` part first! If the parent has no no-arg constructor, you must explicitly call `super(args)` as the very first line of the child constructor.",
    whyItMatters:
      "Ensures parent state is properly initialized before child state runs.",
    syntax: `class Child extends Parent {
    Child(String name) {
        super(name);
    }
}`,
    codeExamples: [
      {
        title: "Constructor Chaining with super()",
        code: `class Person {
    String name;
    Person(String name) {
        this.name = name;
        System.out.println("Person created: " + name);
    }
}

class Employee extends Person {
    String role;
    Employee(String name, String role) {
        super(name);
        this.role = role;
        System.out.println("Employee role: " + role);
    }
}

public class SuperDemo {
    public static void main(String[] args) {
        new Employee("Liam", "Engineer");
    }
}`,
        lineByLine: [
          { line: "super(name);", explanation: "Invokes `Person(String)` before executing `Employee`'s body." },
        ],
        expectedOutput: `Person created: Liam
Employee role: Engineer`,
      },
    ],
    realWorldApplications: [
      "Calling `super.save()` in overridden lifecycle hooks.",
    ],
    visualExplanation: {
      summary: "Constructor execution flows top-down from `Object` -> `Parent` -> `Child`.",
      diagramType: "flow",
      nodes: [
        { label: "1. Object()", detail: "Root constructor runs first." },
        { label: "2. Person(name)", detail: "Superclass initializes `name`." },
        { label: "3. Employee(name, role)", detail: "Subclass initializes `role`." },
      ],
      visualizationId: "vis-this-super",
    },
    commonMistakes: [
      { mistake: "Using both `this(...)` and `super(...)` in the same constructor.", fix: "Both must be the first statement, so you can only have one." },
    ],
    interviewConcepts: [
      "Order of execution: static blocks -> instance blocks -> parent constructor -> child constructor.",
    ],
    quickRevisionNotes: [
      "Compiler inserts `super()` automatically if you omit both `this(...)` and `super(...)`.",
    ],
    relatedQuestionIds: ["q-08-02"],
  },
  {
    id: "lesson-mod08-overriding",
    moduleId: "mod-08",
    chapterId: "ch-08-01",
    topicId: "mod08-overriding",
    title: "Method Overriding & @Override",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod08-super-keyword"],
    introduction:
      "Method overriding lets a subclass provide a specialized implementation of a method already defined in its superclass with the same signature.",
    simpleExplanation:
      "`Shape` defines `area()`. `Circle` and `Rectangle` override `area()` with their own formulas. Always annotate with `@Override` so the compiler catches typos!",
    whyItMatters:
      "Overriding is the foundation of runtime polymorphism.",
    syntax: `@Override
public double area() {
    return Math.PI * r * r;
}`,
    codeExamples: [
      {
        title: "Overriding Methods with @Override",
        code: `class Animal {
    void speak() { System.out.println("..."); }
}
class Cat extends Animal {
    @Override
    void speak() { System.out.println("Meow"); }
}

public class OverrideDemo {
    public static void main(String[] args) {
        Animal a = new Cat();
        a.speak();
    }
}`,
        lineByLine: [
          { line: "@Override", explanation: "Compile-time check ensuring `speak()` actually overrides a superclass method." },
          { line: "a.speak();", explanation: "Calls `Cat`'s `speak()` at runtime -> Meow." },
        ],
        expectedOutput: `Meow`,
      },
    ],
    realWorldApplications: [
      "Customizing `toString()`, `equals()`, and framework callbacks.",
    ],
    visualExplanation: {
      summary: "Overriding rules: same name & parameters, equal or wider access, same or covariant return type.",
      diagramType: "table",
      nodes: [
        { label: "Overloading", detail: "Same class, DIFFERENT params, compile-time." },
        { label: "Overriding", detail: "Subclass, SAME params, runtime." },
      ],
      visualizationId: "vis-method-overriding",
    },
    commonMistakes: [
      { mistake: "Reducing visibility when overriding (e.g., `public` -> `private`).", fix: "Overriding method cannot be more restrictive than the parent method." },
    ],
    interviewConcepts: [
      "Covariant return types in overriding.",
      "Why `private`, `static`, and `final` methods cannot be overridden.",
    ],
    quickRevisionNotes: [
      "Always use `@Override`.",
    ],
    relatedQuestionIds: ["q-08-03"],
  },
  {
    id: "lesson-mod08-dynamic-dispatch",
    moduleId: "mod-08",
    chapterId: "ch-08-01",
    topicId: "mod08-dynamic-dispatch",
    title: "Dynamic Method Dispatch & Runtime Polymorphism",
    difficulty: "ADVANCED",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod08-overriding"],
    introduction:
      "Dynamic method dispatch is the mechanism by which a call to an overridden method is resolved at **runtime** based on the actual object type, not the reference variable type.",
    simpleExplanation:
      "If `Payment p = new CreditCard();`, the compiler only sees `Payment`, but at runtime the JVM looks at the actual object (`CreditCard`) and runs `CreditCard.pay()`.",
    whyItMatters:
      "Lets you write generic code (`for (Shape s : shapes) s.draw();`) that works for future subclasses without modifying existing code.",
    syntax: `Parent ref = new Child();
ref.overriddenMethod(); // executes Child's version`,
    codeExamples: [
      {
        title: "Polymorphic Array of Shapes",
        code: `class Shape {
    void draw() { System.out.println("Drawing Shape"); }
}
class Circle extends Shape {
    @Override void draw() { System.out.println("Drawing Circle"); }
}
class Square extends Shape {
    @Override void draw() { System.out.println("Drawing Square"); }
}

public class DispatchDemo {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(), new Square() };
        for (Shape s : shapes) {
            s.draw();
        }
    }
}`,
        lineByLine: [
          { line: "Shape[] shapes = { new Circle(), new Square() };", explanation: "Upcasting: `Shape` references hold `Circle` and `Square` objects." },
          { line: "s.draw();", explanation: "JVM dispatches dynamically to each object's actual `draw()` method." },
        ],
        expectedOutput: `Drawing Circle
Drawing Square`,
      },
    ],
    realWorldApplications: [
      "Plugin architectures, payment gateways, UI rendering trees.",
    ],
    visualExplanation: {
      summary: "Reference type determines WHAT methods can be called; Object type determines WHICH implementation runs.",
      diagramType: "memory",
      nodes: [
        { label: "Stack: Shape s", detail: "Compile-time type: Shape" },
        { label: "Heap: Circle@101", detail: "Runtime vtable points to Circle.draw()" },
      ],
      visualizationId: "vis-dynamic-dispatch",
    },
    commonMistakes: [
      { mistake: "Expecting fields (`s.x`) to be polymorphic like methods.", fix: "Fields are resolved by reference type (compile-time), NOT dynamically!" },
    ],
    interviewConcepts: [
      "Upcasting vs Downcasting (`instanceof` pattern matching).",
      "Why methods are polymorphic while fields are not.",
    ],
    quickRevisionNotes: [
      "Methods -> runtime object type; Fields -> compile-time reference type.",
    ],
    relatedQuestionIds: ["q-08-04"],
  },
  {
    id: "lesson-mod08-abstract-final",
    moduleId: "mod-08",
    chapterId: "ch-08-01",
    topicId: "mod08-abstract-final",
    title: "abstract Classes & final Classes/Methods",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod08-overriding"],
    introduction:
      "An `abstract` class cannot be instantiated directly and can declare `abstract` methods (no body) that subclasses MUST implement. Conversely, `final` prevents inheritance (on a class) or overriding (on a method).",
    simpleExplanation:
      "`abstract` says 'you MUST extend me and fill in the blanks'. `final` says 'stop here—no subclassing or overriding allowed' (like `String` and `Math`).",
    whyItMatters:
      "Abstract classes share common state + template logic; `final` locks down security-critical or immutable classes.",
    syntax: `abstract class Shape { abstract double area(); }
final class Constants { }`,
    codeExamples: [
      {
        title: "Abstract Template Class",
        code: `abstract class Report {
    abstract String body();
    void print() {
        System.out.println("--- REPORT ---");
        System.out.println(body());
    }
}

class SalesReport extends Report {
    @Override String body() { return "Sales: $50,000"; }
}

public class AbstractDemo {
    public static void main(String[] args) {
        Report r = new SalesReport();
        r.print();
    }
}`,
        lineByLine: [
          { line: "abstract String body();", explanation: "Forces every concrete subclass to provide `body()`." },
          { line: "void print()", explanation: "Concrete shared method calling the abstract `body()`." },
        ],
        expectedOutput: `--- REPORT ---
Sales: $50,000`,
      },
    ],
    realWorldApplications: [
      "Template Method pattern, `java.lang.String` (`final`), `AbstractList` (`abstract`).",
    ],
    visualExplanation: {
      summary: "`abstract` and `final` are opposites and can NEVER be combined on the same class or method.",
      diagramType: "table",
      nodes: [
        { label: "abstract class", detail: "Cannot use `new`; meant to be subclassed." },
        { label: "final class", detail: "Cannot be subclassed (e.g., `String`)." },
      ],
    },
    commonMistakes: [
      { mistake: "Trying to instantiate an abstract class with `new Report()`.", fix: "Instantiate a concrete subclass (`new SalesReport()`)." },
    ],
    interviewConcepts: [
      "Can an abstract class have a constructor? Yes, called via `super()` by subclasses.",
      "Abstract class vs Interface.",
    ],
    quickRevisionNotes: [
      "`abstract` = incomplete blueprint; `final` = locked/immutable hierarchy.",
    ],
    relatedQuestionIds: ["q-08-05"],
  },
  {
    id: "lesson-mod08-object-class",
    moduleId: "mod-08",
    chapterId: "ch-08-01",
    topicId: "mod08-object-class",
    title: "The Object Class (toString, equals, hashCode)",
    difficulty: "ADVANCED",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod08-overriding"],
    introduction:
      "`java.lang.Object` is the root of every class hierarchy in Java. Its most important methods are `toString()`, `equals(Object)`, and `hashCode()`.",
    simpleExplanation:
      "By default, `equals()` only checks `==` (memory address). If two `User` objects have the same `id`, you override `equals()` and `hashCode()` so collections like `HashSet` and `HashMap` treat them as equal.",
    whyItMatters:
      "Breaking the `equals` / `hashCode` contract causes silent bugs in `HashMap` and `HashSet`.",
    syntax: `@Override public boolean equals(Object o) { ... }
@Override public int hashCode() { return Objects.hash(id); }`,
    codeExamples: [
      {
        title: "Overriding toString, equals, and hashCode",
        code: `import java.util.Objects;

class Point {
    int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }

    @Override
    public String toString() { return "(" + x + "," + y + ")"; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Point p)) return false;
        return x == p.x && y == p.y;
    }

    @Override
    public int hashCode() { return Objects.hash(x, y); }
}

public class ObjectDemo {
    public static void main(String[] args) {
        Point p1 = new Point(2, 3);
        Point p2 = new Point(2, 3);
        System.out.println(p1);
        System.out.println("Equal? " + p1.equals(p2));
    }
}`,
        lineByLine: [
          { line: "if (!(o instanceof Point p)) return false;", explanation: "Pattern-matching `instanceof` safely checks type and casts." },
          { line: "Objects.hash(x, y)", explanation: "Generates consistent hash code from the same fields used in `equals`." },
        ],
        expectedOutput: `(2,3)
Equal? true`,
      },
    ],
    realWorldApplications: [
      "Entity equality in `HashMap`, `HashSet`, and unit test assertions (`assertEquals`).",
    ],
    visualExplanation: {
      summary: "The Contract: If `a.equals(b)` is true, then `a.hashCode() == b.hashCode()` MUST be true.",
      diagramType: "table",
      nodes: [
        { label: "toString()", detail: "Human-readable string representation." },
        { label: "equals(Object)", detail: "Logical value equality." },
        { label: "hashCode()", detail: "Bucket key for Hash-based collections." },
      ],
    },
    commonMistakes: [
      { mistake: "Overriding `equals()` without overriding `hashCode()`.", fix: "Always override both together using the same fields." },
    ],
    interviewConcepts: [
      "The `equals()` and `hashCode()` contract.",
    ],
    quickRevisionNotes: [
      "Equal objects MUST have equal hash codes.",
    ],
    relatedQuestionIds: ["q-08-06"],
  },

  // ================= MODULE 09: PACKAGES =================
  {
    id: "lesson-mod09-creating-packages",
    moduleId: "mod-09",
    chapterId: "ch-09-01",
    topicId: "mod09-creating-packages",
    title: "Creating & Organizing Packages",
    difficulty: "BEGINNER",
    estimatedMinutes: 7,
    prerequisites: ["lesson-mod07-classes-objects"],
    introduction:
      "A package is a namespace that groups related classes and interfaces, preventing naming collisions and organizing large codebases.",
    simpleExplanation:
      "Packages mirror folders on disk: `package com.javapath.util;` belongs in `com/javapath/util/`. The `package` statement must be the very first non-comment line in the file.",
    whyItMatters:
      "Every real Java project (Maven/Gradle) uses reverse-domain package names like `com.company.app.service`.",
    syntax: `package com.javapath.model;

public class Lesson { }`,
    codeExamples: [
      {
        title: "Package Declaration & Built-in Packages",
        code: `// In real multi-file projects: package com.javapath.demo;
import java.time.LocalDate;

public class PackageDemo {
    public static void main(String[] args) {
        System.out.println("Today: " + LocalDate.now());
    }
}`,
        lineByLine: [
          { line: "import java.time.LocalDate;", explanation: "Imports `LocalDate` from the `java.time` package." },
        ],
        expectedOutput: `Today: 2026-12-06`,
      },
    ],
    realWorldApplications: [
      "Organizing layered architectures: `controller`, `service`, `repository`, `model`.",
    ],
    visualExplanation: {
      summary: "Package hierarchy maps 1-to-1 to directory hierarchy.",
      diagramType: "hierarchy",
      nodes: [
        { label: "com.javapath", detail: "Root company/project namespace" },
        { label: "com.javapath.model", detail: "Data classes" },
        { label: "com.javapath.service", detail: "Business logic" },
      ],
    },
    commonMistakes: [
      { mistake: "Putting `import` before `package`.", fix: "`package` MUST come before `import`." },
    ],
    interviewConcepts: [
      "Reverse-domain naming convention (`com.example.app`).",
      "Default package (`java.lang` is imported automatically).",
    ],
    quickRevisionNotes: [
      "Order: `package` -> `import` -> `class`.",
      "`java.lang.*` is imported automatically in every Java file.",
    ],
    relatedQuestionIds: ["q-09-01"],
  },
  {
    id: "lesson-mod09-importing",
    moduleId: "mod-09",
    chapterId: "ch-09-01",
    topicId: "mod09-importing",
    title: "import, Static Imports & CLASSPATH",
    difficulty: "BEGINNER",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod09-creating-packages"],
    introduction:
      "`import` lets you refer to classes from other packages by their short name. `import static` lets you use static members (like `Math.PI` or `Math.sqrt`) without qualifying the class name.",
    simpleExplanation:
      "Instead of writing `java.util.ArrayList` everywhere, `import java.util.ArrayList;` lets you just write `ArrayList`. `CLASSPATH` tells the JVM where to search for `.class` and `.jar` files.",
    whyItMatters:
      "Understanding `import` and `CLASSPATH` prevents `ClassNotFoundException` and ambiguous class name errors.",
    syntax: `import java.util.List;
import static java.lang.Math.*;`,
    codeExamples: [
      {
        title: "Using Static Imports for Math",
        code: `import static java.lang.Math.PI;
import static java.lang.Math.pow;

public class StaticImportDemo {
    public static void main(String[] args) {
        double area = PI * pow(3, 2);
        System.out.printf("Area: %.2f%n", area);
    }
}`,
        lineByLine: [
          { line: "import static java.lang.Math.PI;", explanation: "Imports the static constant `PI` directly." },
          { line: "pow(3, 2)", explanation: "Calls `Math.pow(3, 2)` without the `Math.` prefix." },
        ],
        expectedOutput: `Area: 28.27`,
      },
    ],
    realWorldApplications: [
      "JUnit assertions (`import static org.junit.jupiter.api.Assertions.*;`).",
    ],
    visualExplanation: {
      summary: "Wildcard `import java.util.*;` imports classes in `java.util` only—NOT subpackages like `java.util.stream`.",
      diagramType: "table",
      nodes: [
        { label: "import pkg.Class;", detail: "Specific import (preferred for clarity)." },
        { label: "import pkg.*;", detail: "On-demand import (no runtime overhead)." },
        { label: "import static pkg.Class.member;", detail: "Imports static fields/methods." },
      ],
    },
    commonMistakes: [
      { mistake: "Expecting `import java.util.*;` to import `java.util.regex.Pattern`.", fix: "Subpackages must be imported separately." },
    ],
    interviewConcepts: [
      "Does `import` increase compiled `.class` file size? No, it is compile-time syntactic sugar.",
    ],
    quickRevisionNotes: [
      "Wildcard `*` does NOT include subpackages.",
    ],
    relatedQuestionIds: ["q-09-02"],
  },
  {
    id: "lesson-mod09-package-access",
    moduleId: "mod-09",
    chapterId: "ch-09-01",
    topicId: "mod09-package-access",
    title: "Package-Private & protected Access",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod09-importing", "lesson-mod07-encapsulation"],
    introduction:
      "When you omit an access modifier, a class or member has **package-private** (default) visibility—accessible only to classes in the same package. `protected` extends that access to subclasses in *other* packages.",
    simpleExplanation:
      "Package-private is like a 'neighborhood-only' rule. `protected` is 'neighborhood + family members living anywhere'.",
    whyItMatters:
      "Helps you hide internal helper classes inside a package while exposing only the `public` API.",
    syntax: `class InternalHelper { } // package-private
public class PublicApi {
    protected void hook() { }
}`,
    codeExamples: [
      {
        title: "Demonstrating Access Levels in One File",
        code: `class PackageHelper {
    String defaultMsg = "Visible in same package";
    protected String protectedMsg = "Visible in package & subclasses";
}

public class AccessDemo {
    public static void main(String[] args) {
        PackageHelper h = new PackageHelper();
        System.out.println(h.defaultMsg);
        System.out.println(h.protectedMsg);
    }
}`,
        lineByLine: [
          { line: "class PackageHelper", explanation: "No `public` keyword -> package-private class." },
        ],
        expectedOutput: `Visible in same package
Visible in package & subclasses`,
      },
    ],
    realWorldApplications: [
      "Modularizing libraries so internal helpers cannot be misused by external callers.",
    ],
    visualExplanation: {
      summary: "Access across packages: `public` (always) > `protected` (subclasses) > default (never) > `private` (never).",
      diagramType: "table",
      nodes: [
        { label: "Same Package", detail: "public, protected, default all visible." },
        { label: "Different Package (Subclass)", detail: "public, protected visible." },
        { label: "Different Package (Non-Subclass)", detail: "Only `public` visible." },
      ],
    },
    commonMistakes: [
      { mistake: "Declaring two `public` top-level classes in the same `.java` file.", fix: "A `.java` file can have at most ONE `public` top-level class, matching the filename." },
    ],
    interviewConcepts: [
      "Top-level classes can only be `public` or package-private (never `private` or `protected`).",
    ],
    quickRevisionNotes: [
      "Default (no keyword) = package-private.",
    ],
    relatedQuestionIds: ["q-09-03"],
  },

  // ================= MODULE 10: INTERFACES =================
  {
    id: "lesson-mod10-interface-basics",
    moduleId: "mod-10",
    chapterId: "ch-10-01",
    topicId: "mod10-interface-basics",
    title: "Defining & Implementing Interfaces",
    difficulty: "BEGINNER",
    estimatedMinutes: 9,
    prerequisites: ["lesson-mod08-abstract-final"],
    introduction:
      "An `interface` defines a pure contract—a set of abstract methods that implementing classes (`implements`) promise to provide.",
    simpleExplanation:
      "Think of a USB-C port: the interface specifies the shape and protocol, while laptops, chargers, and phones implement it in their own way.",
    whyItMatters:
      "Interfaces decouple *what* a component does from *how* it does it, enabling clean testing and dependency injection.",
    syntax: `interface Playable {
    void play(); // implicitly public abstract
}
class MusicPlayer implements Playable {
    public void play() { System.out.println("Playing"); }
}`,
    codeExamples: [
      {
        title: "Payment Interface & Implementation",
        code: `interface PaymentMethod {
    void pay(double amount);
}

class UpiPayment implements PaymentMethod {
    public void pay(double amount) {
        System.out.println("Paid $" + amount + " via UPI");
    }
}

public class InterfaceDemo {
    public static void main(String[] args) {
        PaymentMethod pm = new UpiPayment();
        pm.pay(49.99);
    }
}`,
        lineByLine: [
          { line: "interface PaymentMethod", explanation: "Declares contract `pay(double)`." },
          { line: "public void pay(double amount)", explanation: "Must be `public` because interface methods are implicitly `public`." },
        ],
        expectedOutput: `Paid $49.99 via UPI`,
      },
    ],
    realWorldApplications: [
      "`List`, `Map`, `Comparable`, `Runnable`, and Spring Data `Repository`.",
    ],
    visualExplanation: {
      summary: "Interfaces have `public static final` constants and `public abstract` methods by default.",
      diagramType: "hierarchy",
      nodes: [
        { label: "Interface: PaymentMethod", detail: "Contract: pay(double)" },
        { label: "Impl: UpiPayment", detail: "Concrete behavior" },
      ],
      visualizationId: "vis-interfaces",
    },
    commonMistakes: [
      { mistake: "Omitting `public` on the implemented method in the class.", fix: "Interface methods are `public`, so the implementing method must also be `public`." },
    ],
    interviewConcepts: [
      "Implicit modifiers on interface fields (`public static final`) and methods (`public abstract`).",
    ],
    quickRevisionNotes: [
      "Classes `implement` interfaces; interfaces `extend` other interfaces.",
    ],
    relatedQuestionIds: ["q-10-01"],
  },
  {
    id: "lesson-mod10-multiple-interfaces",
    moduleId: "mod-10",
    chapterId: "ch-10-01",
    topicId: "mod10-multiple-interfaces",
    title: "Multiple Interface Implementation",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod10-interface-basics"],
    introduction:
      "While a Java class can `extend` only one class, it can `implements` **multiple** interfaces separated by commas.",
    simpleExplanation:
      "A `SmartPhone` can be both `Callable` and `Camera` and `GpsEnabled` at the same time—giving Java the power of multiple inheritance of behavior without the Diamond Problem of state.",
    whyItMatters:
      "Allows classes to fulfill multiple roles (`Comparable`, `Serializable`, `AutoCloseable`).",
    syntax: `class SmartDevice implements Printable, Scannable {
    public void print() { ... }
    public void scan() { ... }
}`,
    codeExamples: [
      {
        title: "Implementing Two Interfaces",
        code: `interface Flyable { void fly(); }
interface Swimmable { void swim(); }

class Duck implements Flyable, Swimmable {
    public void fly() { System.out.println("Duck flying"); }
    public void swim() { System.out.println("Duck swimming"); }
}

public class MultiInterfaceDemo {
    public static void main(String[] args) {
        Duck d = new Duck();
        d.fly();
        d.swim();
    }
}`,
        lineByLine: [
          { line: "class Duck implements Flyable, Swimmable", explanation: "Must implement abstract methods from both interfaces." },
        ],
        expectedOutput: `Duck flying
Duck swimming`,
      },
    ],
    realWorldApplications: [
      "`ArrayList` implements `List`, `RandomAccess`, `Cloneable`, and `Serializable`.",
    ],
    visualExplanation: {
      summary: "One class can implement N interfaces; an interface can extend N interfaces.",
      diagramType: "hierarchy",
      nodes: [
        { label: "Flyable + Swimmable", detail: "Two independent contracts" },
        { label: "Duck", detail: "Implements both cleanly" },
      ],
    },
    commonMistakes: [
      { mistake: "Writing `implements A implements B`.", fix: "Use commas: `implements A, B`." },
    ],
    interviewConcepts: [
      "How Java solves Diamond Problem when two interfaces have conflicting `default` methods (class must override and optionally call `A.super.m()`).",
    ],
    quickRevisionNotes: [
      "Multiple `implements` are separated by commas.",
    ],
    relatedQuestionIds: ["q-10-02"],
  },
  {
    id: "lesson-mod10-default-static",
    moduleId: "mod-10",
    chapterId: "ch-10-01",
    topicId: "mod10-default-static",
    title: "default, static & private Interface Methods",
    difficulty: "INTERMEDIATE",
    estimatedMinutes: 8,
    prerequisites: ["lesson-mod10-multiple-interfaces"],
    introduction:
      "Since Java 8 (and Java 9 for `private`), interfaces can include `default` methods with a body, `static` helper methods, and `private` helper methods.",
    simpleExplanation:
      "`default` methods let library authors add new methods to existing interfaces (like `List.sort()`) without breaking thousands of existing implementations.",
    whyItMatters:
      "Powers backward-compatible API evolution across the entire Java standard library.",
    syntax: `interface Greeter {
    default void greet() { System.out.println(format("Hi")); }
    static void info() { System.out.println("Greeter v1"); }
    private String format(String s) { return "[" + s + "]"; }
}`,
    codeExamples: [
      {
        title: "Using default and static Interface Methods",
        code: `interface Logger {
    void log(String msg);
    default void warn(String msg) {
        log("[WARN] " + msg);
    }
    static void banner() {
        System.out.println("=== Logger Ready ===");
    }
}

class ConsoleLogger implements Logger {
    public void log(String msg) { System.out.println(msg); }
}

public class DefaultStaticDemo {
    public static void main(String[] args) {
        Logger.banner();
        Logger l = new ConsoleLogger();
        l.warn("Low disk");
    }
}`,
        lineByLine: [
          { line: "Logger.banner();", explanation: "Static interface methods are called on the interface itself." },
          { line: "l.warn(\"Low disk\");", explanation: "Uses the `default` method without `ConsoleLogger` having to write it." },
        ],
        expectedOutput: `=== Logger Ready ===
[WARN] Low disk`,
      },
    ],
    realWorldApplications: [
      "`Collection.stream()`, `List.sort()`, `Comparator.thenComparing()`.",
    ],
    visualExplanation: {
      summary: "Interface method types: abstract (must implement), default (inherited, overridable), static (interface-scoped), private (internal helper).",
      diagramType: "table",
      nodes: [
        { label: "default", detail: "Inherited by implementing classes; can be overridden." },
        { label: "static", detail: "Belongs to interface only; NOT inherited by implementing classes." },
      ],
    },
    commonMistakes: [
      { mistake: "Calling an interface's `static` method on an implementing class (`ConsoleLogger.banner()`).", fix: "Call it on the interface name: `Logger.banner()`." },
    ],
    interviewConcepts: [
      "Why `default` methods were introduced in Java 8.",
      "Why `private` methods were added in Java 9.",
    ],
    quickRevisionNotes: [
      "Static interface methods are NOT inherited.",
    ],
    relatedQuestionIds: ["q-10-03"],
  },
  {
    id: "lesson-mod10-functional-interfaces",
    moduleId: "mod-10",
    chapterId: "ch-10-01",
    topicId: "mod10-functional-interfaces",
    title: "Functional Interfaces & Lambda Expressions",
    difficulty: "ADVANCED",
    estimatedMinutes: 10,
    prerequisites: ["lesson-mod10-default-static"],
    introduction:
      "A **Functional Interface** is an interface with exactly **one abstract method** (SAM). It can be implemented concisely using a **Lambda Expression** `(params) -> body`.",
    simpleExplanation:
      "Instead of writing a 5-line anonymous class just to pass a small function, a lambda like `(a, b) -> a + b` lets you pass behavior as data.",
    whyItMatters:
      "Lambdas power Java Streams, `Comparator`, `Runnable`, and modern functional-style Java.",
    syntax: `@FunctionalInterface
interface MathOp { int apply(int a, int b); }
MathOp add = (a, b) -> a + b;`,
    codeExamples: [
      {
        title: "Functional Interface with Lambda",
        code: `@FunctionalInterface
interface Operation {
    int compute(int a, int b);
}

public class LambdaDemo {
    public static void main(String[] args) {
        Operation add = (a, b) -> a + b;
        Operation mul = (a, b) -> a * b;
        System.out.println("Add: " + add.compute(4, 5));
        System.out.println("Mul: " + mul.compute(4, 5));
    }
}`,
        lineByLine: [
          { line: "@FunctionalInterface", explanation: "Ensures the interface has exactly one abstract method." },
          { line: "(a, b) -> a + b", explanation: "Lambda implementing `compute(int, int)`." },
        ],
        expectedOutput: `Add: 9
Mul: 20`,
      },
    ],
    realWorldApplications: [
      "`list.sort((a, b) -> a.compareTo(b))`, Streams `filter`/`map`, `Runnable` tasks.",
    ],
    visualExplanation: {
      summary: "A functional interface can have 1 abstract method + any number of `default` or `static` methods.",
      diagramType: "flow",
      nodes: [
        { label: "1 Abstract Method", detail: "Target for lambda expression" },
        { label: "Lambda `(a, b) -> ...`", detail: "Concise inline implementation" },
      ],
    },
    commonMistakes: [
      { mistake: "Modifying a local variable captured by a lambda.", fix: "Local variables used inside lambdas must be `final` or effectively final." },
    ],
    interviewConcepts: [
      "Built-in functional interfaces: `Predicate<T>`, `Function<T,R>`, `Consumer<T>`, `Supplier<T>`.",
      "Effectively final rule for captured local variables.",
    ],
    quickRevisionNotes: [
      "Functional Interface = 1 abstract method.",
    ],
    relatedQuestionIds: ["q-10-04"],
  },
];
