---
title: "Pragmatic SOLID: Principles over Dogma"
date: 2024-03-15
summary: "Applying SOLID principles in the real world without over-engineering."
---

In software engineering interviews and textbooks, SOLID principles are often presented as the golden rules of clean code. But in the trenches of real-world development, treating them as rigid dogma can lead to as much technical debt as ignoring them completely.

I've seen codebases paralyzed by "pre-emptive architecture"—where every class has an interface, every function is abstracted, and tracing a simple request requires jumping through twelve layers of indirection, all in the name of being "SOLID".

Here is a pragmatic take on how to apply these principles to build maintainable systems, not just academic ones.

## 1. SRP: Cohesion, not Micro-Fragmentation

**The Textbook:** "A class should have only one reason to change."

**The Trap:** Splitting code into tiny, fragmented classes that are impossible to understand in isolation. If you have `UserCreator`, `UserValidator`, `UserNotifier`, and `UserRepository` just to save a user, you might have gone too far.

**The Pragmatic View:** Focus on **cohesion**. Related data and behavior should stay together. If `User` handles logic for password hashing, address formatting, and database persistence, that's bad. But separating "business logic" from "infrastructure" is usually enough. Don't be afraid of a class doing "two things" if those two things are tightly coupled concepts in your domain.

## 2. OCP: Extension Points cost money

**The Textbook:** "Software entities should be open for extension, but closed for modification."

**The Trap:** creating interfaces and strategies for *everything* "just in case" we need to change it later. This is YAGNI's worst enemy.

**The Pragmatic View:** Apply OCP only where variation is actual or imminent. If you are writing a payment processor and you support Stripe today, don't write a generic `PaymentProvider` interface unless you are *actually* planning to add PayPal next month. It is easier to refactor a concrete class into an interface later than it is to maintain a complex abstraction that never gets used.

## 3. LSP: It's about Behavioral Subtyping

**The Textbook:** "Subtypes must be substitutable for their base types."

**The Trap:** Thinking this is just about method signatures.

**The Pragmatic View:** This is about **expectations**. If I pass a `Duck` to a function, and that function expects it to quack, but I pass a `RubberDuck` that throws a `BatteriesNotIncludedException`, I have broken LSP. If a subclass requires the client to know specifically *which* subclass it is handling (e.g., via `instanceof` checks), you have a leaky abstraction.

## 4. ISP: Don't force me to care

**The Textbook:** "Many client-specific interfaces are better than one general-purpose interface."

**The Trap:** Creating header interfaces for every single class (e.g., `IUserService` matching `UserService` 1:1).

**The Pragmatic View:** Keep interfaces small and focused on the **client's needs**, not the implementation's shape. If you have a `GodObject` that does everything, and Consumer A only needs `methodA()`, create an interface `ConsumerARequirement` with just that method. It decouples the consumer from the unrelated bloat of the implementation.

## 5. DIP: Details depend on Policy

**The Textbook:** "Depend on abstractions, not concretions."

**The Trap:** "Dependency Injection frameworks solve this." (They don't).

**The Pragmatic View:** Your business rules (High Level) should not break just because you switched from MySQL to Postgres (Low Level). Define the "port" (interface) in the business layer, and implement the "adapter" in the infrastructure layer. This is the core of Hexagonal Architecture. But again, apply pragmatically: if you are writing a script or a small microservice that will *always* talk to S3, maybe just importing the AWS SDK is fine.

## Conclusion

SOLID is a toolkit, not a checklist. The goal is maintainability, readability, and decoupling. If applying a principle makes your code harder to follow or harder to change, stop and reconsider. The best code is often the simplest code that gets the job done while leaving the door open for the future—but not wide open.
