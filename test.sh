#!/bin/bash

# Little.J Automated Test Runner
# This script executes the Vitest suite to ensure system reliability.

echo "🚀 Starting Little.J Test Suite..."

# Ensure we are in the project root
cd "$(dirname "$0")"

# Execute Vitest
npm test

# Check exit status
if [ $? -eq 0 ]; then
  echo "✅ ALL TESTS PASSED! Little.J is stable."
else
  echo "❌ SOME TESTS FAILED. Please check the logs above."
  exit 1
fi
