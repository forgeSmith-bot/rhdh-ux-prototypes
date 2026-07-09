import { runTests as runHookTests } from './useTemplates.test';
import { runHookTests as runIntegrationTests } from './useTemplates.integration.test';

export function runAllTests() {
  console.log('=== STARTING TEST RUNNER ===');
  runHookTests();
  runIntegrationTests();
  console.log('=== ALL TESTS EXECUTED SUCCESSFULLY ===');
}

// Automatically invoke if required or loaded
runAllTests();
