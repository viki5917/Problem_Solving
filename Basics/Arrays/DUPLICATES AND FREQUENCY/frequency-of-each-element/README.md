# Problem 005 - Find the Frequency of Each Element

Difficulty: Medium
Topic: Arrays + Objects
Status: Completed

## Problem

Given an array, count how many times each element appears and return an object containing the element and its frequency.

## Examples

Input : [1, 2, 2, 3, 1, 1]
Output : {1: 3, 2: 2, 3: 1}

Input : ["a", "b", "a", "c"]
Output :{a: 2, b: 1, c: 1}

Input : [5, 5, 5, 5]
Output :{5: 4}

Input : [10, 20, 30]
Output :{10: 1, 20: 1, 30: 1}

Input : []
Output :{}

## Conditions

1. Don't use .reduce().
2. Don't use .filter().
3. Don't use Map or Set yet.
4. Use loops and ordinary objects.
5. Return {} for invalid or empty input.

## My Approach

using for loop with an empty object check if the key already exist means increased count by 1 else makr as 1

## Mistakes / Learnings

learned how to check if any key already exist or not in an object using Object.hasOwn(object,key) property and learned how to assign a new key and assign value to the key
