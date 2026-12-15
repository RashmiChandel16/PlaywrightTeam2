//In parallel execution, hooks also execute in parallel with their respective tests. But the execution count of each hook is different.
/*Note: 
beforeAll() → Once per worker.
beforeEach() → Once per test.*/

const { test, expect } = require('@playwright/test');

test.describe('Login Tests', () => {

  test.describe.configure({ mode: 'parallel' }); //we can configure the parallel mode here also. It will execute all the tests in parallel mode.

  test.beforeAll(async () => {
    console.log('Before All');
  });

  test.beforeEach(async () => {
    console.log('Before Each');
  });

  test.afterEach(async () => {
    console.log('After Each');
  });

  test.afterAll(async () => {
    console.log('After All');
  });

  test('Test 1', async ({ page }) => {
    console.log('Executing Test 1');
  });

  test('Test 2', async ({ page }) => {
    console.log('Executing Test 2');
  });

  test('Test 3', async ({ page }) => {
    console.log('Executing Test 3');
  });

});

/*Suppose we have 3 tests and 3 workers.
3 tests running in parallel
Worker 1           Worker 2           Worker 3
Test 1             Test 2             Test 3

Hook	    Execution count
beforeAll	3 times
beforeEach	3 times
afterEach	3 times
afterAll	3 times

Why does beforeAll run 3 times here?
Because in parallel mode, each test runs in its own worker process and executes its own relevant hooks.

Worker 1: beforeAll → beforeEach → Test 1 → afterEach → afterAll
Worker 2: beforeAll → beforeEach → Test 2 → afterEach → afterAll
Worker 3: beforeAll → beforeEach → Test 3 → afterEach → afterAll

Eg: 
- 5 parallel tests.
- 3 workers.
- Each parallel test runs in its own worker process.
- afterAll() executes after that test finishes in its worker.
so afterAll() will execute 5 times, once for each test in its own worker process.
*/