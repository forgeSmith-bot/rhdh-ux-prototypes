import { useTemplates } from './useTemplates';

export function runValidationTests() {
  console.log('--- RUNNING HOOK VALIDATION ADDITIONAL TESTS ---');
  
  const { templates, totalCount } = useTemplates();
  
  // Verify that we have some templates initially (either initial ones or paginated set)
  if (!templates || templates.length === 0) {
    throw new Error('Expected initial templates to not be empty');
  }
  
  console.log(`✓ Initial templates are correctly populated. Count: ${totalCount}`);
  console.log('--- ALL ADDITIONAL HOOK VALIDATION TESTS PASSED ---');
}

runValidationTests();
