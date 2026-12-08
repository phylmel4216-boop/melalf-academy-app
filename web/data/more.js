// Same chapter format as extra.js; optional 7th item overrides the book language ("none" = no run button).
const r = String.raw;
export const more = [
  { id: "python", icon: "🐍", title: "Python Programming", desc: "Python from zero: strings, collections, functions, files, classes and hashing.", lang: "python", chapters: [
    ["Hello Python and variables", "Foundational", "Python runs line by line and needs no compile step. Variables are created by assigning; types are inferred. Use print() to show values and # for comments.", r`name = "Melalf"
score = 10
score += 5
print("Hello", name, score)`, "Press Run in the Code Lab and change the name.", ["Which function shows output?", ["print()", "show()", "echo()"], 0, "print() writes to the screen."]],
    ["Strings and f-strings", "Foundational", "Strings hold text. f-strings insert values with braces and support methods such as upper(), split() and replace(). Strings are immutable: methods return new strings.", r`word = "security"
print(f"{word.upper()} has {len(word)} letters")
print("a,b,c".split(","))`, "Print your name in capitals with its length.", ["What does an f-string do?", ["Inserts values into text", "Deletes text", "Encrypts text"], 0, "f\"{x}\" evaluates x inside the string."]],
    ["Lists, dicts and loops", "Foundational", "Lists keep ordered items, dictionaries map keys to values, and for loops walk through them. Indentation (4 spaces) defines blocks, so it matters.", r`ports = {"ssh": 22, "http": 80}
for name, num in ports.items():
    print(name, num)
squares = [n * n for n in range(5)]
print(squares)`, "Add a new key 'https': 443 and print again.", ["How does Python mark a block?", ["Indentation", "Braces", "Semicolons"], 0, "Consistent indentation defines blocks."]],
    ["Functions", "Foundational", "Functions use def and return values. Give parameters defaults and document them with a short docstring. Small single-purpose functions are easier to test.", r`def greet(name, loud=False):
    msg = "Hi " + name
    return msg.upper() if loud else msg

print(greet("Ann"))
print(greet("Bo", loud=True))`, "Write a function that returns the square of a number.", ["Which keyword sends a value back?", ["return", "yield only", "give"], 0, "return ends the function with a value."]],
    ["Errors and files", "Intermediate", "try/except handles failures without crashing. Catch specific errors, never a bare except. With open() inside a with block, files close automatically.", r`try:
    n = int("abc")
except ValueError as e:
    print("Bad number:", e)
finally:
    print("done")`, "Change \"abc\" to \"42\" and see the difference.", ["Why use 'with open(...)'?", ["The file closes automatically", "It is faster", "It encrypts"], 0, "The context manager closes the file even on errors."]],
    ["Classes", "Intermediate", "A class bundles data and behaviour. __init__ sets up each object, and self refers to the current object. Use classes when several functions share the same data.", r`class Account:
    def __init__(self, owner, balance=0):
        self.owner, self.balance = owner, balance
    def deposit(self, amt):
        self.balance += amt

a = Account("Ann")
a.deposit(50)
print(a.owner, a.balance)`, "Add a withdraw method that refuses to go below zero.", ["What is self?", ["The current object", "A module", "A keyword for loops"], 0, "self is the instance the method is called on."]],
    ["Hashing with hashlib", "Intermediate", "A hash turns data into a fixed fingerprint. SHA-256 is good for integrity checks. For passwords use a slow salted algorithm such as bcrypt or argon2, not plain SHA.", r`import hashlib
data = b"hello"
print(hashlib.sha256(data).hexdigest())`, "Change one letter and compare the fingerprints.", ["What is SHA-256 good for?", ["Integrity checks", "Reversible encryption", "Storing passwords alone"], 0, "Hashes are one-way fingerprints."]],
    ["Packages, pip and venv", "Intermediate", "pip installs libraries. A virtual environment keeps each project's packages separate so versions never clash. Pin versions in requirements.txt.", r`python -m venv .venv
source .venv/bin/activate
pip install requests
pip freeze > requirements.txt`, "Run these in Termux after pkg install python.", ["Why use a venv?", ["Isolates project packages", "Speeds up CPU", "Hides code"], 0, "Each project gets its own library versions."], "none"],
  ] },
  { id: "c", icon: "🔧", title: "C Programming", desc: "The language behind operating systems: types, loops, arrays, pointers and memory.", lang: "c", chapters: [
    ["Hello C and compiling", "Foundational", "C is compiled: source code becomes a program before running. Every program starts in main. In Termux install clang, then compile and run.", r`#include <stdio.h>
int main(void) {
    printf("Hello, Melalf!\n");
    return 0;
}`, "Run it, then locally: pkg install clang; clang main.c -o main; ./main", ["What starts a C program?", ["main()", "start()", "init()"], 0, "Execution begins in main."]],
    ["Variables and printf", "Foundational", "C needs a declared type for each variable: int, double, char. printf formats output with placeholders such as %d for int and %s for text.", r`#include <stdio.h>
int main(void) {
    int age = 20;
    double pi = 3.14;
    printf("%d %.2f\n", age, pi);
    return 0;
}`, "Add a char variable and print it with %c.", ["Which placeholder prints an int?", ["%d", "%s", "%f"], 0, "%d is for integers."]],
    ["Loops and conditions", "Foundational", "if/else chooses, while and for repeat. Conditions are numbers: 0 is false and anything else is true. Watch the = versus == mistake.", r`#include <stdio.h>
int main(void) {
    for (int i = 1; i <= 3; i++) {
        if (i % 2 == 0) printf("%d even\n", i);
        else printf("%d odd\n", i);
    }
    return 0;
}`, "Print the numbers 1 to 10.", ["Which tests equality?", ["==", "=", "=>"], 0, "= assigns, == compares."]],
    ["Functions and arrays", "Intermediate", "Functions need a return type and typed parameters. Arrays have a fixed size and C never checks bounds for you, which is a major source of security bugs.", r`#include <stdio.h>
int sum(int a[], int n) {
    int t = 0;
    for (int i = 0; i < n; i++) t += a[i];
    return t;
}
int main(void) {
    int v[] = {1, 2, 3};
    printf("%d\n", sum(v, 3));
    return 0;
}`, "Make sum skip numbers below 2.", ["What does C do on out-of-bounds access?", ["Nothing checks it", "Throws an exception", "Stops safely"], 0, "Unchecked access causes undefined behaviour and exploits."]],
    ["Pointers and memory", "Advanced", "A pointer stores a memory address. malloc reserves memory and free returns it. Forgetting free leaks memory; using it after free or writing past its end creates vulnerabilities.", r`#include <stdio.h>
#include <stdlib.h>
int main(void) {
    int *p = malloc(sizeof(int));
    *p = 42;
    printf("%d\n", *p);
    free(p);
    return 0;
}`, "Allocate an array of 3 ints and print each.", ["What must follow malloc?", ["free", "close", "delete"], 0, "Every malloc needs one matching free."]],
  ] },
  { id: "cpp", icon: "⚙️", title: "C++ Programming", desc: "Modern C++: streams, vectors, classes, references, smart pointers and algorithms.", lang: "cpp", chapters: [
    ["Hello C++", "Foundational", "C++ extends C with classes and a rich standard library. Output uses std::cout. Compile locally with clang++ in Termux.", r`#include <iostream>
int main() {
    std::cout << "Hello, Melalf!" << std::endl;
}`, "Run it and add your name.", ["Which prints in C++?", ["std::cout", "printf only", "echo"], 0, "cout is the standard output stream."]],
    ["Strings and vectors", "Foundational", "std::string and std::vector grow automatically and manage their own memory, so prefer them over raw arrays.", r`#include <iostream>
#include <vector>
#include <string>
int main() {
    std::vector<std::string> v = {"a", "b"};
    v.push_back("c");
    for (const auto& s : v) std::cout << s << " ";
}`, "Add two more items and print the size with v.size().", ["Which container grows dynamically?", ["std::vector", "int[]", "char*"], 0, "vector resizes as needed."]],
    ["Classes", "Intermediate", "Classes bundle data and methods. Keep data private and expose a small public interface. The constructor sets the initial state.", r`#include <iostream>
class Counter {
    int n = 0;
public:
    void inc() { n++; }
    int get() const { return n; }
};
int main() { Counter c; c.inc(); c.inc(); std::cout << c.get(); }`, "Add a reset() method.", ["Why keep data private?", ["Protects invariants", "Saves memory", "Required by compiler"], 0, "Only the class can break its own rules."]],
    ["References and smart pointers", "Advanced", "A reference is another name for an existing value and avoids copies. unique_ptr owns heap memory and frees it automatically, replacing most manual new and delete.", r`#include <iostream>
#include <memory>
void bump(int& x) { x++; }
int main() {
    int a = 1; bump(a);
    auto p = std::make_unique<int>(5);
    std::cout << a << " " << *p;
}`, "Pass a by value instead and see what changes.", ["What does unique_ptr do?", ["Frees memory automatically", "Copies data", "Encrypts data"], 0, "RAII releases the memory when it leaves scope."]],
    ["STL algorithms and lambdas", "Intermediate", "The standard library offers sort, find and count. Lambdas are small inline functions that customise them.", r`#include <iostream>
#include <vector>
#include <algorithm>
int main() {
    std::vector<int> v = {3, 1, 2};
    std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
    for (int x : v) std::cout << x << " ";
}`, "Sort ascending instead.", ["What is a lambda?", ["An inline function", "A class", "A header"], 0, "[](args){body} creates a function object."]],
  ] },
  { id: "csharp", icon: "🟦", title: "C# Programming", desc: "C# fundamentals: types, collections, LINQ, classes and exceptions.", lang: "csharp", chapters: [
    ["Hello C#", "Foundational", "C# runs on .NET. A program has a Main method inside a class. Console.WriteLine prints a line.", r`using System;
class Program {
    static void Main() {
        Console.WriteLine("Hello, Melalf!");
    }
}`, "Run it and change the text.", ["Which prints a line?", ["Console.WriteLine", "print", "echo"], 0, "WriteLine adds a newline."]],
    ["Variables and types", "Foundational", "C# is statically typed: int, double, string, bool. var infers the type. String interpolation uses $\"...{value}\".", r`using System;
class Program {
    static void Main() {
        int age = 20; var name = "Ann";
        Console.WriteLine($"{name} is {age}");
    }
}`, "Add a double price and print it.", ["What does var do?", ["Infers the type", "Makes it dynamic", "Makes it constant"], 0, "The compiler picks the type from the value."]],
    ["Collections and LINQ", "Intermediate", "List<T> stores items and LINQ queries them with Where, Select and Sum in a readable chain.", r`using System;
using System.Collections.Generic;
using System.Linq;
class Program {
    static void Main() {
        var nums = new List<int> {1, 2, 3, 4};
        var even = nums.Where(n => n % 2 == 0);
        Console.WriteLine(string.Join(",", even));
    }
}`, "Select the squares instead.", ["Which LINQ method filters?", ["Where", "Select", "Sum"], 0, "Where keeps matching items."]],
    ["Classes and properties", "Intermediate", "Properties wrap fields with get and set accessors. Constructors initialise objects and methods hold behaviour.", r`using System;
class Person {
    public string Name { get; set; }
    public Person(string n) { Name = n; }
    public string Hi() { return "Hi " + Name; }
}
class Program {
    static void Main() { Console.WriteLine(new Person("Ann").Hi()); }
}`, "Add an Age property.", ["What is a property?", ["Controlled access to a field", "A loop", "A namespace"], 0, "get and set guard the value."]],
    ["Exceptions", "Intermediate", "try/catch handles runtime errors. Catch specific exception types and use finally for cleanup.", r`using System;
class Program {
    static void Main() {
        try { int.Parse("abc"); }
        catch (FormatException e) { Console.WriteLine("Bad number"); }
        finally { Console.WriteLine("done"); }
    }
}`, "Parse \"42\" instead.", ["Which block always runs?", ["finally", "catch", "try only"], 0, "finally runs whether or not an error happened."]],
  ] },
  { id: "javascript", icon: "🟨", title: "JavaScript Programming", desc: "The language of the web: values, arrays, functions, async code and classes.", lang: "javascript", chapters: [
    ["Variables and output", "Foundational", "Use const for values that do not change and let for ones that do. console.log prints. Avoid var in new code.", r`const name = "Melalf";
let score = 1;
score += 4;
console.log(name, score);`, "Run it and change the values.", ["Which is for constants?", ["const", "let", "var"], 0, "const cannot be reassigned."]],
    ["Arrays and objects", "Foundational", "Arrays hold ordered lists and objects hold key/value pairs. map, filter and reduce transform arrays without manual loops.", r`const nums = [1, 2, 3, 4];
console.log(nums.map(n => n * 2));
console.log(nums.filter(n => n % 2 === 0));
const user = { name: "Ann", age: 20 };
console.log(user.name);`, "Sum the array with reduce.", ["What does filter return?", ["A new array of matches", "A number", "Nothing"], 0, "filter keeps items where the test is true."]],
    ["Functions and arrow functions", "Foundational", "Functions are values. Arrow functions are a short form and are common in callbacks. Always use === for comparison.", r`const add = (a, b) => a + b;
function greet(n) { return "Hi " + n; }
console.log(add(2, 3), greet("Ann"));`, "Write an arrow function that doubles a number.", ["Which compare is safest?", ["===", "==", "="], 0, "=== does not coerce types."]],
    ["Async: Promises and await", "Intermediate", "Asynchronous code lets a program wait for slow work without freezing. async functions return Promises and await pauses inside them.", r`const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function main() {
  console.log("start");
  await wait(500);
  console.log("done after 500ms");
}
main();`, "Add a second await.", ["What does await do?", ["Pauses an async function", "Stops the program", "Starts a thread"], 0, "It waits for the Promise to settle."]],
    ["Classes and JSON", "Intermediate", "Classes create objects with shared methods. JSON.stringify and JSON.parse convert between objects and text for storage or APIs.", r`class Dog {
  constructor(n) { this.name = n; }
  bark() { return this.name + " says woof"; }
}
const d = new Dog("Rex");
console.log(d.bark());
console.log(JSON.stringify({ a: 1, b: [2, 3] }));`, "Add an age field.", ["What does JSON.parse do?", ["Text to object", "Object to text", "Deletes data"], 0, "parse reads JSON text."]],
  ] },
  { id: "databases", icon: "🗄️", title: "Databases (SQL & NoSQL)", desc: "SQL, joins, indexes and transactions you can run here, plus PostgreSQL, MySQL, MongoDB and Redis.", lang: "sql", chapters: [
    ["SQL basics: tables and rows", "Foundational", "A relational database stores data in tables of rows and columns. CREATE TABLE defines the shape, INSERT adds rows and SELECT reads them. This lab runs SQLite in your browser.", r`CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER);
INSERT INTO users (name, age) VALUES ('Ann', 20), ('Bo', 31), ('Cy', 25);
SELECT * FROM users;`, "Run it, then insert another user.", ["Which command reads rows?", ["SELECT", "INSERT", "CREATE"], 0, "SELECT queries data."]],
    ["Filtering and sorting", "Foundational", "WHERE filters rows, ORDER BY sorts and LIMIT caps the result. Combine conditions with AND and OR.", r`CREATE TABLE users (name TEXT, age INTEGER);
INSERT INTO users VALUES ('Ann',20),('Bo',31),('Cy',25);
SELECT name, age FROM users WHERE age >= 25 ORDER BY age DESC LIMIT 2;`, "Find users younger than 30.", ["Which clause filters?", ["WHERE", "ORDER BY", "LIMIT"], 0, "WHERE keeps matching rows."]],
    ["Joins", "Intermediate", "JOIN combines rows from related tables through matching keys, avoiding duplicated data. LEFT JOIN keeps unmatched rows from the left table too.", r`CREATE TABLE users (id INTEGER, name TEXT);
CREATE TABLE orders (id INTEGER, user_id INTEGER, item TEXT);
INSERT INTO users VALUES (1,'Ann'),(2,'Bo');
INSERT INTO orders VALUES (1,1,'Book'),(2,1,'Pen'),(3,2,'Bag');
SELECT u.name, o.item FROM users u JOIN orders o ON o.user_id = u.id;`, "Change to LEFT JOIN after adding a user with no orders.", ["What does JOIN do?", ["Combines related tables", "Deletes rows", "Sorts rows"], 0, "It links rows by matching columns."]],
    ["Aggregation and GROUP BY", "Intermediate", "COUNT, SUM, AVG, MIN and MAX summarise rows. GROUP BY computes them per group and HAVING filters the groups.", r`CREATE TABLE sales (region TEXT, amount INTEGER);
INSERT INTO sales VALUES ('N',10),('N',20),('S',5);
SELECT region, SUM(amount) AS total FROM sales GROUP BY region HAVING total > 5;`, "Count rows per region.", ["Which clause filters groups?", ["HAVING", "WHERE", "LIMIT"], 0, "WHERE filters rows before grouping; HAVING after."]],
    ["Indexes and performance", "Intermediate", "An index lets the database find rows without scanning the whole table, like a book index. It speeds reads but slows writes and uses space, so index columns you search often.", r`CREATE TABLE t (id INTEGER, email TEXT);
CREATE INDEX idx_email ON t(email);
EXPLAIN QUERY PLAN SELECT * FROM t WHERE email = 'a@x.com';`, "Run it and look for the index in the plan.", ["What does an index speed up?", ["Searches", "Inserts", "Backups"], 0, "Lookups avoid scanning every row."]],
    ["Transactions and safe queries", "Advanced", "A transaction groups changes so they all succeed or all roll back (ACID). Always use parameterised queries in applications to prevent SQL injection.", r`CREATE TABLE acct (name TEXT, bal INTEGER);
INSERT INTO acct VALUES ('A',100),('B',0);
BEGIN;
UPDATE acct SET bal = bal - 30 WHERE name='A';
UPDATE acct SET bal = bal + 30 WHERE name='B';
COMMIT;
SELECT * FROM acct;`, "Replace COMMIT with ROLLBACK and compare.", ["What does ROLLBACK do?", ["Undoes the transaction", "Saves changes", "Drops the table"], 0, "Nothing from the transaction is kept."]],
    ["PostgreSQL and MySQL", "Intermediate", "PostgreSQL and MySQL are server databases used behind real applications. Both speak SQL with small differences. In Termux you can install PostgreSQL; always create a limited user per app rather than using the admin account.", r`pkg install postgresql
psql -d postgres
CREATE USER appuser WITH PASSWORD 'change-me';
GRANT CONNECT ON DATABASE postgres TO appuser;`, "Reference only: run these in Termux, not in the Code Lab.", ["Why create a limited user?", ["Least privilege", "Faster queries", "Smaller files"], 0, "If the app is breached, damage stays small."], "none"],
    ["MongoDB and Redis (NoSQL)", "Intermediate", "MongoDB stores flexible JSON-like documents; Redis keeps key/value data in memory for caching and sessions. Both should never be exposed to the internet without authentication.", r`// MongoDB
db.users.insertOne({ name: "Ann", age: 20 })
db.users.find({ age: { $gt: 18 } })
// Redis
SET session:42 "ann" EX 3600
GET session:42`, "Reference only: practise on your own server or Termux install.", ["What is Redis commonly used for?", ["Caching", "Compiling", "Drawing"], 0, "It is an in-memory key/value store."], "none"],
  ] },
];
