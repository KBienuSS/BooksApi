const formatFullname = require('../formatFullname');
const assert = require('assert');

describe('formatFullname', () => {

  it('should format name correctly', () => {
    assert.strictEqual(formatFullname('John Doe'), 'John Doe');
  });

  it('should fix lowercase input', () => {
    assert.strictEqual(formatFullname('amanda doe'), 'Amanda Doe');
  });

  it('should fix uppercase input', () => {
    assert.strictEqual(formatFullname('JOHN DOE'), 'John Doe');
  });

  it('should fix mixed case input', () => {
    assert.strictEqual(formatFullname('jOHn dOE'), 'John Doe');
  });

  it('should return Error if no argument provided', () => {
    assert.strictEqual(formatFullname(), 'Error');
  });

  it('should return Error if argument is not a string', () => {
    assert.strictEqual(formatFullname(123), 'Error');
    assert.strictEqual(formatFullname(null), 'Error');
    assert.strictEqual(formatFullname(undefined), 'Error');
  });

  it('should return Error if only one name provided', () => {
    assert.strictEqual(formatFullname('John'), 'Error');
  });

  it('should return Error if more than two names provided', () => {
    assert.strictEqual(formatFullname('John Doe Test'), 'Error');
  });

  it('should return Error for empty string', () => {
    assert.strictEqual(formatFullname(''), 'Error');
  });

});