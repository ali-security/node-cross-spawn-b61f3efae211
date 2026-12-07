'use strict';

const escape = require('../lib/util/escape');

describe('escape', () => {
    it('should double backslashes only before a quote or at the end', () => {
        expect(escape.argument('a\\b')).toBe('^"a\\b^"');
        expect(escape.argument('a\\\\"b')).toBe('^"a\\\\\\\\\\^"b^"');
        expect(escape.argument('C:\\dir\\\\')).toBe('^"C:\\dir\\\\\\\\^"');
    });

    it('should escape long sequences of backslashes in linear time', () => {
        const arg = `${'\\'.repeat(1e6)}"`;
        const start = Date.now();

        escape.argument(arg);

        expect(Date.now() - start).toBeLessThan(1000);
    });
});
