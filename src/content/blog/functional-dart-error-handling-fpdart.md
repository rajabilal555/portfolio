---
title: Unraveling the Wonders of Functional Dart Error Handling with Either Type and fpdart
description: Functional error handling in Dart with the Either type and the fpdart library, and why it makes failures self-documenting and checkable at compile time.
pubDate: 2024-03-12
tags:
  - Dart
  - fpdart
  - Functional programming
original:
  source: LinkedIn
  url: https://www.linkedin.com/pulse/unraveling-wonders-functional-dart-error-handling-either-bilal-pervez-g4xsf
---

Functional programming or FP, is like the magic wand in the hands of programmers. It promotes the use of pure functions, immutable data, and a declarative programming style, all while adding a sprinkle of fairy dust to make your code clean and maintainable. But when it comes to error handling, it's not just magic; it's wizardry. So let's dive into the world of functional error handling, armed with the Either type from the fpdart library.

## The Spellbinding Power of Functional Error Handling

Error handling in traditional programming can sometimes feel like juggling flaming torches on a unicycle. We use try...catch blocks to tame the fiery dragons of exceptions, but on a grand stage with numerous acts, it's hard to tell which performers might breathe fire and which won't. Functional programming steps in as the ringmaster, making error handling an enchanting spectacle.

## Introducing Either

In the world of functional programming, Either is like a magician's hat with two compartments. You can pull out a rabbit (or a successful result) from the Right side or even a bouquet of flowers (a failure or error) from the Left side. The magic here lies in the explicit declaration of what can go wrong, leaving no room for unexpected surprises.

Prepare to be amazed! Here's a spell which uses fpdart package:

```dart
import 'package:fpdart/fpdart.dart';

Either<ProgramError, int> search(String str, String letter) {
  int found = str.indexOf(letter);
  if (found != -1) {
    return right(found);
  } else {
    return left(ProgramError("String not found"));
  }
}
```

In this example, the search function is using Either. It can have only two outcomes - either it returns a Right with the number, or a Left with an error.

## Benefits of the Magical Either and fpdart

### 1. The Clarity Spell

By returning an Either type, you're like a sorcerer declaring your intentions. Your code becomes self-documenting, telling others what to expect. No more deciphering cryptic error messages or wandering in the forest of exceptions.

### 2. Functional Alchemy

The Either type comes with a treasure chest of functional operators. With a flick of your functional wand, you can map your way to transformation, mapLeft to handle errors specifically, or fold to extract the hidden secrets from either side of the Either.

```dart
final result = search("42");
final resultValue = result.fold(
  (error) => "Uh-oh! $error",
  (value) => "Ta-da! $value",
);
print(resultValue);
```

## In Conclusion: The Magic of Functional Error Handling

Functional programming isn't just about code; it's a mystical adventure. By embracing the Either type and the spell book of fpdart, you'll make your code more transparent, your errors more predictable, and your code self documenting. So, wield your functional wand, and let the magic of error handling unravel in style!

To explore the magic of fpdart, visit [fpdart on pub.dev](https://pub.dev/packages/fpdart).
